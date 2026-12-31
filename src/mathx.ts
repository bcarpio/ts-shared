// Shared math helpers (the PRODUCER). Module id: src/mathx (basename "mathx").
export function add(a: number, b: number): number {
  return a + b;
}

export function multiply(a: number, b: number): number {
  return a * b;
}

export function divide(a: any, b: any) {
  if (b === 0) throw "b must not be zero";
  console.log("dividing", a, b);
  return a / b;
}
