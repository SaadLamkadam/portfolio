import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const MASTER_CV_PATH =
  process.env.MASTER_CV_PATH ||
  "/Users/jakelamkadam/Library/Mobile Documents/com~apple~CloudDocs/🎨 Projects-Creative/Development-Code/Projects/JOBFINDER_SAAD_Lamkadam/data/applications/master_2026_12_21/Saad_Lamkadam_Europass_CV.pdf";

const TARGET_CV_PATH = path.resolve(process.cwd(), "public/Saad_Lamkadam_Europass_CV.pdf");

function sha256(filePath) {
  return crypto.createHash("sha256").update(fs.readFileSync(filePath)).digest("hex");
}

if (!fs.existsSync(MASTER_CV_PATH)) {
  console.log("[sync-cv] Master CV path not present (CI/Vercel build); using committed public/Saad_Lamkadam_Europass_CV.pdf.");
  process.exit(0);
}

const srcHash = sha256(MASTER_CV_PATH);
const dstExists = fs.existsSync(TARGET_CV_PATH);
const dstHash = dstExists ? sha256(TARGET_CV_PATH) : null;

if (srcHash !== dstHash) {
  fs.mkdirSync(path.dirname(TARGET_CV_PATH), { recursive: true });
  fs.copyFileSync(MASTER_CV_PATH, TARGET_CV_PATH);
  console.log(`[sync-cv] Updated public/Saad_Lamkadam_Europass_CV.pdf (sha256=${srcHash.slice(0, 12)})`);
} else {
  console.log(`[sync-cv] Up to date (sha256=${srcHash.slice(0, 12)})`);
}
