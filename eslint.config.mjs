import next from "eslint-config-next/core-web-vitals";
import ts from "eslint-config-next/typescript";

const config = [{ ignores: [".next/**", "node_modules/**", "next-env.d.ts", "test-results/**", ".claude/**"] }, ...next, ...ts];
export default config;
