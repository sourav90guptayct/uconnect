import { expect, test } from "bun:test";
import { existsSync, readFileSync } from "node:fs";
import { productCategories, connectLHProductDatasheetSlug } from "../src/data/connectLHProducts";

const products = Object.entries(productCategories).flatMap(([category, data]) =>
  data.subProducts.map((product) => ({ ...product, category })),
);
const productsNeedingGeneratedDatasheets = products.filter(
  (product) => !("datasheet" in product && product.datasheet),
);

test("all 49 listed ConnectLH products have either an official or generated datasheet", () => {
  expect(products).toHaveLength(49);
  expect(productsNeedingGeneratedDatasheets).toHaveLength(44);
  for (const product of productsNeedingGeneratedDatasheets) {
    const slug = connectLHProductDatasheetSlug(product.name);
    const pointerPath = `src/assets/connectlh-datasheets/${slug}.pdf.asset.json`;
    expect(existsSync(pointerPath)).toBe(true);
    const pointer = JSON.parse(readFileSync(pointerPath, "utf8")) as { url?: string };
    expect(pointer.url).toContain("/__l5e/assets-v1/");
    expect(pointer.url).toEndWith(`/${slug}.pdf`);
  }
});

test("generated datasheet filenames are unique and derived from complete product names", () => {
  const slugs = productsNeedingGeneratedDatasheets.map((product) =>
    connectLHProductDatasheetSlug(product.name),
  );
  expect(new Set(slugs).size).toBe(44);
  expect(connectLHProductDatasheetSlug("ConnectLH™ 100M PoE Adapter")).toBe("100m-poe-adapter");
  expect(connectLHProductDatasheetSlug("Wall Mount Racks — 6U / 9U / 12U / 14U")).toBe(
    "wall-mount-racks-6u-9u-12u-14u",
  );
});

test("the three official dish datasheets remain unchanged", () => {
  const dishDatasheets = productCategories.antennas.subProducts.map((product) => product.datasheet);
  expect(dishDatasheets).toHaveLength(3);
  expect(new Set(dishDatasheets).size).toBe(3);
  for (const url of dishDatasheets) {
    expect(url).toContain("/__l5e/assets-v1/");
    expect(url).toContain("CLHDPDA");
  }
});

test("the two existing official PoE PDFs are preserved instead of replaced", () => {
  const officialPoeDatasheets = productCategories.poe.subProducts
    .filter((product) => "datasheet" in product && product.datasheet)
    .map((product) => product.datasheet);
  expect(officialPoeDatasheets).toEqual([
    "/datasheets/AC_POE_CLH-056-100.pdf",
    "/datasheets/DC_POE_CLH-35-56VDC.pdf",
  ]);
  for (const path of officialPoeDatasheets) {
    expect(existsSync(`public${path}`)).toBe(true);
  }
});
