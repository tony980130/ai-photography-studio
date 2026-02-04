import { NextRequest, NextResponse } from "next/server";
import { getProjects, saveProjects, Project } from "@/lib/store";

export async function GET() {
  return NextResponse.json(getProjects());
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const projects = getProjects();
  const project: Project = {
    id: crypto.randomUUID(),
    name: body.name || "Untitled Project",
    client: body.client || "",
    status: body.status || "draft",
    category: body.category || "product",
    budget: body.budget || "",
    notes: body.notes || "",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  projects.push(project);
  saveProjects(projects);
  return NextResponse.json(project, { status: 201 });
}

export async function PUT(req: NextRequest) {
  const body = await req.json();
  const projects = getProjects();
  const idx = projects.findIndex((p) => p.id === body.id);
  if (idx === -1) return NextResponse.json({ error: "Not found" }, { status: 404 });
  projects[idx] = { ...projects[idx], ...body, updatedAt: new Date().toISOString() };
  saveProjects(projects);
  return NextResponse.json(projects[idx]);
}

export async function DELETE(req: NextRequest) {
  const { id } = await req.json();
  let projects = getProjects();
  projects = projects.filter((p) => p.id !== id);
  saveProjects(projects);
  return NextResponse.json({ ok: true });
}
