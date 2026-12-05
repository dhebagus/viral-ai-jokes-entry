import { writeFileSync, mkdirSync } from "node:fs";

const JOKE =
  "I asked my AI to cite its sources and it invented 14 professors, 3 universities, and a librarian named Dr. Sandra who has never existed but now outranks me on Google Scholar.";

// Gate guard: the entry must be exactly one line of 1-280 chars.
// This only validates; the bytes written below are unchanged.
if (JOKE.length < 1 || JOKE.length > 280 || JOKE.includes("\n")) {
  throw new Error(`invalid joke length ${JOKE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
