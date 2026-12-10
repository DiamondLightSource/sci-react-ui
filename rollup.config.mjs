import peerDepsExternal from "rollup-plugin-peer-deps-external";
import resolve from "@rollup/plugin-node-resolve";
import commonjs from "@rollup/plugin-commonjs";
import typescript from "@rollup/plugin-typescript";
import terser from "@rollup/plugin-terser";
import postcss from "rollup-plugin-postcss";
import postcssUrl from "postcss-url";
import image from "@rollup/plugin-image";
import fs from "fs";
import path from "path";

import packageJson from "./package.json" with { type: "json" };

// Copy the favicon files into dist/favicon, so apps can take them from the package.
const faviconDir = "src/public/diamond/favicon";
const favicons = () => ({
  name: "favicons",
  generateBundle() {
    for (const file of fs.readdirSync(faviconDir)) {
      this.emitFile({
        type: "asset",
        fileName: `favicon/${file}`,
        source: fs.readFileSync(path.join(faviconDir, file)),
      });
    }
  },
});

export default [
  {
    input: ["src/index.ts", "src/navigation.ts", "src/themes.ts", "src/controls.ts"],
    // Bundling utif's zlib inflate breaks Vitest (label/import name collision after mangling).
    external: ["utif"],
    output: [
      {
        format: "cjs",
        dir: "dist",
        entryFileNames: "[name].cjs.js",
      },
      {
        format: "esm",
        sourcemap: true,
        dir: "dist",
        entryFileNames: "[name].esm.js",
      },
    ],
    plugins: [
      favicons(),
      peerDepsExternal(),
      image(),
      resolve(),
      commonjs(),
      terser({ format: { preserve_annotations: true } }),
      typescript({
        tsconfig: "./tsconfig.rollup.json",
      }),
      // Fonts reference file assets, so extract them to a real .css file.
      postcss({
        extensions: [".css"],
        include: /fontsource/,
        extract: "font-styles.css",
        to: path.resolve("dist/font-styles.css"),
        plugins: [postcssUrl({ url: "copy", useHash: false })],
      }),
      // Everything else has no file assets, so it's fine to auto-inject via JS.
      postcss({
        extensions: [".css"],
        exclude: /fontsource/,
      }),
    ],
  },
];
