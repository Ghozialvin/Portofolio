// Converts any browser-readable image (JPG, PNG, WEBP, SVG) to a compressed WebP file
// before it is uploaded. The longest side is limited to MAX_DIMENSION pixels.

export const MAX_DIMENSION = 1920;
export const WEBP_QUALITY = 0.8;

const loadImage = (file) =>
  new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("Gambar tidak bisa dibaca."));
    };
    img.src = url;
  });

export const compressToWebp = async (file, { maxDimension = MAX_DIMENSION, quality = WEBP_QUALITY } = {}) => {
  const img = await loadImage(file);
  const width = img.naturalWidth || img.width || maxDimension;
  const height = img.naturalHeight || img.height || maxDimension;
  const scale = Math.min(1, maxDimension / Math.max(width, height));

  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(width * scale));
  canvas.height = Math.max(1, Math.round(height * scale));
  const ctx = canvas.getContext("2d");
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

  const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/webp", quality));
  if (!blob || blob.type !== "image/webp") {
    throw new Error("Browser ini tidak mendukung konversi ke WebP.");
  }

  const baseName = (file.name || "image").replace(/\.[^.]+$/, "");
  // An already-small WebP can grow when re-encoded: keep the original in that case
  if (file.type === "image/webp" && scale === 1 && file.size <= blob.size) {
    return new File([file], `${baseName}.webp`, { type: "image/webp" });
  }
  return new File([blob], `${baseName}.webp`, { type: "image/webp" });
};
