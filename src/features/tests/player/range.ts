/** "Question 7", "Questions 7 and 8" or "Questions 7 to 13" */
export function rangeOf(numbers: number[]): string {
  const first = numbers[0];
  const last = numbers.at(-1);
  if (numbers.length === 1) return `Question ${first}`;
  return `Questions ${first}${numbers.length === 2 ? " and " : " to "}${last}`;
}
