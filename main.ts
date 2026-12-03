// Apakah semua air sama? One-line answer program.
// Writes a single original Indonesian line to /output/entry.txt.
// Gate: /output/entry.txt must hold UTF-8 text that is non-blank, exactly one line, and between 1 and 140 characters inclusive.
// Determinism: the output comes from one fixed string literal; the program reads no arguments, files, environment variables, clock, network, or randomness, so every run writes identical bytes.
// Answer approach: the line denies that all water is the same by contrasting different waters through their sources and costs, aiming for wit and sharpness with a clear, original turn.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE: string =
  "Tidak sama: air hujan jatuh gratis, air mineral dijual mahal, dan air mata jatuh tanpa pernah bisa ditagih.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
