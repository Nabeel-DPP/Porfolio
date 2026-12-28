import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = path.join(process.cwd(), "public", "images", "projects");

async function load(file) {
  const input = path.join(root, file);
  const image = sharp(input, { failOn: "none" });
  const meta = await image.metadata();
  const targetWidth = Math.max(1200, meta.width ?? 0);
  const buffer = await sharp(input, { failOn: "none" })
    .resize({
      width: targetWidth,
      withoutEnlargement: false,
      kernel: sharp.kernel.lanczos3,
    })
    .toBuffer();
  const resized = await sharp(buffer).metadata();
  return { buffer, width: resized.width ?? targetWidth, height: resized.height ?? 0 };
}

async function saveWebp(buffer, outPath, { quality = 82 } = {}) {
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  await sharp(buffer).webp({ quality, effort: 5 }).toFile(outPath);
  const meta = await sharp(outPath).metadata();
  console.log("wrote", path.relative(process.cwd(), outPath), `${meta.width}x${meta.height}`);
}

async function extract(buffer, { left, top, width, height }) {
  return sharp(buffer)
    .extract({
      left: Math.max(0, Math.round(left)),
      top: Math.max(0, Math.round(top)),
      width: Math.max(1, Math.round(width)),
      height: Math.max(1, Math.round(height)),
    })
    .toBuffer();
}

function clampRect(width, height, left, top, w, h) {
  const L = Math.max(0, Math.min(width - 1, left));
  const T = Math.max(0, Math.min(height - 1, top));
  const W = Math.max(1, Math.min(width - L, w));
  const H = Math.max(1, Math.min(height - T, h));
  return { left: L, top: T, width: W, height: H };
}

async function coverFromTop(buffer, width, height, outPath, ratio = 16 / 10) {
  const cropH = Math.min(height, Math.round(width / ratio));
  const cropped = await extract(buffer, clampRect(width, height, 0, 0, width, cropH));
  await saveWebp(cropped, outPath);
}

async function band(buffer, width, height, outPath, startYRatio, endYRatio) {
  const top = Math.round(height * startYRatio);
  const bottom = Math.round(height * endYRatio);
  const cropped = await extract(
    buffer,
    clampRect(width, height, 0, top, width, Math.max(1, bottom - top)),
  );
  await saveWebp(cropped, outPath);
}

async function full(buffer, outPath) {
  await saveWebp(buffer, outPath, { quality: 84 });
}

async function run() {
  // Fruits & vegetables — Grocery Mart
  {
    const home = await load("1787865219942.jpg");
    const orders = await load("1787865205443.jpg");
    const payment = await load("1787865202794.jpg");
    const dir = path.join(root, "fruits-vegetables");
    await coverFromTop(home.buffer, home.width, home.height, path.join(dir, "cover.webp"));
    await band(home.buffer, home.width, home.height, path.join(dir, "product-listing.webp"), 0.22, 0.72);
    // Prefer the payment screen for ordering; fall back order history if needed.
    await full(payment.buffer, path.join(dir, "ordering.webp"));
    await full(orders.buffer, path.join(dir, "orders.webp"));
  }

  // Crypto dashboard
  {
    const wallets = await load("1787863321160.jpg");
    const eth = await load("1787863321087.jpg");
    const dir = path.join(root, "crypto-dashboard");
    await full(wallets.buffer, path.join(dir, "cover.webp"));
    await full(eth.buffer, path.join(dir, "dashboard.webp"));
  }

  // Real estate AI
  {
    const page = await load("1787862793793.jpg");
    const inquiry = await load("1787862779540.jpg");
    const dir = path.join(root, "real-estate-ai");
    await coverFromTop(page.buffer, page.width, page.height, path.join(dir, "cover.webp"));
    await band(page.buffer, page.width, page.height, path.join(dir, "property-listing.webp"), 0.28, 0.78);
    // Chat widget lives near the bottom of the long capture.
    await band(page.buffer, page.width, page.height, path.join(dir, "chatbot.webp"), 0.72, 1);
    await full(inquiry.buffer, path.join(dir, "inquiry.webp"));
  }

  // Restaurant
  {
    const recipes = await load("1787863810651.jpg");
    const signup = await load("1787863798046.jpg");
    const dir = path.join(root, "restaurant");
    await coverFromTop(recipes.buffer, recipes.width, recipes.height, path.join(dir, "cover.webp"), 16 / 10);
    await band(recipes.buffer, recipes.width, recipes.height, path.join(dir, "menu.webp"), 0.18, 0.82);
    await full(signup.buffer, path.join(dir, "booking.webp"));
  }

  // Travel booking
  {
    const home = await load("1787862517947.jpg");
    const checkout = await load("1787862505815.jpg");
    const admin = await load("1787862505304.jpg");
    const dir = path.join(root, "travel-booking");
    await coverFromTop(home.buffer, home.width, home.height, path.join(dir, "cover.webp"));
    await band(home.buffer, home.width, home.height, path.join(dir, "search-results.webp"), 0.22, 0.7);
    await full(checkout.buffer, path.join(dir, "booking.webp"));
    await full(admin.buffer, path.join(dir, "admin-package.webp"));
  }

  console.log("done");
}

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
