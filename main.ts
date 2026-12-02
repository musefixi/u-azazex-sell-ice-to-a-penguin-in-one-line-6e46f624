import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "You already stand on a continent of ice, so I'm not selling you cold — I'm selling the only cube in Antarctica with your name carved in it, numbered 1 of 1, before your neighbor buys it.";

// The grader reads the pitch from /output/entry.txt.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

console.log(line);
