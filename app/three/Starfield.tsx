import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const PALETTE = ["#ffffff", "#ffffff", "#ffffff", "#9ad8ff", "#ff8fc7", "#ffd18c", "#b9a4ff"];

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

function buildStars(count: number, seed: number, innerRadius: number, outerRadius: number) {
  const random = seeded(seed);
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const palette = PALETTE.map((hex) => new THREE.Color(hex));
  for (let i = 0; i < count; i += 1) {
    // Uniform-ish direction on the sphere
    const theta = random() * Math.PI * 2;
    const phi = Math.acos(2 * random() - 1);
    const radius = innerRadius + Math.pow(random(), 0.7) * (outerRadius - innerRadius);
    positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = radius * Math.cos(phi);
    positions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);
    const color = palette[Math.floor(random() * palette.length)];
    const brightness = 0.55 + random() * 0.45;
    colors[i * 3] = color.r * brightness;
    colors[i * 3 + 1] = color.g * brightness;
    colors[i * 3 + 2] = color.b * brightness;
  }
  return { positions, colors };
}

/** Two point clouds that follow the camera, so stars are infinite in every direction. */
export function Starfield() {
  const groupRef = useRef<THREE.Group>(null);
  const { camera } = useThree();

  const far = useMemo(() => buildStars(2800, 42, 40, 190), []);
  const bright = useMemo(() => buildStars(170, 1337, 28, 120), []);

  useFrame(({ clock }, delta) => {
    const group = groupRef.current;
    if (!group) return;
    group.position.copy(camera.position);
    group.rotation.y += delta * 0.006;
    group.rotation.z = Math.sin(clock.elapsedTime * 0.03) * 0.03;
  });

  return (
    <group ref={groupRef}>
      <points frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[far.positions, 3]} />
          <bufferAttribute attach="attributes-color" args={[far.colors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.62}
          sizeAttenuation
          vertexColors
          transparent
          opacity={0.9}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </points>
      <points frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[bright.positions, 3]} />
          <bufferAttribute attach="attributes-color" args={[bright.colors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={1.35}
          sizeAttenuation
          vertexColors
          transparent
          opacity={0.95}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </points>
    </group>
  );
}
