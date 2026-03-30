<script>
	import { pushState } from '$app/navigation';

	let { photos } = $props();

	function openLightbox(e, photo) {
		// Prevent default navigation
		e.preventDefault();
		// Update URL and push to history, but pass the photo data into the page state
		pushState(`/photo/${photo.id}`, { selectedPhoto: photo });
	}
</script>

<div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
	{#each photos as photo}
		<a
			href="/photo/{photo.id}"
			onclick={(e) => openLightbox(e, photo)}
			class="block overflow-hidden rounded-xl bg-gray-100 shadow-sm hover:shadow-xl transition-all"
		>
			<img
				src={photo.thumb}
				alt={photo.title}
				class="w-full h-48 sm:h-64 object-cover hover:scale-105 transition-transform duration-300"
			/>
		</a>
	{/each}
</div>
