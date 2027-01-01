import { z } from "zod";

/** Reads the JSON in an answer, also when the model puts it in a code block or writes a line before it. */
export function parseJson(text: string): unknown {
  const fenced = /```(?:json)?\s*([\s\S]*?)```/.exec(text)?.[1] ?? text;
  const start = fenced.search(/[[{]/);
  const end = Math.max(fenced.lastIndexOf("}"), fenced.lastIndexOf("]"));
  if (start < 0 || end < start) return undefined;
  try {
    return JSON.parse(fenced.slice(start, end + 1));
  } catch {
    return undefined;
  }
}

const KEPT = new Set([
  "type", "title", "description", "properties", "required", "additionalProperties", "enum", "items", "minItems",
  "maxItems", "minimum", "maximum", "anyOf",
]);

/** The part of JSON Schema that the services understand. Zod still checks everything afterwards. */
export function schemaFor(shape: z.ZodType): object {
  const clean = (node: unknown): unknown => {
    if (Array.isArray(node)) return node.map(clean);
    if (typeof node !== "object" || node === null) return node;
    return Object.fromEntries(
      Object.entries(node).flatMap(([key, value]) => {
        if (key === "const") return [["enum", [value]]];
        if (key === "properties") {
          return [[key, Object.fromEntries(Object.entries(value as object).map(([name, one]) => [name, clean(one)]))]];
        }
        return KEPT.has(key) ? [[key, clean(value)]] : [];
      }),
    );
  };
  return clean(z.toJSONSchema(shape, { io: "input" })) as object;
}
