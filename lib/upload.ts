import { ApiError, getAccessToken, type UploadedImage } from "./api";
import { API_URL } from "./api-shared";

export async function uploadImageWithProgress(
  file: File,
  onProgress: (pct: number) => void,
): Promise<UploadedImage> {
  const token = await getAccessToken();

  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("POST", `${API_URL}/uploads/listing-image`);
    if (token) xhr.setRequestHeader("Authorization", `Bearer ${token}`);

    xhr.upload.onprogress = (e) => {
      if (e.lengthComputable)
        onProgress(Math.round((e.loaded / e.total) * 100));
    };
    xhr.onload = () => {
      let json: {
        data?: { image?: UploadedImage };
        message?: string;
        code?: string;
      } | null = null;
      try {
        json = JSON.parse(xhr.responseText);
      } catch {
        /* not JSON */
      }
      if (xhr.status >= 200 && xhr.status < 300 && json?.data?.image)
        resolve(json.data.image);
      else
        reject(
          new ApiError(
            json?.message ?? "Upload failed",
            xhr.status,
            json?.code,
          ),
        );
    };
    xhr.onerror = () =>
      reject(
        new ApiError("Network error while uploading.", 0, "NETWORK_ERROR"),
      );

    const body = new FormData();
    body.append("file", file);
    xhr.send(body);
  });
}
