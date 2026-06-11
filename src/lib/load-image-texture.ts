import * as THREE from "three";

const textureCache = new Map<string, THREE.Texture>();

/** Loads raster/SVG URLs reliably for WebGL with in-memory reuse. */
export const loadImageTexture = (url: string): Promise<THREE.Texture> => {
  const cached = textureCache.get(url);
  if (cached) return Promise.resolve(cached);

  return new Promise((resolve, reject) => {
    const image = new Image();
    image.crossOrigin = "anonymous";
    image.onload = () => {
      const texture = new THREE.Texture(image);
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.needsUpdate = true;
      textureCache.set(url, texture);
      resolve(texture);
    };
    image.onerror = () => reject(new Error(`Failed to load texture: ${url}`));
    image.src = url;
  });
};

export const loadImageTextures = (urls: string[]) =>
  Promise.all(urls.map(loadImageTexture));

export const disposeCachedTextures = (urls: string[]) => {
  for (const url of urls) {
    const texture = textureCache.get(url);
    if (texture) {
      texture.dispose();
      textureCache.delete(url);
    }
  }
};
