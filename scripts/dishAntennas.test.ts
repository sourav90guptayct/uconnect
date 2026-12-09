import { expect, test } from "bun:test";
import { existsSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import jsQR from "jsqr";
import { PNG } from "pngjs";
import { dishAntennas, dishAntennaQrUrl } from "../src/data/dishAntennas";

test("all three dish antennas have unique model-specific QR destinations", () => {
  expect(dishAntennas.map((product) => product.model)).toEqual(["29CLH4959", "32CLH4959", "34CLH4959"]);
  expect(new Set(dishAntennas.map(dishAntennaQrUrl)).size).toBe(3);
  for (const product of dishAntennas) {
    expect(dishAntennaQrUrl(product)).toBe(`https://uconnecttech.com/products/${product.model.toLowerCase()}`);
  }
});

test("each model has a distinct print-ready QR image and its official datasheet", () => {
  const manifest = JSON.parse(readFileSync("public/qr/antenna-qr-manifest.json", "utf8")) as { model: string; url: string }[];
  const hashes = new Set<string>();
  for (const product of dishAntennas) {
    expect(existsSync(`public${product.qrCode.svg}`)).toBe(true);
    expect(existsSync(`public${product.qrCode.png}`)).toBe(true);
    expect(existsSync(`public${product.datasheet}`)).toBe(true);
    expect(manifest.find((entry) => entry.model === product.model)?.url).toBe(dishAntennaQrUrl(product));
    const png = PNG.sync.read(readFileSync(`public${product.qrCode.png}`));
    const decoded = jsQR(new Uint8ClampedArray(png.data), png.width, png.height);
    expect(decoded?.data).toBe(dishAntennaQrUrl(product));
    hashes.add(createHash("sha256").update(readFileSync(`public${product.qrCode.png}`)).digest("hex"));
  }
  expect(hashes.size).toBe(3);
});
