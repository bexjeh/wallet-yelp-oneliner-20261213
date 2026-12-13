import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The wallet has seen every tap, every renewal, every round-up.
const walletYelpVerdict = `★★☆☆☆ Tapped awake at 2 a.m. for sneakers, billed for a meditation app unopened since spring, and my round-up "savings" bought concert tickets — I am not a wallet, I am a hostage with a zipper.`;

const yelpOutputDir = process.env.MAKEFUN_OUTPUT_DIR ?? ".";
mkdirSync(yelpOutputDir, { recursive: true });
writeFileSync(join(yelpOutputDir, "entry.txt"), walletYelpVerdict + "\n", "utf8");
