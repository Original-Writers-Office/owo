import { pgEnum, pgTable, serial, integer, text, uuid, varchar, timestamp, bigint } from 'drizzle-orm/pg-core';

export const user = pgTable("user", {
  userId: uuid().defaultRandom().notNull().primaryKey(),
  userName: text().notNull(),
  email: text().notNull(),
  hashedPassword: varchar().notNull(),

  karma: bigint("karma", {mode: "number"}),
})

export const contentStatus = pgEnum("content_status", [
  "ONGOING",
  "ON-HIATUS",
  "CANCELLED",
  "COMPLETED"
])

export const content = pgTable("content", {
  contentId: uuid().defaultRandom().notNull().primaryKey(),
  contentSlug: text().notNull(),
  contentAuthor: uuid().references(() => user.userId, { onDelete: 'no action' }),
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
  commentAuthor: uuid().references(() => user.userId, { onDelete: "no action" }),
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
  reviewAuthor: uuid().references(() => user.userId, { onDelete: "no action" }),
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
  userId: uuid().references(() => user.userId, { onDelete: 'cascade' }),
  readingStatus: novelReadingStatus().notNull().default("READING"),
  contentId: uuid().references(() => content.contentId, { onDelete: "cascade" }),
  addedAt: timestamp().notNull().defaultNow(),
  updatedAt: timestamp().notNull().defaultNow(),
})