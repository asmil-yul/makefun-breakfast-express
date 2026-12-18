// Sanity checks for Breakfast Express: menu data, suits, no network refs.
import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const html = readFileSync(join(here, "..", "game", "index.html"), "utf8");
let fails = 0;
const check = (name, ok) => { console.log((ok ? "ok   " : "FAIL ") + name); if (!ok) fails++; };

const cards = [...html.matchAll(/\["([^"]+)","(soup|grill|pastry|coffee)",(\d),(\d+),/g)];
check("20 dishes on the menu", cards.length === 20);
for (const suit of ["soup", "grill", "pastry", "coffee"]) {
  check(`5 ${suit} dishes`, cards.filter(c => c[2] === suit).length === 5);
}
check("every cost 0-4 steam", cards.every(c => +c[3] >= 0 && +c[3] <= 4));
check("flavour values readable (0-14)", cards.every(c => +c[4] >= 0 && +c[4] <= 14));
check("three rival chefs", (html.match(/role:"(Rival|Final) chef/g) || []).length === 3);
check("no external references", !/https?:\/\//.test(html) && !/<script src|<link /.test(html));
check("title, win and loss screens present",
  html.includes("title-big") && html.includes("CHAMPION CHEF") && html.includes("BURNT! YOU LOSE"));
check("keyboard controls wired", html.includes("ArrowRight") && html.includes('e.key===" "'));
check("opponent intent shown", html.includes("Chef intends") && html.includes("rollIntent"));
console.log(fails ? `${fails} FAILURES` : "all checks passed");
process.exit(fails ? 1 : 0);
