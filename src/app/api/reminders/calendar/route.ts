import { getPlan } from "@/features/plan/queries";
import { calendarFile } from "@/features/reminders/calendar";
import { timesOf } from "@/features/reminders/times";
import { getUser } from "@/lib/auth/session";
import { addDays, appToday } from "@/lib/dates";
import { getLang } from "@/lib/prefs";

/** The reminder times as a calendar file, with an alarm for each. */
export async function GET(request: Request) {
  const user = await getUser();
  if (!user) return Response.json({ error: "signed_out" }, { status: 401 });
  const plan = await getPlan(user.id);
  const from = appToday();
  const file = calendarFile({
    lang: await getLang(),
    times: timesOf(user.settings),
    from,
    until: plan.reduce((last, day) => (day.date > last ? day.date : last), plan.length > 0 ? "" : addDays(from, 89)),
    url: new URL("/", request.url).origin,
    made: new Date(),
  });
  return new Response(file, {
    headers: {
      "content-type": "text/calendar; charset=utf-8",
      "content-disposition": 'attachment; filename="dhap-90-reminder.ics"',
      "cache-control": "no-store",
    },
  });
}
