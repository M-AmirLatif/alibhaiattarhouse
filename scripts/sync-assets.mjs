import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const ASSETS_DIR = path.join(ROOT, "assets");
const PUBLIC_IMAGES_DIR = path.join(ROOT, "public", "images");

function detectExtension(buffer, fileName) {
  if (buffer.length >= 3 && buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return ".jpg";
  }
  if (
    buffer.length >= 8 &&
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47
  ) {
    return ".png";
  }
  if (
    buffer.length >= 12 &&
    buffer.subarray(0, 4).toString("ascii") === "RIFF" &&
    buffer.subarray(8, 12).toString("ascii") === "WEBP"
  ) {
    return ".webp";
  }
  if (buffer.length >= 6 && buffer.subarray(0, 4).toString("ascii") === "GIF8") {
    return ".gif";
  }
  return path.extname(fileName) || ".jpg";
}

function syncDirectory(srcDir, destDir) {
  if (!fs.existsSync(srcDir)) return 0;
  fs.mkdirSync(destDir, { recursive: true });
  let count = 0;

  const entries = fs.readdirSync(srcDir, { withFileTypes: true });
  for (const entry of entries) {
    const srcPath = path.join(srcDir, entry.name);
    if (entry.isDirectory()) {
      count += syncDirectory(srcPath, path.join(destDir, entry.name));
    } else if (entry.isFile()) {
      if (path.extname(entry.name).toLowerCase() === ".pdf") continue;
      const buffer = fs.readFileSync(srcPath);
      const ext = detectExtension(buffer, entry.name);
      const currentExt = path.extname(entry.name).toLowerCase();
      const targetName =
        currentExt === ext || (currentExt === ".jpeg" && ext === ".jpg")
          ? entry.name
          : `${entry.name}${ext}`;
      const destPath = path.join(destDir, targetName);
      fs.writeFileSync(destPath, buffer);
      count += 1;
    }
  }
  return count;
}

if (fs.existsSync(PUBLIC_IMAGES_DIR)) {
  fs.rmSync(PUBLIC_IMAGES_DIR, { recursive: true, force: true });
}

const logoCount = syncDirectory(path.join(ASSETS_DIR, "logo"), path.join(PUBLIC_IMAGES_DIR, "logo"));
const productCount = syncDirectory(
  path.join(ASSETS_DIR, "products"),
  path.join(PUBLIC_IMAGES_DIR, "products")
);
const bannerCount = syncDirectory(
  path.join(ASSETS_DIR, "banners"),
  path.join(PUBLIC_IMAGES_DIR, "banners")
);

console.log(`Synced ${logoCount} logo files, ${productCount} product photos, and ${bannerCount} banner posters to public/images.`);
