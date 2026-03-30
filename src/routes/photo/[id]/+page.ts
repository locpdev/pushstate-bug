import { photos } from '$lib/photos';
import { error } from '@sveltejs/kit';

export function load({ params }) {
	const photoId = parseInt(params.id);
	const photo = photos.find((p) => p.id === photoId);

	if (!photo) {
		error(404, 'Photo not found');
	}

	// Get the other 9 photos
	const otherPhotos = photos.filter((p) => p.id !== photoId);

	return {
		photo,
		otherPhotos
	};
}
