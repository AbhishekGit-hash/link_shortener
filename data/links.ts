import "server-only";
import { and, desc, eq } from "drizzle-orm";
import { getDb } from "@/db";
import { linksTable, type Link } from "@/db/schema";

export async function getLinksByUserId(userId: string): Promise<Link[]> {
  return getDb()
    .select()
    .from(linksTable)
    .where(eq(linksTable.userId, userId))
    .orderBy(desc(linksTable.createdAt));
}

export async function isShortCodeInUse(
  shortCode: string,
  excludingLinkId?: number,
): Promise<boolean> {
  const [existingLink] = await getDb()
    .select({ id: linksTable.id })
    .from(linksTable)
    .where(eq(linksTable.shortCode, shortCode))
    .limit(1);

  return existingLink !== undefined && existingLink.id !== excludingLinkId;
}

export async function getOriginalUrlByShortCode(
  shortCode: string,
): Promise<string | undefined> {
  const [link] = await getDb()
    .select({ originalUrl: linksTable.originalUrl })
    .from(linksTable)
    .where(eq(linksTable.shortCode, shortCode))
    .limit(1);

  return link?.originalUrl;
}

export async function getLinkByIdForUser(
  id: number,
  userId: string,
): Promise<Link | null> {
  const [link] = await getDb()
    .select()
    .from(linksTable)
    .where(and(eq(linksTable.id, id), eq(linksTable.userId, userId)))
    .limit(1);

  return link ?? null;
}

export async function createLinkForUser(input: {
  userId: string;
  originalUrl: string;
  shortCode: string;
}): Promise<Link> {
  const [link] = await getDb()
    .insert(linksTable)
    .values(input)
    .returning();

  if (!link) {
    throw new Error("The link could not be created.");
  }

  return link;
}

export async function updateLinkForUser(
  id: number,
  userId: string,
  input: { originalUrl: string; shortCode: string },
): Promise<Link | null> {
  const [link] = await getDb()
    .update(linksTable)
    .set(input)
    .where(and(eq(linksTable.id, id), eq(linksTable.userId, userId)))
    .returning();

  return link ?? null;
}

export async function deleteLinkForUser(
  id: number,
  userId: string,
): Promise<boolean> {
  const deletedLinks = await getDb()
    .delete(linksTable)
    .where(and(eq(linksTable.id, id), eq(linksTable.userId, userId)))
    .returning({ id: linksTable.id });

  return deletedLinks.length > 0;
}
