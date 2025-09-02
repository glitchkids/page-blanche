<script lang="ts">
	import '../app.css';

	import { onMount } from 'svelte';
	import { createHotContext } from 'vite-hot-client';

	let hot = $state();
	onMount(async () => {
		const hot = await createHotContext();

		hot?.send('page_blanche:getAppUrl');

		console.log('Hello');
	});

	const { children } = $props();
</script>

{@render children?.()}
