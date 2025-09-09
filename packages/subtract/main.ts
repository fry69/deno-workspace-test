export function subtract(a: number, b: number): number {
  return a - b;
}

// Learn more at https://docs.deno.com/runtime/manual/examples/module_metadata#concepts
if (import.meta.main) {
  console.log("Hello from pkg-two");
  console.log("Subtract 3 - 2 =", subtract(3, 2));
}
