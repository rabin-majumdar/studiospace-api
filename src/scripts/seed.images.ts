const pexels = (id: number) =>
    `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1400`;

const toUrls = (ids: number[]) => ids.map(pexels);

export const IMAGES = {
    photo: toUrls([134469, 7383647, 4123848, 2388569, 4268512, 7383646]),
    film: toUrls([4170572, 8799984, 2608519, 7513459, 8389883, 6621416]),
    podcast: toUrls([3710191, 270288, 7450049, 2097428, 164755, 2918997]),
    music: toUrls([5650547, 5650548, 7087623, 7087606, 8197345, 7586140]),
    workshop: toUrls([4268512, 7383646, 7383644, 134469]),
};

export type ImagePool = keyof typeof IMAGES;

export const pick = (pool: string[], start: number, count: number): string[] =>
    Array.from({ length: count }, (_, i) => pool[(start + i) % pool.length]);