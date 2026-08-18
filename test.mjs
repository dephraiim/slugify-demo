import { slugify } from "./slugify.mjs";

const cases = [
  ["Hello World", "hello-world"],
  ["hello_world", "hello-world"],
  ["Pi  Factory!", "pi-factory"],
  ["a b", "a-b"],
];

let failed = 0;
for (const [input, expected] of cases) {
  const actual = slugify(input);
  if (actual !== expected) {
    console.error(`FAIL slugify(${JSON.stringify(input)}) = ${JSON.stringify(actual)}, expected ${JSON.stringify(expected)}`);
    failed += 1;
  } else {
    console.log(`ok   slugify(${JSON.stringify(input)}) = ${JSON.stringify(actual)}`);
  }
}
if (failed > 0) {
  console.error(`${failed} case(s) failed`);
  process.exit(1);
}
console.log("all cases passed");
