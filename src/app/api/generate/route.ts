import { NextRequest, NextResponse } from "next/server";
import { execSync } from "child_process";
import path from "path";
import { getImages, saveImages, GeneratedImage } from "@/lib/store";

const SCRIPT_PATH = "/opt/homebrew/lib/node_modules/openclaw/skills/nano-banana-pro/scripts/generate_image.py";
const OUTPUT_DIR = path.join(process.cwd(), "public", "generated");

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { prompt, resolution = "1K", projectId = null, templateId = null, category = "product" } = body;

    if (!prompt) {
      return NextResponse.json({ error: "Prompt is required" }, { status: 400 });
    }

    // Generate filename with timestamp
    const ts = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
    const slug = prompt.slice(0, 30).replace(/[^a-zA-Z0-9]/g, "-").toLowerCase();
    const filename = `${ts}-${slug}.png`;
    const outputPath = path.join(OUTPUT_DIR, filename);

    // Run nano-banana-pro generate script
    const cmd = `uv run "${SCRIPT_PATH}" --prompt "${prompt.replace(/"/g, '\\"')}" --filename "${outputPath}" --resolution ${resolution}`;
    
    const result = execSync(cmd, {
      timeout: 120000,
      encoding: "utf-8",
      env: { ...process.env },
    });

    // Save to our image store
    const image: GeneratedImage = {
      id: crypto.randomUUID(),
      projectId,
      prompt,
      templateId,
      category,
      filename,
      resolution,
      status: "generated",
      createdAt: new Date().toISOString(),
    };

    const images = getImages();
    images.push(image);
    saveImages(images);

    return NextResponse.json({
      ...image,
      url: `/generated/${filename}`,
      log: result,
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Generation failed";
    console.error("Generation error:", message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
