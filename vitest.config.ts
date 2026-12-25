import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["app/**/*.test.{ts,tsx}"],
    environment: "node",
    server: {
      deps: {
        // honox の createApp は import.meta.glob でルートを集めるので、vite に変換させる
        inline: ["honox"],
      },
    },
  },
});
