import fs from "node:fs";
import sharp from "sharp";
const sizes = [192, 512];
await fs.promises.mkdir("public/icons", { recursive: true });
for (const s of sizes) {
  await sharp("public/icon.svg").resize(s, s).png().toFile(`public/icons/icon-${s}.png`);
  console.log(`✔ icon-${s}.png`);
}
