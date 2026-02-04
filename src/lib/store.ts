import { readFileSync, writeFileSync, existsSync, mkdirSync } from "fs";
import path from "path";

const DATA_DIR = path.join(process.cwd(), "data");
const PROJECTS_FILE = path.join(DATA_DIR, "projects.json");
const IMAGES_FILE = path.join(DATA_DIR, "images.json");

function ensureDataDir() {
  if (!existsSync(DATA_DIR)) mkdirSync(DATA_DIR, { recursive: true });
}

export interface Project {
  id: string;
  name: string;
  client: string;
  status: "active" | "completed" | "draft";
  category: string;
  budget: string;
  notes: string;
  createdAt: string;
  updatedAt: string;
}

export interface GeneratedImage {
  id: string;
  projectId: string | null;
  prompt: string;
  templateId: string | null;
  category: string;
  filename: string;
  resolution: string;
  status: "pending" | "generated" | "approved" | "delivered" | "failed";
  createdAt: string;
}

function readJSON<T>(file: string, fallback: T[]): T[] {
  ensureDataDir();
  if (!existsSync(file)) return fallback;
  try {
    return JSON.parse(readFileSync(file, "utf-8"));
  } catch {
    return fallback;
  }
}

function writeJSON<T>(file: string, data: T[]) {
  ensureDataDir();
  writeFileSync(file, JSON.stringify(data, null, 2));
}

export function getProjects(): Project[] {
  return readJSON<Project>(PROJECTS_FILE, []);
}

export function saveProjects(projects: Project[]) {
  writeJSON(PROJECTS_FILE, projects);
}

export function getImages(): GeneratedImage[] {
  return readJSON<GeneratedImage>(IMAGES_FILE, []);
}

export function saveImages(images: GeneratedImage[]) {
  writeJSON(IMAGES_FILE, images);
}
