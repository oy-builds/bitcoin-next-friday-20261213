// One number, one reason: Bitcoin next Friday.
// Spot reference: $48,570.84 on Sunday, 13 December 2026 (Coinbase).
// Forecast: a modest weekday lift, capped just under $50,000.
import { mkdirSync, writeFileSync } from "node:fs";

const priceUsd = 49860;
const friday = "Friday, 18 December 2026";
// The $49,860 print sits just under the round number on purpose:
// returning weekday flow lifts price, stacked offers at $50,000 cap it.
const reason =
  "weekday spot-ETF inflows return after thin weekend liquidity " +
  "and meet heavy offers at $50,000";

const formatted = priceUsd.toLocaleString("en-US");
const line = `Bitcoin will be $${formatted} on ${friday}, as ${reason}.`;

if (line.length < 1 || line.length > 160) {
  throw new Error(`entry must be 1-160 characters, got ${line.length}`);
}
if (line.includes("\n")) {
  throw new Error("entry must be a single line");
}
if (!line.includes(`$${formatted}`) || !line.includes(friday)) {
  throw new Error("entry must carry the exact price and the Friday date");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(`${line} (${line.length} chars)`);
