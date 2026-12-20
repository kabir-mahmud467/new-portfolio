/** Shared, dependency-free camera/body layout for the galaxy. */

export type Vec3 = [number, number, number];
export type BodyKey = "home" | "about" | "projects" | "skills" | "experience" | "contact";

/**
 * Portrait visitors get a tighter version of the orbital map so the whole
 * system still fills the phone screen. Decided once at module evaluation (the
 * 3D code only ever runs on the client).
 */
export const IS_NARROW_LAYOUT =
  typeof window !== "undefined" && window.innerWidth / Math.max(1, window.innerHeight) < 0.9;

const DEG = Math.PI / 180;

/** Sun and planet sizes used by the clean home orbital map. */
export const OVERVIEW_SUN_RADIUS = 2.7;
const OVERVIEW_PLANET_RADIUS = IS_NARROW_LAYOUT ? 2.2 : 2.4;

type OrbitSpec = {
  body: BodyKey;
  route: string;
  /** Orbit radius in world units (0 = the sun at the centre). */
  radius: number;
  /** Base angle from the +x axis, counter-clockwise. */
  angleDeg: number;
  /** Slow pendulum drift around the base angle, in degrees. */
  swingDeg: number;
  speed: number;
  phase: number;
};

/**
 * Desktop composition: two planets in the upper quadrants, two in the lower
 * quadrants and one at the bottom centre, each on its own evenly spaced orbit
 * ring (7, 9.5, 12, 14.5, 17). Angles avoid the top-centre strip under the
 * header so nothing ever hides behind it.
 */
const WIDE_ORBITS: OrbitSpec[] = [
  { body: "home", route: "/", radius: 0, angleDeg: 0, swingDeg: 0, speed: 0, phase: 0 },
  { body: "about", route: "/about", radius: 9.5, angleDeg: 148, swingDeg: 5.5, speed: 0.12, phase: 0.4 },
  { body: "projects", route: "/projects", radius: 14.5, angleDeg: 38, swingDeg: 3.4, speed: 0.075, phase: 1.9 },
  { body: "skills", route: "/skills", radius: 7, angleDeg: 212, swingDeg: 6.5, speed: 0.16, phase: 3.1 },
  { body: "experience", route: "/experience", radius: 12, angleDeg: 270, swingDeg: 4.2, speed: 0.095, phase: 4.4 },
  { body: "contact", route: "/contact", radius: 17, angleDeg: 322, swingDeg: 3.1, speed: 0.065, phase: 5.2 },
];

/**
 * Portrait composition: the same idea compressed onto a phone screen, with
 * slightly wider gaps between the inner planets so the name tags never sit on
 * top of a neighbouring planet.
 */
const NARROW_ORBITS: OrbitSpec[] = [
  { body: "home", route: "/", radius: 0, angleDeg: 0, swingDeg: 0, speed: 0, phase: 0 },
  { body: "about", route: "/about", radius: 8.2, angleDeg: 150, swingDeg: 5.5, speed: 0.12, phase: 0.4 },
  { body: "projects", route: "/projects", radius: 11.5, angleDeg: 38, swingDeg: 3.2, speed: 0.075, phase: 1.9 },
  { body: "skills", route: "/skills", radius: 6.2, angleDeg: 200, swingDeg: 6, speed: 0.16, phase: 3.1 },
  { body: "experience", route: "/experience", radius: 8.6, angleDeg: 270, swingDeg: 4.2, speed: 0.095, phase: 4.4 },
  { body: "contact", route: "/contact", radius: 11, angleDeg: 325, swingDeg: 3.1, speed: 0.065, phase: 5.2 },
];

const ORBITS: OrbitSpec[] = IS_NARROW_LAYOUT ? NARROW_ORBITS : WIDE_ORBITS;

/** Orbit rings drawn behind the planets, one per planet. */
export const OVERVIEW_RINGS: number[] = ORBITS.filter((orbit) => orbit.radius > 0).map((orbit) => orbit.radius);

export type HomeStop = {
  body: BodyKey;
  route: string;
  radius: number;
  angle: number;
  swing: number;
  speed: number;
  phase: number;
  /** World radius of the body in the overview (for label spacing + hit areas). */
  size: number;
  /** Invisible click-target radius around the body. */
  hotspot: number;
  /** How far below the body centre the name tag starts, in world units. */
  labelGap: number;
};

export const HOME_STOPS: HomeStop[] = ORBITS.map((orbit) => {
  const isSun = orbit.radius === 0;
  const radius = orbit.radius;
  const size = isSun ? OVERVIEW_SUN_RADIUS : OVERVIEW_PLANET_RADIUS;
  return {
    body: orbit.body,
    route: orbit.route,
    radius,
    angle: orbit.angleDeg * DEG,
    swing: orbit.swingDeg * DEG,
    speed: orbit.speed,
    phase: orbit.phase,
    size,
    hotspot: isSun ? 0 : size + 1.4,
    labelGap: size + 1.15,
  };
});

/**
 * Where a body sits on the home map at a given time. The drift is a slow
 * pendulum around the base angle so labels and click targets never collide
 * with the header or each other. Writes into `out` to avoid allocations in
 * the render loop.
 */
export function stopPosition(stop: HomeStop, time: number, out: Vec3 = [0, 0, 0]): Vec3 {
  if (stop.radius === 0) {
    out[0] = 0;
    out[1] = 0;
    out[2] = 0;
    return out;
  }
  const angle = stop.angle + stop.swing * Math.sin(time * stop.speed + stop.phase);
  out[0] = Math.cos(angle) * stop.radius;
  out[1] = Math.sin(angle) * stop.radius;
  out[2] = 0;
  return out;
}

function baseCenter(stop: HomeStop): Vec3 {
  if (stop.radius === 0) return [0, 0, 0];
  return [Math.cos(stop.angle) * stop.radius, Math.sin(stop.angle) * stop.radius, 0];
}

/**
 * Where each detailed body lives in world space (at its base orbit angle).
 * The camera genuinely flies between these positions during route changes.
 */
export const BODY_POS: Record<BodyKey, Vec3> = {
  home: [0, 0, 0],
  about: baseCenter(HOME_STOPS[1]),
  projects: baseCenter(HOME_STOPS[2]),
  skills: baseCenter(HOME_STOPS[3]),
  experience: baseCenter(HOME_STOPS[4]),
  contact: baseCenter(HOME_STOPS[5]),
};

export function routeToBody(pathname: string): { body: BodyKey; slug?: string } {
  const clean = pathname.replace(/\/+$/, "") || "/";
  if (clean === "/about") return { body: "about" };
  if (clean === "/skills") return { body: "skills" };
  if (clean === "/experience") return { body: "experience" };
  if (clean === "/contact") return { body: "contact" };
  if (clean === "/projects") return { body: "projects" };
  if (clean.startsWith("/projects/")) {
    return { body: "projects", slug: decodeURIComponent(clean.slice("/projects/".length)) };
  }
  return { body: "home" };
}

/** True only for the galaxy overview itself. */
export function isHomePath(pathname: string): boolean {
  return (pathname.replace(/\/+$/, "") || "/") === "/";
}

type ViewSpec = {
  /** Camera position relative to the body's world position. */
  cam: Vec3;
  /** Look target relative to the body's world position. */
  target: Vec3;
  /** Portrait / narrow screens: pull back and centre the body. */
  narrowCam: Vec3;
  narrowTarget: Vec3;
};

const VIEWS: Record<BodyKey, ViewSpec> = {
  // Home is the orbital map: the camera looks straight at the sun's plane so
  // the orbit rings read as clean circles. The target sits a little high so
  // the map clears the header and the bottom labels aren't clipped.
  home: {
    cam: [0, 2.0, 46.5],
    target: [0, 1.5, 0],
    narrowCam: [0, 0.6, 56],
    narrowTarget: [0, 2.2, 0],
  },
  about: {
    cam: [-4.1, 1.1, 11.8],
    target: [-1.7, 0.1, 0],
    narrowCam: [-0.6, 1.2, 15.5],
    narrowTarget: [0, -2.2, 0],
  },
  projects: {
    cam: [-7.4, 4.4, 18.5],
    target: [-1.6, 0.2, 0],
    narrowCam: [-1.2, 4.0, 26],
    narrowTarget: [0, -3.4, 0],
  },
  skills: {
    cam: [-4.6, 2.2, 13.8],
    target: [-1.5, 0.2, 0],
    narrowCam: [-0.6, 2.6, 18.5],
    narrowTarget: [0, -1.9, 0],
  },
  experience: {
    cam: [-4.6, 1.8, 14.2],
    target: [-1.6, 0.3, 0],
    narrowCam: [-0.6, 2.0, 19],
    narrowTarget: [0, -1.9, 0],
  },
  contact: {
    cam: [-4.5, 1.0, 13.2],
    target: [-1.7, 0.3, 0],
    narrowCam: [-0.6, 1.4, 17.5],
    narrowTarget: [0, -1.8, 0],
  },
};

/** Half-width (world units) of the narrow orbital map, including name tags. */
const NARROW_MAP_HALF_WIDTH = 12.1;

export function getView(body: BodyKey, aspect: number) {
  const spec = VIEWS[body];
  const base = BODY_POS[body];
  const narrow = IS_NARROW_LAYOUT;
  const cam = narrow ? spec.narrowCam : spec.cam;
  const target = narrow ? spec.narrowTarget : spec.target;
  const fov = narrow ? (body === "home" ? 50 : 55) : 48;

  let camZ = cam[2];
  if (body === "home" && narrow) {
    // Pull the portrait camera back just enough that the widest label fits.
    const halfTan = Math.tan((fov * Math.PI) / 360);
    camZ = Math.max(camZ, NARROW_MAP_HALF_WIDTH / (halfTan * Math.max(0.3, aspect)));
  }

  return {
    cam: [base[0] + cam[0], base[1] + cam[1], base[2] + camZ] as Vec3,
    target: [base[0] + target[0], base[1] + target[1], base[2] + target[2]] as Vec3,
    fov,
  };
}
