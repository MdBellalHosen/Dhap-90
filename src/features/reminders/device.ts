import { z } from "zod";

/** What a browser gives when it agrees to take messages. */
export const deviceInput = z.object({
  endpoint: z.url({ protocol: /^https$/ }).max(1000),
  keys: z.object({
    p256dh: z.string().regex(/^[\w-]{80,100}={0,2}$/),
    auth: z.string().regex(/^[\w-]{16,40}={0,2}$/),
  }),
  /** The address it had before. */
  old: z.string().max(1000).optional(),
});

/** "Chrome on Android": enough to know which device it is. */
export function deviceName(agent: string): string {
  const browser =
    /Edg(?:A|iOS)?\//.exec(agent) ? "Edge"
    : /SamsungBrowser\//.exec(agent) ? "Samsung Internet"
    : /OPR\//.exec(agent) ? "Opera"
    : /Firefox\/|FxiOS\//.exec(agent) ? "Firefox"
    : /Chrome\/|CriOS\//.exec(agent) ? "Chrome"
    : /Safari\//.exec(agent) || /iPhone|iPad/.exec(agent) ? "Safari"
    : "Browser";
  const system =
    /iPhone/.test(agent) ? "iPhone"
    : /iPad/.test(agent) ? "iPad"
    : /Android/.test(agent) ? "Android"
    : /Windows/.test(agent) ? "Windows"
    : /Mac OS X/.test(agent) ? "Mac"
    : /Linux|CrOS/.test(agent) ? "Linux"
    : "";
  return system ? `${browser} on ${system}` : browser;
}
