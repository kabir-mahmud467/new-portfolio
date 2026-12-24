import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { Astronaut } from "./Astronaut";
import { AboutBody, ContactBody, ExperienceBody, HomeBody, OverviewSystem, ProjectsBody, SkillsBody } from "./Bodies";
import { Starfield } from "./Starfield";
import { labelEls, reticleRef, setLabelHighlight } from "./labels";
import { moonDomRefs, moonRefs } from "./moonLabels";
import { projects } from "~/data/content";
import { getScanner, setScanRoute } from "~/lib/scanner";
import { viewer } from "./store";
import { getView, HOME_STOPS, isHomePath, routeToBody, stopPosition, type HomeStop, type Vec3 } from "./views";

const TRAVEL_SECONDS = 1.05;

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

type RigState = {
  initialized: boolean;
  t: number;
  camPos: THREE.Vector3;
  camTarget: THREE.Vector3;
  fromPos: THREE.Vector3;
  fromTarget: THREE.Vector3;
  toPos: THREE.Vector3;
  toTarget: THREE.Vector3;
  fromFov: number;
  toFov: number;
  fov: number;
  arcDir: number;
  hasTarget: boolean;
};

/**
 * Drives the camera:
 *  - snaps to the current body on first load (deep links start in place)
 *  - flies along an arc to the next body whenever the route changes
 *  - adds pointer free-look + scroll dolly once parked
 */
function CameraRig({ pathname }: { pathname: string }) {
  const { camera, size } = useThree();
  const aspect = size.width / Math.max(1, size.height);
  const aspectRef = useRef(aspect);
  aspectRef.current = aspect;
  const route = useMemo(() => routeToBody(pathname), [pathname]);

  const routeRef = useRef(route);
  routeRef.current = route;

  const rig = useRef<RigState>({
    initialized: false,
    t: 1,
    camPos: new THREE.Vector3(0, 2, 46),
    camTarget: new THREE.Vector3(0, 0, 0),
    fromPos: new THREE.Vector3(),
    fromTarget: new THREE.Vector3(),
    toPos: new THREE.Vector3(),
    toTarget: new THREE.Vector3(),
    fromFov: 48,
    toFov: 48,
    fov: 48,
    arcDir: 1,
    hasTarget: false,
  });

  // Start (or finish) a flight whenever the route changes.
  useEffect(() => {
    const state = rig.current;
    const view = getView(route.body, aspectRef.current);
    const nextPos = new THREE.Vector3(...view.cam);
    const nextTarget = new THREE.Vector3(...view.target);

    if (!state.initialized) {
      state.initialized = true;
      state.camPos.copy(nextPos);
      state.camTarget.copy(nextTarget);
      state.toPos.copy(nextPos);
      state.toTarget.copy(nextTarget);
      state.fov = view.fov;
      state.t = 1;
      state.hasTarget = true;
      viewer.traveling = false;
      viewer.warp = 0;
      viewer.arrived = true;
      camera.position.copy(nextPos);
      camera.lookAt(nextTarget);
      return;
    }

    state.fromPos.copy(state.camPos);
    state.fromTarget.copy(state.camTarget);
    state.fromFov = state.fov;
    state.toPos.copy(nextPos);
    state.toTarget.copy(nextTarget);
    state.toFov = view.fov;
    state.t = 0;
    state.arcDir = -state.arcDir;
    state.hasTarget = true;
    viewer.traveling = true;
  }, [camera, route.body, pathname]);

  const scratch = useRef({
    basePos: new THREE.Vector3(),
    baseTarget: new THREE.Vector3(),
    desiredPos: new THREE.Vector3(),
    desiredTarget: new THREE.Vector3(),
  });

  useFrame(({ clock }, delta) => {
    // Smoothing uses a clamped delta; the warp timeline uses real elapsed time
    // so it finishes on schedule even when the frame rate dips (e.g. software GL).
    const dt = Math.min(delta, 0.05);
    const travelDt = Math.min(delta, 0.35);
    const time = clock.elapsedTime;
    const state = rig.current;
    const s = scratch.current;

    // Smooth pointer + decay scroll energy.
    const pointerEase = 1 - Math.exp(-dt * 2.6);
    viewer.smoothX += (viewer.pointerX - viewer.smoothX) * pointerEase;
    viewer.smoothY += (viewer.pointerY - viewer.smoothY) * pointerEase;
    viewer.scrollVelocity *= Math.exp(-dt * 2.9);

    const view = getView(routeRef.current.body, aspectRef.current);
    s.basePos.set(view.cam[0], view.cam[1] + Math.sin(time * 0.11) * 0.16, view.cam[2]);
    s.baseTarget.set(view.target[0], view.target[1], view.target[2]);

    if (state.t < 1) {
      state.t = Math.min(1, state.t + travelDt / TRAVEL_SECONDS);
      const eased = easeInOutCubic(state.t);
      const hop = Math.sin(Math.PI * eased);

      state.camPos.lerpVectors(state.fromPos, state.toPos, eased);
      state.camPos.y += hop * 7.5;
      state.camPos.x += hop * 2.6 * state.arcDir;
      state.camPos.z += hop * 3.0;
      state.camTarget.lerpVectors(state.fromTarget, state.toTarget, eased);

      state.fov = THREE.MathUtils.lerp(state.fromFov, state.toFov, eased) + Math.sin(Math.PI * state.t) * 21;
      viewer.warp = Math.sin(Math.PI * state.t);
      viewer.traveling = state.t < 1;

      if (state.t >= 1) {
        state.camPos.copy(state.toPos);
        state.camTarget.copy(state.toTarget);
        state.fov = state.toFov;
        viewer.warp = 0;
        viewer.traveling = false;
      }
    } else {
      // Parked: free-look + gentle scroll dolly, smoothed with frame-rate independent damping.
      const ease = 1 - Math.exp(-dt * 2.5);
      const scroll = viewer.scrollProgress;

      s.desiredPos.copy(s.basePos);
      s.desiredPos.x += viewer.smoothX * 0.9 + Math.sin(time * 0.07) * 0.28;
      s.desiredPos.y += -viewer.smoothY * 0.6 + scroll * 1.0 + Math.sin(time * 0.19) * 0.08;
      s.desiredPos.z -= scroll * 1.7;
      state.camPos.lerp(s.desiredPos, ease);

      s.desiredTarget.copy(s.baseTarget);
      s.desiredTarget.x += viewer.smoothX * 0.45;
      s.desiredTarget.y += -viewer.smoothY * 0.32 + scroll * 0.35;
      state.camTarget.lerp(s.desiredTarget, ease);

      state.fov += (view.fov + Math.min(viewer.scrollVelocity, 1) * 1.6 - state.fov) * (1 - Math.exp(-dt * 3));
    }

    camera.position.copy(state.camPos);
    camera.lookAt(state.camTarget);

    const perspective = camera as THREE.PerspectiveCamera;
    if (Math.abs(perspective.fov - state.fov) > 0.01) {
      perspective.fov = state.fov;
      perspective.updateProjectionMatrix();
    }
  });

  return null;
}

/**
 * Glues the DOM planet name tags to the 3D bodies: every frame each label
 * anchor is projected from world space to screen pixels and written straight
 * onto the matching node (no React re-renders).
 */
function LabelTracker() {
  const { camera, size } = useThree();
  const projected = useMemo(() => new THREE.Vector3(), []);
  const anchor = useMemo<Vec3>(() => [0, 0, 0], []);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;

    if (labelEls.size > 0) {
      for (const stop of HOME_STOPS) {
        const element = labelEls.get(stop.route);
        if (!element) continue;
        stopPosition(stop, t, anchor);
        projected.set(anchor[0], anchor[1] - stop.labelGap, anchor[2]).project(camera);
        const visible = projected.z > -1 && projected.z < 1;
        const x = (projected.x * 0.5 + 0.5) * size.width;
        const y = (-projected.y * 0.5 + 0.5) * size.height;
        element.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
        element.style.visibility = visible ? "visible" : "hidden";
      }
    }

    // Keep the scanner reticle glued to whichever planet is selected.
    const reticle = reticleRef.el;
    if (reticle) {
      const scanner = getScanner();
      const stop = scanner.open ? HOME_STOPS.find((item) => item.route === scanner.route) : undefined;
      if (stop) {
        stopPosition(stop, t, anchor);
        projected.set(anchor[0], anchor[1], anchor[2]).project(camera);
        const visible = projected.z > -1 && projected.z < 1;
        const x = (projected.x * 0.5 + 0.5) * size.width;
        const y = (-projected.y * 0.5 + 0.5) * size.height;
        reticle.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%)`;
        reticle.style.visibility = visible ? "visible" : "hidden";
      } else {
        reticle.style.visibility = "hidden";
      }
    }
  });

  return null;
}

/** Projects the orbiting project moons onto their DOM click targets. */
function MoonTracker() {
  const { camera, size } = useThree();
  const projected = useMemo(() => new THREE.Vector3(), []);

  useFrame(() => {
    if (moonDomRefs.size === 0) return;
    const scrolled = typeof window !== "undefined" && window.scrollY > 80;
    const list = [...projects];
    for (const project of list) {
      const element = moonDomRefs.get(project.slug);
      if (!element) continue;
      const node = moonRefs.get(project.slug);
      if (!node) continue;
      node.getWorldPosition(projected);
      projected.project(camera);
      const visible = !scrolled && projected.z > -1 && projected.z < 1;
      const x = (projected.x * 0.5 + 0.5) * size.width;
      const y = (-projected.y * 0.5 + 0.5) * size.height;
      element.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%)`;
      element.style.visibility = visible ? "visible" : "hidden";
    }
  });

  return null;
}

/**
 * One invisible, generously sized click target that follows a planet on the
 * home orbital map. Clicking the body flies to its route; hovering highlights
 * its name tag (and vice versa).
 */
function Hotspot({ stop, onOpen }: { stop: HomeStop; onOpen: (to: string) => void }) {
  const ref = useRef<THREE.Mesh>(null);
  const scratch = useMemo<Vec3>(() => [0, 0, 0], []);
  const initial = stopPosition(stop, 0);

  useFrame(({ clock }) => {
    const position = stopPosition(stop, clock.elapsedTime, scratch);
    ref.current?.position.set(position[0], position[1], position[2]);
  });

  return (
    <mesh
      ref={ref}
      position={initial}
      onClick={(event) => {
        event.stopPropagation();
        document.body.style.cursor = "";
        onOpen(stop.route);
      }}
      onPointerOver={(event) => {
        event.stopPropagation();
        document.body.style.cursor = "pointer";
        setLabelHighlight(stop.route);
        if (getScanner().open) setScanRoute(stop.route);
      }}
      onPointerOut={(event) => {
        event.stopPropagation();
        document.body.style.cursor = "";
        setLabelHighlight(null);
      }}
    >
      <sphereGeometry args={[stop.hotspot, 12, 8]} />
      <meshBasicMaterial transparent opacity={0} depthWrite={false} colorWrite={false} />
    </mesh>
  );
}

function SystemHotspots({ onOpen }: { onOpen: (to: string) => void }) {
  useEffect(
    () => () => {
      document.body.style.cursor = "";
      setLabelHighlight(null);
    },
    [],
  );

  return (
    <>
      {HOME_STOPS.map((stop) =>
        stop.hotspot > 0 ? <Hotspot key={stop.body} stop={stop} onOpen={onOpen} /> : null,
      )}
    </>
  );
}

export function GalaxyScene({
  pathname,
  onOpen,
}: {
  pathname: string;
  onOpen: (to: string) => void;
}) {
  const { slug } = useMemo(() => routeToBody(pathname), [pathname]);
  const home = isHomePath(pathname);
  // The home overview camera (also used behind /terminal and the 404 page)
  // shows the simplified orbital map; section routes show the full bodies.
  const overview = routeToBody(pathname).body === "home";

  return (
    <>
      <ambientLight intensity={0.5} color="#b8c4ff" />
      <directionalLight position={[7, 9, 6]} intensity={1.9} color="#fff0fb" />
      <directionalLight position={[-9, -5, -7]} intensity={0.7} color="#48e8ff" />

      <Starfield />
      <CameraRig pathname={pathname} />

      {overview ? (
        <OverviewSystem />
      ) : (
        <>
          <HomeBody />
          <AboutBody />
          <ProjectsBody activeSlug={slug} />
          <SkillsBody />
          <ExperienceBody />
          <ContactBody />
        </>
      )}

      {home ? <SystemHotspots onOpen={onOpen} /> : null}
      {overview ? null : <Astronaut />}
      <LabelTracker />
      <MoonTracker />
    </>
  );
}
