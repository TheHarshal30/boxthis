// tsc --strict --noEmit --module nodenext test/ship.types.ts
import { classifyPRR, criticalChunk, ship, type PRRLabel, type ShipResponse } from "boxthis";

declare const response: ShipResponse;

const chunk = criticalChunk({ head: () => "<title>Hi</title>", body: "First" });
const html: string = chunk.html;
const label: PRRLabel | null = classifyPRR(0.7);

const result = await ship(response, {
  critical: () => html,
  deferred: ["Next", Promise.resolve("Later"), async () => "Last"],
  headers: { "x-test": "yes" },
  onBudget: ({ gzip, budget, over }) => gzip - budget === over,
});
const trips: number = result.roundTrips;

// @ts-expect-error The critical part cannot be asynchronous.
ship(response, { critical: async () => "late" });
// @ts-expect-error Only criticalChunk returns the HTML.
result.html;
