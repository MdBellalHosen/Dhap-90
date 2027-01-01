CREATE TABLE "ai_calls" (
	"id" serial PRIMARY KEY NOT NULL,
	"at" timestamp with time zone DEFAULT now() NOT NULL,
	"purpose" text NOT NULL,
	"provider" text NOT NULL,
	"model" text NOT NULL,
	"status" integer NOT NULL,
	"ms" integer NOT NULL,
	"tokens_in" integer DEFAULT 0 NOT NULL,
	"tokens_out" integer DEFAULT 0 NOT NULL
);
--> statement-breakpoint
CREATE TABLE "ai_scores" (
	"id" serial PRIMARY KEY NOT NULL,
	"submission_id" integer NOT NULL,
	"provider" text NOT NULL,
	"model" text NOT NULL,
	"rules" text NOT NULL,
	"criteria" jsonb NOT NULL,
	"average" real,
	"offset" real DEFAULT 0 NOT NULL,
	"feedback" jsonb NOT NULL,
	"fluency" jsonb,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "calibration_essays" (
	"id" serial PRIMARY KEY NOT NULL,
	"user_id" integer NOT NULL,
	"part" integer NOT NULL,
	"question" text NOT NULL,
	"text" text NOT NULL,
	"known" real NOT NULL,
	"given" real,
	"model" text,
	"rules" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "change_log" (
	"id" serial PRIMARY KEY NOT NULL,
	"user_id" integer NOT NULL,
	"action" text NOT NULL,
	"label" jsonb NOT NULL,
	"before" jsonb,
	"after" jsonb,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"undone_at" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "chat_messages" (
	"id" serial PRIMARY KEY NOT NULL,
	"user_id" integer NOT NULL,
	"role" text NOT NULL,
	"content" text NOT NULL,
	"actions" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "prompts" (
	"id" text PRIMARY KEY NOT NULL,
	"skill" text NOT NULL,
	"part" integer NOT NULL,
	"position" integer NOT NULL,
	"form" text,
	"topic" text NOT NULL,
	"title_en" text NOT NULL,
	"title_bn" text NOT NULL,
	"body" jsonb NOT NULL,
	"audio" text
);
--> statement-breakpoint
CREATE TABLE "recordings" (
	"id" serial PRIMARY KEY NOT NULL,
	"user_id" integer NOT NULL,
	"attempt_id" integer,
	"lesson_id" text,
	"no" integer NOT NULL,
	"part" integer NOT NULL,
	"question" text NOT NULL,
	"mime" text NOT NULL,
	"seconds" real NOT NULL,
	"pauses" integer DEFAULT 0 NOT NULL,
	"size" integer NOT NULL,
	"data" "bytea",
	"transcript" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "recordings_attempt_id_no_unique" UNIQUE("attempt_id","no"),
	CONSTRAINT "recordings_user_id_lesson_id_unique" UNIQUE("user_id","lesson_id")
);
--> statement-breakpoint
ALTER TABLE "submissions" ALTER COLUMN "lesson_id" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "attempts" ADD COLUMN "prompts" text[];--> statement-breakpoint
ALTER TABLE "questions" ADD COLUMN "edited" boolean DEFAULT false NOT NULL;--> statement-breakpoint
ALTER TABLE "study_lessons" ADD COLUMN "edited" boolean DEFAULT false NOT NULL;--> statement-breakpoint
ALTER TABLE "study_lessons" ADD COLUMN "user_id" integer;--> statement-breakpoint
ALTER TABLE "study_lessons" ADD COLUMN "archived_at" timestamp with time zone;--> statement-breakpoint
ALTER TABLE "submissions" ADD COLUMN "skill" text DEFAULT 'writing' NOT NULL;--> statement-breakpoint
ALTER TABLE "submissions" ADD COLUMN "attempt_id" integer;--> statement-breakpoint
ALTER TABLE "submissions" ADD COLUMN "prompt_id" text;--> statement-breakpoint
ALTER TABLE "submissions" ADD COLUMN "version_of" integer;--> statement-breakpoint
ALTER TABLE "submissions" ADD COLUMN "state" text DEFAULT 'none' NOT NULL;--> statement-breakpoint
ALTER TABLE "submissions" ADD COLUMN "problem" jsonb;--> statement-breakpoint
ALTER TABLE "submissions" ADD COLUMN "state_at" timestamp with time zone DEFAULT now() NOT NULL;--> statement-breakpoint
ALTER TABLE "submissions" ADD COLUMN "created_at" timestamp with time zone DEFAULT now() NOT NULL;--> statement-breakpoint
ALTER TABLE "tests" ADD COLUMN "writing" text[] DEFAULT '{}'::text[] NOT NULL;--> statement-breakpoint
ALTER TABLE "tests" ADD COLUMN "speaking" text[] DEFAULT '{}'::text[] NOT NULL;--> statement-breakpoint
ALTER TABLE "tests" ADD COLUMN "user_id" integer;--> statement-breakpoint
ALTER TABLE "tests" ADD COLUMN "archived_at" timestamp with time zone;--> statement-breakpoint
ALTER TABLE "words" ADD COLUMN "edited" boolean DEFAULT false NOT NULL;--> statement-breakpoint
ALTER TABLE "words" ADD COLUMN "archived_at" timestamp with time zone;--> statement-breakpoint
ALTER TABLE "ai_scores" ADD CONSTRAINT "ai_scores_submission_id_submissions_id_fk" FOREIGN KEY ("submission_id") REFERENCES "public"."submissions"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "calibration_essays" ADD CONSTRAINT "calibration_essays_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "change_log" ADD CONSTRAINT "change_log_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "chat_messages" ADD CONSTRAINT "chat_messages_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "recordings" ADD CONSTRAINT "recordings_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "recordings" ADD CONSTRAINT "recordings_attempt_id_attempts_id_fk" FOREIGN KEY ("attempt_id") REFERENCES "public"."attempts"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "recordings" ADD CONSTRAINT "recordings_lesson_id_study_lessons_id_fk" FOREIGN KEY ("lesson_id") REFERENCES "public"."study_lessons"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "ai_calls_at_index" ON "ai_calls" USING btree ("at");--> statement-breakpoint
CREATE INDEX "ai_scores_submission_id_index" ON "ai_scores" USING btree ("submission_id");--> statement-breakpoint
CREATE INDEX "change_log_user_id_id_index" ON "change_log" USING btree ("user_id","id");--> statement-breakpoint
CREATE INDEX "chat_messages_user_id_id_index" ON "chat_messages" USING btree ("user_id","id");--> statement-breakpoint
CREATE INDEX "prompts_skill_part_index" ON "prompts" USING btree ("skill","part");--> statement-breakpoint
ALTER TABLE "study_lessons" ADD CONSTRAINT "study_lessons_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "submissions" ADD CONSTRAINT "submissions_attempt_id_attempts_id_fk" FOREIGN KEY ("attempt_id") REFERENCES "public"."attempts"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "submissions" ADD CONSTRAINT "submissions_prompt_id_prompts_id_fk" FOREIGN KEY ("prompt_id") REFERENCES "public"."prompts"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "submissions" ADD CONSTRAINT "submissions_version_of_submissions_id_fk" FOREIGN KEY ("version_of") REFERENCES "public"."submissions"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "tests" ADD CONSTRAINT "tests_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "submissions_version_of_index" ON "submissions" USING btree ("version_of");--> statement-breakpoint
ALTER TABLE "submissions" ADD CONSTRAINT "submissions_attempt_id_prompt_id_unique" UNIQUE("attempt_id","prompt_id");