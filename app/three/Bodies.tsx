import { useEffect, useLayoutEffect, useMemo, useRef, useSyncExternalStore } from "react";
import { getMoonHover, moonRefs, subscribeMoonHover } from "./moonLabels";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { projects } from "~/data/content";
import { getGlowTexture, makeBandsTexture } from "./textures";
import {
  BODY_POS,
  HOME_STOPS,
  OVERVIEW_RINGS,
  OVERVIEW_SUN_RADIUS,
  stopPosition,
  type HomeStop,
  type Vec3,
} from "./views";

/* ── Shared helpers ──────────────────────────────────────────────────────── */

function Glow({
  position = [0, 0, 0],
  color,
  scale,
  opacity = 0.8,
}: {
  position?: [number, number, number];
  color: string;
  scale: number;
  opacity?: number;
}) {
  const texture = useMemo(getGlowTexture, []);
  return (
    <sprite position={position} scale={[scale, scale, 1]} renderOrder={1}>
      <spriteMaterial
        map={texture}
        color={color}
        transparent
        opacity={opacity}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </sprite>
  );
}

function seeded(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* ── Home: the star + orbital station rings ─────────────────────────────── */

export function HomeBody() {
  const starRef = useRef<THREE.Mesh>(null);
  const haloRef = useRef<THREE.Mesh>(null);
  const ringA = useRef<THREE.Mesh>(null);
  const ringB = useRef<THREE.Mesh>(null);
  const lightRef = useRef<THREE.PointLight>(null);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    const pulse = 1 + Math.sin(t * 1.25) * 0.028 + Math.sin(t * 3.1) * 0.008;
    starRef.current?.scale.setScalar(pulse);
    haloRef.current?.scale.setScalar(1 + Math.sin(t * 1.25 + 0.5) * 0.02);
    if (lightRef.current) lightRef.current.intensity = 150 + Math.sin(t * 1.25) * 22;
    if (ringA.current) ringA.current.rotation.z = t * 0.08;
    if (ringB.current) ringB.current.rotation.z = -t * 0.055;
  });

  return (
    <group position={BODY_POS.home}>
      <pointLight ref={lightRef} position={[0, 0, 0]} intensity={150} distance={48} decay={2} color="#ffcf8a" />

      <Glow color="#ff8a3d" scale={15} opacity={0.8} />
      <Glow color="#ff2d95" scale={27} opacity={0.26} />

      <mesh ref={starRef}>
        <sphereGeometry args={[1.9, 48, 32]} />
        <meshBasicMaterial color="#ffb23e" toneMapped={false} />
      </mesh>
      {/* hotter inner region, offset toward the viewer for a sense of volume */}
      <mesh position={[-0.22, 0.2, 0.6]} scale={0.84}>
        <sphereGeometry args={[1.9, 32, 24]} />
        <meshBasicMaterial
          color="#ffe7a6"
          toneMapped={false}
          transparent
          opacity={0.62}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
      <mesh ref={haloRef} scale={1.06}>
        <sphereGeometry args={[1.9, 48, 32]} />
        <meshBasicMaterial
          color="#ff5a2d"
          toneMapped={false}
          transparent
          opacity={0.5}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      <mesh ref={ringA} rotation={[1.15, 0.15, 0.25]}>
        <torusGeometry args={[4.9, 0.035, 8, 180]} />
        <meshBasicMaterial color="#28f0ff" transparent opacity={0.72} />
      </mesh>
      <mesh ref={ringB} rotation={[-1.02, 0.5, 0.1]}>
        <torusGeometry args={[5.9, 0.026, 8, 180]} />
        <meshBasicMaterial color="#ff2d95" transparent opacity={0.55} />
      </mesh>
      {/* Station lights riding the inner ring */}
      {[0, 1, 2, 3].map((index) => {
        const angle = (index / 4) * Math.PI * 2 + 0.4;
        return (
          <group key={index} position={[Math.cos(angle) * 4.9, Math.sin(angle) * 4.9, 0]} rotation={[1.15, 0.15, 0.25]}>
            <mesh>
              <sphereGeometry args={[0.085, 12, 10]} />
              <meshBasicMaterial color={index % 2 === 0 ? "#28f0ff" : "#ff8fc7"} />
            </mesh>
            <Glow color={index % 2 === 0 ? "#28f0ff" : "#ff2d95"} scale={0.9} opacity={0.8} />
          </group>
        );
      })}
    </group>
  );
}

/* ── About: banded terrestrial planet + a small moon ────────────────────── */

export function AboutBody() {
  const planetRef = useRef<THREE.Mesh>(null);
  const moonOrbitRef = useRef<THREE.Group>(null);
  const texture = useMemo(
    () => makeBandsTexture({ base: "#b23a6b", light: "#ff9a7a", dark: "#3c1446", stripes: 8, seed: 4, storm: true }),
    [],
  );

  useFrame(({ clock }, delta) => {
    const t = clock.elapsedTime;
    if (planetRef.current) planetRef.current.rotation.y += delta * 0.07;
    if (moonOrbitRef.current) moonOrbitRef.current.rotation.y = t * 0.24;
  });

  return (
    <group position={BODY_POS.about}>
      <Glow color="#ff3d8b" scale={11.5} opacity={0.32} />

      <mesh ref={planetRef} rotation={[0.22, 0.6, 0.16]}>
        <sphereGeometry args={[2.5, 64, 40]} />
        <meshStandardMaterial
          map={texture}
          roughness={0.86}
          metalness={0.05}
          emissive="#4a1030"
          emissiveIntensity={0.38}
        />
      </mesh>
      {/* Atmosphere rim */}
      <mesh scale={1.045}>
        <sphereGeometry args={[2.5, 48, 32]} />
        <meshBasicMaterial
          color="#ff5fa8"
          transparent
          opacity={0.13}
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      <group ref={moonOrbitRef} rotation={[0.32, 0, 0.12]}>
        <group position={[4.4, 0, 0]}>
          <mesh>
            <sphereGeometry args={[0.3, 20, 16]} />
            <meshStandardMaterial color="#cfd8ff" roughness={0.8} emissive="#5d6bff" emissiveIntensity={0.35} />
          </mesh>
          <Glow color="#7d8cff" scale={1.7} opacity={0.55} />
        </group>
      </group>
    </group>
  );
}

/* ── Projects: gas giant with one moon per project ──────────────────────── */

function Moon({
  index,
  active,
}: {
  index: number;
  active: boolean;
}) {
  const project = projects[index];
  const ref = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  const hovered = useSyncExternalStore(subscribeMoonHover, getMoonHover, getMoonHover) === project.slug;

  useEffect(() => {
    const node = ref.current;
    if (node) moonRefs.set(project.slug, node);
    return () => {
      moonRefs.delete(project.slug);
    };
  }, [project.slug]);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    const group = ref.current;
    if (!group) return;
    const angle = t * project.moon.speed * 0.4 + index * 1.05;
    const radius = project.moon.orbit * 1.62;
    group.position.set(
      Math.cos(angle) * radius,
      Math.sin(angle * 2 + index * 1.3) * 0.28,
      Math.sin(angle) * radius,
    );
    const targetScale = active ? 1.28 + Math.sin(t * 3.2) * 0.07 : hovered ? 1.22 : 1;
    group.scale.setScalar(THREE.MathUtils.lerp(group.scale.x, targetScale, 0.08));
    if (meshRef.current) meshRef.current.rotation.y = t * 0.35 + index;
  });

  const lit = active || hovered;

  return (
    <group ref={ref}>
      <mesh ref={meshRef}>
        <sphereGeometry args={[project.moon.radius * 1.9, 28, 20]} />
        <meshStandardMaterial
          color={project.moon.color}
          roughness={0.7}
          metalness={0.12}
          emissive={project.moon.glow}
          emissiveIntensity={lit ? 1.05 : 0.32}
        />
      </mesh>
      <Glow color={project.moon.glow} scale={lit ? 5.4 : 2.9} opacity={lit ? 0.85 : 0.42} />
      {lit ? (
        <mesh rotation={[Math.PI / 2, 0, 0]} renderOrder={2}>
          <torusGeometry args={[project.moon.radius * 3.6, 0.035, 6, 64]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.9} />
        </mesh>
      ) : null}
    </group>
  );
}

export function ProjectsBody({ activeSlug }: { activeSlug?: string }) {
  const giantRef = useRef<THREE.Mesh>(null);
  const texture = useMemo(
    () =>
      makeBandsTexture({
        base: "#2a4bd0",
        light: "#9af2ff",
        dark: "#190d4d",
        stripes: 15,
        seed: 21,
        storm: true,
      }),
    [],
  );
  const TILT: [number, number, number] = [Math.PI / 2 - 0.38, 0, 0.16];

  useFrame(({ clock }, delta) => {
    if (giantRef.current) giantRef.current.rotation.y += delta * 0.045 + Math.sin(clock.elapsedTime * 0.2) * 0.0002;
  });

  return (
    <group position={BODY_POS.projects}>
      <Glow color="#3d6bff" scale={18} opacity={0.3} />

      <mesh ref={giantRef} rotation={[0.16, 0.4, 0.2]}>
        <sphereGeometry args={[3.6, 72, 48]} />
        <meshStandardMaterial
          map={texture}
          roughness={0.62}
          metalness={0.08}
          emissive="#16246e"
          emissiveIntensity={0.42}
        />
      </mesh>
      <mesh scale={1.035} rotation={[0.16, 0.4, 0.2]}>
        <sphereGeometry args={[3.6, 48, 32]} />
        <meshBasicMaterial
          color="#5f8cff"
          transparent
          opacity={0.12}
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      {/* Rings: layered translucent bands */}
      <group rotation={TILT}>
        <mesh renderOrder={1}>
          <ringGeometry args={[4.65, 5.35, 160]} />
          <meshBasicMaterial
            color="#7fe9ff"
            transparent
            opacity={0.24}
            side={THREE.DoubleSide}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
        <mesh renderOrder={1}>
          <ringGeometry args={[5.55, 6.15, 160]} />
          <meshBasicMaterial
            color="#ffffff"
            transparent
            opacity={0.14}
            side={THREE.DoubleSide}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
        <mesh renderOrder={1}>
          <ringGeometry args={[6.35, 7.2, 160]} />
          <meshBasicMaterial
            color="#ff5aa8"
            transparent
            opacity={0.2}
            side={THREE.DoubleSide}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
        <mesh renderOrder={1}>
          <ringGeometry args={[7.45, 7.62, 160]} />
          <meshBasicMaterial
            color="#ffd18c"
            transparent
            opacity={0.22}
            side={THREE.DoubleSide}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      </group>

      {/* Moons orbit in a slightly wider, tilted plane than the rings */}
      <group rotation={[Math.PI / 2 - 0.32, 0, 0.1]}>
        {projects.map((project, index) => (
          <Moon key={project.slug} index={index} active={project.slug === activeSlug} />
        ))}
      </group>
    </group>
  );
}

/* ── Skills: asteroid belt with glowing skill crystals ──────────────────── */

const CRYSTALS: Array<{ color: string; angle: number; radius: number; y: number; size: number }> = [
  { color: "#28f0ff", angle: 0.3, radius: 4.6, y: 0.25, size: 0.42 },
  { color: "#ff2d95", angle: 1.4, radius: 5.2, y: -0.2, size: 0.36 },
  { color: "#ffb347", angle: 2.5, radius: 4.3, y: 0.35, size: 0.34 },
  { color: "#8b5cf6", angle: 3.5, radius: 5.5, y: -0.15, size: 0.44 },
  { color: "#3ef2a5", angle: 4.6, radius: 4.8, y: 0.2, size: 0.32 },
  { color: "#ff6a5c", angle: 5.7, radius: 5.0, y: -0.3, size: 0.38 },
];

function Crystal({
  color,
  position,
  size,
  speed,
}: {
  color: string;
  position: [number, number, number];
  size: number;
  speed: number;
}) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (!ref.current) return;
    ref.current.rotation.x = t * speed * 0.5;
    ref.current.rotation.y = t * speed;
    ref.current.scale.setScalar(1 + Math.sin(t * 1.6 + position[0]) * 0.08);
  });
  return (
    <group position={position}>
      <mesh ref={ref}>
        <icosahedronGeometry args={[size, 0]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={1.35}
          roughness={0.25}
          metalness={0.2}
          flatShading
        />
      </mesh>
      <Glow color={color} scale={size * 7.5} opacity={0.55} />
    </group>
  );
}

export function SkillsBody() {
  const beltRef = useRef<THREE.Group>(null);
  const rocksRef = useRef<THREE.InstancedMesh>(null);
  const ROCK_COUNT = 120;

  const matrices = useMemo(() => {
    const random = seeded(1337);
    const dummy = new THREE.Object3D();
    const result: THREE.Matrix4[] = [];
    for (let i = 0; i < ROCK_COUNT; i += 1) {
      const angle = random() * Math.PI * 2;
      const radius = 3.7 + random() * 2.9;
      dummy.position.set(Math.cos(angle) * radius, (random() - 0.5) * 0.9, Math.sin(angle) * radius);
      dummy.rotation.set(random() * Math.PI, random() * Math.PI, random() * Math.PI);
      const scale = 0.45 + random() * 1.15;
      dummy.scale.setScalar(scale);
      dummy.updateMatrix();
      result.push(dummy.matrix.clone());
    }
    return result;
  }, []);

  useLayoutEffect(() => {
    const mesh = rocksRef.current;
    if (!mesh) return;
    matrices.forEach((matrix, index) => mesh.setMatrixAt(index, matrix));
    mesh.instanceMatrix.needsUpdate = true;
  }, [matrices]);

  useFrame(({ clock }, delta) => {
    if (beltRef.current) {
      beltRef.current.rotation.y += delta * 0.05;
      beltRef.current.rotation.x = 0.42 + Math.sin(clock.elapsedTime * 0.2) * 0.02;
    }
  });

  return (
    <group position={BODY_POS.skills}>
      <Glow color="#7c5cff" scale={17} opacity={0.24} />
      <Glow color="#28f0ff" scale={11} opacity={0.14} />
      <group ref={beltRef} rotation={[0.42, 0, 0.16]}>
        <instancedMesh ref={rocksRef} args={[undefined, undefined, ROCK_COUNT]}>
          <icosahedronGeometry args={[0.22, 0]} />
          <meshStandardMaterial
            color="#7f8bd8"
            roughness={0.9}
            metalness={0.1}
            emissive="#2a2f6b"
            emissiveIntensity={0.55}
            flatShading
          />
        </instancedMesh>
        {CRYSTALS.map((crystal, index) => (
          <Crystal
            key={index}
            color={crystal.color}
            size={crystal.size}
            speed={0.6 + index * 0.12}
            position={[
              Math.cos(crystal.angle) * crystal.radius,
              crystal.y,
              Math.sin(crystal.angle) * crystal.radius,
            ]}
          />
        ))}
      </group>
    </group>
  );
}

/* ── Experience: comet with a light trail and orbital rings ─────────────── */

export function ExperienceBody() {
  const cometRef = useRef<THREE.Group>(null);
  const ringsRef = useRef<THREE.Group>(null);
  const dotsRef = useRef<Array<THREE.Group | null>>([]);

  const trailGeometry = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(-1.1, 0.42, 0.4),
      new THREE.Vector3(-2.4, 0.95, 0.85),
      new THREE.Vector3(-3.9, 1.5, 1.35),
      new THREE.Vector3(-5.6, 2.1, 1.9),
      new THREE.Vector3(-7.4, 2.8, 2.5),
    ]);
    const points = curve.getPoints(90);
    const positions = new Float32Array(points.length * 3);
    const colors = new Float32Array(points.length * 3);
    const from = new THREE.Color("#b9f7ff");
    const to = new THREE.Color("#ff2d95");
    const color = new THREE.Color();
    points.forEach((point, index) => {
      positions[index * 3] = point.x;
      positions[index * 3 + 1] = point.y;
      positions[index * 3 + 2] = point.z;
      const t = index / (points.length - 1);
      color.copy(from).lerp(to, t).multiplyScalar(1 - t * 0.85);
      colors[index * 3] = color.r;
      colors[index * 3 + 1] = color.g;
      colors[index * 3 + 2] = color.b;
    });
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    return geometry;
  }, []);

  useFrame(({ clock }, delta) => {
    const t = clock.elapsedTime;
    if (cometRef.current) {
      cometRef.current.position.set(0.5 + Math.sin(t * 0.5) * 0.25, 0.3 + Math.sin(t * 0.8) * 0.16, 0.2);
    }
    if (ringsRef.current) ringsRef.current.rotation.y += delta * 0.06;
    dotsRef.current.forEach((dot, index) => {
      if (dot) dot.rotation.z = t * (0.35 + index * 0.09) + index * 1.6;
    });
  });

  return (
    <group position={BODY_POS.experience}>
      <Glow color="#28f0ff" scale={11} opacity={0.22} />

      <group ref={ringsRef}>
        <group rotation={[1.15, 0.15, 0.2]}>
          <mesh>
            <torusGeometry args={[4.9, 0.028, 8, 180]} />
            <meshBasicMaterial color="#28f0ff" transparent opacity={0.72} />
          </mesh>
          {[0, 1, 2, 3, 4].map((index) => (
            <group
              key={index}
              ref={(element) => {
                dotsRef.current[index] = element;
              }}
            >
              <mesh position={[4.9, 0, 0]}>
                <sphereGeometry args={[0.1, 12, 10]} />
                <meshBasicMaterial color={index % 2 === 0 ? "#28f0ff" : "#ffb347"} />
              </mesh>
              <Glow position={[4.9, 0, 0]} color={index % 2 === 0 ? "#28f0ff" : "#ffb347"} scale={0.95} opacity={0.85} />
            </group>
          ))}
        </group>
        <group rotation={[-1.05, 0.4, -0.3]}>
          <mesh>
            <torusGeometry args={[4.1, 0.022, 8, 180]} />
            <meshBasicMaterial color="#ff2d95" transparent opacity={0.55} />
          </mesh>
        </group>
        <group rotation={[0.5, 0.9, 1.1]}>
          <mesh>
            <torusGeometry args={[5.7, 0.018, 8, 180]} />
            <meshBasicMaterial color="#ffb347" transparent opacity={0.4} />
          </mesh>
        </group>
      </group>

      <group ref={cometRef} position={[0.5, 0.3, 0.2]}>
        <mesh>
          <sphereGeometry args={[0.42, 24, 18]} />
          <meshBasicMaterial color="#e6fdff" />
        </mesh>
        <Glow color="#28f0ff" scale={4.8} opacity={0.9} />
        <Glow color="#ff2d95" scale={2.3} opacity={0.5} />
        <points geometry={trailGeometry}>
          <pointsMaterial
            size={0.36}
            vertexColors
            transparent
            opacity={0.9}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
            sizeAttenuation
          />
        </points>
      </group>
    </group>
  );
}

/* ── Contact: relay outpost with dish, beacon and signal pulses ─────────── */

export function ContactBody() {
  const dishRef = useRef<THREE.Group>(null);
  const beaconRef = useRef<THREE.Mesh>(null);
  const pulseRefs = useRef<Array<THREE.Mesh | null>>([]);

  useFrame(({ clock }, delta) => {
    const t = clock.elapsedTime;
    if (dishRef.current) dishRef.current.rotation.y = -0.45 + Math.sin(t * 0.4) * 0.28;
    if (beaconRef.current) beaconRef.current.scale.setScalar(1 + Math.sin(t * 3.4) * 0.25);
    pulseRefs.current.forEach((ring, index) => {
      if (!ring) return;
      const phase = (t * 0.24 + index / 3) % 1;
      const scale = 1.5 + phase * 5.8;
      ring.scale.setScalar(scale);
      const material = ring.material as THREE.MeshBasicMaterial;
      material.opacity = (1 - phase) * 0.5;
    });
    void delta;
  });

  return (
    <group position={BODY_POS.contact}>
      <Glow color="#28f0ff" scale={8.5} opacity={0.28} />
      <Glow color="#ff2d95" scale={4.2} opacity={0.22} />

      {/* Expanding signal rings */}
      <group position={[0, 0.2, 0]}>
        {[0, 1, 2].map((index) => (
          <mesh
            key={index}
            ref={(element) => {
              pulseRefs.current[index] = element;
            }}
            renderOrder={1}
          >
            <ringGeometry args={[1, 1.045, 72]} />
            <meshBasicMaterial
              color={index === 1 ? "#ff5aa8" : "#28f0ff"}
              transparent
              opacity={0.4}
              side={THREE.DoubleSide}
              depthWrite={false}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
        ))}
      </group>

      {/* Core station */}
      <mesh>
        <icosahedronGeometry args={[0.9, 1]} />
        <meshStandardMaterial
          color="#1c2752"
          roughness={0.35}
          metalness={0.7}
          emissive="#1a3d8f"
          emissiveIntensity={0.5}
          flatShading
        />
      </mesh>
      <mesh scale={1.025}>
        <icosahedronGeometry args={[0.9, 1]} />
        <meshBasicMaterial color="#28f0ff" wireframe transparent opacity={0.45} />
      </mesh>

      {/* Rotating dish assembly */}
      <group ref={dishRef} position={[0.2, 0.7, 0]}>
        <mesh position={[0.42, 0.78, 0]} rotation={[0, 0, -0.45]}>
          <cylinderGeometry args={[0.06, 0.09, 1.0, 10]} />
          <meshStandardMaterial color="#8994c9" roughness={0.4} metalness={0.7} />
        </mesh>
        <mesh position={[0.58, 1.28, 0]} rotation={[-0.35, 0, -0.52]} scale={[1, 0.8, 1]}>
          <sphereGeometry args={[1.05, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2.4]} />
          <meshStandardMaterial
            color="#cdd6ff"
            roughness={0.3}
            metalness={0.6}
            side={THREE.DoubleSide}
            emissive="#2a3a9f"
            emissiveIntensity={0.35}
          />
        </mesh>
        <mesh position={[0.92, 1.66, 0.02]}>
          <sphereGeometry args={[0.12, 16, 12]} />
          <meshBasicMaterial color="#28f0ff" />
        </mesh>
        <Glow position={[0.92, 1.66, 0.02]} color="#28f0ff" scale={1.5} opacity={0.9} />
      </group>

      {/* Antenna + beacon */}
      <mesh position={[-0.15, 2.0, -0.1]}>
        <cylinderGeometry args={[0.025, 0.04, 2.2, 8]} />
        <meshStandardMaterial color="#9aa5d6" roughness={0.4} metalness={0.7} />
      </mesh>
      <mesh ref={beaconRef} position={[-0.15, 3.16, -0.1]}>
        <sphereGeometry args={[0.13, 16, 12]} />
        <meshBasicMaterial color="#ff5aa8" />
      </mesh>
      <Glow position={[-0.15, 3.16, -0.1]} color="#ff2d95" scale={1.7} opacity={0.85} />
    </group>
  );
}

/* ── Home overview: clean orbital map ──────────────────────────────────── */
/*
 * The home page shows one tidy sun-and-five-planets diagram instead of the
 * fully detailed bodies (no stray moons, asteroid debris or comet trails).
 * Every planet shares the same radius and sits on its own orbit ring; the
 * detailed bodies take over again as soon as you fly to a section.
 */

type OverviewBody = "about" | "projects" | "skills" | "experience" | "contact";

type OverviewStyle = {
  emissive: string;
  emissiveIntensity: number;
  glow: string;
  glowScale: number;
  spin: number;
  tilt: [number, number, number];
  ring?: boolean;
};

const OVERVIEW_STYLES: Record<OverviewBody, OverviewStyle> = {
  about: {
    emissive: "#4a1030",
    emissiveIntensity: 0.4,
    glow: "#ff5fa8",
    glowScale: 8.2,
    spin: 0.09,
    tilt: [0.22, 0.6, 0.16],
  },
  projects: {
    emissive: "#16246e",
    emissiveIntensity: 0.45,
    glow: "#5f8cff",
    glowScale: 9.2,
    spin: 0.06,
    tilt: [0.18, 0.3, 0.22],
    ring: true,
  },
  skills: {
    emissive: "#3d2bb8",
    emissiveIntensity: 0.5,
    glow: "#8b5cf6",
    glowScale: 8.6,
    spin: 0.075,
    tilt: [0.3, 0.2, -0.2],
  },
  experience: {
    emissive: "#0d4a78",
    emissiveIntensity: 0.5,
    glow: "#28f0ff",
    glowScale: 8.6,
    spin: 0.1,
    tilt: [0.24, 0.5, 0.12],
  },
  contact: {
    emissive: "#0b4b4f",
    emissiveIntensity: 0.48,
    glow: "#3ef2a5",
    glowScale: 8.2,
    spin: 0.08,
    tilt: [0.16, 0.9, -0.1],
  },
};

function OrbitRings() {
  return (
    <group>
      {OVERVIEW_RINGS.map((radius, index) => (
        <mesh key={radius} renderOrder={0}>
          <ringGeometry args={[radius - 0.03, radius + 0.03, 192]} />
          <meshBasicMaterial
            color={index % 2 === 0 ? "#93a7ff" : "#8fe6ff"}
            transparent
            opacity={0.28}
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>
      ))}
    </group>
  );
}

function OverviewSun() {
  const sunRef = useRef<THREE.Mesh>(null);
  const haloRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    const pulse = 1 + Math.sin(t * 1.1) * 0.025;
    sunRef.current?.scale.setScalar(pulse);
    haloRef.current?.scale.setScalar(1 + Math.sin(t * 1.1 + 0.5) * 0.02);
  });

  return (
    <group position={[0, 0, 0]}>
      <pointLight position={[0, 0, 4]} intensity={75} distance={46} decay={2} color="#ffd9a0" />
      <Glow color="#ff8a3d" scale={10.5} opacity={0.6} />
      <Glow color="#ff2d95" scale={17} opacity={0.2} />
      <mesh ref={sunRef}>
        <sphereGeometry args={[OVERVIEW_SUN_RADIUS, 48, 32]} />
        <meshBasicMaterial color="#ffb23e" toneMapped={false} />
      </mesh>
      <mesh position={[-0.1, 0.1, 0.9]} scale={0.76}>
        <sphereGeometry args={[OVERVIEW_SUN_RADIUS, 32, 24]} />
        <meshBasicMaterial
          color="#fff0c2"
          toneMapped={false}
          transparent
          opacity={0.5}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
      <mesh ref={haloRef} scale={1.06}>
        <sphereGeometry args={[OVERVIEW_SUN_RADIUS, 48, 32]} />
        <meshBasicMaterial
          color="#ff5a2d"
          toneMapped={false}
          transparent
          opacity={0.42}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

function OverviewPlanet({
  stop,
  texture,
  style,
}: {
  stop: HomeStop;
  texture: THREE.Texture;
  style: OverviewStyle;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  const scratch = useMemo<Vec3>(() => [0, 0, 0], []);
  const initial = stopPosition(stop, 0);
  const radius = stop.size;

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    const position = stopPosition(stop, t, scratch);
    groupRef.current?.position.set(position[0], position[1], position[2]);
    if (meshRef.current) meshRef.current.rotation.y = t * style.spin + stop.phase;
  });

  return (
    <group ref={groupRef} position={initial}>
      <Glow color={style.glow} scale={style.glowScale} opacity={0.3} />
      <mesh ref={meshRef} rotation={style.tilt}>
        <sphereGeometry args={[radius, 48, 32]} />
        <meshStandardMaterial
          map={texture}
          roughness={0.78}
          metalness={0.05}
          emissive={style.emissive}
          emissiveIntensity={style.emissiveIntensity}
        />
      </mesh>
      {style.ring ? (
        <group rotation={[1.12, 0.12, 0.24]}>
          <mesh renderOrder={1}>
            <ringGeometry args={[radius * 1.42, radius * 1.78, 128]} />
            <meshBasicMaterial
              color="#a9ecff"
              transparent
              opacity={0.42}
              side={THREE.DoubleSide}
              depthWrite={false}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
          <mesh renderOrder={1}>
            <ringGeometry args={[radius * 1.9, radius * 2.02, 128]} />
            <meshBasicMaterial
              color="#ffd18c"
              transparent
              opacity={0.36}
              side={THREE.DoubleSide}
              depthWrite={false}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
        </group>
      ) : null}
    </group>
  );
}

export function OverviewSystem() {
  const textures = useMemo(
    () => ({
      about: makeBandsTexture({ base: "#b23a6b", light: "#ffb199", dark: "#3c1446", stripes: 8, seed: 4 }),
      projects: makeBandsTexture({ base: "#2a4bd0", light: "#9af2ff", dark: "#190d4d", stripes: 12, seed: 21 }),
      skills: makeBandsTexture({ base: "#6c4df0", light: "#b7f2ff", dark: "#1a0f4a", stripes: 7, seed: 33, storm: true }),
      experience: makeBandsTexture({ base: "#1a8fc0", light: "#d9fbff", dark: "#081f4e", stripes: 9, seed: 51, storm: true }),
      contact: makeBandsTexture({ base: "#1f9d86", light: "#b8ffe8", dark: "#062f3a", stripes: 6, seed: 71 }),
    }),
    [],
  );

  return (
    <group>
      <OrbitRings />
      <OverviewSun />
      {HOME_STOPS.map((stop) => {
        if (stop.body === "home") return null;
        const body = stop.body as OverviewBody;
        return <OverviewPlanet key={body} stop={stop} texture={textures[body]} style={OVERVIEW_STYLES[body]} />;
      })}
    </group>
  );
}
