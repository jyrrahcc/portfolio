/** Parse Vite env booleans; empty/undefined uses `defaultValue`. */
export const parseEnvBool = (
  value: string | undefined,
  defaultValue = false,
): boolean => {
  if (value === undefined || value === "") return defaultValue;
  const normalized = value.trim().toLowerCase();
  return normalized === "true" || normalized === "1";
};

/** Master switch for EasterEgg UI, listeners, and heavy effect bundles. Default: off. */
export const EASTER_EGGS_ENABLED = parseEnvBool(
  import.meta.env.VITE_ENABLE_EASTER_EGGS,
  false,
);

/** Konami + developer mode + party time — disabled by default for performance and polish. */
export const PRIMARY_EASTER_EGGS_ENABLED =
  EASTER_EGGS_ENABLED &&
  parseEnvBool(import.meta.env.VITE_ENABLE_PRIMARY_EASTER_EGGS, false);
