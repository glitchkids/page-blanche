import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

import { PageBlancheCoreVitePlugin } from '@page-blanche/vite-plugin';
import { PBSvelteCore } from '@page-blanche/svelte';

export default defineConfig({
	plugins: [
		PageBlancheCoreVitePlugin({
			framework: PBSvelteCore()
		}),
		sveltekit()
	],

	optimizeDeps: {
		exclude: ['@page-blanche/vite-plugin']
	}
});
