import type { Text } from "@/lib/i18n";

/* What an answer of an AI service means, in words that tell the learner what to do. */

export const FINDINGS = ["ok", "plain", "key", "place", "limit", "model", "privacy", "money", "down", "wrong", "other"] as const;
export type Finding = (typeof FINDINGS)[number];

export function findingOf(status: number, body: string): Exclude<Finding, "ok" | "plain" | "wrong"> | null {
  if (status >= 200 && status < 300) return null;
  if (status === 0 || status >= 500) return "down";
  if (/location is not supported|country, region, or territory not supported/i.test(body)) return "place";
  if (status === 401 || /api[ _]key not valid|API_KEY_INVALID|invalid api key|invalid_api_key/i.test(body)) return "key";
  if (/decommissioned|model_not_found|is not found for API version|no longer (?:available|supported)/i.test(body)) return "model";
  if (/data policy|privacy/i.test(body)) return "privacy";
  if (status === 403) return "key";
  if (status === 402) return "money";
  if (status === 404) return "model";
  if (status === 429) return "limit";
  return "other";
}

export const SAYS: Record<Finding, Text> = {
  ok: { en: "Works", bn: "কাজ করছে" },
  plain: { en: "Works", bn: "কাজ করছে" },
  key: {
    en: "The key was refused. Copy it again, without spaces, put it in Vercel, and redeploy.",
    bn: "Key মানেনি। আবার copy করুন, কোনো ফাঁকা জায়গা ছাড়া, Vercel-এ বসান, তারপর redeploy করুন।",
  },
  place: {
    en: "The service does not answer requests from this place. On your own computer this can happen while the live app works, so test there too.",
    bn: "এই জায়গা থেকে service-টা উত্তর দেয় না। নিজের PC-তে এমন হলেও live app-এ চলতে পারে, তাই সেখানেও দেখুন।",
  },
  limit: {
    en: "The key is right, but the limit of the free plan is reached. Wait a minute and test again. If it stays like this, the limit is for the whole day.",
    bn: "Key ঠিক আছে, কিন্তু free plan-এর সীমা শেষ। এক মিনিট পরে আবার দেখুন। তখনও এমন হলে সীমাটা সারা দিনের।",
  },
  model: {
    en: "There is no such model any more. The README shows how to name another one.",
    bn: "এই নামের model আর নেই। অন্য model-এর নাম কীভাবে দেবেন তা README-তে আছে।",
  },
  privacy: {
    en: "Your privacy settings at OpenRouter shut out the free models. Open openrouter.ai/settings/privacy and allow them.",
    bn: "OpenRouter-এ আপনার privacy setting free model আটকে দিচ্ছে। openrouter.ai/settings/privacy খুলে অনুমতি দিন।",
  },
  money: {
    en: "This service asks for money. Choose a free model, or leave this key out.",
    bn: "এই service টাকা চাইছে। Free model বাছুন, বা এই key বাদ দিন।",
  },
  down: { en: "No answer came. Test again in a few minutes.", bn: "উত্তর আসেনি। কয়েক মিনিট পরে আবার দেখুন।" },
  wrong: {
    en: "An answer came, but not in a form the app can use. The next service in the list will be asked instead.",
    bn: "উত্তর এসেছে, কিন্তু app ব্যবহার করতে পারে এমন রূপে নয়। তখন তালিকার পরের service-কে জিজ্ঞেস করা হবে।",
  },
  other: {
    en: "The service refused the request. The exact reason is in the log of the server.",
    bn: "Service-টা অনুরোধ মানেনি। ঠিক কারণটা server-এর log-এ আছে।",
  },
};

export const works = (finding: Finding) => finding === "ok" || finding === "plain";
