import "server-only";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { linksTable } from "@/db/schema";

export async function getOriginalUrlByShortCode(
  shortCode: string,
): Promise<string | undefined> {
  const [link] = await db
    .select({ originalUrl: linksTable.originalUrl })
    .from(linksTable)
    .where(eq(linksTable.shortCode, shortCode))
    .limit(1);

  return link?.originalUrl;
}
