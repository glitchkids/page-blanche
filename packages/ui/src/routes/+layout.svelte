<script lang="ts">
	import '../app.css';

	import { onMount } from 'svelte';
	import { env } from '$env/dynamic/public';
	import {  } from 'vite-hot-client';

	let hot = $state();
	onMount(async () => {
		const hot = await createHotContext(env.PUBLIC_HMR_URI ?? '');
		console.log(hot);

		hot?.on('vite:ws:connect', () => {
			hot?.send('page_blanche:getAppUrl');
		});
	});

	const { children } = $props();
</script>

{#if hot}
	{@render children?.()}
{/if}
