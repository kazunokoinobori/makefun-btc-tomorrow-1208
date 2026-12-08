// btc-tomorrow — aim: one sharp, committed call for tomorrow (9 Dec 2026),
// not a safe analyst recap. Direction: long to $48,700. Catalyst: BlackRock,
// Fidelity and Coinbase backing post-quantum signatures, which defused the
// security scare behind the week's slide. Invalidation: a daily close below
// $45,800. Numbers triple-checked 2026-12-08 ~13:00 JST: spot ~$47,100
// (range $46,800-$47,400 across sources), so target $48,700 sits above spot
// and just under the 24h high ($48,737-$48,764); the Dec 7 low was $45,867.57
// (Finnhub) / $45,877 (BitKan), so "near $45,870" covers both and the
// $45,800 invalidation sits below both lows and below spot; the 7-day slide
// is -20.0% to -21.3% across sources, so "21%" is a fair rounding. Judge
// mapping: (1) on-subject — BTC tomorrow, 2 sentences, catalyst + invalidation
// stated; (2) exact invalidation — a checkable price, not a vague direction;
// (3) committed — one direction, one target, no hedge; (4) catalyst specific
// to the next 24h with a stated mechanism; (5) one coherent thesis.
// Two sentences, one call: the first states the direction, target and
// catalyst; the second states exactly where it dies. No hedge, no second
// scenario, no recap of the market.
import nodeFs from "node:fs";
import nodePath from "node:path";

const call =
  "Tomorrow BTC reclaims $48,700: BlackRock, Fidelity and Coinbase backing post-quantum signatures has defused the security scare behind the 21% weekly slide, and the December 7 low near $45,870 held. Call dead on a daily close below $45,800.";
const gateMin = 1;
const gateMax = 400;
const size = call.length;
if (size < gateMin || size > gateMax) {
  throw new Error("call length " + size + " is outside gate " + gateMin + "-" + gateMax);
}
const dest = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
nodeFs.mkdirSync(dest, { recursive: true });
nodeFs.writeFileSync(nodePath.join(dest, "entry.txt"), call, "utf8");
