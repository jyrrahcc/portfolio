import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import type { Group } from "three";
import { HERO_VISUAL } from "@/constants/hero-visual";
import type { HeroMotionState } from "@/lib/hero-scroll";

interface HeroSceneProps {
  motion: HeroMotionState;
  reducedMotion?: boolean;
}

const LOOK_TARGET = new THREE.Vector3();
const { colors, camera: cam, cluster } = HERO_VISUAL;

/**
 * “Delivery core” — same vocabulary as About (octahedron lattice + orbit ring),
 * reads as full-stack product engine, not abstract blocks.
 */
const SceneCore = ({ motion }: { motion: HeroMotionState }) => {
  const groupRef = useRef<Group>(null);
  const latticeRef = useRef<Group>(null);
  const ringRef = useRef<Group>(null);
  const targetRef = useRef({
    x: motion.shiftX,
    y: motion.shiftY,
    z: cluster.z,
    scale: motion.scale,
    orbit: motion.orbitSpeed,
  });

  const nodes = useMemo(
    () =>
      HERO_VISUAL.stackNodes.map((node, index) => {
        const angle =
          (index / HERO_VISUAL.stackNodes.length) * Math.PI * 2 + 0.35;
        const radius = 2.05;
        return {
          ...node,
          position: [
            Math.cos(angle) * radius,
            Math.sin(angle * 0.65) * 0.42,
            Math.sin(angle) * 0.38,
          ] as [number, number, number],
        };
      }),
    [],
  );

  useFrame((state, delta) => {
    const damp = 1 - Math.exp(-3.2 * delta);
    const target = targetRef.current;
    target.x += (motion.shiftX - target.x) * damp;
    target.y += (motion.shiftY - target.y) * damp;
    target.z += (cluster.z + motion.depth * 0.3 - target.z) * damp;
    target.scale += (motion.scale - target.scale) * damp;
    target.orbit += (motion.orbitSpeed - target.orbit) * damp;

    const t = state.clock.getElapsedTime();

    if (groupRef.current) {
      groupRef.current.position.set(target.x, target.y, target.z);
      groupRef.current.scale.setScalar(target.scale);
    }
    if (latticeRef.current) {
      latticeRef.current.rotation.y = t * 0.16 + motion.depth * 0.15;
      latticeRef.current.rotation.x = Math.sin(t * 0.12) * 0.08;
    }
    if (ringRef.current) {
      ringRef.current.rotation.x = 0.38 + Math.sin(t * 0.1) * 0.05;
      ringRef.current.rotation.y = t * target.orbit * 0.4;
    }
  });

  return (
    <group ref={groupRef}>
      <group ref={ringRef}>
        <mesh>
          <torusGeometry args={[1.48, 0.08, 24, 128]} />
          <meshStandardMaterial
            color={colors.secondary}
            emissive={colors.secondary}
            emissiveIntensity={0.28}
            metalness={0.88}
            roughness={0.1}
            transparent
            opacity={0.72}
          />
        </mesh>
        <mesh rotation={[0.38, 0, 0]}>
          <torusGeometry args={[1.48, 0.028, 12, 100]} />
          <meshStandardMaterial
            color={colors.accent}
            emissive={colors.accent}
            emissiveIntensity={0.45}
            wireframe
          />
        </mesh>
      </group>

      <group ref={latticeRef}>
        <mesh>
          <octahedronGeometry args={[0.88, 0]} />
          <meshStandardMaterial
            color={colors.accent}
            emissive={colors.accent}
            emissiveIntensity={0.38}
            metalness={0.92}
            roughness={0.06}
          />
        </mesh>
        <mesh rotation={[0.42, 0.55, 0.2]}>
          <boxGeometry args={[0.58, 0.58, 0.58]} />
          <meshStandardMaterial
            color={colors.secondary}
            wireframe
            emissive={colors.secondary}
            emissiveIntensity={0.2}
            transparent
            opacity={0.45}
          />
        </mesh>
      </group>

      <group>
        {nodes.map((node) => (
          <StackNode key={node.id} node={node} />
        ))}
      </group>
    </group>
  );
};

const StackNode = ({
  node,
}: {
  node: {
    id: string;
    position: [number, number, number];
    color: string;
  };
}) => {
  const ref = useRef<Group>(null);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.getElapsedTime();
    ref.current.position.y =
      node.position[1] + Math.sin(t * 0.45 + node.position[0]) * 0.07;
  });

  return (
    <group ref={ref} position={node.position}>
      <mesh>
        <sphereGeometry args={[0.17, 24, 24]} />
        <meshStandardMaterial
          color={node.color}
          emissive={node.color}
          emissiveIntensity={0.5}
          metalness={0.7}
          roughness={0.08}
        />
      </mesh>
    </group>
  );
};

/** Fixed gaze — never lookAt(cluster) or the object stays screen-centered */
const CameraRig = ({ motion }: { motion: HeroMotionState }) => {
  const camera = useThree((state) => state.camera);

  useFrame((_, delta) => {
    const damp = 1 - Math.exp(-2.8 * delta);
    const [cx, cy, cz] = cam.position;
    const targetCamZ = motion.cameraZ;

    camera.position.x += (cx - camera.position.x) * damp;
    camera.position.y += (cy - camera.position.y) * damp;
    camera.position.z += (targetCamZ - camera.position.z) * damp;

    LOOK_TARGET.set(motion.lookAtX, cam.lookAtStart[1], cam.lookAtStart[2]);
    camera.lookAt(LOOK_TARGET);
  });

  return null;
};

const HeroScene = ({ motion, reducedMotion = false }: HeroSceneProps) => (
  <Canvas
    className="!h-full !w-full touch-none"
    gl={{ alpha: true, antialias: true }}
    camera={{
      position: [...cam.position],
      fov: cam.fov,
    }}
    dpr={[1, 1.75]}
  >
    <ambientLight intensity={reducedMotion ? 0.44 : motion.ambientIntensity} />
    <directionalLight intensity={1.15} position={[0, 6, 5]} color="#99f5ff" />
    <pointLight intensity={0.9} position={[7, 0.4, 2]} color={colors.secondary} />
    <pointLight intensity={0.55} position={[2, -1.5, 3]} color={colors.nodeNet} />
    <CameraRig motion={motion} />
    <SceneCore motion={motion} />
  </Canvas>
);

export default HeroScene;
