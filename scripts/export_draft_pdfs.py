"""Render the editable Markdown submission drafts as review PDFs."""
from __future__ import annotations

import re
import sys
from html import escape
from pathlib import Path
from PIL import Image as PILImage

from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4, landscape
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import (
    BaseDocTemplate, Frame, Image, PageBreak, PageTemplate,
    Paragraph, Spacer, Table, TableStyle,
)

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "output" / "pdf"
OUT.mkdir(parents=True, exist_ok=True)
PREFIX = sys.argv[1] if len(sys.argv) > 1 else "COXX_GXX"

pdfmetrics.registerFont(TTFont("ArialTR", r"C:\Windows\Fonts\arial.ttf"))
pdfmetrics.registerFont(TTFont("ArialTR-Bold", r"C:\Windows\Fonts\arialbd.ttf"))
pdfmetrics.registerFontFamily("ArialTR", normal="ArialTR", bold="ArialTR-Bold")


def inline(text: str) -> str:
    text = escape(text.strip())
    text = re.sub(r"\[([^]]+)\]\(([^)]+)\)", r"\1 (\2)", text)
    text = re.sub(r"\*\*(.*?)\*\*", r"<b>\1</b>", text)
    text = re.sub(r"`([^`]+)`", r"<font color='#315d68'>\1</font>", text)
    return text.replace("  ", " ")


def styles_for(wide: bool):
    base = getSampleStyleSheet()
    size = 8.8 if wide else 9.5
    body = ParagraphStyle("bodyTR", parent=base["BodyText"], fontName="ArialTR", fontSize=size,
                          leading=size * 1.42, textColor=colors.HexColor("#26302d"), spaceAfter=6,
                          alignment=TA_LEFT, splitLongWords=True)
    h1 = ParagraphStyle("h1TR", parent=body, fontName="ArialTR-Bold", fontSize=17, leading=22,
                        textColor=colors.HexColor("#1f3c3b"), spaceBefore=8, spaceAfter=11)
    h2 = ParagraphStyle("h2TR", parent=body, fontName="ArialTR-Bold", fontSize=12, leading=16,
                        textColor=colors.HexColor("#315d68"), spaceBefore=13, spaceAfter=6)
    h3 = ParagraphStyle("h3TR", parent=body, fontName="ArialTR-Bold", fontSize=10, leading=14,
                        spaceBefore=8, spaceAfter=5)
    cell = ParagraphStyle("cellTR", parent=body, fontSize=7.3 if wide else 7.7,
                          leading=10.2 if wide else 10.7, spaceAfter=0)
    return body, h1, h2, h3, cell


def parse_markdown(path: Path, usable_width: float, style_set):
    body, h1, h2, h3, cell = style_set
    lines = path.read_text(encoding="utf-8").splitlines()
    flow = []
    i = 0
    while i < len(lines):
        line = lines[i].strip()
        if not line:
            i += 1
            continue
        image_match = re.fullmatch(r"!\[([^]]*)\]\(([^)]+)\)", line)
        if image_match:
            source = path.parent / image_match.group(2)
            if source.exists():
                with PILImage.open(source) as original:
                    pixel_width, pixel_height = original.size
                figure_width = min(usable_width, 480)
                figure = Image(str(source), width=figure_width,
                               height=pixel_height * figure_width / pixel_width)
                flow.extend([figure, Spacer(1, 10)])
            i += 1
            continue
        if line.startswith("|") and i + 1 < len(lines) and re.match(r"^\|[\s:|\-]+\|$", lines[i + 1].strip()):
            rows = []
            while i < len(lines) and lines[i].strip().startswith("|"):
                parts = [x.strip() for x in lines[i].strip().strip("|").split("|")]
                if not all(re.fullmatch(r":?-{3,}:?", x.replace(" ", "")) for x in parts):
                    rows.append([Paragraph(inline(x), cell) for x in parts])
                i += 1
            if rows:
                count = max(len(r) for r in rows)
                rows = [r + [Paragraph("", cell)] * (count - len(r)) for r in rows]
                table = Table(rows, colWidths=[usable_width / count] * count, repeatRows=1, hAlign="LEFT")
                table.setStyle(TableStyle([
                    ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#d8e4dc")),
                    ("GRID", (0, 0), (-1, -1), 0.4, colors.HexColor("#9aa99f")),
                    ("VALIGN", (0, 0), (-1, -1), "TOP"),
                    ("LEFTPADDING", (0, 0), (-1, -1), 5),
                    ("RIGHTPADDING", (0, 0), (-1, -1), 5),
                    ("TOPPADDING", (0, 0), (-1, -1), 5),
                    ("BOTTOMPADDING", (0, 0), (-1, -1), 5),
                ]))
                flow.extend([table, Spacer(1, 10)])
            continue
        if line.startswith("# "):
            flow.append(Paragraph(inline(line[2:]), h1))
        elif line.startswith("## "):
            flow.append(Paragraph(inline(line[3:]), h2))
        elif line.startswith("### "):
            flow.append(Paragraph(inline(line[4:]), h3))
        elif line.startswith(("- ", "> ")):
            flow.append(Paragraph(("• " if line.startswith("- ") else "") + inline(line[2:]), body))
        else:
            flow.append(Paragraph(inline(line), body))
        i += 1
    return flow


def export(paths: list[str], name: str, title: str, wide: bool = False):
    output = OUT / f"{PREFIX}_{name}.pdf"
    pagesize = landscape(A4) if wide else A4
    margin = 40
    doc = BaseDocTemplate(str(output), pagesize=pagesize, leftMargin=margin, rightMargin=margin,
                          topMargin=margin + 6, bottomMargin=margin + 16, title=title,
                          author="Test Veznesi ekibi - taslak")
    frame = Frame(margin, margin + 16, pagesize[0] - margin * 2,
                  pagesize[1] - margin * 2 - 22, id="normal")

    def footer(canvas, document):
        canvas.saveState()
        canvas.setFont("ArialTR", 8)
        canvas.setFillColor(colors.HexColor("#59645b"))
        canvas.drawString(margin, 23, f"{PREFIX} | TASLAK - ekip onayi bekliyor")
        canvas.drawRightString(pagesize[0] - margin, 23, str(document.page))
        canvas.restoreState()

    doc.addPageTemplates(PageTemplate(id="pages", frames=[frame], onPage=footer))
    style_set = styles_for(wide)
    story = []
    for index, relative in enumerate(paths):
        if index:
            story.append(PageBreak())
        story.extend(parse_markdown(ROOT / relative, pagesize[0] - margin * 2, style_set))
    doc.build(story)
    print(output)


if __name__ == "__main__":
    export(["docs/KULLANIM_KILAVUZU_TASLAK.md"], "UserGuide_DRAFT", "Test Veznesi - Kullanım Kılavuzu")
    export(["docs/TASARIM_DOSYASI_TASLAK.md", "docs/ON_SON_TEST_TASLAK.md",
            "docs/PILOT_KAYIT_SABLONU.md"], "DesignFile_DRAFT", "Test Veznesi - Tasarım Dosyası", wide=True)
    export(["docs/BEYAN_TASLAK.md"], "Declarations_DRAFT", "Test Veznesi - Beyanlar")
