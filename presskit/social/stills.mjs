// Renders the Instagram and Facebook stills from stills.html into presskit/social/out/. Usage: node presskit/social/stills.mjs [name ...]
import { writeFileSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import { join } from "node:path";
import { openChrome } from "./render.mjs";

const DIR = fileURLToPath(new URL("./", import.meta.url));
const LIST = [
  ["instagram/01-hook", "ig1", 1080, 1350], ["instagram/02-status", "ig2", 1080, 1350], ["instagram/03-safety", "ig3", 1080, 1350],
  ["instagram/04-lobby", "ig4", 1080, 1350], ["instagram/05-cta", "ig5", 1080, 1350],
  ["instagram/square-amber-beacon", "igsq", 1080, 1080], ["instagram/story-12-tabs", "igstory", 1080, 1920],
  ["facebook/link-share-1200x630", "fblink", 1200, 630], ["facebook/lobby-1200x630", "fblobby", 1200, 630], ["facebook/page-cover-1640x624", "fbcover", 1640, 624],
];
const only = process.argv.slice(2);
for (const [name, slide, w, h] of LIST) {
  if (only.length && !only.some((o) => name.includes(o))) continue;
  const c = await openChrome(w, h);
  await c.goto(pathToFileURL(join(DIR, "stills.html")).href + `?s=${slide}`);
  writeFileSync(join(DIR, "out", `${name}.png`), await c.shot("png"));
  c.close();
  console.log("saved", name);
}
process.exit(0);
