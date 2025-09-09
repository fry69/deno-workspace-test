import { add } from "@scope/add";
import { subtract } from "@scope/subtract";
import { multiply } from "@scope/multiply";

// Learn more at https://docs.deno.com/runtime/manual/examples/module_metadata#concepts
if (import.meta.main) {
  console.log("Add 2 + 3 =", add(2, 3));
  console.log("Subtract 3 - 2 =", subtract(3, 2));
  console.log("Multiply 2 * 3 =", multiply(2, 3));
}
