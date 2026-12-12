import { expect, test } from "bun:test";
import { existsSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import jsQR from "jsqr";
import { PNG } from "pngjs";
import { dishAntennas, dishAntennaQrUrl, dishAntennaCompatibleOems } from "../src/data/dishAntennas";

test("dish antenna compatibility lists the user-confirmed OEM radio models", () => {
  expect(dishAntennaCompatibleOems).toEqual([
    { manufacturer: "RADWIN", models: ["ALPHA 500 EXT", "RADWIN 2000E"] },
    { manufacturer: "Cambium Networks", models: ["PTP 550 EXT", "Force 300-25", "Force 400C"] },
    { manufacturer: "Mimosa", models: [] as string[] },
  ]);
});

test("all three dish antennas have unique model-specific QR destinations", () => {
  expect(dishAntennas.map((product) => product.model)).toEqual(["CLHDPDA29DBI", "CLHDPDA32DBI", "CLHDPDA35DBI"]);
  expect(new Set(dishAntennas.map(dishAntennaQrUrl)).size).toBe(3);
  for (const product of dishAntennas) {
    expect(dishAntennaQrUrl(product)).toBe(`https://uconnecttech.com${product.path}`);
  }
});

test("each model has a distinct print-ready QR image and its official datasheet", () => {
  const manifest = JSON.parse(readFileSync("public/qr/antenna-qr-manifest.json", "utf8")) as { model: string; url: string }[];
  const hashes = new Set<string>();
  for (const product of dishAntennas) {
    expect(existsSync(`public${product.qrCode.svg}`)).toBe(true);
    expect(existsSync(`public${product.qrCode.png}`)).toBe(true);
    expect(product.datasheet).toContain("/__l5e/assets-v1/");
    expect(manifest.find((entry) => entry.model === product.model)?.url).toBe(dishAntennaQrUrl(product));
    const png = PNG.sync.read(readFileSync(`public${product.qrCode.png}`));
    const decoded = jsQR(new Uint8ClampedArray(png.data), png.width, png.height);
    expect(decoded?.data).toBe(dishAntennaQrUrl(product));
    hashes.add(createHash("sha256").update(readFileSync(`public${product.qrCode.png}`)).digest("hex"));
  }
  expect(hashes.size).toBe(3);
});

 test("corrected 29 dBi model retains its printed QR destination", () => {
  expect(dishAntennas[0]?.model).toBe("CLHDPDA29DBI");
  expect(dishAntennas[0]?.path).toBe("/products/29clh4959");
  expect(dishAntennas[0]?.gain).toBe("29 ±1 dBi");
});

test("filename-confirmed 32 dBi model keeps verified gain and revised datasheet", () => {
  expect(dishAntennas[1]?.model).toBe("CLHDPDA32DBI");
  expect(dishAntennas[1]?.gain).toBe("32 ±1 dBi");
  expect(dishAntennas[1]?.datasheet).toEndWith("/CLHDPDA32DBI-R.pdf");
});
test("filename-confirmed CLHDPDA35DBI keeps the datasheet's 34 dBi gain", () => {
  expect(dishAntennas[2]?.model).toBe("CLHDPDA35DBI");
  expect(dishAntennas[2]?.gain).toBe("34 ±1 dBi");
  expect(dishAntennas[2]?.datasheet).toEndWith("/CLHDPDA35DBI-R.pdf");
});

for (const model of ["CLHDPDA29DBI", "CLHDPDA32DBI", "CLHDPDA35DBI"]) {
  test(`${model} links to its own uploaded installation manual, separate from the datasheet`, () => {
    const product = dishAntennas.find((antenna) => antenna.model === model);
    expect(product?.userManual).toContain("/__l5e/assets-v1/");
    expect(product?.userManual).toEndWith(`/${model}-installation-manual.pdf`);
    expect(product?.userManual).not.toBe(product?.datasheet);
  });
}
