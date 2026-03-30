<script>
	import { page } from '$app/state'
	import { photos } from '$lib/photos';
	import Lightbox from '$lib/Lightbox.svelte';
	import GalleryGrid from '$lib/GalleryGrid.svelte';
</script>

<main class="container mx-auto p-6">
	<h1 class="text-4xl font-bold mb-8 text-center text-gray-800">My Gallery</h1>

	<GalleryGrid {photos} />
</main>

{#if page.state.selectedPhoto}
	<Lightbox photo={page.state.selectedPhoto} />
{/if}
