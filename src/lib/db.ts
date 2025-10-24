export type ResultStatus = "open" | "closed";

export interface InspectionResult {
  id: string;
  description: string;
  location: string;
  category: string;
  status: ResultStatus;
  coordinates: [number, number];
  createdAt: string;
  attachments: string[];
}

export interface Route {
  id: string;
  name: string;
  stops: number;
  updatedAt: string;
}

export interface InventoryRecord {
  id: string;
  building: string;
  status: ResultStatus;
  count: number;
}

interface DatabaseShape {
  results: Map<string, InspectionResult>;
  routes: Route[];
  inventory: InventoryRecord[];
}

declare global {
  // eslint-disable-next-line no-var
  var __adonreadyDb: DatabaseShape | undefined;
}

function createDatabase(): DatabaseShape {
  return {
    results: new Map(),
    routes: [],
    inventory: []
  };
}

function getDatabase(): DatabaseShape {
  if (!globalThis.__adonreadyDb) {
    globalThis.__adonreadyDb = createDatabase();
  }
  return globalThis.__adonreadyDb;
}

export function saveResult(result: InspectionResult): void {
  const db = getDatabase();
  db.results.set(result.id, result);
}

export function getResult(id: string): InspectionResult | undefined {
  return getDatabase().results.get(id);
}

export function getResults(): InspectionResult[] {
  return Array.from(getDatabase().results.values()).sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export function setRoutes(routes: Route[]): void {
  getDatabase().routes = routes;
}

export function getRoutes(): Route[] {
  return getDatabase().routes;
}

export function setInventory(records: InventoryRecord[]): void {
  getDatabase().inventory = records;
}

export function getInventory(): InventoryRecord[] {
  return getDatabase().inventory;
}

export function resetDatabase(): void {
  globalThis.__adonreadyDb = createDatabase();
}
