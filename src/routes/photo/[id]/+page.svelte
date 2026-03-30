<script>
	import { page } from '$app/state'
	import Lightbox from '$lib/Lightbox.svelte';
	import GalleryGrid from '$lib/GalleryGrid.svelte';

	let { data } = $props();
</script>

<main class="container mx-auto p-6">
	<a href="/" class="inline-flex items-center text-gray-600 hover:text-black mb-6 font-medium">
		&larr; Back to Gallery
	</a>

	<div class="mb-16">
		<img
			src={data.photo.url}
			alt={data.photo.title}
			class="w-full max-h-[70vh] object-cover rounded-2xl shadow-lg"
		/>
		<h1 class="text-4xl font-bold mt-6 text-gray-800">{data.photo.title}</h1>
	</div>

	<h2 class="text-2xl font-bold mb-6 text-gray-800">Other Photos</h2>
	<GalleryGrid photos={data.otherPhotos} />
</main>

{#if page.state.selectedPhoto}
	<Lightbox photo={page.state.selectedPhoto} />
{/if}
