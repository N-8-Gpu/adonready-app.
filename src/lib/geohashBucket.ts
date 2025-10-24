export interface Coordinate {
  lat: number;
  lng: number;
}

const BASE32 = "0123456789bcdefghjkmnpqrstuvwxyz";

export function toGeohashBucket({ lat, lng }: Coordinate, precision = 5): string {
  if (precision <= 0 || !Number.isFinite(lat) || !Number.isFinite(lng)) {
    throw new Error("Invalid coordinate or precision");
  }

  let minLat = -90;
  let maxLat = 90;
  let minLng = -180;
  let maxLng = 180;

  let hash = "";
  let isEven = true;
  let bit = 0;
  let ch = 0;

  while (hash.length < precision) {
    if (isEven) {
      const mid = (minLng + maxLng) / 2;
      if (lng >= mid) {
        ch |= 1 << (4 - bit);
        minLng = mid;
      } else {
        maxLng = mid;
      }
    } else {
      const mid = (minLat + maxLat) / 2;
      if (lat >= mid) {
        ch |= 1 << (4 - bit);
        minLat = mid;
      } else {
        maxLat = mid;
      }
    }

    isEven = !isEven;
    if (bit < 4) {
      bit += 1;
    } else {
      hash += BASE32[ch];
      bit = 0;
      ch = 0;
    }
  }

  return hash;
}

export function bucketDistance(a: string, b: string): number {
  const length = Math.min(a.length, b.length);
  let mismatchIndex = length;
  for (let index = 0; index < length; index += 1) {
    if (a[index] !== b[index]) {
      mismatchIndex = index;
      break;
    }
  }
  return length - mismatchIndex;
}
