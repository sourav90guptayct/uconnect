import { expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import DishAntennaModelCards from "@/components/DishAntennaModelCards";
import { dishAntennas, dishAntennaEnquiry } from "@/data/dishAntennas";
import { getSeoPage } from "@/data/seoPages";

const html = renderToStaticMarkup(
  <MemoryRouter>
    <DishAntennaModelCards />
  </MemoryRouter>,
);

test("the antennas landing page is flagged to show dish antenna model cards", () => {
  expect(getSeoPage("products", "antennas")?.showDishAntennaModels).toBe(true);
  expect(getSeoPage("products", "5g-routers")?.showDishAntennaModels).toBeUndefined();
});

test("every dish antenna model card links to its page, datasheet and sales enquiry", () => {
  for (const product of dishAntennas) {
    expect(html).toContain(`href="${product.path}"`);
    expect(html).toContain(`href="${product.datasheet}"`);
    expect(html).toContain(dishAntennaEnquiry(product).replace(/&/g, "&amp;"));
    expect(html).toContain(product.model);
  }
});
