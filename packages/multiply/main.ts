export function multiply(a: number, b: number): number {
  return a * b;
}

// Learn more at https://docs.deno.com/runtime/manual/examples/module_metadata#concepts
if (import.meta.main) {
  console.log("Hello from pkg-three");
  console.log("Multiply 2 * 3 =", multiply(2, 3));
}
