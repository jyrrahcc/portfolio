import { memo, useMemo, useRef, type MutableRefObject } from "react";

import { useFrame } from "@react-three/fiber";

import * as THREE from "three";

import type { Group, Mesh, Points } from "three";

import {

  getPlanetTransform,

  getUniverseAccent,

} from "@/lib/project-universe-layout";



const STAR_COUNT = 320;

const RING_OUTER = new THREE.TorusGeometry(4.2, 0.018, 8, 64);

const RING_MID = new THREE.TorusGeometry(3.55, 0.012, 8, 48);

const PLANET_GEO = new THREE.SphereGeometry(1, 48, 48);

const ATMOSPHERE_GEO = new THREE.SphereGeometry(1, 40, 40);

const GLINT_GEO = new THREE.SphereGeometry(0.14, 16, 16);



interface UniverseEnvironmentProps {
  displayProgressRef: MutableRefObject<number>;
  contentRevealRef: MutableRefObject<number>;
  slugs: readonly string[];
  slideCount: number;
  sceneActive: boolean;
}



const Starfield = memo(() => {

  const pointsRef = useRef<Points>(null);



  const geometry = useMemo(() => {

    const positions = new Float32Array(STAR_COUNT * 3);

    for (let i = 0; i < STAR_COUNT; i++) {

      const r = 6 + Math.random() * 14;

      const theta = Math.random() * Math.PI * 2;

      const phi = Math.acos(2 * Math.random() - 1);

      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);

      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.6;

      positions[i * 3 + 2] = r * Math.cos(phi) - 8;

    }

    const geo = new THREE.BufferGeometry();

    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    return geo;

  }, []);



  useFrame((_, delta) => {

    if (!pointsRef.current) return;

    pointsRef.current.rotation.y += delta * 0.02;

  });



  return (

    <points ref={pointsRef} geometry={geometry} frustumCulled={false}>

      <pointsMaterial

        size={0.04}

        color="#c8eeff"

        transparent

        opacity={0.65}

        sizeAttenuation

        depthWrite={false}

      />

    </points>

  );

});



Starfield.displayName = "UniverseStarfield";



const OrbitRings = memo(

  ({

    displayProgressRef,

    sceneActive,

  }: {

    displayProgressRef: MutableRefObject<number>;

    sceneActive: boolean;

  }) => {

    const outerRef = useRef<Group>(null);

    const midRef = useRef<Group>(null);



    useFrame((state) => {

      if (!sceneActive) return;

      const p = displayProgressRef.current;

      const drift = state.clock.elapsedTime * 0.04;

      if (outerRef.current) {

        outerRef.current.rotation.z = p * 0.35 + drift;

      }

      if (midRef.current) {

        midRef.current.rotation.z = -p * 0.2 - drift * 0.85;

      }

    });



    return (

      <group position={[0, -0.15, -5.6]}>

        <group ref={outerRef} rotation={[1.12, 0, 0]}>

          <mesh geometry={RING_OUTER} rotation={[Math.PI / 2, 0, 0]}>

            <meshBasicMaterial

              color="#6366f1"

              transparent

              opacity={0.14}

              depthWrite={false}

            />

          </mesh>

        </group>

        <group ref={midRef} rotation={[0.92, 0.4, 0]}>

          <mesh geometry={RING_MID} rotation={[Math.PI / 2, 0, 0]}>

            <meshBasicMaterial

              color="#22d8ff"

              transparent

              opacity={0.1}

              depthWrite={false}

            />

          </mesh>

        </group>

      </group>

    );

  },

);



OrbitRings.displayName = "UniverseOrbitRings";



interface PlanetSlot {

  root: Group;

  atmosphere: Mesh;

  core: Mesh;

  glint: Mesh;

}



const hexToColor = (hex: string) => new THREE.Color(hex);



const OrbitPlanets = memo(

  ({

    displayProgressRef,

    slugs,

    slideCount,

    sceneActive,

    contentRevealRef,
  }: {
    displayProgressRef: MutableRefObject<number>;
    contentRevealRef: MutableRefObject<number>;
    slugs: readonly string[];
    slideCount: number;
    sceneActive: boolean;
  }) => {

    const planetSlots = useRef<PlanetSlot[]>([]);

    const spinRef = useRef(0);

    const colors = useMemo(

      () => slugs.map((slug) => hexToColor(getUniverseAccent(slug))),

      [slugs],

    );



    useFrame((state, delta) => {

      if (!sceneActive) return;

      const progress = displayProgressRef.current;

      const reveal = Math.max(0, Math.min(1, contentRevealRef.current));

      const focus = progress * Math.max(slideCount - 1, 0);

      spinRef.current += delta;



      for (let i = 0; i < slideCount; i++) {

        const slot = planetSlots.current[i];

        if (!slot) continue;

        const t = getPlanetTransform(i, progress, slideCount, reveal);

        const s = t.scale;

        const isActive = Math.abs(focus - i) < 0.42;



        slot.root.position.set(t.x, t.y, t.z);

        slot.root.visible = t.opacity > 0.04;

        slot.root.rotation.y = spinRef.current * (isActive ? 0.35 : 0.12) + i * 0.9;

        slot.root.rotation.x = Math.sin(spinRef.current * 0.2 + i) * 0.08;



        slot.atmosphere.scale.setScalar(s * 1.38);

        slot.core.scale.setScalar(s);

        slot.glint.scale.setScalar(s * 0.22);

        slot.glint.position.set(s * 0.42, s * 0.36, s * 0.48);



        const atmoMat = slot.atmosphere.material as THREE.MeshBasicMaterial;

        const coreMat = slot.core.material as THREE.MeshStandardMaterial;

        const glintMat = slot.glint.material as THREE.MeshBasicMaterial;



        atmoMat.opacity = t.opacity * 0.28;

        coreMat.opacity = t.opacity;

        glintMat.opacity = t.opacity * (isActive ? 0.65 : 0.3);



        slot.atmosphere.visible = t.opacity > 0.08;

        slot.core.visible = t.opacity > 0.05;

        slot.glint.visible = t.opacity > 0.2;

      }

    });



    return (

      <group>

        {colors.map((color, index) => (

          <group

            key={`orbit-planet-${slugs[index]}`}

            ref={(root) => {

              if (!root) return;

              const atmosphere = root.children[0] as Mesh | undefined;

              const core = root.children[1] as Mesh | undefined;

              const glint = root.children[2] as Mesh | undefined;

              if (!atmosphere || !core || !glint) return;

              planetSlots.current[index] = { root, atmosphere, core, glint };

            }}

          >

            <mesh geometry={ATMOSPHERE_GEO} renderOrder={4}>

              <meshBasicMaterial

                color={color}

                transparent

                opacity={0.22}

                depthWrite={false}

                blending={THREE.AdditiveBlending}

              />

            </mesh>

            <mesh geometry={PLANET_GEO} castShadow receiveShadow renderOrder={5}>

              <meshStandardMaterial

                color={color.clone().multiplyScalar(0.22)}

                emissive={color}

                emissiveIntensity={0.22}

                roughness={0.62}

                metalness={0.08}

                transparent

                opacity={0.98}

              />

            </mesh>

            <mesh geometry={GLINT_GEO} renderOrder={6}>

              <meshBasicMaterial

                color="#ffffff"

                transparent

                opacity={0.5}

                depthWrite={false}

                blending={THREE.AdditiveBlending}

              />

            </mesh>

          </group>

        ))}

      </group>

    );

  },

);



OrbitPlanets.displayName = "UniverseOrbitPlanets";



const UniverseEnvironment = memo(

  ({

    displayProgressRef,

    slugs,

    slideCount,

    sceneActive,

    contentRevealRef,
  }: UniverseEnvironmentProps) => (

    <>

      <Starfield />

      <hemisphereLight

        args={["#b8dcff", "#0a0e18", 0.55]}

        position={[0, 6, 0]}

      />

      <directionalLight

        position={[4.5, 5.5, 6]}

        intensity={1.35}

        color="#f0f8ff"

      />

      <directionalLight

        position={[-5, -2, 4]}

        intensity={0.28}

        color="#6366f1"

      />

      <pointLight position={[-3, 2.5, 4]} intensity={1.1} color="#e8f4ff" />

      <pointLight position={[2, -1, 3]} intensity={0.3} color="#6366f1" />

      <OrbitRings

        displayProgressRef={displayProgressRef}

        sceneActive={sceneActive}

      />

      <OrbitPlanets

        displayProgressRef={displayProgressRef}

        slugs={slugs}

        slideCount={slideCount}

        sceneActive={sceneActive}

        contentRevealRef={contentRevealRef}
      />

    </>

  ),

);



UniverseEnvironment.displayName = "UniverseEnvironment";



export default UniverseEnvironment;

