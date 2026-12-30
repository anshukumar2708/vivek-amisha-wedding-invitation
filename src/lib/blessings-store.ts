import { randomUUID } from "node:crypto";

import { MongoClient, type Collection } from "mongodb";

/**
 * Storage for the Blessings Wall: one MongoDB collection. Server-only.
 *
 * Needs `MONGODB_URI` (see `.env.example`), in `.env.local` on this machine
 * and in the hosting provider's environment variables for the live site.
 *
 * The cluster is shared with other projects: `wedding.blessings` belongs to a
 * different invitation. The names below are fixed here rather than read from
 * the environment, so this app only ever touches its own collection.
 */
const DATABASE = "wedding";
const COLLECTION = "blessings_pravin_vivek";

interface Blessing {
  id: string;
  name: string;
  message: string;
  /** ISO timestamp. */
  createdAt: string;
}

interface StoredBlessing {
  _id: string;
  name: string;
  message: string;
  createdAt: Date;
  /** Hashed visitor key, used only for rate limiting. Never sent to clients. */
  clientKey: string;
}

/**
 * One client, and so one connection pool, per server. Parked on `globalThis`
 * so hot reloads in development do not open a new pool each time. The driver
 * connects on first use and reconnects by itself.
 */
const globalForStore = globalThis as typeof globalThis & { _blessingsClient?: MongoClient };

function blessings(): Collection<StoredBlessing> {
  if (!globalForStore._blessingsClient) {
    const uri = process.env.MONGODB_URI?.trim();
    if (!uri) throw new Error("MONGODB_URI is not set");
    globalForStore._blessingsClient = new MongoClient(uri, {
      maxPoolSize: 5,
      // Fail within a guest's patience rather than the default 30 seconds.
      serverSelectionTimeoutMS: 8000,
    });
  }
  return globalForStore._blessingsClient.db(DATABASE).collection<StoredBlessing>(COLLECTION);
}

/** Newest first. */
export async function listBlessings(limit = 200): Promise<Blessing[]> {
  const stored = await blessings()
    .find({}, { projection: { clientKey: 0 } })
    .sort({ createdAt: -1 })
    .limit(limit)
    .toArray();
  return stored.map(({ _id, name, message, createdAt }) => ({
    id: _id,
    name,
    message,
    createdAt: createdAt.toISOString(),
  }));
}

export async function addBlessing(
  name: string,
  message: string,
  clientKey: string,
): Promise<Blessing> {
  const id = randomUUID();
  const createdAt = new Date();
  await blessings().insertOne({ _id: id, name, message, createdAt, clientKey });
  return { id, name, message, createdAt: createdAt.toISOString() };
}

/** Allows `limit` blessings per `windowSeconds` from one visitor key. */
export async function allowPost(clientKey: string, limit = 5, windowSeconds = 600): Promise<boolean> {
  const since = new Date(Date.now() - windowSeconds * 1000);
  const recent = await blessings().countDocuments({ clientKey, createdAt: { $gte: since } });
  return recent < limit;
}
