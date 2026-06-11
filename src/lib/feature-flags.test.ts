import { describe, expect, it } from "vitest";
import { parseEnvBool } from "./feature-flags";

describe("parseEnvBool", () => {
  it("defaults to false when unset", () => {
    expect(parseEnvBool(undefined, false)).toBe(false);
    expect(parseEnvBool("", false)).toBe(false);
  });

  it("parses true values", () => {
    expect(parseEnvBool("true", false)).toBe(true);
    expect(parseEnvBool("TRUE", false)).toBe(true);
    expect(parseEnvBool("1", false)).toBe(true);
  });

  it("parses false values", () => {
    expect(parseEnvBool("false", true)).toBe(false);
    expect(parseEnvBool("0", true)).toBe(false);
  });
});
