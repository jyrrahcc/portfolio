import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { buildMotionProfile, type MotionProfile } from "@/lib/motion-profile";

interface MotionSystemContextValue {
  motionProfile: MotionProfile;
}

const MotionSystemContext = createContext<MotionSystemContextValue | null>(null);

const readMotionInput = () => ({
  reducedMotion:
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  isMobile:
    typeof window !== "undefined" &&
    window.matchMedia("(max-width: 1024px)").matches,
  hardwareConcurrency:
    typeof navigator !== "undefined"
      ? navigator.hardwareConcurrency
      : undefined,
  deviceMemory: (() => {
    if (typeof navigator === "undefined") return undefined;
    const withMemory = navigator as Navigator & { deviceMemory?: number };
    return withMemory.deviceMemory;
  })(),
  webglSupported: (() => {
    if (typeof document === "undefined") return false;
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
    return Boolean(gl);
  })(),
});

export const MotionSystemProvider = ({ children }: { children: ReactNode }) => {
  const [input, setInput] = useState(readMotionInput);

  useEffect(() => {
    const reducedMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobileMq = window.matchMedia("(max-width: 1024px)");

    const sync = () => setInput(readMotionInput());

    reducedMq.addEventListener("change", sync);
    mobileMq.addEventListener("change", sync);
    window.addEventListener("resize", sync);

    return () => {
      reducedMq.removeEventListener("change", sync);
      mobileMq.removeEventListener("change", sync);
      window.removeEventListener("resize", sync);
    };
  }, []);

  const motionProfile = useMemo(() => buildMotionProfile(input), [input]);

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
