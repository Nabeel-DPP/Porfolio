import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = path.join(process.cwd(), "public", "images", "projects");

async function load(file) {
  const input = path.join(root, file);
  const meta = await sharp(input, { failOn: "none" }).metadata();
  const width = meta.width ?? 1920;
  const height = meta.height ?? 0;
  // Keep native width when already sharp; only mild downscale if huge.
  const targetWidth = Math.min(width, 1920);
  const buffer = await sharp(input, { failOn: "none" })
    .resize({
      width: targetWidth,
      withoutEnlargement: true,
      kernel: sharp.kernel.lanczos3,
    })
    .toBuffer();
  const resized = await sharp(buffer).metadata();
  return {
    buffer,
    width: resized.width ?? targetWidth,
    height: resized.height ?? Math.round((height * targetWidth) / width),
    source: file,
  };
}

async function saveWebp(buffer, outPath, quality = 86) {
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  await sharp(buffer)
    .webp({ quality, effort: 5, smartSubsample: true })
    .toFile(outPath);
  const meta = await sharp(outPath).metadata();
  console.log(
    "wrote",
    path.relative(process.cwd(), outPath),
    `${meta.width}x${meta.height}`,
    `${Math.round(fs.statSync(outPath).size / 1024)}KB`,
  );
}

function clamp(width, height, left, top, w, h) {
  const L = Math.max(0, Math.min(width - 1, Math.round(left)));
  const T = Math.max(0, Math.min(height - 1, Math.round(top)));
  const W = Math.max(1, Math.min(width - L, Math.round(w)));
  const H = Math.max(1, Math.min(height - T, Math.round(h)));
  return { left: L, top: T, width: W, height: H };
}

async function extract(buffer, width, height, rect) {
  return sharp(buffer).extract(clamp(width, height, rect.left, rect.top, rect.width, rect.height)).toBuffer();
}

async function coverTop(img, outPath, ratio = 16 / 10) {
  const cropH = Math.min(img.height, Math.round(img.width / ratio));
  const cropped = await extract(img.buffer, img.width, img.height, {
    left: 0,
    top: 0,
    width: img.width,
    height: cropH,
  });
  await saveWebp(cropped, outPath);
}

async function band(img, outPath, startY, endY) {
  const top = Math.round(img.height * startY);
  const bottom = Math.round(img.height * endY);
  const cropped = await extract(img.buffer, img.width, img.height, {
    left: 0,
    top,
    width: img.width,
    height: Math.max(1, bottom - top),
  });
  await saveWebp(cropped, outPath);
}

async function full(img, outPath) {
  await saveWebp(img.buffer, outPath);
}

async function run() {
  // —— Fruits & vegetables ——
  {
    const home = await load("sxp8zta1qv51c3wxl46q.png");
    const payment = await load("a6ypqwer0r2fo9wh8me2.png");
    const dir = path.join(root, "fruits-vegetables");
    await coverTop(home, path.join(dir, "hero.webp"));
    await band(home, path.join(dir, "product-listing.webp"), 0.2, 0.68);
    await full(payment, path.join(dir, "ordering.webp"));
    // No higher-res orders page in this batch; leave existing orders.webp untouched.
    console.log("kept existing fruits-vegetables/orders.webp (no new source)");
  }

  // —— Real estate AI ——
  {
    const promo = await load("fszhogwjxdygkanxroge.png");
    const page = await load("lhuiyrlxkpfququnbfvd.png");
    const inquiry = await load("pse6enqnzzyuomttex8m.png");
    const dir = path.join(root, "real-estate-ai");
    await full(promo, path.join(dir, "hero.webp"));
    await band(page, path.join(dir, "property-listing.webp"), 0.22, 0.72);
    await band(page, path.join(dir, "chatbot.webp"), 0.7, 1);
    await full(inquiry, path.join(dir, "inquiry.webp"));
  }

  // —— Restaurant ——
  {
    const home = await load("qbgmhg4tivvhvlxpotll.png");
    const catalog = await load("sxq1ruwrywod9hdctdee.png");
    const signup = await load("ked9ystyv2ngbomckruj.png");
    const dir = path.join(root, "restaurant");
    await coverTop(home, path.join(dir, "hero.webp"), 16 / 10);
    await band(catalog, path.join(dir, "menu.webp"), 0.08, 0.78);
    await full(signup, path.join(dir, "booking.webp"));
  }

  // —— Travel booking ——
  {
    const home = await load("b9ljenkirlui8zlg4yqu.png");
    const checkout = await load("xtqddnyhvji9sqrrenqz.png");
    const detail = await load("l9ig7ruprj4dmhknohcl.png");
    const dir = path.join(root, "travel-booking");
    await coverTop(home, path.join(dir, "hero.webp"));
    await band(home, path.join(dir, "search-results.webp"), 0.22, 0.62);
    await full(checkout, path.join(dir, "booking.webp"));
    await coverTop(detail, path.join(dir, "admin-package.webp"), 16 / 11);
  }

  console.log("done — crypto-dashboard unchanged (no new sources in this batch)");
}

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
