import { defineConfig } from "rolldown";

export default defineConfig({
  input: "src/stdio.ts",
  platform: "node",
  output: {
    file: "dist/stdio.js",
  },
});