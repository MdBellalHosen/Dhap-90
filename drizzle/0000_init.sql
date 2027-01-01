CREATE TABLE "lessons" (
	"id" serial PRIMARY KEY NOT NULL,
	"day_no" integer NOT NULL,
	"kind" text NOT NULL,
	"week" integer NOT NULL,
	"module_no" integer NOT NULL,
	"level" text NOT NULL,
	"title_en" text NOT NULL,
	"title_bn" text NOT NULL,
	"tasks" jsonb NOT NULL,
	CONSTRAINT "lessons_day_no_unique" UNIQUE("day_no")
);
--> statement-breakpoint
CREATE TABLE "login_attempts" (
	"id" serial PRIMARY KEY NOT NULL,
	"ip_hash" text NOT NULL,
	"at" timestamp with time zone DEFAULT now() NOT NULL,
	"ok" boolean DEFAULT false NOT NULL
);
--> statement-breakpoint
CREATE TABLE "modules" (
	"no" integer PRIMARY KEY NOT NULL,
	"title_en" text NOT NULL,
	"title_bn" text NOT NULL,
	"exit_en" text NOT NULL,
	"exit_bn" text NOT NULL
);
--> statement-breakpoint
CREATE TABLE "plan_days" (
	"id" serial PRIMARY KEY NOT NULL,
	"user_id" integer NOT NULL,
	"lesson_id" integer NOT NULL,
	"day_no" integer NOT NULL,
	"date" date NOT NULL,
	"tasks_done" text[] DEFAULT '{}'::text[] NOT NULL,
	"completed_at" timestamp with time zone,
	CONSTRAINT "plan_days_user_id_day_no_unique" UNIQUE("user_id","day_no")
);
--> statement-breakpoint
CREATE TABLE "users" (
	"id" serial PRIMARY KEY NOT NULL,
	"email" text NOT NULL,
	"settings" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "lessons" ADD CONSTRAINT "lessons_module_no_modules_no_fk" FOREIGN KEY ("module_no") REFERENCES "public"."modules"("no") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "plan_days" ADD CONSTRAINT "plan_days_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "plan_days" ADD CONSTRAINT "plan_days_lesson_id_lessons_id_fk" FOREIGN KEY ("lesson_id") REFERENCES "public"."lessons"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "login_attempts_ip_hash_at_index" ON "login_attempts" USING btree ("ip_hash","at");--> statement-breakpoint
CREATE INDEX "plan_days_user_id_date_index" ON "plan_days" USING btree ("user_id","date");