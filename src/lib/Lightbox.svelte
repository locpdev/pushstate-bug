<script>
	let { photo } = $props();

	function close() {
		history.back();
	}
</script>

<svelte:window onkeydown={(e) => e.key === 'Escape' && close()} />

<div
	class="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
	role="dialog"
	onclick={(e) => { if (e.target === e.currentTarget) close(); }}
>
	<div class="relative max-w-6xl w-full h-full flex items-center justify-center">
		<button
			class="absolute top-4 right-4 text-white hover:text-gray-300 w-12 h-12 flex items-center justify-center rounded-full bg-black/50 text-4xl pb-2"
			onclick={close}
			aria-label="Close"
		>
			&times;
		</button>
		<img
			src={photo.url}
			alt={photo.title}
			class="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl"
		/>
	</div>
</div>
