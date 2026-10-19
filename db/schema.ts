import { sqliteTable, text } from "drizzle-orm/sqlite-core";

export const journalPosts = sqliteTable("journal_posts", {
  id: text("id").primaryKey(),
  content: text("content").notNull(),
  images: text("images").notNull().default("[]"),
  createdAt: text("created_at").notNull(),
});
