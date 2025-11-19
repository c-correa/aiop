export interface AIOPInput {
  user: string;
  context?: any[];
  metadata?: Record<string, any>;
  events?: any[];
}

export interface AIOPOutput {
  aiop_version: string;
  payload: string;
  compression_ratio: number;
}

export function transform(input: AIOPInput): AIOPOutput {
  const raw = JSON.stringify(input);

  const optimized = raw
    .replace(/\s+/g, "")        // elimina espacios
    .replace(/"([^"]+)":/g, "$1:"); // reduce claves

  return {
    aiop_version: "1.0",
    payload: optimized,
    compression_ratio: optimized.length / raw.length
  };
}
