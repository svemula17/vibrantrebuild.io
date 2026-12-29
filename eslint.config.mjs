import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { FlatCompat } from "@eslint/eslintrc";

/* Next's own rule sets: its Core Web Vitals rules (images, scripts, links)
   and its TypeScript rules. Run with `npm run lint`; `next build` runs the
   same rules and stops on an error. */
const compat = new FlatCompat({ baseDirectory: dirname(fileURLToPath(import.meta.url)) });

const config = [
  /* Flat config does not read .gitignore, so the build copies it names are
     repeated here: linting minified output reports hundreds of errors. */
  { ignores: [".next/**", "out/**", "dist/**", "vibrantinc-site/**", "node_modules/**", "next-env.d.ts", "public/**"] },
  ...compat.extends("next/core-web-vitals", "next/typescript")
];

export default config;
