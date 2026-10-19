import { sqliteTable, text } from "drizzle-orm/sqlite-core";

export const journalPosts = sqliteTable("journal_posts", {
  id: text("id").primaryKey(),
  content: text("content").notNull(),
  images: text("images").notNull().default("[]"),
  createdAt: text("created_at").notNull(),
});

export const interestCards = sqliteTable("interest_cards", {
  id: text("id").primaryKey(),
  category: text("category").notNull(),
  title: text("title").notNull(),
  subtitle: text("subtitle").notNull().default(""),
  description: text("description").notNull(),
  imageKey: text("image_key").notNull(),
  createdAt: text("created_at").notNull(),
});
