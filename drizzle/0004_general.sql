ALTER TABLE "attempts" ADD COLUMN "exam" text DEFAULT 'academic' NOT NULL;--> statement-breakpoint
ALTER TABLE "study_lessons" ADD COLUMN "exam" text;--> statement-breakpoint
ALTER TABLE "test_sections" ADD COLUMN "exam" text;--> statement-breakpoint
ALTER TABLE "tests" ADD COLUMN "writing_general" text[] DEFAULT '{}'::text[] NOT NULL;