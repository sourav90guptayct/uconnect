#!/usr/bin/env python3
"""Generate ConnectLH catalogue datasheets without adding unverified specifications."""

from __future__ import annotations

import io
import json
import re
import shutil
import subprocess
import unicodedata
from pathlib import Path
from xml.sax.saxutils import escape

from PIL import Image
from pypdf import PdfReader
from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.utils import ImageReader
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas
from reportlab.platypus import Paragraph

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = Path("/tmp/connectlh-datasheets")
UPLOAD_MANIFEST = Path("/tmp/connectlh-datasheets-upload.json")
PAGE_WIDTH, PAGE_HEIGHT = A4
MARGIN = 42
NAVY = HexColor("#101828")
ORANGE = HexColor("#F97316")
MUTED = HexColor("#667085")
LIGHT = HexColor("#F2F4F7")
WHITE = HexColor("#FFFFFF")


def font_path(variant: str) -> str:
    return subprocess.check_output(
        ["fc-match", "-f", "%{file}", f"DejaVu Sans:{variant}"], text=True
    ).strip()


def normalized(text: str) -> str:
    return re.sub(r"\s+", " ", unicodedata.normalize("NFC", text)).strip()


def load_products() -> list[dict]:
    script = r'''
import { productCategories, connectLHProductDatasheetSlug } from "./src/data/connectLHProducts.ts";
const products = Object.entries(productCategories).flatMap(([categoryKey, category]) =>
  category.subProducts
    .filter((product) => !("datasheet" in product && product.datasheet))
    .map((product) => ({
      categoryKey,
      categoryTitle: category.title,
      name: product.name,
      image: product.image,
      description: product.description,
      specs: product.specs,
      slug: connectLHProductDatasheetSlug(product.name),
    })),
);
console.log(JSON.stringify(products));
'''
    result = subprocess.run(
        ["bun", "-e", script], cwd=ROOT, text=True, capture_output=True, check=True
    )
    return json.loads(result.stdout)


def register_fonts() -> None:
    pdfmetrics.registerFont(TTFont("DejaVuSans", font_path("style=Book")))
    pdfmetrics.registerFont(TTFont("DejaVuSans-Bold", font_path("style=Bold")))


def paragraph_style(name: str, size: float, leading: float, color=NAVY, bold=False):
    return ParagraphStyle(
        name,
        fontName="DejaVuSans-Bold" if bold else "DejaVuSans",
        fontSize=size,
        leading=leading,
        textColor=color,
        spaceAfter=0,
        spaceBefore=0,
    )


def draw_paragraph(pdf, text: str, style, x: float, top: float, width: float) -> float:
    paragraph = Paragraph(escape(text), style)
    _, height = paragraph.wrap(width, PAGE_HEIGHT)
    paragraph.drawOn(pdf, x, top - height)
    return top - height


def draw_product_image(pdf, image_path: Path, x: float, top: float, width: float, height: float) -> float:
    bottom = top - height
    pdf.setFillColor(LIGHT)
    pdf.roundRect(x, bottom, width, height, 12, stroke=0, fill=1)
    with Image.open(image_path) as source:
        image = source.convert("RGBA")
        image.thumbnail((int(width - 24), int(height - 24)), Image.Resampling.LANCZOS)
        draw_width, draw_height = image.size
        image_x = x + (width - draw_width) / 2
        image_y = bottom + (height - draw_height) / 2
        pdf.drawImage(
            ImageReader(image),
            image_x,
            image_y,
            width=draw_width,
            height=draw_height,
            mask="auto",
        )
    return bottom


def generate_pdf(product: dict, destination: Path) -> None:
    pdf = canvas.Canvas(str(destination), pagesize=A4, pageCompression=1)
    pdf.setTitle(f"{product['name']} — ConnectLH product datasheet")
    pdf.setAuthor("uConnect Technologies")
    pdf.setSubject(f"Catalogue specifications for {product['name']}")
    pdf.setCreator("uConnect Technologies catalogue datasheet generator")

    pdf.setFillColor(NAVY)
    pdf.rect(0, PAGE_HEIGHT - 112, PAGE_WIDTH, 112, stroke=0, fill=1)
    pdf.setFillColor(ORANGE)
    pdf.roundRect(MARGIN, PAGE_HEIGHT - 55, 8, 30, 3, stroke=0, fill=1)
    pdf.setFillColor(WHITE)
    pdf.setFont("DejaVuSans-Bold", 20)
    pdf.drawString(MARGIN + 20, PAGE_HEIGHT - 45, "uConnect")
    pdf.setFont("DejaVuSans", 8)
    pdf.drawString(MARGIN + 21, PAGE_HEIGHT - 59, "TECHNOLOGIES")
    pdf.setFont("DejaVuSans-Bold", 11)
    pdf.drawRightString(PAGE_WIDTH - MARGIN, PAGE_HEIGHT - 42, "ConnectLH™")
    pdf.setFont("DejaVuSans", 8)
    pdf.drawRightString(PAGE_WIDTH - MARGIN, PAGE_HEIGHT - 57, "PRODUCT DATASHEET")

    category_style = paragraph_style("category", 8.5, 11, ORANGE, True)
    title_style = paragraph_style("title", 22, 27, NAVY, True)
    description_style = paragraph_style("description", 10.2, 15.5, MUTED)
    spec_style = paragraph_style("spec", 9.2, 13.2, NAVY)
    heading_style = paragraph_style("heading", 10, 13, NAVY, True)
    note_style = paragraph_style("note", 7.8, 11, MUTED)

    y = PAGE_HEIGHT - 142
    y = draw_paragraph(pdf, product["categoryTitle"].upper(), category_style, MARGIN, y, PAGE_WIDTH - 2 * MARGIN)
    y -= 12
    y = draw_paragraph(pdf, product["name"], title_style, MARGIN, y, PAGE_WIDTH - 2 * MARGIN)
    y -= 14
    pdf.setStrokeColor(ORANGE)
    pdf.setLineWidth(2)
    pdf.line(MARGIN, y, MARGIN + 52, y)
    y -= 24

    description_width = 300
    description_bottom = draw_paragraph(
        pdf, product["description"], description_style, MARGIN, y, description_width
    )
    source_image = ROOT / "public" / product["image"].lstrip("/")
    if not source_image.exists():
        raise FileNotFoundError(f"Missing product image: {source_image}")
    image_bottom = draw_product_image(
        pdf, source_image, PAGE_WIDTH - MARGIN - 170, y, 170, 138
    )
    y = min(description_bottom, image_bottom) - 24

    y = draw_paragraph(pdf, "CATALOGUE SPECIFICATIONS", heading_style, MARGIN, y, PAGE_WIDTH - 2 * MARGIN)
    y -= 12
    specs = product["specs"]
    split_at = (len(specs) + 1) // 2
    columns = [specs[:split_at], specs[split_at:]]
    column_width = (PAGE_WIDTH - 2 * MARGIN - 26) / 2
    column_bottoms = []
    for column_index, column_specs in enumerate(columns):
        column_x = MARGIN + column_index * (column_width + 26)
        column_y = y
        for spec in column_specs:
            pdf.setFillColor(ORANGE)
            pdf.circle(column_x + 3, column_y - 5, 2.2, stroke=0, fill=1)
            column_y = draw_paragraph(
                pdf, spec, spec_style, column_x + 13, column_y, column_width - 13
            ) - 10
        column_bottoms.append(column_y)
    content_bottom = min(column_bottoms)
    if content_bottom < 122:
        raise RuntimeError(f"Content overflow in {destination.name}: {content_bottom:.1f}")

    pdf.setFillColor(LIGHT)
    pdf.roundRect(MARGIN, 68, PAGE_WIDTH - 2 * MARGIN, 48, 8, stroke=0, fill=1)
    note = (
        "Generated from the current uConnect online catalogue. Listed options, compatibility "
        "and final configuration should be confirmed with uConnect sales before ordering."
    )
    draw_paragraph(pdf, note, note_style, MARGIN + 14, 103, PAGE_WIDTH - 2 * MARGIN - 28)

    pdf.setStrokeColor(NAVY)
    pdf.setLineWidth(0.6)
    pdf.line(MARGIN, 48, PAGE_WIDTH - MARGIN, 48)
    pdf.setFillColor(NAVY)
    pdf.setFont("DejaVuSans", 8)
    pdf.drawString(MARGIN, 32, "reachus@youconnecttech.com")
    pdf.drawRightString(PAGE_WIDTH - MARGIN, 32, "uconnecttech.com")
    pdf.showPage()
    pdf.save()


def validate_pdf(product: dict, path: Path) -> None:
    reader = PdfReader(path)
    if len(reader.pages) != 1:
        raise AssertionError(f"{path.name}: expected one page, found {len(reader.pages)}")
    text = normalized(reader.pages[0].extract_text() or "")
    for expected in [product["name"], product["description"], *product["specs"]]:
        if normalized(expected) not in text:
            raise AssertionError(f"{path.name}: missing catalogue text: {expected}")
    if "reachus@youconnecttech.com" not in text:
        raise AssertionError(f"{path.name}: missing sales contact")


def main() -> None:
    register_fonts()
    products = load_products()
    if len(products) != 44:
        raise AssertionError(f"Expected 44 missing datasheets, found {len(products)}")
    slugs = [product["slug"] for product in products]
    if len(set(slugs)) != len(slugs):
        raise AssertionError("Datasheet filenames must be unique")

    if OUTPUT.exists():
        shutil.rmtree(OUTPUT)
    OUTPUT.mkdir(parents=True)
    upload_entries = []
    validation_manifest = []
    for product in products:
        filename = f"{product['slug']}.pdf"
        destination = OUTPUT / filename
        generate_pdf(product, destination)
        validate_pdf(product, destination)
        upload_entries.append(
            {
                "file": str(destination),
                "pointer": f"src/assets/connectlh-datasheets/{filename}.asset.json",
            }
        )
        validation_manifest.append({**product, "filename": filename})

    UPLOAD_MANIFEST.write_text(json.dumps(upload_entries, indent=2) + "\n")
    (OUTPUT / "manifest.json").write_text(json.dumps(validation_manifest, indent=2) + "\n")
    print(f"Generated and text-validated {len(products)} datasheets in {OUTPUT}")
    print(f"Upload manifest: {UPLOAD_MANIFEST}")


if __name__ == "__main__":
    main()
