import { BRAND_COLORS } from "./brand-tokens";

/** Hero 3D — aligned with IMMERSIVE_STYLE_GUIDE + About “Profile Core” handoff */
export const HERO_VISUAL = {
  mood: "layered depth field · holographic orbit",
  colors: {
    accent: BRAND_COLORS.accent,
    secondary: BRAND_COLORS.secondary,
    nodeReact: "#19d3ff",
    nodeNest: "#6d5efc",
    nodeNet: "#32ffc1",
    nodeAi: "#8b7bff",
  },
  camera: {
    position: [-0.68, 0.18, 5.25] as const,
    lookAtStart: [0.48, 0, -1.55] as const,
    lookAtEnd: [0.82, 0, -1.5] as const,
    fov: 44,
  },
  cluster: {
    xStart: 3.15,
    xEnd: 1.45,
    z: -1.5,
    scaleStart: 1.22,
    scaleEnd: 1.72,
  },
  stackNodes: [
    { id: "react", label: "UI", color: "#19d3ff" },
    { id: "nest", label: "API", color: "#6d5efc" },
    { id: "net", label: ".NET", color: "#32ffc1" },
    { id: "ai", label: "AI", color: "#8b7bff" },
  ] as const,
} as const;
