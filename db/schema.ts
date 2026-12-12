import { defineRelations } from "drizzle-orm";
import {
  index,
  integer,
  pgTable,
  text,
  timestamp,
  varchar,
} from "drizzle-orm/pg-core";

export const linksTable = pgTable(
  "links",
  {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    // Clerk user ID; null for anonymous links
    userId: text("user_id"),
    shortCode: varchar("short_code", { length: 32 }).notNull().unique(),
    originalUrl: text("original_url").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (table) => [index("links_user_id_idx").on(table.userId)],
);

export const clicksTable = pgTable(
  "clicks",
  {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    linkId: integer("link_id")
      .notNull()
      .references(() => linksTable.id, { onDelete: "cascade" }),
    clickedAt: timestamp("clicked_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    referrer: text(),
    userAgent: text("user_agent"),
    // ISO 3166-1 alpha-2 country code
    country: varchar({ length: 2 }),
  },
  (table) => [
    index("clicks_link_id_clicked_at_idx").on(table.linkId, table.clickedAt),
  ],
);

export const relations = defineRelations({ linksTable, clicksTable }, (r) => ({
  linksTable: {
    clicks: r.many.clicksTable(),
  },
  clicksTable: {
    link: r.one.linksTable({
      from: r.clicksTable.linkId,
      to: r.linksTable.id,
    }),
  },
}));

export type Link = typeof linksTable.$inferSelect;
export type NewLink = typeof linksTable.$inferInsert;
export type Click = typeof clicksTable.$inferSelect;
export type NewClick = typeof clicksTable.$inferInsert;
