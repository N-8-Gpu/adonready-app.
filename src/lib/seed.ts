import { v4 as uuid } from "uuid";
import {
  getInventory,
  getResults,
  getRoutes,
  InspectionResult,
  InventoryRecord,
  resetDatabase,
  Route,
  saveResult,
  setInventory,
  setRoutes
} from "./db";
import { calculateCommunitySignal } from "./communitySignal";

export interface SeedMetadata {
  signalScore: number;
}

export function seedDatabase(): SeedMetadata {
  resetDatabase();

  const results: InspectionResult[] = [
    {
      id: uuid(),
      description: "Sprinkler leak on the 3rd floor",
      location: "Building A",
      category: "Plumbing",
      status: "open",
      coordinates: [37.7749, -122.4194],
      createdAt: new Date().toISOString(),
      attachments: []
    },
    {
      id: uuid(),
      description: "Electrical panel overheating",
      location: "Building B",
      category: "Electrical",
      status: "closed",
      coordinates: [37.7849, -122.4094],
      createdAt: new Date(Date.now() - 86400000).toISOString(),
      attachments: []
    }
  ];

  results.forEach(saveResult);

  const routes: Route[] = [
    { id: uuid(), name: "Downtown sweep", stops: 8, updatedAt: new Date().toISOString() },
    {
      id: uuid(),
      name: "Harbor emergency",
      stops: 5,
      updatedAt: new Date(Date.now() - 2 * 86400000).toISOString()
    }
  ];
  setRoutes(routes);

  const inventory: InventoryRecord[] = [
    { id: uuid(), building: "Building A", status: "open", count: 4 },
    { id: uuid(), building: "Building B", status: "closed", count: 9 }
  ];
  setInventory(inventory);

  const signal = calculateCommunitySignal(
    results.map((result) => ({
      severity: result.status === "open" ? 8 : 2,
      endorsements: result.status === "open" ? 5 : 2,
      oppositions: result.status === "open" ? 1 : 0,
      createdAt: result.createdAt
    }))
  );

  return { signalScore: signal.score };
}

export function ensureSeeded(): SeedMetadata {
  if (getResults().length === 0 && getRoutes().length === 0 && getInventory().length === 0) {
    return seedDatabase();
  }
  const signal = calculateCommunitySignal(
    getResults().map((result) => ({
      severity: result.status === "open" ? 8 : 2,
      endorsements: result.status === "open" ? 5 : 2,
      oppositions: result.status === "open" ? 1 : 0,
      createdAt: result.createdAt
    }))
  );
  return { signalScore: signal.score };
}
