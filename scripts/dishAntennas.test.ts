import { expect, test } from "bun:test";
import { existsSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import jsQR from "jsqr";
import { PNG } from "pngjs";
import { dishAntennas, dishAntennaPageUrl, dishAntennaQrTargetUrl } from "../src/data/dishAntennas";

test("all three dish antennas share one QR destination and one QR image", () => {
  expect(dishAntennas.map((product) => product.model)).toEqual(["29CLH4959", "32CLH4959", "34CLH4959"]);
  expect(new Set(dishAntennas.map((product) => product.qrCode.svg)).size).toBe(1);
  expect(new Set(dishAntennas.map((product) => product.qrCode.png)).size).toBe(1);
  for (const product of dishAntennas) {
    expect(product.qrCode).toEqual({ svg: "/qr/connectlh-dish-antenna.svg", png: "/qr/connectlh-dish-antenna.png" });
    expect(dishAntennaPageUrl(product)).toBe(`https://uconnecttech.com/products/${product.model.toLowerCase()}`);
  }
});

test("the shared QR image is print-ready, decodes to the listing page and is identical for every model", () => {
  const manifest = JSON.parse(readFileSync("public/qr/antenna-qr-manifest.json", "utf8")) as { model: string; url: string }[];
  const hashes = new Set<string>();
  for (const product of dishAntennas) {
    expect(existsSync(`public${product.qrCode.svg}`)).toBe(true);
    expect(existsSync(`public${product.qrCode.png}`)).toBe(true);
    expect(existsSync(`public${product.datasheet}`)).toBe(true);
    const entry = manifest.find((item) => item.model === product.model);
    expect(entry?.url).toBe(dishAntennaQrTargetUrl);
    expect(entry?.svg).toBe(product.qrCode.svg);
    expect(entry?.png).toBe(product.qrCode.png);
    const png = PNG.sync.read(readFileSync(`public${product.qrCode.png}`));
    const decoded = jsQR(new Uint8ClampedArray(png.data), png.width, png.height);
    expect(decoded?.data).toBe(dishAntennaQrTargetUrl);
    hashes.add(createHash("sha256").update(readFileSync(`public${product.qrCode.png}`)).digest("hex"));
  }
  expect(dishAntennaQrTargetUrl).toBe("https://uconnecttech.com/products?category=antennas");
  expect(hashes.size).toBe(1);
});
