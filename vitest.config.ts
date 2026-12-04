import { AgentPlugin } from "@vitest-agent/plugin";
import { configDefaults, defineConfig } from "vitest/config";

export default defineConfig({
	plugins: [
		AgentPlugin({
			console: {
				human: "stream",
				agent: "agent",
			},
			coverageTargets: {
				lines: 90,
				functions: 90,
				statements: 90,
				branches: 85,
			},
		}),
	],
	test: {
		projects: [
			{
				extends: true,
				test: {
					name: "reposets",
					environment: "node",
					include: ["package/__test__/**/*.{test,spec}.{ts,tsx,js,jsx}"],
					exclude: [...configDefaults.exclude, "package/__test__/{fixtures,snapshots,utils}/**"],
				},
			},
		],
		tags: [...AgentPlugin.TAGS],
		pool: "forks",
		globalSetup: ["vitest.setup.ts"],
		coverage: {
			provider: "v8",
			thresholds: {
				lines: 70,
				functions: 70,
				statements: 70,
				branches: 65,
			},
			// `[]` REPLACES vitest's defaults rather than adding to them, so an
			// empty array leaves nothing excluded — which is how a test helper
			// ended up measured as source. Test files themselves are already
			// out; this is for the helpers beside them.
			exclude: ["**/__test__/**"],
		},
	},
});
