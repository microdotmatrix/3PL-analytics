import { text, timestamp, uuid } from "drizzle-orm/pg-core";
import { pgTable } from "../utils";

export const PostsTable = pgTable("posts", {
  id: uuid("id").notNull().primaryKey(),
  title: text("title").notNull(),
  content: text("content").notNull(),
  createdAt: timestamp("created_at")
    .$defaultFn(() => new Date())
    .notNull(),
  updatedAt: timestamp("updated_at")
    .$defaultFn(() => new Date())
    .notNull(),
});
    