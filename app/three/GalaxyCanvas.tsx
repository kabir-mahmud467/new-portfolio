import { useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { useLocation, useNavigate } from "react-router";
import { GalaxyScene } from "./GalaxyScene";
import { bindViewer, viewer } from "./store";

/**
 * Lazily-loaded entry point for the 3D layer. Everything here is client-only
 * and runs after the content has already painted.
 */
export default function GalaxyCanvas() {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const unbind = bindViewer();
    return () => {
      unbind();
      viewer.traveling = false;
      viewer.warp = 0;
      viewer.arrived = false;
    };
  }, []);

  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ fov: 48, near: 0.1, far: 900, position: [0, 2, 46.5] }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
        stencil: false,
      }}
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
    >
      <GalaxyScene pathname={location.pathname} onOpen={(to) => navigate(to)} />
    </Canvas>
  );
}
