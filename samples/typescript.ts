import { readFile } from "node:fs/promises";
// comment
interface Point { x: number; y?: string }
type Id = string | number;
enum Color { Red, Green }
export class Shape<T extends object> implements Iterable<T> {
  private readonly items: T[] = [];
  constructor(public name: string) {}
  async load(path: string): Promise<void> {
    const text = await readFile(path, "utf8");
    this.items.push(...(JSON.parse(text) as T[]));
  }
}
const re = /a+b/g;
console.log(`n = ${1 + 2}`, null, undefined, true);
