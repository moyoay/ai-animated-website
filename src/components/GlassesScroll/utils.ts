import { FRAME_COUNT, FRAME_PATH } from "./constants";

// Preload all images and return them as an array
export const preloadImages = async (
  onProgress: (progress: number) => void
): Promise<HTMLImageElement[]> => {
  const images: HTMLImageElement[] = [];
  let loaded = 0;

  const loadPromises = Array.from({ length: FRAME_COUNT }, (_, i) => {
    return new Promise<HTMLImageElement>((resolve, reject) => {
      const img = new Image();
      const frameNumber = String(i + 1).padStart(3, "0");
      img.src = `${FRAME_PATH}${frameNumber}.jpg`;
      img.onload = () => {
        loaded++;
        onProgress((loaded / FRAME_COUNT) * 100);
        resolve(img);
      };
      img.onerror = reject;
    });
  });

  const loadedImages = await Promise.all(loadPromises);
  loadedImages.forEach((img, i) => {
    images[i] = img;
  });

  return images;
};
