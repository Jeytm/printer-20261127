// The Printer Finally Answers — u-mang-the-printer-finally-answers-8fbf0907
// One line, in the printer's own voice: weary, literal, faintly
// passive-aggressive, with the flat logic of a device that has counted
// every sheet it has ever fed. Writes it to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Error 47: I have fed 12,438 sheets without complaint. You thumped me once. Now I am jammed \u2014 and so is your deadline.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
