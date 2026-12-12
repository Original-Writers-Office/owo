CREATE TYPE "public"."content_status" AS ENUM('ONGOING', 'ON-HIATUS', 'CANCELLED', 'COMPLETED');--> statement-breakpoint
CREATE TYPE "public"."reading_status" AS ENUM('READING', 'COMPLETED', 'RE-READING', 'DROPPED', 'PLANNED-TO-READ');--> statement-breakpoint
CREATE TYPE "public"."review_type" AS ENUM('RECOMMENDED', 'MIXED-FEELINGS', 'NOT-RECOMMENDED');--> statement-breakpoint
CREATE TABLE "bookmarks" (
	"userId" uuid,
	"readingStatus" "reading_status" DEFAULT 'READING' NOT NULL,
	"contentId" uuid,
	"addedAt" timestamp DEFAULT now() NOT NULL,
	"updatedAt" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "comments" (
	"commentId" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"commentAuthor" uuid,
	"commentDate" timestamp DEFAULT now() NOT NULL,
	"onChapterId" uuid,
	"commentContent" text NOT NULL,
	"upvotes" bigint
);
--> statement-breakpoint
CREATE TABLE "content" (
	"contentId" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"contentSlug" text NOT NULL,
	"contentAuthor" uuid,
	"contentTitle" text NOT NULL,
	"contentDescription" text NOT NULL,
	"createdAt" timestamp DEFAULT now() NOT NULL,
	"updatedAt" timestamp DEFAULT now() NOT NULL,
	"chapters" integer DEFAULT 0 NOT NULL,
	"views" bigint,
	"status" "content_status" DEFAULT 'ONGOING' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "content_chapters" (
	"belongingToContentId" uuid,
	"contentChapterId" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"contentChapterIndex" integer NOT NULL,
	"contentChapterTitle" text NOT NULL,
	"contentChapterReleaseDate" timestamp NOT NULL,
	"chapterContent" text NOT NULL,
	"views" bigint
);
--> statement-breakpoint
CREATE TABLE "content_covers" (
	"coverIndex" integer NOT NULL,
	"uploadDate" timestamp DEFAULT now() NOT NULL,
	"contentId" uuid,
	"coverUrl" text NOT NULL
);
--> statement-breakpoint
CREATE TABLE "reviews" (
	"reviewId" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"reviewAuthor" uuid,
	"reviewDroppedAt" timestamp DEFAULT now() NOT NULL,
	"reviewEditedAt" timestamp DEFAULT now() NOT NULL,
	"reviewTitle" text NOT NULL,
	"reviewBody" text NOT NULL,
	"reviewProvidedRating" integer NOT NULL,
	"reviewType" "review_type" DEFAULT 'MIXED-FEELINGS' NOT NULL,
	"reviewOfContentId" uuid,
	"views" bigint
);
--> statement-breakpoint
CREATE TABLE "user" (
	"userId" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"userName" text NOT NULL,
	"email" text NOT NULL,
	"hashedPassword" varchar NOT NULL,
	"karma" bigint
);
--> statement-breakpoint
ALTER TABLE "bookmarks" ADD CONSTRAINT "bookmarks_userId_user_userId_fk" FOREIGN KEY ("userId") REFERENCES "public"."user"("userId") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bookmarks" ADD CONSTRAINT "bookmarks_contentId_content_contentId_fk" FOREIGN KEY ("contentId") REFERENCES "public"."content"("contentId") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "comments" ADD CONSTRAINT "comments_commentAuthor_user_userId_fk" FOREIGN KEY ("commentAuthor") REFERENCES "public"."user"("userId") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "comments" ADD CONSTRAINT "comments_onChapterId_content_chapters_contentChapterId_fk" FOREIGN KEY ("onChapterId") REFERENCES "public"."content_chapters"("contentChapterId") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "content" ADD CONSTRAINT "content_contentAuthor_user_userId_fk" FOREIGN KEY ("contentAuthor") REFERENCES "public"."user"("userId") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "content_chapters" ADD CONSTRAINT "content_chapters_belongingToContentId_content_contentId_fk" FOREIGN KEY ("belongingToContentId") REFERENCES "public"."content"("contentId") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "content_covers" ADD CONSTRAINT "content_covers_contentId_content_contentId_fk" FOREIGN KEY ("contentId") REFERENCES "public"."content"("contentId") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "reviews" ADD CONSTRAINT "reviews_reviewAuthor_user_userId_fk" FOREIGN KEY ("reviewAuthor") REFERENCES "public"."user"("userId") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "reviews" ADD CONSTRAINT "reviews_reviewOfContentId_content_contentId_fk" FOREIGN KEY ("reviewOfContentId") REFERENCES "public"."content"("contentId") ON DELETE cascade ON UPDATE no action;