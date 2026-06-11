import { describe, expect, it } from "vitest";
import {
  resolveHeaderVisible,
  resolveScrollIntent,
  HEADER_MIN_HIDE_PX,
  HEADER_TOP_LOCK_PX,
} from "./useHeaderScrollVisibility";

describe("resolveScrollIntent", () => {
  it("detects direction from delta", () => {
    expect(resolveScrollIntent(6, 0, 0)).toBe("down");
    expect(resolveScrollIntent(-6, 0, 0)).toBe("up");
  });

  it("uses lenis velocity when delta is small", () => {
    expect(resolveScrollIntent(1, 1, 0.5)).toBe("down");
    expect(resolveScrollIntent(1, -1, -0.5)).toBe("up");
  });
});

describe("resolveHeaderVisible", () => {
  it("stays visible at the top", () => {
    expect(resolveHeaderVisible(0, "down", false, true, true)).toBe(true);
    expect(resolveHeaderVisible(HEADER_TOP_LOCK_PX, "down", false, true, true)).toBe(
      true,
    );
  });

  it("hides on scroll down past threshold", () => {
    expect(
      resolveHeaderVisible(HEADER_MIN_HIDE_PX + 20, "down", false, true, true),
    ).toBe(false);
  });

  it("shows on scroll up", () => {
    expect(
      resolveHeaderVisible(HEADER_MIN_HIDE_PX + 200, "up", false, true, false),
    ).toBe(true);
  });

  it("stays visible when menu is open", () => {
    expect(
      resolveHeaderVisible(HEADER_MIN_HIDE_PX + 200, "down", true, true, false),
    ).toBe(true);
  });
});
