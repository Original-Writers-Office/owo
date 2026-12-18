import { pgEnum, pgTable, serial, integer, boolean, index, text, uuid, varchar, timestamp, bigint } from 'drizzle-orm/pg-core';
import { relations } from "drizzle-orm";

export const user = pgTable("user", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  emailVerified: boolean("email_verified").default(false).notNull(),
  image: text("image"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at")
    .defaultNow()
    .$onUpdate(() => /* @__PURE__ */ new Date())
    .notNull(),

  username: text("username").unique(),
  displayUsername: text("display_username"),
  karma: bigint("karma", { mode: "number" }).default(0),
});
export type User = typeof user.$inferInsert

export const session = pgTable(
  "session",
  {
    id: text("id").primaryKey(),
    expiresAt: timestamp("expires_at").notNull(),
    token: text("token").notNull().unique(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at")
      .$onUpdate(() => /* @__PURE__ */ new Date())
      .notNull(),
    ipAddress: text("ip_address"),
    userAgent: text("user_agent"),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
  },
  (table) => [index("session_userId_idx").on(table.userId)],
);

export const account = pgTable(
  "account",
  {
    id: text("id").primaryKey(),
    accountId: text("account_id").notNull(),
    providerId: text("provider_id").notNull(),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    accessToken: text("access_token"),
    refreshToken: text("refresh_token"),
    idToken: text("id_token"),
    accessTokenExpiresAt: timestamp("access_token_expires_at"),
    refreshTokenExpiresAt: timestamp("refresh_token_expires_at"),
    scope: text("scope"),
    password: text("password"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at")
      .$onUpdate(() => /* @__PURE__ */ new Date())
      .notNull(),
  },
  (table) => [index("account_userId_idx").on(table.userId)],
);

export const verification = pgTable(
  "verification",
  {
    id: text("id").primaryKey(),
    identifier: text("identifier").notNull(),
    value: text("value").notNull(),
    expiresAt: timestamp("expires_at").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at")
      .defaultNow()
      .$onUpdate(() => /* @__PURE__ */ new Date())
      .notNull(),
  },
  (table) => [index("verification_identifier_idx").on(table.identifier)],
);

export const userRelations = relations(user, ({ many }) => ({
  sessions: many(session),
  accounts: many(account),
}));

export const sessionRelations = relations(session, ({ one }) => ({
  user: one(user, {
    fields: [session.userId],
    references: [user.id],
  }),
}));

export const accountRelations = relations(account, ({ one }) => ({
  user: one(user, {
    fields: [account.userId],
    references: [user.id],
  }),
}));


export const contentStatus = pgEnum("content_status", [
  "ONGOING",
  "ON-HIATUS",
  "CANCELLED",
  "COMPLETED"
])

export const content = pgTable("content", {
  contentId: uuid().defaultRandom().notNull().primaryKey(),
  contentSlug: text().notNull(),
  contentAuthor: text().references(() => user.id, { onDelete: 'no action' }),
  contentTitle: text().notNull(),
  contentDescription: text().notNull(),

  createdAt: timestamp().notNull().defaultNow(),
  updatedAt: timestamp().notNull().defaultNow(),

  chapters: integer().notNull().default(0),
  views: bigint("views", { mode: "number" }),
  status: contentStatus().notNull().default("ONGOING")
})

export const contentChapters = pgTable("content_chapters", {
  belongingToContentId: uuid().references(() => content.contentId, { onDelete: "cascade" }),
  
  contentChapterId: uuid().defaultRandom().primaryKey(),
  contentChapterIndex: integer().notNull(),
  contentChapterTitle: text().notNull(),
  contentChapterReleaseDate: timestamp().notNull(),
  
  chapterContent: text().notNull(),

  views: bigint("views", { mode: "number" })
})

export const comments = pgTable("comments", {
  commentId: uuid().defaultRandom().primaryKey(),
  commentAuthor: text().references(() => user.id, { onDelete: "no action" }),
  commentDate: timestamp().notNull().defaultNow(),
  onChapterId: uuid().references(() => contentChapters.contentChapterId, { onDelete: "cascade" }),

  commentContent: text().notNull(),
  upvotes: bigint("upvotes", {mode: "number"})
})

export const reviewTypeEnum = pgEnum("review_type", [
  "RECOMMENDED",
  "MIXED-FEELINGS",
  "NOT-RECOMMENDED"
])
export const reviews = pgTable("reviews", {
  reviewId: uuid().defaultRandom().primaryKey(),
  reviewAuthor: text().references(() => user.id, { onDelete: "no action" }),
  reviewDroppedAt: timestamp().notNull().defaultNow(),
  reviewEditedAt: timestamp().notNull().defaultNow(),

  reviewTitle: text().notNull(),
  reviewBody: text().notNull(),
  reviewProvidedRating: integer().notNull(),
  reviewType: reviewTypeEnum().notNull().default("MIXED-FEELINGS"),

  reviewOfContentId: uuid().references(() => content.contentId, { onDelete: 'cascade' }),

  views: bigint("views", { mode: 'number' }),
  upvotes: bigint("views", {mode: 'number'})
})

export const contentCovers = pgTable("content_covers", {
  coverIndex: integer().notNull(),
  uploadDate: timestamp().notNull().defaultNow(),
  contentId: uuid().references(() => content.contentId, { onDelete: 'cascade' }),
  coverUrl: text().notNull()
})

export const novelReadingStatus = pgEnum("reading_status", [
  "READING",
  "COMPLETED",
  "RE-READING",
  "DROPPED",
  "PLANNED-TO-READ"
])

export const bookmarks = pgTable("bookmarks", {
  userId: text().references(() => user.id, { onDelete: 'cascade' }),
  readingStatus: novelReadingStatus().notNull().default("READING"),
  contentId: uuid().references(() => content.contentId, { onDelete: "cascade" }),
  addedAt: timestamp().notNull().defaultNow(),
  updatedAt: timestamp().notNull().defaultNow(),
})