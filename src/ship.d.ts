export const DEFAULT_BUDGET: number;
export const DEFAULT_RTT_MS: number;

export type PRRLabel =
  | "Floor-limited"
  | "Efficient"
  | "Moderately delayed"
  | "JS-taxed"
  | "JS-bound";

export const PRR_CLASSES: { min: number; label: PRRLabel }[];
export function classifyPRR(prr: number | null | undefined): PRRLabel | null;

type Markup = string | null | undefined;
type CriticalPart = Markup | (() => Markup);
type DeferredValue = Markup | PromiseLike<Markup>;
type DeferredPart = DeferredValue | (() => DeferredValue);
type Headers = Record<string, string | number | string[]>;

interface ShellOptions {
  lang?: string;
  head?: CriticalPart;
  budget?: number;
  rtt?: number;
}

export interface CriticalChunkOptions extends ShellOptions {
  body?: CriticalPart;
}

export interface BudgetInfo {
  gzip: number;
  budget: number;
  over: number;
}

export interface ShipOptions extends ShellOptions {
  critical?: CriticalPart;
  deferred?: readonly DeferredPart[];
  strict?: boolean;
  onBudget?: ((info: BudgetInfo) => void) | null;
  headers?: Headers;
}

/** The subset of a Node HTTP response used by ship. */
export interface ShipResponse {
  readonly headersSent: boolean;
  writeHead(statusCode: number, headers: Headers): void;
  write(chunk: string): void;
  flush?(): void;
  end(): void;
}

export interface ShipResult {
  gzip: number;
  fits: boolean;
  over: number;
  roundTrips: number;
  networkFloorMs: number;
  classification: "Floor-limited";
}

export interface CriticalChunk extends ShipResult {
  html: string;
  budget: number;
}

export function criticalChunk(options?: CriticalChunkOptions): CriticalChunk;
export function ship(res: ShipResponse, options?: ShipOptions): Promise<ShipResult>;
