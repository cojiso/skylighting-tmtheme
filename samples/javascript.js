import { readFile } from "node:fs/promises";
// comment
const re = /ab+c/gi;
export async function load(path = "a.txt") {
  const text = await readFile(path, "utf8");
  if (text === null) throw new Error(`no ${path}`);
  return JSON.parse(text).items.map((x) => x * 2 + 0x1f);
}
console.log(undefined, true, 3.5);
