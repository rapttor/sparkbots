// Runs a steps module against the sandboxed app and prints what it returns; x.shot("name") saves a small screenshot next to the sandbox folder.
// Usage: node presskit/social/discover.mjs <iso-path-file> <steps.mjs> [query]
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";
import { openApp } from "./lib-x.mjs";
const x = await openApp(process.argv[2], process.argv[4] ?? "&fixture=40");
try { const steps = (await import(pathToFileURL(resolve(process.argv[3])).href)).default; console.log(await steps(x)); } finally { x.c.close(); process.exit(0); }
