type RandomPhoto = {
  id: string;
  url: string;
};

const PHOTO_COUNT = 48;

export const randomPhotoDataset: RandomPhoto[] = Array.from({ length: PHOTO_COUNT }, (_, idx) => {
  const seed = `axiom-card-${idx + 1}`;
  return {
    id: seed,
    url: `https://picsum.photos/seed/${seed}/512/512`,
  };
});

export const photoUrlPool = randomPhotoDataset.map((photo) => photo.url);
