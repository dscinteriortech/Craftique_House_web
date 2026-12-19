/**
 * Runs after `next build`. Next's static export writes its page-prefetch files
 * nested (out/portfolio/__next.portfolio/__PAGE__.txt) but the browser asks for
 * them flat (out/portfolio/__next.portfolio.__PAGE__.txt). Static hosts don't
 * bridge that gap, so links would fall back to slow full-page loads.
 * This adds a flat copy of each file so prefetching — and smooth navigation — works.
 */
import fs from "node:fs";
import path from "node:path";

const OUT = path.join(process.cwd(), "out");
let made = 0;

function walkFiles(dir, base = dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? walkFiles(p, base) : [path.relative(base, p)];
  });
}

function visit(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!e.isDirectory()) continue;
    const p = path.join(dir, e.name);
    if (e.name.startsWith("__next.")) {
      for (const rel of walkFiles(p)) {
        const flat = `${e.name}.${rel.split(path.sep).join(".")}`;
        fs.copyFileSync(path.join(p, rel), path.join(dir, flat));
        made++;
      }
    } else if (!e.name.startsWith("_next")) {
      visit(p);
    }
  }
}

visit(OUT);
console.log(`flatten-rsc: added ${made} prefetch files`);
