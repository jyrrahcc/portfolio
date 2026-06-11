import {

  memo,

  useEffect,

  useRef,

  type MutableRefObject,

} from "react";

import { Canvas, useFrame, useThree } from "@react-three/fiber";

import * as THREE from "three";

import type { Group, PerspectiveCamera } from "three";

import UniverseEnvironment from "@/components/3d/universe/UniverseEnvironment";

import { UNIVERSE_FOCUS_LEFT } from "@/lib/project-universe-layout";



interface ProjectUniverseSceneProps {

  moveProgressRef: MutableRefObject<number>;

  slideCount: number;

  covers: readonly string[];

  slugs: readonly string[];

  highQuality?: boolean;

  sceneActive?: boolean;

  contentReveal?: number;

  onReady?: (invalidate: () => void) => void;

  onLoaded?: () => void;

}



const TORUS_GEOMETRY = new THREE.TorusGeometry(3.1, 0.035, 10, 40);



const RING_Z = -4.8;

const PROGRESS_EPSILON = 0.0004;

const CAMERA_BASE = { x: -0.55, y: 0.08, z: 5.5 };

const CAMERA_ZOOM_Z = 4.15;



/** Frame-rate independent smoothing for scroll-driven 3D (planets, rings, camera). */

const damp = (

  current: number,

  target: number,

  lambda: number,

  delta: number,

) => THREE.MathUtils.damp(current, target, lambda, delta);



const SceneContent = memo(

  ({

    moveProgressRef,

    slideCount,

    slugs,

    sceneActive = true,

    contentReveal = 1,

    onReady,

    onLoaded,

  }: Omit<ProjectUniverseSceneProps, "covers" | "highQuality">) => {

    const { invalidate, camera } = useThree();

    const ringRef = useRef<Group>(null);

    const displayProgress = useRef(0);

    const displayReveal = useRef(0);

    const cameraZ = useRef(CAMERA_BASE.z);

    const loadedRef = useRef(false);



    useEffect(() => {

      onReady?.(invalidate);

    }, [invalidate, onReady]);



    useEffect(() => {

      if (!loadedRef.current) {

        loadedRef.current = true;

        onLoaded?.();

      }

    }, [onLoaded]);



    useFrame((_, delta) => {

      if (!sceneActive) return;



      const targetProgress = moveProgressRef.current;

      const targetReveal = Math.max(0, Math.min(1, contentReveal));



      displayProgress.current = damp(

        displayProgress.current,

        targetProgress,

        7.5,

        delta,

      );

      displayReveal.current = damp(

        displayReveal.current,

        targetReveal,

        9,

        delta,

      );



      const progress = displayProgress.current;

      const reveal = displayReveal.current;



      const focus = progress * Math.max(slideCount - 1, 0);

      const focusDist = Math.min(

        ...Array.from({ length: slideCount }, (_, i) => Math.abs(focus - i)),

      );

      const zoomT = Math.max(0, 1 - focusDist / 0.45) * reveal;

      const targetCamZ = THREE.MathUtils.lerp(

        CAMERA_BASE.z,

        CAMERA_ZOOM_Z,

        zoomT,

      );

      cameraZ.current = damp(cameraZ.current, targetCamZ, 5.5, delta);

      const cam = camera as PerspectiveCamera;

      cam.position.set(CAMERA_BASE.x, CAMERA_BASE.y, cameraZ.current);

      cam.lookAt(

        THREE.MathUtils.lerp(-0.9, UNIVERSE_FOCUS_LEFT.x + 0.15, zoomT),

        THREE.MathUtils.lerp(0.05, UNIVERSE_FOCUS_LEFT.y, zoomT),

        THREE.MathUtils.lerp(0, UNIVERSE_FOCUS_LEFT.z, zoomT),

      );



      if (ringRef.current) {

        ringRef.current.position.x = THREE.MathUtils.lerp(-0.4, -1.1, zoomT);

        ringRef.current.rotation.y = progress * Math.PI * 1.35;

        ringRef.current.rotation.x = progress * 0.2 - 0.06;

        ringRef.current.scale.setScalar(THREE.MathUtils.lerp(1, 0.85, zoomT));

      }



      invalidate();
    });



    return (

      <>

        <ambientLight intensity={0.35} />

        <UniverseEnvironment

          displayProgressRef={displayProgress}

          contentRevealRef={displayReveal}

          slugs={slugs}

          slideCount={slideCount}

          sceneActive={sceneActive}

        />

        <group ref={ringRef} position={[-0.4, -0.2, RING_Z]} renderOrder={0}>

          <mesh rotation={[Math.PI / 2, 0, 0]} geometry={TORUS_GEOMETRY}>

            <meshBasicMaterial

              color="#22d8ff"

              transparent

              opacity={0.22}

              depthWrite={false}

            />

          </mesh>

        </group>

      </>

    );

  },

);



SceneContent.displayName = "ProjectUniverseSceneContent";



const ProjectUniverseScene = memo(

  ({

    moveProgressRef,

    slideCount,

    covers: _covers,

    slugs,

    highQuality = true,

    sceneActive = true,

    contentReveal = 1,

    onReady,

    onLoaded,

  }: ProjectUniverseSceneProps) => (

    <div

      className="absolute inset-0 z-0 pointer-events-none [mask-image:radial-gradient(ellipse_90%_80%_at_28%_50%,#000_58%,transparent_100%)]"

      aria-hidden

    >

      <Canvas

        className="!h-full !w-full"

        style={{ width: "100%", height: "100%" }}

        camera={{

          position: [CAMERA_BASE.x, CAMERA_BASE.y, CAMERA_BASE.z],

          fov: 46,

        }}

        dpr={highQuality ? [1, 1.25] : 1}

        frameloop={sceneActive ? "always" : "demand"}

        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}

      >

        <SceneContent

          moveProgressRef={moveProgressRef}

          slideCount={slideCount}

          slugs={slugs}

          sceneActive={sceneActive}

          contentReveal={contentReveal}

          onReady={onReady}

          onLoaded={onLoaded}

        />

      </Canvas>

    </div>

  ),

);



ProjectUniverseScene.displayName = "ProjectUniverseScene";



export default ProjectUniverseScene;

