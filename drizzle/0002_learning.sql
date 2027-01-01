CREATE TABLE "practice_results" (
	"id" serial PRIMARY KEY NOT NULL,
	"user_id" integer NOT NULL,
	"kind" text NOT NULL,
	"key" text NOT NULL,
	"score" integer NOT NULL,
	"total" integer NOT NULL,
	"speed" integer,
	"done_on" date NOT NULL,
	"done_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "study_lessons" (
	"id" text PRIMARY KEY NOT NULL,
	"kind" text NOT NULL,
	"position" integer NOT NULL,
	"day_no" integer,
	"slot" text,
	"title_en" text NOT NULL,
	"title_bn" text NOT NULL,
	"minutes" integer NOT NULL,
	"body" jsonb NOT NULL
);
--> statement-breakpoint
CREATE TABLE "submissions" (
	"id" serial PRIMARY KEY NOT NULL,
	"user_id" integer NOT NULL,
	"lesson_id" text NOT NULL,
	"text" text NOT NULL,
	"word_count" integer NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "submissions_user_id_lesson_id_unique" UNIQUE("user_id","lesson_id")
);
--> statement-breakpoint
CREATE TABLE "word_reviews" (
	"id" serial PRIMARY KEY NOT NULL,
	"user_id" integer NOT NULL,
	"word_id" text NOT NULL,
	"step" integer DEFAULT 0 NOT NULL,
	"due_on" date,
	"right" integer DEFAULT 0 NOT NULL,
	"wrong" integer DEFAULT 0 NOT NULL,
	"sentence" text DEFAULT '' NOT NULL,
	"last_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "word_reviews_user_id_word_id_unique" UNIQUE("user_id","word_id")
);
--> statement-breakpoint
CREATE TABLE "words" (
	"id" text PRIMARY KEY NOT NULL,
	"user_id" integer,
	"position" integer DEFAULT 0 NOT NULL,
	"en" text NOT NULL,
	"pos" text NOT NULL,
	"bn" text NOT NULL,
	"meaning" text DEFAULT '' NOT NULL,
	"example" text DEFAULT '' NOT NULL,
	"example_bn" text DEFAULT '' NOT NULL,
	"goes_with" text DEFAULT '' NOT NULL,
	"ipa" text DEFAULT '' NOT NULL,
	"day_no" integer,
	"audio" text,
	"clip" jsonb,
	"source" text DEFAULT '' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "mistakes" ADD COLUMN "exercise_key" text;--> statement-breakpoint
ALTER TABLE "practice_results" ADD CONSTRAINT "practice_results_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "submissions" ADD CONSTRAINT "submissions_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "submissions" ADD CONSTRAINT "submissions_lesson_id_study_lessons_id_fk" FOREIGN KEY ("lesson_id") REFERENCES "public"."study_lessons"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "word_reviews" ADD CONSTRAINT "word_reviews_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "word_reviews" ADD CONSTRAINT "word_reviews_word_id_words_id_fk" FOREIGN KEY ("word_id") REFERENCES "public"."words"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "words" ADD CONSTRAINT "words_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "practice_results_user_id_kind_key_index" ON "practice_results" USING btree ("user_id","kind","key");--> statement-breakpoint
CREATE INDEX "study_lessons_day_no_index" ON "study_lessons" USING btree ("day_no");--> statement-breakpoint
CREATE INDEX "word_reviews_user_id_due_on_index" ON "word_reviews" USING btree ("user_id","due_on");--> statement-breakpoint
CREATE INDEX "words_day_no_index" ON "words" USING btree ("day_no");--> statement-breakpoint
CREATE INDEX "words_user_id_index" ON "words" USING btree ("user_id");--> statement-breakpoint
ALTER TABLE "mistakes" ADD CONSTRAINT "mistakes_user_id_exercise_key_unique" UNIQUE("user_id","exercise_key");