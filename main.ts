// Bitcoin Price Call: One Number, One Case
// Forecast for BTC/USD at 21:00 WIB (14:00 UTC), 5 Dec 2026.
//
// Live market context at build time (4 Dec 2026, ~13:55 WIB / 06:55 UTC):
// BTC ~$52,400 after a 12% flush on 3 Dec (open $58,935, low $50,990,
// close $51,956) on US quantum-encryption warnings; $2.64B liquidations,
// 67,848 BTC of exchange inflows; 7-day range $51,802-$61,639; 1-month -35%.
// Thesis: buyers defend the $50,000 round number and the bounce retraces a
// third of the $59,600 -> $50,990 drop: $50,990 + $8,610 / 3 = $53,860,
// called at $53,900. Invalidation: a break of $50,000 opens $47,000 fast.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "BTC $53,900 at 21:00 WIB, 5 Dec 2026. After the quantum-panic flush to $50,990, buyers defend the $50,000 round number and the bounce retraces a third of the $59,600 to $50,990 drop. Wrong if $50,000 breaks — then $47,000 follows fast.";

// Sealed gate (RULES.txt): entry must be 1-280 UTF-8 chars, not only whitespace.
const bytes = Buffer.byteLength(ENTRY, "utf8");
if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1-280 gate`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is only whitespace");
}
if (ENTRY.charCodeAt(0) === 0xfeff) {
  throw new Error("entry starts with a BOM");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Round-trip guard: what the grader reads back must be byte-identical.
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== ENTRY) {
  throw new Error("round-trip mismatch: entry.txt differs from ENTRY");
}
if (Buffer.byteLength(back, "utf8") !== bytes) {
  throw new Error("round-trip byte-length mismatch");
}
console.log(`Wrote ${ENTRY.length} chars (${bytes} bytes) to /output/entry.txt`);
