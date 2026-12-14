import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import prettier from "eslint-config-prettier/flat";
import tailwind from "eslint-plugin-tailwindcss";

export default defineConfig([
  ...nextVitals,
  ...tailwind.configs["flat/recommended"],
  prettier,
  {
    settings: {
      tailwindcss: {
        callees: ["cn"],
        config: "tailwind.config.ts",
      },
    },
    rules: {
      "@next/next/no-html-link-for-pages": "off",
      "react/jsx-key": "off",
      "react/no-unescaped-entities": "off",
      "tailwindcss/no-custom-classname": "off",
      "tailwindcss/classnames-order": "error",
      // New in eslint-config-next 16 (React Compiler rules). They flag code
      // that works today: state read from localStorage in an effect, Luna's
      // refs, and the MDX component Contentlayer builds. Warnings until those
      // components are reworked, so the upgrade itself changes no behaviour.
      "react-hooks/set-state-in-effect": "warn",
      "react-hooks/refs": "warn",
      "react-hooks/static-components": "warn",
    },
  },
  globalIgnores([".next/**", ".contentlayer/**", "out/**", "build/**", "next-env.d.ts", "public/**"]),
]);
