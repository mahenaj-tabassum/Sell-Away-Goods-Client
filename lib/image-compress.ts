const MAX_SIDE = 1600;
const TARGET = 3.5 * 1024 * 1024;
const LIMIT = 4 * 1024 * 1024;

const toBlob = (c: HTMLCanvasElement, type: string, q: number) =>
  new Promise<Blob | null>((res) => c.toBlob(res, type, q));

export async function compressImage(file: File): Promise<File> {
  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(file);
  } catch {
    if (file.size <= LIMIT) return file;
    throw new Error("This image can't be processed. Try a different file.");
  }

  const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
  if (scale === 1 && file.size <= 1024 * 1024) {
    bitmap.close();
    return file;
  }

  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d")?.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();

  for (const type of ["image/webp", "image/jpeg"]) {
    for (const q of [0.85, 0.75, 0.65, 0.5]) {
      const blob = await toBlob(canvas, type, q);
      if (!blob || blob.type !== type) break; // browser can't encode this type
      if (blob.size <= TARGET) {
        const ext = type === "image/webp" ? "webp" : "jpg";
        return new File([blob], `${file.name.replace(/\.[^.]+$/, "")}.${ext}`, {
          type,
        });
      }
    }
  }
  if (file.size <= LIMIT) return file;
  throw new Error(
    "Image is too large even after compressing. Use a smaller photo.",
  );
}
