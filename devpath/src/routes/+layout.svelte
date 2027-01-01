<script lang="ts">
	import './layout.css';
	import favicon from '$lib/assets/favicon.svg';
	import '@fontsource-variable/geist';
	import '@fontsource-variable/jetbrains-mono';
	import { onNavigate } from '$app/navigation';
	import Header from '$lib/components/Header.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import { hydrateProgress } from '$lib/services/progress';

	let { data, children } = $props();

	let hydrated = false;
	let syncedUser: string | null = null;

	$effect(() => {
		if (!hydrated) {
			hydrated = true;
			hydrateProgress();
		}

		const userId = data.user?.id ?? null;
		if (userId && userId !== syncedUser) {
			syncedUser = userId;
			void import('$lib/services/progressSync').then(({ bootstrapSync }) => bootstrapSync());
		} else if (!userId) {
			syncedUser = null;
		}
	});

	onNavigate((navigation) => {
		if (typeof document === 'undefined' || !('startViewTransition' in document)) return;
		return new Promise((resolve) => {
			const doc = document as Document & {
				startViewTransition: (cb: () => Promise<void> | void) => { ready: Promise<void> };
			};
			doc.startViewTransition(async () => {
				resolve();
				await navigation.complete;
			});
		});
	});
</script>

<svelte:head>
	<title>DevPath</title>
	<link rel="icon" type="image/svg+xml" href={favicon} />
</svelte:head>

<div class="min-h-screen flex flex-col">
	<Header />
	<main class="flex-1 pt-16">{@render children()}</main>
	<Footer />
</div>
