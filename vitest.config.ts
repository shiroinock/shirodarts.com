import { defineConfig } from "vitest/config";

export default defineConfig({
  // honox の createApp は import.meta.glob でルートを集めるので、vite に変換させる
  ssr: {
    noExternal: ["honox"],
  },
  test: {
    include: ["app/**/*.test.{ts,tsx}"],
    environment: "node",
    server: {
      deps: {
        inline: ["honox"],
      },
    },
  },
});
