import { NextResponse } from "next/server";

const MAX = 2 * 1024 * 1024;
const TYPES = ["image/jpeg", "image/png", "image/webp"];

export async function POST(req: Request) {
  const form = await req.formData();
  const file = form.get("file");

  if (
    !(file instanceof File) ||
    !TYPES.includes(file.type) ||
    file.size > MAX
  ) {
    return NextResponse.json(
      { error: "Upload a JPG, PNG or WebP image under 2 MB." },
      { status: 400 },
    );
  }

  const body = new FormData();
  body.append(
    "image",
    Buffer.from(await file.arrayBuffer()).toString("base64"),
  );

  const res = await fetch(
    `https://api.imgbb.com/1/upload?key=${process.env.IMGBB_API_KEY}`,
    { method: "POST", body },
  );
  const json = await res.json();
  if (!res.ok) {
    return NextResponse.json(
      { error: "Image upload failed." },
      { status: 502 },
    );
  }
  return NextResponse.json({ url: json.data.display_url as string });
}
