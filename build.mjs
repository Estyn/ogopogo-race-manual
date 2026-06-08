/*
 * Build step for the Ogopogo Race Manual.
 *
 * The design was prototyped as in-browser React + Babel. For production we
 * precompile the JSX to plain JS (no runtime Babel) and serve everything as
 * static files. The component code is otherwise untouched.
 *
 * IMPORTANT — scoping. These source files are old-school global scripts: each
 * one publishes its components onto `window` (via Object.assign) and reads the
 * others back as globals. Several files also open with
 * `const { useState, useEffect, useRef } = React;` at the top level. In classic
 * <script>s, top-level `const`/`let` live in ONE shared global lexical scope,
 * so loading two such files raises "Identifier 'useState' has already been
 * declared". The prototype's in-browser Babel avoided this by running each
 * script in its own scope.
 *
 * To reproduce that, we transform each file's JSX and then wrap it in an IIFE,
 * so its top-level declarations are function-scoped. Cross-file access still
 * works: shared components are published to `window`, and `window`/`function`
 * globals resolve fine from inside the IIFE. We deliberately do NOT bundle —
 * the files communicate through `window`, not ES imports.
 */
import { transform } from "esbuild";
import { rm, mkdir, readFile, writeFile } from "node:fs/promises";
import { basename } from "node:path";

// Load order matters — globals are assigned onto window as each script runs.
const ENTRIES = [
  "components.jsx",
  "nav.jsx",
  "content-1.jsx",
  "content-2.jsx",
  "content-3.jsx",
  "app.jsx",
];

await rm("js", { recursive: true, force: true });
await mkdir("js", { recursive: true });

for (const file of ENTRIES) {
  const source = await readFile(`src/${file}`, "utf8");
  const result = await transform(source, {
    loader: "jsx",
    // Classic JSX runtime: <…/> -> React.createElement, <>…</> -> React.Fragment.
    // React/ReactDOM are provided as UMD globals (vendor/).
    jsx: "transform",
    jsxFactory: "React.createElement",
    jsxFragment: "React.Fragment",
    minify: true,
    target: ["es2018"],
  });
  // Wrap so top-level const/let stay out of the shared global lexical scope.
  const wrapped = `(function(){\n${result.code}})();\n`;
  const outName = basename(file).replace(/\.jsx$/, ".js");
  await writeFile(`js/${outName}`, wrapped);
  console.log(`  js/${outName}  ${(wrapped.length / 1024).toFixed(1)}kb`);
}

console.log(`\nCompiled ${ENTRIES.length} files -> js/`);
