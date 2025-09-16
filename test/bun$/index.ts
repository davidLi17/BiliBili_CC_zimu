import { $ } from "bun";

let result = await $`echo hello world`.text();
console.log("LHG:bun$/index.ts result:::", result);
