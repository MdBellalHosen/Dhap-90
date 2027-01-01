CREATE TABLE "answers" (
	"id" serial PRIMARY KEY NOT NULL,
	"attempt_id" integer NOT NULL,
	"question_id" text NOT NULL,
	"value" text NOT NULL,
	"correct" boolean NOT NULL,
	"reason" text,
	CONSTRAINT "answers_attempt_id_question_id_unique" UNIQUE("attempt_id","question_id")
);
--> statement-breakpoint
CREATE TABLE "attempts" (
	"id" serial PRIMARY KEY NOT NULL,
	"user_id" integer NOT NULL,
	"test_id" text NOT NULL,
	"paper" text NOT NULL,
	"mode" text NOT NULL,
	"parts" integer[],
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"started_at" timestamp with time zone,
	"deadline_at" timestamp with time zone,
	"submitted_at" timestamp with time zone,
	"responses" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"revision" integer DEFAULT 0 NOT NULL,
	"part_seconds" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"raw" integer,
	"max" integer,
	"band" real
);
--> statement-breakpoint
CREATE TABLE "band_tables" (
	"id" serial PRIMARY KEY NOT NULL,
	"paper" text NOT NULL,
	"raw_min" integer NOT NULL,
	"raw_max" integer NOT NULL,
	"band" real NOT NULL,
	CONSTRAINT "band_tables_paper_band_unique" UNIQUE("paper","band")
);
--> statement-breakpoint
CREATE TABLE "book_scores" (
	"id" serial PRIMARY KEY NOT NULL,
	"user_id" integer NOT NULL,
	"book" text NOT NULL,
	"test_no" integer NOT NULL,
	"skill" text NOT NULL,
	"raw" integer,
	"band" real,
	"taken_on" date NOT NULL
);
--> statement-breakpoint
CREATE TABLE "mistakes" (
	"id" serial PRIMARY KEY NOT NULL,
	"user_id" integer NOT NULL,
	"question_id" text,
	"skill" text NOT NULL,
	"last_value" text DEFAULT '' NOT NULL,
	"reason" text,
	"note" text DEFAULT '' NOT NULL,
	"right_answer" text DEFAULT '' NOT NULL,
	"step" integer DEFAULT 0 NOT NULL,
	"due_on" date NOT NULL,
	"times_wrong" integer DEFAULT 1 NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"fixed_at" timestamp with time zone,
	CONSTRAINT "mistakes_user_id_question_id_unique" UNIQUE("user_id","question_id")
);
--> statement-breakpoint
CREATE TABLE "question_groups" (
	"id" text PRIMARY KEY NOT NULL,
	"section_id" text NOT NULL,
	"position" integer NOT NULL,
	"type" text NOT NULL,
	"instruction" jsonb NOT NULL,
	"word_limit" jsonb,
	"title" text,
	"layout" jsonb NOT NULL,
	"options" jsonb
);
--> statement-breakpoint
CREATE TABLE "questions" (
	"id" text PRIMARY KEY NOT NULL,
	"group_id" text NOT NULL,
	"number" integer NOT NULL,
	"prompt" text,
	"options" jsonb,
	"accepted" text[] NOT NULL,
	"extra_accepted" text[] DEFAULT '{}'::text[] NOT NULL,
	"evidence" text NOT NULL,
	"explain" jsonb NOT NULL
);
--> statement-breakpoint
CREATE TABLE "test_sections" (
	"id" text PRIMARY KEY NOT NULL,
	"test_id" text NOT NULL,
	"position" integer NOT NULL,
	"skill" text NOT NULL,
	"part_no" integer NOT NULL,
	"title" text NOT NULL,
	"passage" jsonb,
	"audio" text,
	"audio_seconds" real,
	"speakers" jsonb,
	"script" jsonb,
	"starts" jsonb
);
--> statement-breakpoint
CREATE TABLE "tests" (
	"id" text PRIMARY KEY NOT NULL,
	"kind" text NOT NULL,
	"position" integer NOT NULL,
	"title_en" text NOT NULL,
	"title_bn" text NOT NULL
);
--> statement-breakpoint
ALTER TABLE "answers" ADD CONSTRAINT "answers_attempt_id_attempts_id_fk" FOREIGN KEY ("attempt_id") REFERENCES "public"."attempts"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "answers" ADD CONSTRAINT "answers_question_id_questions_id_fk" FOREIGN KEY ("question_id") REFERENCES "public"."questions"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "attempts" ADD CONSTRAINT "attempts_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "attempts" ADD CONSTRAINT "attempts_test_id_tests_id_fk" FOREIGN KEY ("test_id") REFERENCES "public"."tests"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "book_scores" ADD CONSTRAINT "book_scores_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "mistakes" ADD CONSTRAINT "mistakes_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "mistakes" ADD CONSTRAINT "mistakes_question_id_questions_id_fk" FOREIGN KEY ("question_id") REFERENCES "public"."questions"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "question_groups" ADD CONSTRAINT "question_groups_section_id_test_sections_id_fk" FOREIGN KEY ("section_id") REFERENCES "public"."test_sections"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "questions" ADD CONSTRAINT "questions_group_id_question_groups_id_fk" FOREIGN KEY ("group_id") REFERENCES "public"."question_groups"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "test_sections" ADD CONSTRAINT "test_sections_test_id_tests_id_fk" FOREIGN KEY ("test_id") REFERENCES "public"."tests"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "answers_question_id_index" ON "answers" USING btree ("question_id");--> statement-breakpoint
CREATE INDEX "attempts_user_id_submitted_at_index" ON "attempts" USING btree ("user_id","submitted_at");--> statement-breakpoint
CREATE INDEX "book_scores_user_id_taken_on_index" ON "book_scores" USING btree ("user_id","taken_on");--> statement-breakpoint
CREATE INDEX "mistakes_user_id_due_on_index" ON "mistakes" USING btree ("user_id","due_on");--> statement-breakpoint
CREATE INDEX "question_groups_section_id_index" ON "question_groups" USING btree ("section_id");--> statement-breakpoint
CREATE INDEX "questions_group_id_index" ON "questions" USING btree ("group_id");--> statement-breakpoint
CREATE INDEX "test_sections_test_id_index" ON "test_sections" USING btree ("test_id");