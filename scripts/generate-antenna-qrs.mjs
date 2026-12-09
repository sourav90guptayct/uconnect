import QRCode from "qrcode";
import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const outputDirectory = resolve("public/qr");

// All three dish antennas share one box QR code for now, so a single printed
// code works on every box. Model-specific codes can be restored later by
// pointing each model at its own url and file pair again.
const qrTargetUrl = "https://uconnecttech.com/products?category=antennas";
const models = ["29CLH4959", "32CLH4959", "34CLH4959"];
const svg = "/qr/connectlh-dish-antenna.svg";
const png = "/qr/connectlh-dish-antenna.png";

const options = {
  errorCorrectionLevel: "H",
  margin: 4,
  width: 1200,
  color: { dark: "#000000", light: "#ffffff" },
};

await mkdir(outputDirectory, { recursive: true });

await writeFile(
  resolve(`public${svg}`),
  await QRCode.toString(qrTargetUrl, { type: "svg", ...options }),
);
await writeFile(resolve(`public${png}`), await QRCode.toBuffer(qrTargetUrl, options));

const manifest = models.map((model) => ({
  model,
  url: qrTargetUrl,
  svg,
  png,
}));

await writeFile(resolve(outputDirectory, "antenna-qr-manifest.json"), `${JSON.stringify(manifest, null, 2)}\n`);
console.log(`Generated one shared antenna QR code in public/qr for ${models.length} models.`);
