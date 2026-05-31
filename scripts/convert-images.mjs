import sharp from "sharp";
import { readdirSync, statSync, unlinkSync } from "fs";
import { join, extname } from "path";

const ROOT = "public/images";
const MAX_WIDTH = 1920; // không cần lớn hơn cho web
const QUALITY = 78;

function walk(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    const st = statSync(full);
    if (st.isDirectory()) out.push(...walk(full));
    else if (extname(name).toLowerCase() === ".png") out.push(full);
  }
  return out;
}

const files = walk(ROOT);
let beforeTotal = 0;
let afterTotal = 0;
let converted = 0;

for (const file of files) {
  const beforeSize = statSync(file).size;
  const out = file.replace(/\.png$/i, ".webp");
  try {
    const meta = await sharp(file).metadata();
    let pipeline = sharp(file);
    if (meta.width && meta.width > MAX_WIDTH) {
      pipeline = pipeline.resize({ width: MAX_WIDTH });
    }
    await pipeline.webp({ quality: QUALITY }).toFile(out);
    const afterSize = statSync(out).size;
    beforeTotal += beforeSize;
    afterTotal += afterSize;
    converted++;
    unlinkSync(file); // xoá PNG gốc sau khi convert OK
    console.log(
      `${file} -> ${(beforeSize / 1048576).toFixed(2)}MB → ${(afterSize / 1048576).toFixed(2)}MB`
    );
  } catch (e) {
    console.error(`LỖI ${file}: ${e.message}`);
  }
}

console.log("\n========================================");
console.log(`Đã convert: ${converted}/${files.length} ảnh`);
console.log(
  `Tổng: ${(beforeTotal / 1048576).toFixed(1)}MB → ${(afterTotal / 1048576).toFixed(1)}MB ` +
    `(giảm ${(100 - (afterTotal / beforeTotal) * 100).toFixed(1)}%)`
);
