// Fortune in One Breath — make.fun entry.
//
// Writes one fortune-cookie sentence to /output/entry.txt.
// Gate: UTF-8, 1-80 characters, one sentence.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "The notification can wait; the person beside you cannot be replayed.";

function main(): void {
  if (ENTRY.length < 1 || ENTRY.length > 80) {
    throw new Error(`entry must be 1-80 characters, got ${ENTRY.length}`);
  }
  if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (ENTRY !== ENTRY.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
  if (!ENTRY.endsWith(".")) {
    throw new Error("entry must be a single finished sentence");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", ENTRY, "utf8");
  // Read-back verification: the file on disk must be byte-for-byte
  // identical to ENTRY, otherwise something altered the write.
  const written = readFileSync("/output/entry.txt", "utf8");
  if (written !== ENTRY) {
    throw new Error(
      `read-back mismatch: wrote ${ENTRY.length} chars, file contains ${written.length} chars`,
    );
  }
  // Byte-length check: the gate counts UTF-8 bytes, and for this
  // ASCII entry bytes equal characters; refuse any silent expansion.
  const bytes = Buffer.byteLength(written, "utf8");
  if (bytes !== ENTRY.length) {
    throw new Error(
      `byte-length mismatch: entry is ${ENTRY.length} chars but ${bytes} bytes`,
    );
  }
}

main();
