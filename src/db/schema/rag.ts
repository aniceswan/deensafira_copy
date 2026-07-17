import { sqliteTable, text, integer, blob, uniqueIndex } from "drizzle-orm/sqlite-core";

// Embeddings for RAG vector search
export const embeddings = sqliteTable(
  "embeddings",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    sourceType: text("source_type").notNull(), // "ayah" | "hadith" | "fiqh_article"
    sourceId: integer("source_id").notNull(),
    chunkIndex: integer("chunk_index").notNull().default(0),
    chunkText: text("chunk_text").notNull(),
    embedding: text("embedding").notNull(), // JSON array of floats
    metadata: text("metadata"), // JSON string
    createdAt: text("created_at").notNull().default(""),
  },
  (table) => [
    uniqueIndex("idx_embedding_source").on(
      table.sourceType,
      table.sourceId,
      table.chunkIndex
    ),
  ]
);

export const chatSessions = sqliteTable("chat_sessions", {
  id: text("id").primaryKey(), // UUID
  title: text("title"),
  createdAt: text("created_at").notNull().default(""),
  updatedAt: text("updated_at").notNull().default(""),
});

export const chatMessages = sqliteTable("chat_messages", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  sessionId: text("session_id")
    .notNull()
    .references(() => chatSessions.id),
  role: text("role").notNull(), // "user" | "assistant"
  content: text("content").notNull(),
  sources: text("sources"), // JSON array of source references
  createdAt: text("created_at").notNull().default(""),
});
