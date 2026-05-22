import { createContext, useContext, useMemo, type ReactNode } from "react";
import { buildMotionProfile, type MotionProfile } from "@/lib/motion-profile";

interface MotionSystemContextValue {
  motionProfile: MotionProfile;
}

const MotionSystemContext = createContext<MotionSystemContextValue | null>(null);

const getIsMobile = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(max-width: 1024px)").matches;

const getReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const getHardwareConcurrency = () =>
  typeof navigator !== "undefined" ? navigator.hardwareConcurrency : undefined;

const getDeviceMemory = () => {
  if (typeof navigator === "undefined") return undefined;
  const withMemory = navigator as Navigator & { deviceMemory?: number };
  return withMemory.deviceMemory;
};

const getWebGLSupport = () => {
  if (typeof document === "undefined") return false;
  const canvas = document.createElement("canvas");
  const gl =
    canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
  return Boolean(gl);
};

export const MotionSystemProvider = ({ children }: { children: ReactNode }) => {
  const motionProfile = useMemo(
    () =>
      buildMotionProfile({
        reducedMotion: getReducedMotion(),
        isMobile: getIsMobile(),
        hardwareConcurrency: getHardwareConcurrency(),
        deviceMemory: getDeviceMemory(),
        webglSupported: getWebGLSupport(),
      }),
    [],
  );

  return (
    <MotionSystemContext.Provider value={{ motionProfile }}>
      {children}
    </MotionSystemContext.Provider>
  );
};

export const useMotionSystem = () => {
  const ctx = useContext(MotionSystemContext);
  if (!ctx) {
    throw new Error("useMotionSystem must be used inside MotionSystemProvider");
  }
  return ctx;
};
