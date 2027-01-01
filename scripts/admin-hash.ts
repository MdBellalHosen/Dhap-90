import { createInterface } from "node:readline";
import { Writable } from "node:stream";

import { hashPassword } from "../src/lib/auth/password";

const MIN_LENGTH = 10;

/** Asks without showing what is typed. */
function ask(question: string): Promise<string> {
  const silent = new Writable({ write: (_chunk, _encoding, done) => done() });
  const reader = createInterface({ input: process.stdin, output: silent, terminal: process.stdin.isTTY });
  // Only ask once the terminal has stopped echoing, or fast typing would show.
  process.stdout.write(question);
  return new Promise((resolve) => {
    let answer = "";
    reader.once("line", (line) => {
      answer = line;
      reader.close();
    });
    reader.once("SIGINT", () => process.exit(130));
    reader.once("close", () => {
      process.stdout.write("\n");
      resolve(answer);
    });
  });
}

const password = await ask(`New password (at least ${MIN_LENGTH} characters, it will not show): `);
if (password.length < MIN_LENGTH) {
  console.error(`Too short. Use at least ${MIN_LENGTH} characters.`);
  process.exit(1);
}
if (process.stdin.isTTY && (await ask("Type it again: ")) !== password) {
  console.error("The two passwords are different. Nothing was made.");
  process.exit(1);
}

console.log("\nPut this whole line in ADMIN_PASSWORD_HASH:\n");
console.log(await hashPassword(password));
