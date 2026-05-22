import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import type { Group } from "three";

interface HeroSceneProps {
  scrollProgress: number;
  reducedMotion?: boolean;
}

const SceneCore = ({ scrollProgress }: { scrollProgress: number }) => {
  const groupRef = useRef<Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    groupRef.current.rotation.y = t * 0.08 + scrollProgress * 0.6;
    groupRef.current.rotation.x = Math.sin(t * 0.25) * 0.08;
    groupRef.current.position.z = -1.2 + scrollProgress * 0.8;
  });

  const orbs = useMemo(
    () => [
      { p: [-2.2, 0.6, -1.4], c: "#19d3ff", s: 0.6 },
      { p: [2, -0.7, -1.2], c: "#6d5efc", s: 0.55 },
      { p: [0.4, 1.6, -2], c: "#32ffc1", s: 0.4 },
    ],
    [],
  );

  return (
    <group ref={groupRef}>
      <mesh position={[0, 0.1, -1.6]}>
        <torusGeometry args={[1.6, 0.18, 20, 100]} />
        <meshStandardMaterial color="#22d8ff" roughness={0.1} metalness={0.8} emissive="#22d8ff" emissiveIntensity={0.18} />
      </mesh>

      {orbs.map((orb) => (
        <group
          key={`${orb.p.join("-")}`}
          position={orb.p as [number, number, number]}
        >
          <mesh>
            <sphereGeometry args={[orb.s, 24, 24]} />
            <meshStandardMaterial color={orb.c} emissive={orb.c} emissiveIntensity={0.35} />
          </mesh>
        </group>
      ))}
    </group>
  );
};

const HeroScene = ({ scrollProgress, reducedMotion = false }: HeroSceneProps) => (
  <div className="absolute inset-0 z-0 opacity-85">
    <Canvas camera={{ position: [0, 0, 4], fov: 55 }} dpr={[1, 1.5]}>
      <ambientLight intensity={reducedMotion ? 0.45 : 0.65} />
      <directionalLight intensity={1} position={[2, 3, 2]} color="#99f5ff" />
      <pointLight intensity={0.8} position={[-2, -1, 1]} color="#6f6bff" />
      <SceneCore scrollProgress={scrollProgress} />
    </Canvas>
  </div>
);

export default HeroScene;
