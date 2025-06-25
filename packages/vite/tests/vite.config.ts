import { sveltekit } from '@sveltejs/kit/vite';
import { PageBlancheSvelte } from '../src';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [PageBlancheSvelte(), sveltekit()]
});
