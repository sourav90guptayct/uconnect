import QRCode from "qrcode";
import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const outputDirectory = resolve("public/qr");
const products = ["29CLH4959", "32CLH4959", "34CLH4959"].map((model) => ({
  model: ({ "29CLH4959": "CLHDPDA29DBI", "32CLH4959": "CLHDPDA32DBI", "34CLH4959": "CLHDPDA35DBI" })[model],
  url: `https://uconnecttech.com/products/${model.toLowerCase()}`,
  svg: `/qr/connectlh-${model.toLowerCase()}.svg`,
  png: `/qr/connectlh-${model.toLowerCase()}.png`,
}));

await mkdir(outputDirectory, { recursive: true });

for (const product of products) {
  const svg = await QRCode.toString(product.url, {
    type: "svg",
    errorCorrectionLevel: "H",
    margin: 4,
    width: 1200,
    color: { dark: "#000000", light: "#ffffff" },
  });
  const png = await QRCode.toBuffer(product.url, {
    errorCorrectionLevel: "H",
    margin: 4,
    width: 1200,
    color: { dark: "#000000", light: "#ffffff" },
  });
  await writeFile(resolve(`public${product.svg}`), svg);
  await writeFile(resolve(`public${product.png}`), png);
}

await writeFile(resolve(outputDirectory, "antenna-qr-manifest.json"), `${JSON.stringify(products, null, 2)}\n`);
console.log(`Generated ${products.length} unique antenna QR codes in public/qr.`);
