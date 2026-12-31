import adapter from "@sveltejs/adapter-static";
import { sveltekit } from "@sveltejs/kit/vite";
import { vitePreprocess } from "@sveltejs/vite-plugin-svelte";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vitest/config";

export default defineConfig({
	plugins: [
		tailwindcss(),
		sveltekit({
			preprocess: vitePreprocess(),
			// Single-page app: the Go backend serves this build output and
			// falls back to index.html for client-side routes.
			adapter: adapter({ fallback: "index.html" })
		})
	],
	server: {
		// In dev the Go backend runs on :8080 (make dev-backend).
		proxy: { "/api": "http://localhost:8080" }
	},
	test: {
		include: ["src/**/*.test.ts"]
	}
});
