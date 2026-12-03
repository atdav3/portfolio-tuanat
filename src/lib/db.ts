import { existsSync, readFileSync, writeFileSync, appendFileSync, mkdirSync } from "fs";
import path from "path";
import seedJson from "../../data/db.seed.json";

/**
 * Machine-local dynamic data store (JSON files under <project>/data).
 * Used by the admin panel, the public projects API and the leads /
 * error-report endpoints. Never import this from client components or
 * middleware - it needs the Node.js runtime.
 */

export interface LocalizedText {
  en: string;
  vi: string;
}

export interface DbProjectLink {
  type: string;
  href: string;
}

export interface DbRelatedBlog {
  slug: string;
  title: string;
}

export interface DbProject {
  id: string;
  title: string;
  href: string;
  dates: string;
  active: boolean;
  description: LocalizedText;
  technologies: string[];
  links: DbProjectLink[];
  image: string;
  video: string;
  relatedBlogs: DbRelatedBlog[];
}

export interface Lead {
  id: string;
  ts: string;
  type: "contact" | "freelance";
  name: string;
  contact: string;
  message: string;
}

export interface DbShape {
  leads: Lead[];
  projects: DbProject[];
}

export interface LogEntry {
  id: string;
  ts: string;
  type: string;
  detail: string;
}

export interface ErrorEntry {
  id: string;
  ts: string;
  message: string;
  stack?: string;
  url?: string;
  userAgent?: string;
}

const DATA_DIR = path.join(process.cwd(), "data");
const DB_FILE = path.join(DATA_DIR, "db.json");
const LOGS_FILE = path.join(DATA_DIR, "logs.jsonl");
const ERRORS_FILE = path.join(DATA_DIR, "errors.jsonl");

function ensureDataDir() {
  try {
    if (!existsSync(DATA_DIR)) mkdirSync(DATA_DIR, { recursive: true });
  } catch {
    // Read-only filesystem (e.g. Vercel serverless): reads fall back to
    // the bundled seed and writes become best-effort no-ops.
  }
}

function seedData(): DbShape {
  // Bundled seed (data/db.seed.json is committed to the repo and imported
  // above) so a deploy without a writable data/db.json - Vercel - still
  // renders the real projects instead of crashing or showing nothing.
  return JSON.parse(JSON.stringify(seedJson)) as DbShape;
}

export function newId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

export function readDb(): DbShape {
  ensureDataDir();
  if (!existsSync(DB_FILE)) {
    // No local db.json yet (first run, or a read-only deploy like
    // Vercel): use the bundled seed. writeDb is best-effort and never
    // throws, so this is safe even when nothing can be persisted.
    const seed = seedData();
    writeDb(seed);
    return seed;
  }
  try {
    const parsed = JSON.parse(readFileSync(DB_FILE, "utf8")) as DbShape;
    return {
      leads: Array.isArray(parsed.leads) ? parsed.leads : [],
      projects: Array.isArray(parsed.projects) ? parsed.projects : [],
    };
  } catch {
    return seedData();
  }
}

export function writeDb(db: DbShape) {
  ensureDataDir();
  try {
    writeFileSync(DB_FILE, JSON.stringify(db, null, 2), "utf8");
  } catch {
    // Read-only filesystem (e.g. Vercel): persistence is best-effort and
    // a failed write must never crash the request that triggered it.
  }
}

export function getProjects(activeOnly = false): DbProject[] {
  const db = readDb();
  return activeOnly ? db.projects.filter((p) => p.active) : db.projects;
}

export function upsertProject(project: DbProject): DbProject {
  const db = readDb();
  const idx = db.projects.findIndex((p) => p.id === project.id);
  if (idx >= 0) db.projects[idx] = project;
  else db.projects.push(project);
  writeDb(db);
  return project;
}

export function deleteProject(id: string): boolean {
  const db = readDb();
  const before = db.projects.length;
  db.projects = db.projects.filter((p) => p.id !== id);
  if (db.projects.length === before) return false;
  writeDb(db);
  return true;
}

export function addLead(lead: Omit<Lead, "id" | "ts">): Lead {
  const db = readDb();
  const full: Lead = { ...lead, id: newId(), ts: new Date().toISOString() };
  db.leads.unshift(full);
  writeDb(db);
  return full;
}

export function deleteLead(id: string): boolean {
  const db = readDb();
  const before = db.leads.length;
  db.leads = db.leads.filter((l) => l.id !== id);
  if (db.leads.length === before) return false;
  writeDb(db);
  return true;
}

function readJsonl<T>(file: string): T[] {
  if (!existsSync(file)) return [];
  return readFileSync(file, "utf8")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      try {
        return JSON.parse(line) as T;
      } catch {
        return null;
      }
    })
    .filter((x): x is T => x !== null);
}

function writeJsonl<T>(file: string, rows: T[]) {
  ensureDataDir();
  try {
    writeFileSync(file, rows.map((r) => JSON.stringify(r)).join("\n") + (rows.length ? "\n" : ""), "utf8");
  } catch {
    // Read-only filesystem: best-effort only, never throw.
  }
}

export function appendLog(type: string, detail: string) {
  ensureDataDir();
  const entry: LogEntry = { id: newId(), ts: new Date().toISOString(), type, detail };
  try {
    appendFileSync(LOGS_FILE, JSON.stringify(entry) + "\n", "utf8");
  } catch {
    // Logging must never break the main request.
  }
}

export function readLogs(type?: string): LogEntry[] {
  const rows = readJsonl<LogEntry>(LOGS_FILE).reverse();
  return type ? rows.filter((r) => r.type === type) : rows;
}

export function deleteLog(id: string): boolean {
  const rows = readJsonl<LogEntry>(LOGS_FILE);
  const kept = rows.filter((r) => r.id !== id);
  if (kept.length === rows.length) return false;
  writeJsonl(LOGS_FILE, kept);
  return true;
}

export function clearLogs() {
  writeJsonl(LOGS_FILE, []);
}

export function appendError(input: Omit<ErrorEntry, "id" | "ts">): ErrorEntry {
  ensureDataDir();
  const entry: ErrorEntry = { ...input, id: newId(), ts: new Date().toISOString() };
  try {
    appendFileSync(ERRORS_FILE, JSON.stringify(entry) + "\n", "utf8");
  } catch {
    // Error reporting must never break the main request.
  }
  return entry;
}

export function readErrors(): ErrorEntry[] {
  return readJsonl<ErrorEntry>(ERRORS_FILE).reverse();
}

export function deleteError(id: string): boolean {
  const rows = readJsonl<ErrorEntry>(ERRORS_FILE);
  const kept = rows.filter((r) => r.id !== id);
  if (kept.length === rows.length) return false;
  writeJsonl(ERRORS_FILE, kept);
  return true;
}

export function clearErrors() {
  writeJsonl(ERRORS_FILE, []);
}
