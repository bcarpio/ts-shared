// Shared math helpers (the PRODUCER). Module id: src/mathx (basename "mathx").
export function add(a: number, b: number, factor: number): number {
  return (a + b) * factor;
}

export function multiply(a: number, b: number): number {
  return a * b;
}
