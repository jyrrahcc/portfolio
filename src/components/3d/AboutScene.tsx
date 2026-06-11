import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import type { Group } from "three";
import { getAboutBeatPhaseState } from "@/lib/about-scroll";

interface AboutSceneProps {
  scrollProgress: number;
  reducedMotion?: boolean;
}

const NODE_COLORS = ["#19d3ff", "#6d5efc", "#32ffc1", "#8b7bff"] as const;

const SceneCore = ({ scrollProgress }: { scrollProgress: number }) => {
  const rootRef = useRef<Group>(null);
  const latticeRef = useRef<Group>(null);
  const ringRef = useRef<Group>(null);
  const targetRef = useRef({
    x: 0.45,
    y: 0.32,
    z: 0,
    scale: 0.72,
    rotation: 0,
    orbit: 0.5,
  });

  useFrame((state, delta) => {
    const phase = getAboutBeatPhaseState(scrollProgress);
    const t = state.clock.getElapsedTime();
    const speed = phase.rotationSpeed;

    const damp = 1 - Math.exp(-8 * delta);
    const target = targetRef.current;
    target.x += (phase.coreX - target.x) * damp;
    target.y += (phase.coreY - target.y) * damp;
    target.z += (phase.cameraZ - 4.2 - target.z) * damp;
    target.scale += (phase.coreScale - target.scale) * damp;
    target.rotation += (phase.coreRotation - target.rotation) * damp;
    target.orbit += (phase.orbitSpread - target.orbit) * damp;

    if (rootRef.current) {
      rootRef.current.position.set(target.x, target.y, target.z);
    }
    if (latticeRef.current) {
      latticeRef.current.rotation.y = target.rotation + t * speed;
      latticeRef.current.rotation.x = Math.sin(t * 0.2) * 0.1;
      latticeRef.current.scale.setScalar(target.scale);
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = t * speed * 0.45;
      ringRef.current.rotation.x = Math.PI / 2.12;
    }
  });

  const phase = getAboutBeatPhaseState(scrollProgress);
  const radius = 1.05 * phase.orbitSpread;
  const nodes = NODE_COLORS.map((color, index) => {
    const angle =
      (index / NODE_COLORS.length) * Math.PI * 2 + phase.coreRotation * 0.55;
    return {
      color,
      position: [
        Math.cos(angle) * radius,
        Math.sin(angle * 0.55) * 0.38,
        Math.sin(angle) * radius * 0.42,
      ] as [number, number, number],
      scale: phase.satelliteScale * (index === 0 ? 1.12 : 0.92),
    };
  });

  return (
    <group ref={rootRef}>
      <group ref={latticeRef}>
        <mesh>
          <octahedronGeometry args={[0.74, 0]} />
          <meshStandardMaterial
            color="#22d8ff"
            roughness={0.08}
            metalness={0.92}
            emissive="#22d8ff"
            emissiveIntensity={0.38}
          />
        </mesh>
        <mesh rotation={[0.45, 0.55, 0.25]}>
          <boxGeometry args={[0.52, 0.52, 0.52]} />
          <meshStandardMaterial
            color="#6d5efc"
            wireframe
            emissive="#6d5efc"
            emissiveIntensity={0.22}
            transparent
            opacity={0.5}
          />
        </mesh>
      </group>

      <group ref={ringRef}>
        <mesh>
          <torusGeometry args={[1.06, 0.07, 22, 110]} />
          <meshStandardMaterial
            color="#6d5efc"
            roughness={0.12}
            metalness={0.85}
            emissive="#6d5efc"
            emissiveIntensity={0.16 * phase.ringOpacity}
            transparent
            opacity={phase.ringOpacity}
          />
        </mesh>
      </group>

      <group>
        {nodes.map((node) => (
          <group key={node.color} position={node.position} scale={node.scale}>
            <mesh>
              <sphereGeometry args={[0.17, 20, 20]} />
              <meshStandardMaterial
                color={node.color}
                emissive={node.color}
                emissiveIntensity={0.5}
              />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
};

const AboutScene = ({
  scrollProgress,
  reducedMotion = false,
}: AboutSceneProps) => {
  const phase = getAboutBeatPhaseState(scrollProgress);

  return (
    <div
      className="h-full w-full transition-transform duration-300 ease-out"
      style={{
        opacity: phase.portalOpacity * 0.95,
        transform: `translate(${phase.portalShiftX * 18}px, ${-phase.portalShiftY * 12}px)`,
      }}
    >
      <Canvas
        className="!h-full !w-full"
        camera={{ position: [-0.55, 0.05, 4.75], fov: 42 }}
        dpr={[1, 1.5]}
      >
        <ambientLight intensity={reducedMotion ? 0.4 : 0.54} />
        <directionalLight intensity={1.2} position={[4, 5, 5]} color="#99f5ff" />
        <pointLight intensity={0.95} position={[-1.5, 0.5, 2]} color="#6f6bff" />
        <pointLight intensity={0.55} position={[2.5, 2, -0.5]} color="#32ffc1" />
        <SceneCore scrollProgress={scrollProgress} />
      </Canvas>
    </div>
  );
};

export default AboutScene;
