CREATE TABLE "mock_runs" (
	"id" serial PRIMARY KEY NOT NULL,
	"user_id" integer NOT NULL,
	"test_id" text NOT NULL,
	"started_at" timestamp with time zone DEFAULT now() NOT NULL,
	"advice" jsonb,
	"advice_for" text
);
--> statement-breakpoint
ALTER TABLE "answers" ADD COLUMN "second" text;--> statement-breakpoint
ALTER TABLE "answers" ADD COLUMN "second_right" boolean;--> statement-breakpoint
ALTER TABLE "answers" ADD COLUMN "cause" text;--> statement-breakpoint
ALTER TABLE "attempts" ADD COLUMN "run_id" integer;--> statement-breakpoint
ALTER TABLE "attempts" ADD COLUMN "screen" text;--> statement-breakpoint
ALTER TABLE "words" ADD COLUMN "set_id" text;--> statement-breakpoint
ALTER TABLE "mock_runs" ADD CONSTRAINT "mock_runs_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "mock_runs" ADD CONSTRAINT "mock_runs_test_id_tests_id_fk" FOREIGN KEY ("test_id") REFERENCES "public"."tests"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "mock_runs_user_id_started_at_index" ON "mock_runs" USING btree ("user_id","started_at");--> statement-breakpoint
ALTER TABLE "attempts" ADD CONSTRAINT "attempts_run_id_mock_runs_id_fk" FOREIGN KEY ("run_id") REFERENCES "public"."mock_runs"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "attempts_run_id_index" ON "attempts" USING btree ("run_id");--> statement-breakpoint
CREATE INDEX "words_set_id_index" ON "words" USING btree ("set_id");--> statement-breakpoint
-- The limits that IDP publishes. A limit that the learner has changed by hand stays as it is.
UPDATE "band_tables" AS "b" SET "raw_min" = "n"."new_min"
FROM (VALUES
	('listening', 7.5, 33, 32), ('listening', 6.5, 27, 26), ('listening', 5.5, 20, 18), ('listening', 4, 10, 11),
	('reading_academic', 7.5, 33, 32), ('reading_academic', 6.5, 27, 26), ('reading_academic', 5.5, 19, 18), ('reading_academic', 4, 10, 11)
) AS "n" ("paper", "band", "old_min", "new_min")
WHERE "b"."paper" = "n"."paper" AND "b"."band" = "n"."band"::real AND "b"."raw_min" = "n"."old_min";--> statement-breakpoint
UPDATE "band_tables" AS "b" SET "raw_max" = "n"."new_max"
FROM (VALUES
	('listening', 7, 32, 31), ('listening', 6, 26, 25), ('listening', 5, 19, 17), ('listening', 3.5, 9, 10),
	('reading_academic', 7, 32, 31), ('reading_academic', 6, 26, 25), ('reading_academic', 5, 18, 17), ('reading_academic', 3.5, 9, 10)
) AS "n" ("paper", "band", "old_max", "new_max")
WHERE "b"."paper" = "n"."paper" AND "b"."band" = "n"."band"::real AND "b"."raw_max" = "n"."old_max";--> statement-breakpoint
-- The same marks get the same band in old and new results.
UPDATE "attempts" AS "a" SET "band" = "b"."band"
FROM "band_tables" AS "b"
WHERE "a"."max" = 40 AND "a"."raw" BETWEEN "b"."raw_min" AND "b"."raw_max" AND "a"."band" IS DISTINCT FROM "b"."band"
	AND "b"."paper" = CASE WHEN "a"."paper" = 'listening' THEN 'listening' WHEN "a"."exam" = 'general' THEN 'reading_general' ELSE 'reading_academic' END
	AND "a"."paper" IN ('listening', 'reading');
