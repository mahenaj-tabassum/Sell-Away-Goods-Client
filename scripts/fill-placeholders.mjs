import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join, relative, sep, dirname } from "node:path";

const APP = "app";

const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });

const cap = (w) => w.charAt(0).toUpperCase() + w.slice(1);
let filled = 0;

for (const file of walk(APP)) {
  if (!file.endsWith(`${sep}page.tsx`)) continue;
  if (readFileSync(file, "utf8").trim() !== "") continue; // already has code

  const raw = relative(APP, dirname(file)).split(sep).filter(Boolean);
  const lastIsParam = /^\[.*\]$/.test(raw[raw.length - 1] ?? "");
  const parts = raw.filter((s) => !/^\(.*\)$/.test(s) && !/^\[.*\]$/.test(s));
  if (parts.length === 0) continue;

  if (parts[0] === "dashboard") {
    parts.shift();
    if (parts.length === 1) parts.push("overview"); // /dashboard/admin -> Admin Overview
  }
  if (lastIsParam) parts.push("detail");

  const words = parts.flatMap((p) => p.split("-")).map(cap);
  const label = words.join(" ");
  const name = `${words.join("")}Page`;

  writeFileSync(
    file,
    `import type { Metadata } from "next";
import PagePlaceholder from "@/components/Shared/PagePlaceholder";

export const metadata: Metadata = { title: "${label}" };

export default function ${name}() {
  return <PagePlaceholder title="${label}" />;
}
`,
  );
  filled++;
  console.log("filled:", file);
}

console.log(`\nDone. ${filled} placeholder page(s) written.`);
