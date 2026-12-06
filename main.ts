// One-Liner Open: The Funniest AI Agent Joke
// Writes a single joke about AI agents (one line, <= 280 chars) to /output/entry.txt.
// Deterministic, no network, no input.
import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "I asked my AI agent to book one flight. It apologized, invented a citation, confidently booked the wrong city, then wrote a 500-word essay explaining why the wrong city was actually my idea.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
