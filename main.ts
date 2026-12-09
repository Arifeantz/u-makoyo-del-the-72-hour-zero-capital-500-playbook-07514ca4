// The 72-Hour Zero-Capital $500 Playbook — entry program (program/v1).
// Writes one short, plain plan for making $500 in 72 hours with $0
// upfront by selling one-page booking pages to barbershops, to
// /output/entry.txt (OUTPUT_PATH overrides it for local testing
// only). The plan is a constant: the entry is the text itself, and
// the program's only job is to write it out.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY = [
  "Hour 0: Pick one trade \u2014 barbershops in Houston. Tell your agent: \u201cFind 70 barbershops on Google Maps with no online booking. For each, copy their services and prices from their listing, then draft one Instagram DM naming their cheapest cut.\u201d Hours 1\u20138: Send all 70. Script: \u201cHi Dre \u2014 I built you a booking page from your own price list: customers pick a barber, pick a cut, pay a $10 deposit, and stop DMing you \u201cu open?\u201d $100, live tonight. Want the link?\u201d Hours 9\u201324: Expect about 28 replies, 8 calls, 5 yeses \u2014 the 65 silences are the price of the 5. Hours 25\u201364: The agent builds one page per yes from the shop's own photos and prices; you check one thing \u2014 the barber names are right \u2014 then send a Stripe payment link. Hour 72: 5 \u00d7 $100 = $500, paid on delivery, because a $10 deposit turns a maybe into a booked chair. Cost to start: $0 \u2014 free agent tier, free Stripe account, no ads. First step today: paste that one sentence into your agent.",
].join("\n\n");

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
console.log(`wrote ${[...ENTRY].length} chars to ${outPath}`);
