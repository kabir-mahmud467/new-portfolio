import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import type { Group, Mesh } from "three";
import { viewer } from "./store";

/**
 * The walking companion. A procedural low-poly astronaut — no model files, no
 * textures, no animation clips — mounted in camera space so it stays in the
 * lower corner of the viewport while the world flies past behind it.
 *
 * Walking speed follows scroll energy; the figure shrinks away during warps.
 */
export function Astronaut() {
  const { camera, size } = useThree();

  const anchorRef = useRef<Group>(null);
  const poseRef = useRef<Group>(null);
  const armLRef = useRef<Group>(null);
  const armRRef = useRef<Group>(null);
  const legLRef = useRef<Group>(null);
  const legRRef = useRef<Group>(null);
  const phaseRef = useRef(0);

  const suitColor = "#eef2ff";
  const accentColor = "#ff7a2f";
  const bootColor = "#2b3350";
  const darkColor = "#1a2140";

  useFrame(({ clock }, delta) => {
    const dt = Math.min(delta, 0.05);
    const anchor = anchorRef.current;
    const pose = poseRef.current;
    if (!anchor || !pose) return;

    // Walking energy eases toward a target driven by recent scroll velocity.
    const energyTarget = 0.55 + Math.min(viewer.scrollVelocity, 1.4) * 1.7;
    viewer.walk += (energyTarget - viewer.walk) * (1 - Math.exp(-dt * 4));

    const aspect = size.width / Math.max(1, size.height);
    const narrow = aspect < 0.9;

    // 1. Park the anchor where the camera is, aligned with its orientation.
    anchor.position.copy(camera.position);
    anchor.quaternion.copy(camera.quaternion);

    // 2. Offset in camera space so the astronaut sits in the lower-right corner.
    const perspectiveCam = camera as { fov?: number };
    const fov = ((perspectiveCam.fov ?? 48) * Math.PI) / 180;
    const halfWidth = Math.tan(fov / 2) * 3.4 * aspect;
    const offsetX = narrow ? 0.2 : Math.min(1.72, Math.max(1.0, halfWidth * 0.64));
    const offsetY = narrow ? -1.02 : -0.52;
    anchor.translateX(offsetX);
    anchor.translateY(offsetY);
    anchor.translateZ(-3.4);

    // 3. Collapse during warp travel, then pop back on arrival.
    const presence = Math.max(0, 1 - viewer.warp * 1.2);
    const baseScale = narrow ? 0.52 : 0.64;
    pose.scale.setScalar(baseScale * presence);
    pose.visible = presence > 0.03;

    // 4. Procedural walk cycle.
    const energy = viewer.walk;
    phaseRef.current += dt * (3.0 + energy * 4.4);
    const phase = phaseRef.current;
    const swing = Math.sin(phase);
    const amplitude = Math.min(1, 0.25 + energy * 0.4) * presence;

    if (legLRef.current) legLRef.current.rotation.x = swing * 0.78 * amplitude + 0.04;
    if (legRRef.current) legRRef.current.rotation.x = -swing * 0.78 * amplitude + 0.04;
    if (armLRef.current) armLRef.current.rotation.x = -swing * 0.62 * amplitude - 0.14;
    if (armRRef.current) armRRef.current.rotation.x = swing * 0.62 * amplitude - 0.14;

    pose.position.y = -0.14 + Math.abs(Math.sin(phase)) * 0.06 * amplitude + Math.sin(clock.elapsedTime * 1.3) * 0.012;
    pose.rotation.z = Math.sin(phase) * 0.035 * amplitude;
    pose.rotation.x = 0.06 * amplitude;
    pose.rotation.y = 0.62;
  });

  return (
    <group ref={anchorRef}>
      <group ref={poseRef} rotation={[0, 0.62, 0]}>
        {/* Helmet light so the suit reads against deep space */}
        <pointLight position={[0.4, 0.7, 1.1]} intensity={1.1} distance={5} decay={2} color="#cfe9ff" />

        {/* Torso */}
        <mesh position={[0, 0.12, 0]}>
          <capsuleGeometry args={[0.2, 0.3, 8, 16]} />
          <meshStandardMaterial color={suitColor} roughness={0.5} metalness={0.08} />
        </mesh>
        {/* Chest control panel */}
        <mesh position={[0, 0.2, 0.185]}>
          <boxGeometry args={[0.2, 0.11, 0.05]} />
          <meshStandardMaterial color="#ff2d95" emissive="#ff2d95" emissiveIntensity={0.9} roughness={0.4} />
        </mesh>
        <mesh position={[0, 0.045, 0.18]}>
          <boxGeometry args={[0.3, 0.035, 0.04]} />
          <meshStandardMaterial color={darkColor} roughness={0.6} />
        </mesh>

        {/* Life-support backpack */}
        <mesh position={[0, 0.16, -0.2]}>
          <boxGeometry args={[0.36, 0.46, 0.2]} />
          <meshStandardMaterial color={accentColor} roughness={0.55} metalness={0.1} />
        </mesh>
        <mesh position={[0, 0.24, -0.31]}>
          <boxGeometry args={[0.2, 0.11, 0.03]} />
          <meshStandardMaterial color="#ffd18c" emissive="#ffb347" emissiveIntensity={0.7} roughness={0.4} />
        </mesh>
        <mesh position={[0, 0.07, -0.31]}>
          <boxGeometry args={[0.26, 0.04, 0.03]} />
          <meshStandardMaterial color={darkColor} roughness={0.5} />
        </mesh>

        {/* Neck */}
        <mesh position={[0, 0.48, 0]}>
          <cylinderGeometry args={[0.11, 0.13, 0.1, 16]} />
          <meshStandardMaterial color="#c7cff0" roughness={0.6} />
        </mesh>

        {/* Helmet */}
        <mesh position={[0, 0.72, 0]}>
          <sphereGeometry args={[0.265, 32, 24]} />
          <meshStandardMaterial color="#f4f6ff" roughness={0.38} metalness={0.1} />
        </mesh>
        {/* Visor */}
        <mesh position={[0, 0.73, 0.15]} scale={[1, 0.8, 0.72]}>
          <sphereGeometry args={[0.205, 28, 20]} />
          <meshStandardMaterial
            color="#061426"
            roughness={0.12}
            metalness={0.85}
            emissive="#28f0ff"
            emissiveIntensity={0.55}
          />
        </mesh>
        {/* Orange trim on the helmet */}
        <mesh position={[0, 0.955, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.14, 0.025, 8, 24]} />
          <meshStandardMaterial color={accentColor} roughness={0.5} />
        </mesh>
        {/* Ear pods */}
        <mesh position={[0.26, 0.72, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.075, 0.075, 0.05, 16]} />
          <meshStandardMaterial color={accentColor} roughness={0.5} />
        </mesh>
        <mesh position={[-0.26, 0.72, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.075, 0.075, 0.05, 16]} />
          <meshStandardMaterial color={accentColor} roughness={0.5} />
        </mesh>
        {/* Antenna + beacon */}
        <mesh position={[0.13, 0.97, 0]}>
          <cylinderGeometry args={[0.012, 0.012, 0.16, 6]} />
          <meshStandardMaterial color="#c7cff0" roughness={0.5} />
        </mesh>
        <mesh position={[0.13, 1.065, 0]}>
          <sphereGeometry args={[0.035, 10, 8]} />
          <meshBasicMaterial color="#ff2d95" />
        </mesh>

        {/* Left arm */}
        <group ref={armLRef} position={[-0.3, 0.38, 0]}>
          <mesh>
            <sphereGeometry args={[0.1, 16, 12]} />
            <meshStandardMaterial color={accentColor} roughness={0.5} />
          </mesh>
          <mesh position={[0, -0.24, 0]}>
            <capsuleGeometry args={[0.07, 0.3, 6, 10]} />
            <meshStandardMaterial color={suitColor} roughness={0.5} />
          </mesh>
          <mesh position={[0, -0.48, 0]}>
            <sphereGeometry args={[0.088, 16, 12]} />
            <meshStandardMaterial color={accentColor} roughness={0.5} />
          </mesh>
        </group>

        {/* Right arm */}
        <group ref={armRRef} position={[0.3, 0.38, 0]}>
          <mesh>
            <sphereGeometry args={[0.1, 16, 12]} />
            <meshStandardMaterial color={accentColor} roughness={0.5} />
          </mesh>
          <mesh position={[0, -0.24, 0]}>
            <capsuleGeometry args={[0.07, 0.3, 6, 10]} />
            <meshStandardMaterial color={suitColor} roughness={0.5} />
          </mesh>
          <mesh position={[0, -0.48, 0]}>
            <sphereGeometry args={[0.088, 16, 12]} />
            <meshStandardMaterial color={accentColor} roughness={0.5} />
          </mesh>
        </group>

        {/* Left leg */}
        <group ref={legLRef} position={[-0.14, -0.15, 0]}>
          <mesh position={[0, -0.26, 0]}>
            <capsuleGeometry args={[0.088, 0.34, 6, 12]} />
            <meshStandardMaterial color={suitColor} roughness={0.5} />
          </mesh>
          <mesh position={[0, -0.32, 0.085]}>
            <boxGeometry args={[0.13, 0.08, 0.04]} />
            <meshStandardMaterial color={accentColor} roughness={0.5} />
          </mesh>
          <mesh position={[0, -0.53, 0.045]}>
            <boxGeometry args={[0.16, 0.11, 0.26]} />
            <meshStandardMaterial color={bootColor} roughness={0.6} metalness={0.15} />
          </mesh>
        </group>

        {/* Right leg */}
        <group ref={legRRef} position={[0.14, -0.15, 0]}>
          <mesh position={[0, -0.26, 0]}>
            <capsuleGeometry args={[0.088, 0.34, 6, 12]} />
            <meshStandardMaterial color={suitColor} roughness={0.5} />
          </mesh>
          <mesh position={[0, -0.32, 0.085]}>
            <boxGeometry args={[0.13, 0.08, 0.04]} />
            <meshStandardMaterial color={accentColor} roughness={0.5} />
          </mesh>
          <mesh position={[0, -0.53, 0.045]}>
            <boxGeometry args={[0.16, 0.11, 0.26]} />
            <meshStandardMaterial color={bootColor} roughness={0.6} metalness={0.15} />
          </mesh>
        </group>
      </group>
    </group>
  );
}
