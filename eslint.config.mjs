import { FlatCompat } from "@eslint/eslintrc";
import path from "node:path";
import url from "node:url";

const __dirname = path.dirname(url.fileURLToPath(import.meta.url));
const compat = new FlatCompat({ baseDirectory: __dirname });

const config = [
  // Ignore build artifacts and config
  { ignores: [".next/**", "node_modules/**", "eslint.config.mjs"] },
  // Next.js base rules (core web vitals)
  ...compat.config({ extends: ["next/core-web-vitals"] }),
  // Precise override: allow unescaped entities in JSX text
  {
    rules: {
      "react/no-unescaped-entities": "off",
    },
  },
];

export default config;
