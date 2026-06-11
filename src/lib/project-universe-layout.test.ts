import { describe, expect, it } from "vitest";

import {

  getCardTransform,

  getPlanetTransform,

  getStableFocusIndex,

  getUniverseChapterState,

  getUniverseMoveProgress,

  getUniverseSnapPoints,

  getUniverseStoryMetrics,

  UNIVERSE_OUTRO_HOLD_VH,

  UNIVERSE_POST_INTRO_HOLD_VH,

  snapUniverseScrollProgress,

  snapUniverseScrollProgressDirectional,

} from "./project-universe-layout";



describe("project universe layout", () => {

  it("allocates scroll for intro, first-project dwell, steps, and outro", () => {

    const metrics = getUniverseStoryMetrics(5);

    expect(metrics.pinScrollEndVh).toBe(

      120 + UNIVERSE_POST_INTRO_HOLD_VH + 4 * 300 + UNIVERSE_OUTRO_HOLD_VH,

    );

    expect(metrics.postIntroHoldRatio).toBeGreaterThan(0);

    expect(metrics.movePhaseStartRatio).toBeGreaterThan(metrics.introHoldRatio);

    expect(metrics.movePhaseEndRatio).toBeLessThan(1);

  });



  it("scales orbit planets when project is in focus", () => {

    const near = getPlanetTransform(1, 1 / 4, 5);

    const far = getPlanetTransform(0, 1 / 4, 5);

    expect(near.scale).toBeGreaterThan(far.scale);

  });



  it("ramps card scale when entering focus", () => {

    const start = getCardTransform(0, 0, 5);

    const mid = getCardTransform(0, 0.5 / 4, 5);

    expect(start.scale).toBeLessThan(mid.scale);

    expect(mid.opacity).toBeGreaterThan(start.opacity);

  });



  it("shows panel when snapped on a project", () => {

    const metrics = getUniverseStoryMetrics(5);

    const { movePhaseStartRatio: moveStart, movePhaseEndRatio: moveEnd } =

      metrics;

    const scroll = moveStart + (2 / 4) * (moveEnd - moveStart);

    const state = getUniverseChapterState(

      scroll,

      5,

      metrics.introHoldRatio,

      2,

      metrics.postIntroHoldRatio,

      metrics.outroHoldRatio,

    );

    expect(state.panelOpacity).toBeGreaterThan(0.85);

    expect(state.focusZoom).toBeGreaterThan(0.85);

    expect(state.isIntro).toBe(false);

  });



  it("holds stable focus index across midpoint jitter", () => {

    expect(getStableFocusIndex(0.52, 5, 0)).toBe(0);

    expect(getStableFocusIndex(0.72, 5, 0)).toBe(1);

    expect(getStableFocusIndex(0.35, 5, 1)).toBe(1);

    expect(getStableFocusIndex(0.25, 5, 1)).toBe(0);

  });



  it("dwells on first project before moveProgress advances", () => {

    const metrics = getUniverseStoryMetrics(5);

    const { introHoldRatio: intro, postIntroHoldRatio: post, outroHoldRatio: outro, movePhaseStartRatio: moveStart } =

      metrics;

    const midFirst = (intro + moveStart) * 0.5;



    expect(getUniverseMoveProgress(midFirst, intro, post, outro)).toBe(0);



    const growing = getUniverseChapterState(midFirst, 5, intro, 0, post, outro);

    expect(growing.focusIndex).toBe(0);

    expect(growing.moveProgress).toBe(0);

    expect(growing.contentReveal).toBeGreaterThan(0.2);

    expect(growing.contentReveal).toBeLessThan(1);



    const ready = getUniverseChapterState(moveStart, 5, intro, 0, post, outro);

    expect(ready.moveProgress).toBe(0);

    expect(ready.contentReveal).toBe(1);

    expect(ready.panelOpacity).toBeGreaterThan(0.85);

  });



  it("keeps last project at full focus through outro scroll", () => {

    const metrics = getUniverseStoryMetrics(5);

    const { introHoldRatio: intro, postIntroHoldRatio: post, outroHoldRatio: outro, movePhaseEndRatio: moveEnd } =

      metrics;

    const midOutro = (moveEnd + 1) * 0.5;



    expect(getUniverseMoveProgress(midOutro, intro, post, outro)).toBe(1);



    const state = getUniverseChapterState(midOutro, 5, intro, 4, post, outro);

    expect(state.moveProgress).toBe(1);

    expect(state.focusIndex).toBe(4);

    expect(state.panelOpacity).toBeGreaterThan(0.85);

  });



  it("keeps hero hidden during intro hold", () => {

    const hold = getUniverseStoryMetrics(5).introHoldRatio;

    const intro = getUniverseChapterState(hold * 0.5, 5, hold);

    expect(intro.isIntro).toBe(true);

    expect(intro.contentReveal).toBe(0);

    expect(intro.panelOpacity).toBe(0);

    const planet = getPlanetTransform(0, 0, 5, 0);

    expect(planet.scale).toBeLessThan(0.2);

  });



  it("snaps to discrete project steps", () => {

    const hold = getUniverseStoryMetrics(5).introHoldRatio;

    const snapped = snapUniverseScrollProgress(hold + 0.4, 5, hold);

    expect(snapped).toBeGreaterThanOrEqual(hold);

    expect(snapped).toBeLessThanOrEqual(1);

  });



  it("exposes snap points from first-project dwell through move end", () => {

    const metrics = getUniverseStoryMetrics(5);

    const points = getUniverseSnapPoints(5);

    expect(points[0]).toBe(0);

    expect(points).toHaveLength(6);

    expect(points[1]).toBeCloseTo(metrics.movePhaseStartRatio, 5);

    expect(points[points.length - 1]).toBeCloseTo(metrics.movePhaseEndRatio, 5);

  });



  it("directional snap never pulls backward when scrolling down", () => {

    const hold = getUniverseStoryMetrics(5).introHoldRatio;

    const midBetween = hold + 0.12;

    const down = snapUniverseScrollProgressDirectional(midBetween, 5, hold, 1);

    expect(down).toBeGreaterThan(midBetween);

  });



  it("directional snap moves backward only when scrolling up", () => {

    const hold = getUniverseStoryMetrics(5).introHoldRatio;

    const points = getUniverseSnapPoints(5);

    const mid = (points[2] + points[1]) / 2;

    const up = snapUniverseScrollProgressDirectional(mid, 5, hold, -1);

    expect(up).toBeLessThan(mid);

  });

});

