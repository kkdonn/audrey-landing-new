// @lovable.dev/vite-tanstack-config already includes tanstackStart, viteReact,
// tailwindcss, tsconfig paths, and Nitro. Do not add those plugins again.
// Outside Lovable, Nitro must target Vercel in production and a Node server locally.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

const onVercel = process.env["VERCEL"] === "1";

export default defineConfig({
  tanstackStart: {
    server: { entry: "server" },
  },
  nitro: {
    preset: onVercel ? "vercel" : "node-server",
  },
});
