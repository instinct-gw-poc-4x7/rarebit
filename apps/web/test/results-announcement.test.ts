// What a screen reader hears when the results appear: the player's own line only.
import { describe, expect, it } from "vitest";
import { resultsAnnouncement } from "../src/copy";

const line = (over: Record<string, unknown> = {}) => ({
  playerId: "p1",
  answer: "ברווז",
  verdict: "valid" as const,
  final: "valid" as const,
  points: 10,
  strike: false,
  ...over,
});

describe("resultsAnnouncement", () => {
  it("names the answer, the verdict and the points", () => {
    expect(resultsAnnouncement([line()], "p1")).toBe("ברווז, נכון, +10");
  });
  it("picks the player's own line, not another's", () => {
    expect(resultsAnnouncement([line({ playerId: "p2", answer: "חתול" }), line()], "p1")).toBe("ברווז, נכון, +10");
  });
  it("leaves out the points for a strike or zero points", () => {
    expect(resultsAnnouncement([line({ verdict: "invalid", final: "invalid", points: 0, strike: true })], "p1")).toBe("ברווז, לא נכון");
  });
  it("says the verdict alone when there was no answer", () => {
    expect(resultsAnnouncement([line({ answer: "", verdict: "empty", final: "invalid", points: 0 })], "p1")).toBe("בלי תשובה");
  });
  it("is empty without a line for this player", () => {
    expect(resultsAnnouncement([line()], "p9")).toBe("");
    expect(resultsAnnouncement([line()], undefined)).toBe("");
  });
});
