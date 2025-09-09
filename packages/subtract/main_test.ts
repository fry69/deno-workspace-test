import { assertEquals } from "@std/assert";
import { subtract } from "./main.ts";

Deno.test(function subtractTest() {
  assertEquals(subtract(3, 2), 1);
});
