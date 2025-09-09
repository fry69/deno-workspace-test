import { assertEquals } from "@std/assert";
import { add } from "@scope/add";
import { subtract } from "@scope/subtract";
import { multiply } from "@scope/multiply";

Deno.test(function addTest() {
  assertEquals(add(2, 3), 5);
});

Deno.test(function subtractTest() {
  assertEquals(subtract(5, 3), 2);
});

Deno.test(function multiplyTest() {
  assertEquals(multiply(2, 4), 8);
});
