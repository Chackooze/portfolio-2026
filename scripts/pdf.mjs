/** npm run pdf: rebuild the portfolio PDF. `npm run pdf -- <folder>` also writes the LinkedIn and Behance versions there. Needs python3 with Pillow + Playwright (chromium). */
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { PDF_LOCK, ROOT, pdfData, pdfHash } from "./lib.mjs";

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "portfolio-pdf-"));
fs.writeFileSync(path.join(tmp, "data.json"), JSON.stringify(pdfData));
const py = process.platform === "win32" ? "python" : "python3";
const r = spawnSync(py, [path.join(ROOT, "scripts/build_pdf.py"), tmp, ...process.argv.slice(2)], { stdio: "inherit" });
fs.rmSync(tmp, { recursive: true, force: true });
if (r.status !== 0) process.exit(r.status ?? 1);
fs.writeFileSync(PDF_LOCK, pdfHash() + "\n");
