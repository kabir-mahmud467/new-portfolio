/**
 * Mutable per-frame state shared between DOM listeners and the R3F render loop.
 * Kept outside React on purpose: pointer and scroll updates must not trigger
 * component re-renders at 60fps.
 */
export const viewer = {
  /** Raw pointer, -1..1 */
  pointerX: 0,
  pointerY: 0,
  /** Smoothed pointer used by the camera */
  smoothX: 0,
  smoothY: 0,
  /** 0..1 scroll progress of the current page */
  scrollProgress: 0,
  /** 0..1.5 recent scroll energy, decays every frame */
  scrollVelocity: 0,
  /** 0..1. 0 = parked, 1 = mid-warp between bodies */
  warp: 0,
  /** True while flying between routes */
  traveling: false,
  /** True once the first route's view has been snapped into place */
  arrived: false,
  /** 0..1 smoothed walking energy, drives the astronaut */
  walk: 0.35,
};

export function bindViewer(): () => void {
  let lastScroll = window.scrollY;

  const onPointerMove = (event: PointerEvent) => {
    viewer.pointerX = (event.clientX / window.innerWidth) * 2 - 1;
    viewer.pointerY = (event.clientY / window.innerHeight) * 2 - 1;
  };
  const onDeviceOrientation = (event: DeviceOrientationEvent) => {
    if (typeof event.gamma !== "number" || typeof event.beta !== "number") return;
    viewer.pointerX = Math.max(-1, Math.min(1, event.gamma / 28));
    viewer.pointerY = Math.max(-1, Math.min(1, (event.beta - 42) / 28));
  };
  const onScroll = () => {
    const y = window.scrollY;
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    viewer.scrollProgress = Math.max(0, Math.min(1, y / max));
    viewer.scrollVelocity = Math.min(1.6, viewer.scrollVelocity + Math.abs(y - lastScroll) / 55);
    lastScroll = y;
  };
  const onPointerLeave = () => {
    viewer.pointerX = 0;
    viewer.pointerY = 0;
  };

  window.addEventListener("pointermove", onPointerMove, { passive: true });
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("blur", onPointerLeave);
  window.addEventListener("deviceorientation", onDeviceOrientation);

  // Prime scroll state for restored scroll positions.
  onScroll();

  return () => {
    window.removeEventListener("pointermove", onPointerMove);
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("blur", onPointerLeave);
    window.removeEventListener("deviceorientation", onDeviceOrientation);
  };
}
