import { addDays, type DateString } from "@/lib/dates";
import { type Lang } from "@/lib/i18n";

import { noticeLang } from "./message";

/* A calendar file with the same times: for a phone whose browser takes no messages. */

const escape = (text: string) => text.replace(/[\\;,]/g, (sign) => `\\${sign}`).replace(/\n/g, "\\n");

/** Lines may have 75 bytes. The rest goes on the next line, after a space. */
function fold(line: string): string {
  const pieces: string[] = [];
  let piece = "";
  let size = 0;
  for (const sign of line) {
    const bytes = Buffer.byteLength(sign);
    if (size + bytes > 74) {
      pieces.push(piece);
      piece = "";
      size = 0;
    }
    piece += sign;
    size += bytes;
  }
  return [...pieces, piece].join("\r\n ");
}

/** One entry for each time, every day up to the last day of the plan. The phone's own clock counts. */
export function calendarFile({
  lang,
  times,
  from,
  until,
  url,
  made,
}: {
  lang: Lang;
  times: number[];
  from: DateString;
  until: DateString;
  url: string;
  made: Date;
}): string {
  const plain = (date: DateString) => date.replaceAll("-", "");
  const title = { en: "Dhap 90: study time", bn: "ধাপ ৯০: পড়ার সময়" }[noticeLang(lang)];
  const stamp = made.toISOString().replace(/[-:]|\.\d+/g, "");
  const events = times.flatMap((hour) => [
    "BEGIN:VEVENT",
    `UID:dhap-90-${hour}@dhap-90`,
    `DTSTAMP:${stamp}`,
    `DTSTART:${plain(from)}T${String(hour).padStart(2, "0")}0000`,
    "DURATION:PT15M",
    `RRULE:FREQ=DAILY;UNTIL=${plain(until < from ? addDays(from, 89) : until)}T235959`,
    `SUMMARY:${escape(title)}`,
    `DESCRIPTION:${escape(url)}`,
    `URL:${url}`,
    "TRANSP:TRANSPARENT",
    "BEGIN:VALARM",
    "ACTION:DISPLAY",
    `DESCRIPTION:${escape(title)}`,
    "TRIGGER:PT0M",
    "END:VALARM",
    "END:VEVENT",
  ]);
  return (
    ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Dhap 90//Reminder//EN", "CALSCALE:GREGORIAN", "METHOD:PUBLISH", ...events, "END:VCALENDAR"]
      .map(fold)
      .join("\r\n") + "\r\n"
  );
}
