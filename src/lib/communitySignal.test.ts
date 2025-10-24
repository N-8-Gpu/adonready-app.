import { describe, expect, it } from "vitest";
import { calculateCommunitySignal, CommunitySignalInput } from "./communitySignal";

describe("calculateCommunitySignal", () => {
  it("returns zero score for empty reports", () => {
    expect(calculateCommunitySignal([])).toEqual({ score: 0, trend: "steady" });
  });

  it("boosts score for recent endorsements", () => {
    const now = new Date();
    const reports: CommunitySignalInput[] = [
      {
        severity: 7,
        endorsements: 10,
        oppositions: 2,
        createdAt: now.toISOString()
      },
      {
        severity: 7,
        endorsements: 9,
        oppositions: 2,
        createdAt: now.toISOString()
      }
    ];

    const result = calculateCommunitySignal(reports, now);
    expect(result.score).toBeGreaterThan(60);
    expect(result.trend).toBe("steady");
  });

  it("detects rising trends", () => {
    const reports: CommunitySignalInput[] = [
      {
        severity: 2,
        endorsements: 1,
        oppositions: 3,
        createdAt: new Date(Date.now() - 7 * 24 * 3600 * 1000).toISOString()
      },
      {
        severity: 8,
        endorsements: 9,
        oppositions: 1,
        createdAt: new Date().toISOString()
      }
    ];

    const result = calculateCommunitySignal(reports);
    expect(result.trend).toBe("rising");
  });
});
