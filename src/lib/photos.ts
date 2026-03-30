export const photos = Array.from({ length: 10 }, (_, i) => ({
	id: i + 1,
	title: `Photo ${i + 1}`,
	url: `https://picsum.photos/seed/${i + 1}/1200/800`,
	thumb: `https://picsum.photos/seed/${i + 1}/600/400`
}));
