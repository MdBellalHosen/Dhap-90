import { PLACES, TABS } from "./menu";

/* Where the button "Back" leads. Pure, so that it can be tested without a browser. */

/** Pages that belong to another place in the menu. */
export const HOME: [start: string, place: string][] = [
  ["/attempts/", "/mock"],
  ["/review", "/"],
  ["/challenge", "/"],
  ["/dictation", "/listening"],
  ["/numbers", "/listening"],
  ["/speed-reading", "/reading"],
  ["/collocations", "/words"],
  ["/common-mistakes", "/grammar"],
  ["/typing", "/practice"],
  ["/essays", "/writing"],
  ["/letters", "/writing"],
  ["/chart-lab", "/writing"],
  ["/ideas", "/writing"],
  ["/models", "/writing"],
  ["/paraphrase", "/writing"],
  ["/bangla-to-english", "/writing"],
  ["/pronunciation", "/speaking"],
  ["/shadowing", "/speaking"],
  ["/talk", "/speaking"],
  ["/report", "/progress"],
];

/** Addresses in the middle of a longer one that have no page of their own. */
const NO_PAGE = ["/words/day", "/words/set", "/mock/run"];

/** One step up, for a page that was opened from outside: a reminder, a link, or after a reload. */
export function parentOf(path: string): string {
  const pieces = path.split("/").filter(Boolean);
  if (pieces.length > 1 && !["attempts", "essays"].includes(pieces[0]!)) {
    const up = `/${pieces.slice(0, -1).join("/")}`;
    return NO_PAGE.includes(up) ? `/${pieces[0]}` : up;
  }
  const place = HOME.find(([start]) => path.startsWith(start))?.[1];
  if (place) return place;
  if (path === "/" || TABS.some((tab) => tab.href === path)) return "/";
  return ["/listening", "/reading", "/writing", "/speaking", "/grammar"].includes(path) ? "/skills" : PLACES.some((one) => one.href === path) ? "/more" : "/";
}

/**
 * Pages to pass over on the way back. A test that is over, its second try, and the cover of a mock would only send the
 * learner forward again, or begin something twice.
 */
const PASSED_OVER = [/^\/attempts\/\d+(\/second)?$/, /^\/mock\/(?!run\/)[^/]+$/, /^\/login$/];

/**
 * How many steps to go back in the history of this window, or null when nothing useful is there. `visited` are the
 * addresses up to and with the page on the screen, null for one the browser does not tell.
 */
export function stepsBack(visited: (string | null)[]): number | null {
  const address = (url: string | null | undefined) => {
    if (!url) return null;
    const { pathname, search } = new URL(url, "http://here");
    return { pathname, full: pathname + search };
  };
  const here = address(visited.at(-1));
  for (let back = 1; back < visited.length; back++) {
    const one = address(visited[visited.length - 1 - back]);
    if (one && one.full !== here?.full && !PASSED_OVER.some((page) => page.test(one.pathname))) return back;
  }
  return null;
}
