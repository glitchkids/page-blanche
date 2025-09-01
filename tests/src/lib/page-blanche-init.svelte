<script>
	import { onMount } from 'svelte';

	onMount(() => {
		if (window.self !== window.top && window.parent.location.href.includes('__page-blanche')) {
			import('virtual:page-blanche.css');
			import('virtual:page-blanche');
		}
	});
</script>
