import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { 
  InsertUser, users, 
  admins, InsertAdmin, 
  registeredUsers, InsertRegisteredUser, 
  subscriptionCodes, InsertSubscriptionCode, 
  subscriptions, InsertSubscription, 
  auditLogs, InsertAuditLog 
} from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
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
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// ═══════════════════════════════════════════════════════
// ADMIN FUNCTIONS
// ═══════════════════════════════════════════════════════

export async function createAdmin(data: InsertAdmin) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(admins).values(data);
  return result;
}

export async function getAdminByUsername(username: string) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(admins).where(eq(admins.username, username)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function updateAdminLastLogin(adminId: number) {
  const db = await getDb();
  if (!db) return;
  await db.update(admins).set({ lastLogin: new Date() }).where(eq(admins.id, adminId));
}

// ═══════════════════════════════════════════════════════
// REGISTERED USER FUNCTIONS
// ═══════════════════════════════════════════════════════

export async function createRegisteredUser(data: InsertRegisteredUser) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(registeredUsers).values(data);
  return result;
}

export async function getRegisteredUserByToken(token: string) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(registeredUsers).where(eq(registeredUsers.userToken, token)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getAllRegisteredUsers() {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(registeredUsers);
}

export async function toggleUserActive(userId: number, isActive: boolean) {
  const db = await getDb();
  if (!db) return;
  await db.update(registeredUsers).set({ isActive }).where(eq(registeredUsers.id, userId));
}

// ═══════════════════════════════════════════════════════
// SUBSCRIPTION CODE FUNCTIONS
// ═══════════════════════════════════════════════════════

export async function createSubscriptionCode(data: InsertSubscriptionCode) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(subscriptionCodes).values(data);
  return result;
}

export async function getSubscriptionCodeByCode(code: string) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(subscriptionCodes).where(eq(subscriptionCodes.code, code)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function markCodeAsUsed(codeId: number, userId: number) {
  const db = await getDb();
  if (!db) return;
  await db.update(subscriptionCodes)
    .set({ isUsed: true, usedBy: userId, usedAt: new Date() })
    .where(eq(subscriptionCodes.id, codeId));
}

export async function getAllSubscriptionCodes() {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(subscriptionCodes);
}

// ═══════════════════════════════════════════════════════
// SUBSCRIPTION FUNCTIONS
// ═══════════════════════════════════════════════════════

export async function createSubscription(data: InsertSubscription) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(subscriptions).values(data);
  return result;
}

export async function getUserSubscription(userId: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(subscriptions)
    .where(eq(subscriptions.userId, userId))
    .limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getAllSubscriptions() {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(subscriptions);
}

// ═══════════════════════════════════════════════════════
// AUDIT LOG FUNCTIONS
// ═══════════════════════════════════════════════════════

export async function createAuditLog(data: InsertAuditLog) {
  const db = await getDb();
  if (!db) return;
  await db.insert(auditLogs).values(data);
}

export async function getAuditLogs(adminId?: number) {
  const db = await getDb();
  if (!db) return [];
  if (adminId) {
    return await db.select().from(auditLogs).where(eq(auditLogs.adminId, adminId));
  }
  return await db.select().from(auditLogs);
}
