// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - tanstackStart, viteReact, tailwindcss, tsConfigPaths, nitro (build-only using cloudflare as a default target),
//     componentTagger (dev-only), VITE_* env injection, @ path alias, React/TanStack dedupe,
//     error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
  vite: {
    // Disable Lovable dev overlays and plugins
    define: {
      "process.env.LOVABLE_DEV": JSON.stringify(process.env.NODE_ENV !== "production"),
    },
    plugins: [
      // Remove Lovable dev plugins in production
      {
        name: "remove-lovable-dev-overlays",
        apply: "serve",
        transformIndexHtml(html) {
          // Remove any injected Lovable UI elements
          return html.replace(/<script[^>]*lovable[^>]*><\/script>/gi, "");
        },
      },
    ],
  },
});
