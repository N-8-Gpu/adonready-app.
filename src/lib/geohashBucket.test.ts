import { describe, expect, it } from "vitest";
import { bucketDistance, toGeohashBucket } from "./geohashBucket";

describe("geohash buckets", () => {
  it("produces deterministic hashes", () => {
    const coordinate = { lat: 37.7749, lng: -122.4194 };
    expect(toGeohashBucket(coordinate, 6)).toBe(toGeohashBucket(coordinate, 6));
  });

  it("throws on invalid precision", () => {
    expect(() => toGeohashBucket({ lat: 0, lng: 0 }, 0)).toThrowError();
  });

  it("calculates bucket distance", () => {
    const a = toGeohashBucket({ lat: 37.7749, lng: -122.4194 }, 5);
    const b = toGeohashBucket({ lat: 37.8, lng: -122.4 }, 5);
    expect(bucketDistance(a, b)).toBeLessThanOrEqual(5);
  });
});
