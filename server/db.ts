import { and, desc, eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertSavedScenario, InsertSimulation, InsertUser, InsertUserSettings, savedScenarios, simulations, userSettings, users } from "../drizzle/schema";
import { ENV } from "./_core/env";

let _db: ReturnType<typeof drizzle> | null = null;

export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) throw new Error("User openId is required for upsert");
  const db = await getDb();
  if (!db) { console.warn("[Database] Cannot upsert user: database not available"); return; }
  const values: InsertUser = { openId: user.openId };
  const updateSet: Record<string, unknown> = {};
  const textFields = ["name", "email", "loginMethod"] as const;
  for (const field of textFields) {
    if (user[field] !== undefined) { values[field] = user[field] ?? null; updateSet[field] = user[field] ?? null; }
  }
  if (user.lastSignedIn !== undefined) { values.lastSignedIn = user.lastSignedIn; updateSet.lastSignedIn = user.lastSignedIn; }
  if (user.role !== undefined) { values.role = user.role; updateSet.role = user.role; }
  else if (user.openId === ENV.ownerOpenId) { values.role = "admin"; updateSet.role = "admin"; }
  if (!values.lastSignedIn) values.lastSignedIn = new Date();
  if (Object.keys(updateSet).length === 0) updateSet.lastSignedIn = new Date();
  await db.insert(users).values(values).onDuplicateKeyUpdate({ set: updateSet });
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);
  return result[0];
}

export async function listSimulations(userId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(simulations).where(eq(simulations.userId, userId)).orderBy(desc(simulations.createdAt));
}

export async function getSimulationById(userId: number, id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(simulations).where(and(eq(simulations.userId, userId), eq(simulations.id, id))).limit(1);
  return result[0];
}

export async function createSimulation(data: InsertSimulation) {
  const db = await getDb();
  if (!db) throw new Error("Database is not available");
  const utcNow = new Date(Date.now());
  const result = await db.insert(simulations).values({ ...data, createdAt: data.createdAt ?? utcNow, updatedAt: data.updatedAt ?? utcNow });
  return getSimulationById(data.userId, Number(result[0].insertId));
}

export async function deleteSimulation(userId: number, id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database is not available");
  await db.delete(simulations).where(and(eq(simulations.userId, userId), eq(simulations.id, id)));
}

export async function listSavedScenarios(userId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(savedScenarios).where(eq(savedScenarios.userId, userId)).orderBy(desc(savedScenarios.createdAt));
}

export async function createSavedScenario(data: InsertSavedScenario) {
  const db = await getDb();
  if (!db) throw new Error("Database is not available");
  const utcNow = new Date(Date.now());
  const result = await db.insert(savedScenarios).values({ ...data, createdAt: data.createdAt ?? utcNow });
  const rows = await db.select().from(savedScenarios).where(and(eq(savedScenarios.userId, data.userId), eq(savedScenarios.id, Number(result[0].insertId)))).limit(1);
  return rows[0];
}

export async function deleteSavedScenario(userId: number, id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database is not available");
  await db.delete(savedScenarios).where(and(eq(savedScenarios.userId, userId), eq(savedScenarios.id, id)));
}

export async function getUserSettings(userId: number) {
  const db = await getDb();
  if (!db) return undefined;
  const rows = await db.select().from(userSettings).where(eq(userSettings.userId, userId)).limit(1);
  return rows[0];
}

export async function upsertUserSettings(data: InsertUserSettings) {
  const db = await getDb();
  if (!db) throw new Error("Database is not available");
  const { userId, theme = "light", llmEnabled = false } = data;
  const utcNow = new Date(Date.now());
  await db.insert(userSettings).values({ userId, theme, llmEnabled, createdAt: data.createdAt ?? utcNow, updatedAt: data.updatedAt ?? utcNow }).onDuplicateKeyUpdate({ set: { theme, llmEnabled, updatedAt: utcNow } });
  return getUserSettings(userId);
}
