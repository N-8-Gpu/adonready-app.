export type Role = "resident" | "landlord" | "operations" | "sponsor";

export interface Session {
  userId: string;
  name: string;
  role: Role;
  featureFlags: Record<string, boolean>;
}

const mockSessions: Record<string, Session> = {
  resident: {
    userId: "resident-1",
    name: "Jamie Resident",
    role: "resident",
    featureFlags: { heatmap: true, certificate: true, sponsorship: false }
  },
  landlord: {
    userId: "landlord-1",
    name: "Casey Landlord",
    role: "landlord",
    featureFlags: { heatmap: true, certificate: true, sponsorship: true }
  },
  operations: {
    userId: "ops-1",
    name: "River Ops",
    role: "operations",
    featureFlags: { heatmap: true, certificate: false, sponsorship: false }
  }
};

export function getSession(role: keyof typeof mockSessions = "resident"): Session {
  return mockSessions[role];
}

export function hasFeature(session: Session, flag: string): boolean {
  return Boolean(session.featureFlags[flag]);
}

export function assertRole(session: Session, roles: Role[]): void {
  if (!roles.includes(session.role)) {
    throw new Error(`User role ${session.role} is not allowed`);
  }
}
