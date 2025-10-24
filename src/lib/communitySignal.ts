export interface CommunitySignalInput {
  severity: number; // 0-10
  endorsements: number;
  oppositions: number;
  createdAt: string;
}

export interface CommunitySignalBreakdown {
  score: number;
  trend: "rising" | "steady" | "falling";
}

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

export function calculateCommunitySignal(
  reports: CommunitySignalInput[],
  referenceDate: Date = new Date()
): CommunitySignalBreakdown {
  if (reports.length === 0) {
    return { score: 0, trend: "steady" };
  }

  const now = referenceDate.getTime();

  const weightedScores = reports.map((report) => {
    const ageHours = (now - new Date(report.createdAt).getTime()) / 3_600_000;
    const recencyWeight = clamp(Math.exp(-ageHours / 72), 0.25, 1);
    const consensus = report.endorsements - report.oppositions;
    const consensusScore = clamp(consensus / 5, -2, 2);
    const base = report.severity * 0.6 + consensusScore * 4;
    return base * recencyWeight;
  });

  const score = clamp(
    (weightedScores.reduce((total, value) => total + value, 0) / reports.length) * 10,
    0,
    100
  );

  const sorted = [...reports].sort(
    (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
  );
  const firstHalf = sorted.slice(0, Math.ceil(sorted.length / 2));
  const secondHalf = sorted.slice(Math.ceil(sorted.length / 2));

  const average = (items: CommunitySignalInput[]): number => {
    if (items.length === 0) return 0;
    return (
      items.reduce((total, item) => total + item.severity + item.endorsements - item.oppositions, 0) /
      items.length
    );
  };

  const early = average(firstHalf);
  const late = average(secondHalf);

  const trend: CommunitySignalBreakdown["trend"] =
    late > early * 1.1 ? "rising" : late < early * 0.9 ? "falling" : "steady";

  return { score: Math.round(score * 10) / 10, trend };
}
