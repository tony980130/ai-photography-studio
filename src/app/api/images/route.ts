import { NextRequest, NextResponse } from "next/server";
import { getImages, saveImages, GeneratedImage } from "@/lib/store";

export async function GET() {
  return NextResponse.json(getImages());
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const images = getImages();
  const image: GeneratedImage = {
    id: crypto.randomUUID(),
    projectId: body.projectId || null,
    prompt: body.prompt || "",
    templateId: body.templateId || null,
    category: body.category || "product",
    filename: body.filename || "",
    resolution: body.resolution || "1K",
    status: body.status || "pending",
    createdAt: new Date().toISOString(),
  };
  images.push(image);
  saveImages(images);
  return NextResponse.json(image, { status: 201 });
}

export async function PUT(req: NextRequest) {
  const body = await req.json();
  const images = getImages();
  const idx = images.findIndex((i) => i.id === body.id);
  if (idx === -1) return NextResponse.json({ error: "Not found" }, { status: 404 });
  images[idx] = { ...images[idx], ...body };
  saveImages(images);
  return NextResponse.json(images[idx]);
}

export async function DELETE(req: NextRequest) {
  const { id } = await req.json();
  let images = getImages();
  images = images.filter((i) => i.id !== id);
  saveImages(images);
  return NextResponse.json({ ok: true });
}
