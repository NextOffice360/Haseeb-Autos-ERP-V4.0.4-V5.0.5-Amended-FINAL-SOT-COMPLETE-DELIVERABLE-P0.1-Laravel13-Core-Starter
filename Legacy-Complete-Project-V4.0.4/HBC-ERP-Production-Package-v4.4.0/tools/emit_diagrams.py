#!/usr/bin/env python3
"""Emit the /15-DIAGRAMS tree from diagrams_data.py.

For every diagram, four renditions come from ONE model:
  Mermaid/<Folder>/<ID>.mmd      (graph TD/LR, erDiagram, sequenceDiagram, journey)
  Drawio/XML-Files/<ID>.drawio   (importable into diagrams.net)
  SVG/<ID>.svg
  PNG/<ID>.png                   (Pillow, 2x scale)
Plus Blueprints/<Folder>-Blueprint.md and INDEX.md.
"""
import math
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from diagrams_data import DIAGRAMS, FILL, STROKE  # noqa: E402

OUT = Path("/home/z/my-project/build/pkg/15-DIAGRAMS")
FONT_TTF = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"

FOLDERS = ["ERD", "C4", "Workflows", "User-Journeys", "Sequence-Diagrams", "Screen-Flows", "Blueprints"]

# ---------------------------------------------------------------- helpers
def clean(label):
    """Mermaid/label-safe text."""
    s = str(label)
    s = s.replace("--", " - ").replace("|", "/").replace('"', "'").replace("`", "'")
    s = re.sub(r"[^\w \-().,/+*#':&]", " ", s)
    s = re.sub(r"\s+", " ", s).strip()
    return s

def wrap(text, width=26, max_lines=3):
    words, lines, cur = str(text).split(), [], ""
    for w in words:
        if len(cur) + len(w) + 1 <= width:
            cur = (cur + " " + w).strip()
        else:
            lines.append(cur)
            cur = w
        if len(lines) == max_lines:
            break
    if cur and len(lines) < max_lines:
        lines.append(cur)
    return lines

def mermaid_id(i):
    return re.sub(r"\W", "_", i)

# ---------------------------------------------------------------- mermaid
def mer_graph(d):
    lines = [f"graph {d['direction']};"]
    for node in d["nodes"]:
        lab = clean(node["label"])
        shp = node["shape"]
        if shp == "cyl":
            lines.append(f'    {mermaid_id(node["id"])}[({lab})]')
        elif shp == "diamond":
            lines.append(f'    {mermaid_id(node["id"])}{{{lab}}}')
        elif shp == "rect":
            lines.append(f'    {mermaid_id(node["id"])}[{lab}]')
        else:
            lines.append(f'    {mermaid_id(node["id"])}({lab})')
    for e2 in d["edges"]:
        a, b = mermaid_id(e2["a"]), mermaid_id(e2["b"])
        if e2["label"]:
            lines.append(f'    {a} -- "{clean(e2["label"])}" --> {b}')
        else:
            lines.append(f"    {a} --> {b}")
    return "\n".join(lines)

def mer_erd(d):
    lines = ["erDiagram"]
    for en in d["entities"]:
        for r in en["rel"]:
            lines.append(f'    {en["entity"]} {r[0]} {r[1]} : "{clean(r[2])}"')
    for en in d["entities"]:
        lines.append(f"    {en['entity']} {{")
        for t, nm, k in en["fields"]:
            suffix = f" {k}" if k else ""
            lines.append(f"        {t} {nm}{suffix}")
        lines.append("    }")
    return "\n".join(lines)

def mer_seq(d):
    lines = ["sequenceDiagram", "    autonumber"]
    for p in d["participants"]:
        lines.append(f"    participant {re.sub(r'\\W', '', p)}")
    for m in d["messages"]:
        a, b, txt = re.sub(r"\W", "", m[0]), re.sub(r"\W", "", m[1]), clean(m[2])
        arrow = "-->>" if m[3] else "->>"
        lines.append(f"    {a}{arrow}{b}: {txt}")
    return "\n".join(lines)

def mer_journey(d):
    lines = ["journey", f"    title {clean(d['title'])}"]
    for sec, tasks in d["sections"]:
        lines.append(f"    section {clean(sec)}")
        for t in tasks:
            actors = ", ".join(t[2]) if isinstance(t[2], (list, tuple)) else str(t[2])
            lines.append(f"        {clean(t[0])}: {t[1]}: {actors}")
    return "\n".join(lines)

def mermaid_src(d):
    if d["kind"] == "graph":
        return mer_graph(d)
    if d["kind"] == "erd":
        return mer_erd(d)
    if d["kind"] == "sequence":
        return mer_seq(d)
    if d["kind"] == "journey":
        return mer_journey(d)
    raise ValueError(d["kind"])

# ---------------------------------------------------------------- layout
def graph_layout(d):
    nodes = d["nodes"]
    ids = [n["id"] for n in nodes]
    preds = {i: [] for i in ids}
    for e2 in d["edges"]:
        if e2["b"] in preds:
            preds[e2["b"]].append(e2["a"])
    level = {}
    def lv(i, seen):
        if i in level:
            return level[i]
        if i in seen:
            return 0
        seen.add(i)
        p = preds[i]
        level[i] = (max((lv(x, seen) for x in p), default=-1) + 1) if p else 0
        seen.discard(i)
        return level[i]
    for i in ids:
        lv(i, set())
    layers = {}
    for i in ids:
        layers.setdefault(level[i], []).append(i)
    pos, size = {}, {}
    W, H = 230, 78
    maxw = max(len(v) for v in layers.values())
    total_w = maxw * (W + 60) + 60
    for li, (_, members) in enumerate(sorted(layers.items())):
        row_w = len(members) * (W + 60) + 40
        x0 = (total_w - row_w) // 2 + 20
        for ni, nid in enumerate(members):
            lines = wrap(nodes[[n["id"] for n in nodes].index(nid)]["label"])
            hh = 44 + len(lines) * 17
            if d["direction"] == "TD":
                pos[nid] = (x0 + ni * (W + 60), 40 + li * 150)
            else:
                pos[nid] = (40 + li * 300, x0 + ni * (W + 40) * 0.55)
            size[nid] = (W, hh)
    return pos, size, total_w

def bbox(pos, size):
    xs = [p[0] for p in pos.values()] + [p[0] + s[0] for p, s in zip(pos.values(), size.values())]
    ys = [p[1] for p in pos.values()] + [p[1] + s[1] for p, s in zip(pos.values(), size.values())]
    return min(xs) - 20, min(ys) - 20, max(xs) + 20, max(ys) + 20

# ---------------------------------------------------------------- drawio
def esc(s):
    return (str(s).replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")
            .replace('"', "&quot;"))

def drawio_graph(d):
    pos, size, _ = graph_layout(d)
    cells, gid = [], 0
    def nid(i):
        return f"n_{mermaid_id(i)}"
    # group containers first (render behind)
    for gname, members in d["groups"].items():
        gid += 1
        xs = [pos[m][0] for m in members] + [pos[m][0] + size[m][0] for m in members]
        ys = [pos[m][1] for m in members] + [pos[m][1] + size[m][1] for m in members]
        x0, y0, x1, y1 = min(xs) - 16, min(ys) - 34, max(xs) + 16, max(ys) + 16
        cells.append(
            f'<mxCell id="grp{gid}" value="{esc(gname)}" style="rounded=0;fillColor=none;'
            f'strokeColor=#999999;dashed=1;verticalAlign=top;fontStyle=1" vertex="1" parent="1">'
            f'<mxGeometry x="{x0}" y="{y0}" width="{x1-x0}" height="{y1-y0}" as="geometry" /></mxCell>')
    for node in d["nodes"]:
        x, y = pos[node["id"]]
        w, h = size[node["id"]]
        fill, stroke = FILL[node["color"]], STROKE[node["color"]]
        shp = node["shape"]
        style = f"fillColor={fill};strokeColor={stroke};whiteSpace=wrap;html=1;fontSize=11"
        if shp == "round":
            style = f"rounded=1;arcSize=18;{style}"
        elif shp == "rect":
            style = f"rounded=0;{style}"
        elif shp == "cyl":
            style = f"shape=cylinder3;boundedLbl=1;backgroundOutline=1;size=12;{style}"
        elif shp == "diamond":
            style = f"rhombus;{style}"
        cells.append(
            f'<mxCell id="{nid(node["id"])}" value="{esc(node["label"])}" style="{style}" '
            f'vertex="1" parent="1"><mxGeometry x="{x}" y="{y}" width="{w}" height="{h}" '
            f'as="geometry" /></mxCell>')
    for idx, e2 in enumerate(d["edges"]):
        st = "edgeStyle=orthogonalEdgeStyle;rounded=1;html=1;fontSize=10"
        if e2["dashed"]:
            st += ";dashed=1"
        lab = esc(e2["label"]) if e2["label"] else ""
        cells.append(
            f'<mxCell id="e{idx}" value="{lab}" style="{st}" edge="1" parent="1" '
            f'source="{nid(e2["a"])}" target="{nid(e2["b"])}">'
            f'<mxGeometry relative="1" as="geometry" /></mxCell>')
    return wrap_mxfile(d, cells)

def drawio_erd(d):
    cols = max(1, math.ceil(math.sqrt(len(d["entities"]))))
    cells = []
    pos = {}
    W = 250
    for i, en in enumerate(d["entities"]):
        h = 34 + len(en["fields"]) * 18
        x = 40 + (i % cols) * (W + 60)
        y = 40 + (i // cols) * 420
        rows = "&lt;br&gt;".join(f"{t}&#160;{nm}{('&#160;' + k) if k else ''}" for t, nm, k in en["fields"])
        style = ("swimlane;fontStyle=0;childLayout=stackLayout;horizontal=1;startSize=28;"
                 "horizontalStack=0;resizeParent=0;collapsible=0;swimlaneFillColor=#ffffff;"
                 f"fillColor={FILL['data']};strokeColor={STROKE['data']};fontSize=11")
        cells.append(
            f'<mxCell id="ent_{en["entity"]}" value="{esc(en["entity"])}" style="{style}" '
            f'vertex="1" parent="1"><mxGeometry x="{x}" y="{y}" width="{W}" height="{h}" '
            f'as="geometry" /></mxCell>')
        cells.append(
            f'<mxCell id="ent_{en["entity"]}_r" value="{rows}" style="text;html=1;align=left;'
            'verticalAlign=top;spacing=4;fontSize=10" vertex="1" parent="1">'
            f'<mxGeometry x="0" y="28" width="{W}" height="{h-28}" as="geometry" /></mxCell>')
        pos[en["entity"]] = (x, y, W, h)
    for idx, en in enumerate(d["entities"]):
        for r in en["rel"]:
            tgt = r[0]
            if tgt not in pos:
                continue
            x0, y0, w0, h0 = pos[en["entity"]]
            x1, y1, w1, h1 = pos[tgt]
            st = ("edgeStyle=none;html=1;endArrow=ERmany;startArrow=ERone;"
                  "strokeColor=#666666;fontSize=10")
            cells.append(
                f'<mxCell id="rel{idx}_{tgt}" value="{esc(r[2])}" style="{st}" edge="1" '
                f'parent="1" source="ent_{en["entity"]}" target="ent_{tgt}">'
                f'<mxGeometry relative="1" as="geometry" /></mxCell>')
    return wrap_mxfile(d, cells)

def drawio_seq(d):
    step, y0, dy = 220, 60, 56
    cells = []
    xs = {p: 60 + i * step for i, p in enumerate(d["participants"])}
    y_end = y0 + 40 + len(d["messages"]) * dy
    for p, x in xs.items():
        cells.append(
            f'<mxCell id="p_{re.sub(r"\\W","",p)}" value="{esc(p)}" '
            'style="rounded=0;fillColor=#DAE8FC;strokeColor=#6C8EBF;whiteSpace=wrap" '
            f'vertex="1" parent="1"><mxGeometry x="{x}" y="{y0}" width="160" height="36" '
            'as="geometry" /></mxCell>')
        cells.append(
            f'<mxCell id="ll_{re.sub(r"\\W","",p)}" style="endArrow=none;dashed=1;strokeColor=#999999" '
            f'edge="1" parent="1"><mxGeometry relative="1" as="geometry">'
            f'<mxPoint x="{x+80}" y="{y0+36}" as="sourcePoint" />'
            f'<mxPoint x="{x+80}" y="{y_end}" as="targetPoint" /></mxGeometry></mxCell>')
    for i, m in enumerate(d["messages"]):
        a, b = re.sub(r"\W", "", m[0]), re.sub(r"\W", "", m[1])
        y = y0 + 52 + i * dy
        st = f"html=1;fontSize=10;endArrow=block"
        if m[3]:
            st += ";dashed=1"
        cells.append(
            f'<mxCell id="a{i}" style="opacity=0;fillColor=none" vertex="1" parent="1">'
            f'<mxGeometry x="{xs[m[0]]+80}" y="{y}" width="2" height="2" as="geometry" /></mxCell>'
            f'<mxCell id="b{i}" style="opacity=0;fillColor=none" vertex="1" parent="1">'
            f'<mxGeometry x="{xs[m[1]]+80}" y="{y}" width="2" height="2" as="geometry" /></mxCell>'
            f'<mxCell id="m{i}" value="{esc(m[2])}" style="{st}" edge="1" parent="1" '
            f'source="a{i}" target="b{i}"><mxGeometry relative="1" as="geometry" /></mxCell>')
    return wrap_mxfile(d, cells)

def drawio_journey(d):
    cells = []
    x = 40
    maxy = 0
    for sec, tasks in d["sections"]:
        cells.append(
            f'<mxCell id="sec_{mermaid_id(sec)}" value="{esc(sec)}" '
            'style="rounded=1;fillColor=#FFF2CC;strokeColor=#D6B656;verticalAlign=top;fontStyle=1;'
            'whiteSpace=wrap" vertex="1" parent="1">'
            f'<mxGeometry x="{x}" y="40" width="240" height="{60 + len(tasks)*54}" as="geometry" /></mxCell>')
        for ti, t in enumerate(tasks):
            actors = ", ".join(t[2]) if isinstance(t[2], (list, tuple)) else str(t[2])
            cells.append(
                f'<mxCell id="tk_{mermaid_id(sec)}_{ti}" value="{esc(t[0])}&lt;br&gt;'
                f'&lt;i&gt;score {t[1]} - {esc(actors)}&lt;/i&gt;" '
                'style="rounded=1;fillColor=#DAE8FC;strokeColor=#6C8EBF;whiteSpace=wrap;fontSize=10" '
                f'vertex="1" parent="1"><mxGeometry x="{x+16}" y="{84 + ti*54}" width="208" '
                'height="44" as="geometry" /></mxCell>')
        maxy = max(maxy, 100 + len(tasks) * 54)
        x += 280
    return wrap_mxfile(d, cells, (x, maxy))

def wrap_mxfile(d, cells, size=None):
    w, h = size if size else (1600, 1200)
    body = "\n        ".join(cells)
    return (
        '<mxfile host="app.diagrams.net" version="24.7.5">\n'
        f'  <diagram id="{d["id"]}" name="{esc(d["title"])}">\n'
        '    <mxGraphModel dx="1200" dy="800" grid="1" gridSize="10" guides="1" tooltips="1" '
        'connect="1" arrows="1" fold="1" page="1" pageScale="1" '
        f'pageWidth="{max(1169, w)}" pageHeight="{max(826, h)}" math="0" shadow="0">\n'
        '      <root>\n        <mxCell id="0" />\n        <mxCell id="1" parent="0" />\n'
        f'        {body}\n'
        '      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>\n')

# ---------------------------------------------------------------- svg + png
def svg_png(d):
    """Return (svg_text, png via Pillow)."""
    from PIL import Image, ImageDraw, ImageFont
    font = ImageFont.truetype(FONT_TTF, 12)
    font_s = ImageFont.truetype(FONT_TTF, 10)
    font_b = ImageFont.truetype(FONT_TTF, 13)

    S = 2  # png scale
    if d["kind"] == "graph":
        pos, size, _ = graph_layout(d)
        x0, y0, x1, y1 = bbox(pos, size)
        W, H = int(x1 - x0), int(y1 - y0)
        svg = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" '
               f'height="{H}" font-family="DejaVu Sans, sans-serif">',
               '<defs><marker id="arr" markerWidth="10" markerHeight="8" refX="9" refY="4" '
               'orient="auto"><path d="M0,0 L10,4 L0,8 z" fill="#333"/></marker></defs>',
               f'<title>{esc(d["title"])}</title>', f'<desc>Source: {esc(d["source_doc"])}</desc>',
               f'<rect width="{W}" height="{H}" fill="#ffffff"/>']
        png = Image.new("RGB", (W * S, H * S), "#ffffff")
        pd = ImageDraw.Draw(png)
        # group backgrounds
        for gname, members in d["groups"].items():
            xs = [pos[m][0] - x0 for m in members] + [pos[m][0] - x0 + size[m][0] for m in members]
            ys = [pos[m][1] - y0 for m in members] + [pos[m][1] - y0 + size[m][1] for m in members]
            gx0, gy0, gx1, gy1 = min(xs) - 14, min(ys) - 30, max(xs) + 14, max(ys) + 14
            svg.append(f'<rect x="{gx0}" y="{gy0}" width="{gx1-gx0}" height="{gy1-gy0}" '
                       'fill="none" stroke="#999999" stroke-dasharray="6 4" rx="6"/>')
            svg.append(f'<text x="{gx0+10}" y="{gy0+16}" font-size="12" font-weight="bold" '
                       f'fill="#555">{esc(gname)}</text>')
            pd.rectangle([gx0 * S, gy0 * S, gx1 * S, gy1 * S], outline="#999999", width=S)
            pd.text(((gx0 + 10) * S, (gy0 + 8) * S), gname, fill="#555555", font=font_b)
        # edges first
        def anchor(nid, toward):
            x, y = pos[nid][0] - x0, pos[nid][1] - y0
            w, h = size[nid]
            tx, ty = pos[toward][0] - x0, pos[toward][1] - y0
            cx, cy = x + w / 2, y + h / 2
            if abs(tx - cx) > abs(ty - cy):
                return ((x + w, cy) if tx > cx else (x, cy))
            return ((cx, y + h) if ty > cy else (cx, y))
        for e2 in d["edges"]:
            (ax, ay), (bx, by) = anchor(e2["a"], e2["b"]), anchor(e2["b"], e2["a"])
            dash = ' stroke-dasharray="6 4"' if e2["dashed"] else ""
            svg.append(f'<line x1="{ax:.0f}" y1="{ay:.0f}" x2="{bx:.0f}" y2="{by:.0f}" '
                       f'stroke="#333" stroke-width="1.4"{dash} marker-end="url(#arr)"/>')
            pd.line([ax * S, ay * S, bx * S, by * S], fill="#333333", width=S)
            if e2["dashed"]:
                seg = 6 * S
                pd.line([ax * S, ay * S, bx * S, by * S], fill="#ffffff", width=1)
            mx, my = (ax + bx) / 2, (ay + by) / 2
            if e2["label"]:
                lab = clean(e2["label"])[:34]
                tw = pd.textlength(lab, font=font_s)
                svg.append(f'<rect x="{mx-tw/2-3:.0f}" y="{my-9:.0f}" width="{tw+6:.0f}" '
                           'height="14" fill="#ffffff" opacity="0.85"/>')
                svg.append(f'<text x="{mx:.0f}" y="{my+2:.0f}" font-size="10" fill="#444" '
                           f'text-anchor="middle">{esc(lab)}</text>')
                pd.text((mx * S, my * S), lab, fill="#444444", font=font_s, anchor="mm")
        # nodes on top
        for node in d["nodes"]:
            x, y = pos[node["id"]][0] - x0, pos[node["id"]][1] - y0
            w, h = size[node["id"]]
            fill, stroke = FILL[node["color"]], STROKE[node["color"]]
            lines = wrap(node["label"])
            shp = node["shape"]
            if shp == "cyl":
                svg.append(f'<path d="M{x},{y+12} a{w/2},12 0 0,1 {w},0 v{h-24} '
                           f'a{w/2},12 0 0,1 -{w},0 z" fill="{fill}" stroke="{stroke}"/>')
            elif shp == "diamond":
                svg.append(f'<polygon points="{x+w/2},{y} {x+w},{y+h/2} {x+w/2},{y+h} '
                           f'{x},{y+h/2}" fill="{fill}" stroke="{stroke}"/>')
            else:
                rx = 10 if shp == "round" else 2
                svg.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" '
                           f'fill="{fill}" stroke="{stroke}" stroke-width="1.4"/>')
            pd.rectangle([x * S, y * S, (x + w) * S, (y + h) * S],
                         fill=fill, outline=stroke, width=S)
            ty = y + h / 2 - len(lines) * 8
            for ln in lines:
                svg.append(f'<text x="{x+w/2:.0f}" y="{ty+8:.0f}" font-size="11" fill="#1a1a1a" '
                           f'text-anchor="middle">{esc(ln)}</text>')
                pd.text(((x + w / 2) * S, ty * S), ln, fill="#1a1a1a", font=font, anchor="mm")
                ty += 17
        svg.append("</svg>")
        return "\n".join(svg), png

    if d["kind"] == "erd":
        cols = max(1, math.ceil(math.sqrt(len(d["entities"]))))
        boxes, W, RH = [], 260, 18
        max_rows = max(len(en["fields"]) for en in d["entities"])
        for i, en in enumerate(d["entities"]):
            x = 40 + (i % cols) * (W + 50)
            y = 40 + (i // cols) * (46 + max_rows * RH + 30)
            boxes.append((en, x, y))
        H = 40 + math.ceil(len(d["entities"]) / cols) * (46 + max_rows * RH + 30)
        svg = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W*cols+90:.0f} {H}" '
               'font-family="DejaVu Sans, sans-serif">',
               f'<title>{esc(d["title"])}</title>',
               f'<desc>Source: {esc(d["source_doc"])}</desc>',
               f'<rect width="{W*cols+90:.0f}" height="{H}" fill="#ffffff"/>']
        png = Image.new("RGB", (int((W * cols + 90) * S), int(H * S)), "#ffffff")
        pd = ImageDraw.Draw(png)
        pos = {en["entity"]: (x, y) for en, x, y in boxes}
        for idx, en in enumerate(d["entities"]):
            for r in en["rel"]:
                if r[0] not in pos:
                    continue
                (ax, ay), (bx, by) = pos[en["entity"]], pos[r[0]]
                hh = 34 + len(en["fields"]) * RH
                svg.append(f'<line x1="{ax+120}" y1="{ay+hh/2:.0f}" x2="{bx+120}" '
                           f'y2="{by+hh/2:.0f}" stroke="#888" stroke-width="1.2"/>')
                svg.append(f'<text x="{(ax+bx)/2+120:.0f}" y="{(ay+by)/2+hh/4:.0f}" font-size="9" '
                           f'fill="#666" text-anchor="middle">{esc(r[2])}</text>')
                pd.line([(ax + 120) * S, (ay + hh / 2) * S, (bx + 120) * S, (by + hh / 2) * S],
                        fill="#888888", width=S)
        for en, x, y in boxes:
            h = 34 + len(en["fields"]) * RH
            svg.append(f'<rect x="{x}" y="{y}" width="{W}" height="{h}" rx="4" '
                       f'fill="{FILL["data"]}" stroke="{STROKE["data"]}"/>')
            svg.append(f'<rect x="{x}" y="{y}" width="{W}" height="26" rx="4" '
                       f'fill="#D79B00" opacity="0.25"/>')
            svg.append(f'<text x="{x+W/2:.0f}" y="{y+17:.0f}" font-size="12" font-weight="bold" '
                       f'text-anchor="middle" fill="#1a1a1a">{esc(en["entity"])}</text>')
            pd.rectangle([x * S, y * S, (x + W) * S, (y + h) * S],
                         fill=FILL["data"], outline=STROKE["data"], width=S)
            pd.text(((x + W / 2) * S, (y + 15) * S), en["entity"], fill="#1a1a1a",
                    font=font_b, anchor="mm")
            fy = y + 30
            for t, nm, k in en["fields"]:
                mark = f" {k}" if k else ""
                svg.append(f'<text x="{x+8}" y="{fy+4:.0f}" font-size="10" fill="#333">{esc(nm)}'
                           f'{mark} <tspan fill="#777">: {t}</tspan></text>')
                pd.text((x * S + 8, fy * S), f"{nm}{mark} : {t}", fill="#333333", font=font_s)
                fy += RH
        svg.append("</svg>")
        return "\n".join(svg), png

    if d["kind"] == "sequence":
        step, y0, dy = 240, 50, 62
        xs = {p: 60 + i * step for i, p in enumerate(d["participants"])}
        W = 60 + len(d["participants"]) * step
        y_end = y0 + 60 + len(d["messages"]) * dy
        H = y_end + 40
        svg = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" '
               'font-family="DejaVu Sans, sans-serif">',
               '<defs><marker id="arr" markerWidth="10" markerHeight="8" refX="9" refY="4" '
               'orient="auto"><path d="M0,0 L10,4 L0,8 z" fill="#333"/></marker></defs>',
               f'<title>{esc(d["title"])}</title>', f'<desc>Source: {esc(d["source_doc"])}</desc>',
               f'<rect width="{W}" height="{H}" fill="#ffffff"/>']
        png = Image.new("RGB", (W * S, H * S), "#ffffff")
        pd = ImageDraw.Draw(png)
        for p, x in xs.items():
            svg.append(f'<rect x="{x}" y="{y0}" width="170" height="34" rx="6" '
                       f'fill="{FILL["client"]}" stroke="{STROKE["client"]}"/>')
            svg.append(f'<text x="{x+85}" y="{y0+21}" text-anchor="middle" font-size="12" '
                       f'font-weight="bold">{esc(p)}</text>')
            svg.append(f'<line x1="{x+85}" y1="{y0+34}" x2="{x+85}" y2="{y_end}" '
                       'stroke="#999" stroke-dasharray="5 5"/>')
            pd.rectangle([x * S, y0 * S, (x + 170) * S, (y0 + 34) * S],
                         fill=FILL["client"], outline=STROKE["client"], width=S)
            pd.text(((x + 85) * S, (y0 + 17) * S), p, fill="#1a1a1a", font=font_b, anchor="mm")
            pd.line([(x + 85) * S, (y0 + 34) * S, (x + 85) * S, y_end * S],
                    fill="#999999", width=S)
        for i, m in enumerate(d["messages"]):
            y = y0 + 56 + i * dy
            x1, x2 = xs[m[0]] + 85, xs[m[1]] + 85
            dash = ' stroke-dasharray="6 4"' if m[3] else ""
            svg.append(f'<line x1="{x1}" y1="{y}" x2="{x2}" y2="{y}" stroke="#333" '
                       f'stroke-width="1.4"{dash} marker-end="url(#arr)"/>')
            svg.append(f'<text x="{(x1+x2)/2:.0f}" y="{y-6}" font-size="10" fill="#333" '
                       f'text-anchor="middle">{esc(clean(m[2])[:52])}</text>')
            pd.line([x1 * S, y * S, x2 * S, y * S], fill="#333333", width=S)
            pd.text(((x1 + x2) / 2 * S, (y - 8) * S), clean(m[2])[:52], fill="#333333",
                    font=font_s, anchor="mm")
        svg.append("</svg>")
        return "\n".join(svg), png

    if d["kind"] == "journey":
        CW, CH, RH = 250, 70, 46
        W = 40 + len(d["sections"]) * (CW + 30)
        maxt = max(len(t) for _, t in d["sections"])
        H = 70 + maxt * RH + 40
        svg = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" '
               'font-family="DejaVu Sans, sans-serif">',
               f'<title>{esc(d["title"])}</title>', f'<desc>Source: {esc(d["source_doc"])}</desc>',
               f'<rect width="{W}" height="{H}" fill="#ffffff"/>']
        png = Image.new("RGB", (W * S, H * S), "#ffffff")
        pd = ImageDraw.Draw(png)
        for si, (sec, tasks) in enumerate(d["sections"]):
            x = 40 + si * (CW + 30)
            bh = 40 + len(tasks) * RH
            svg.append(f'<rect x="{x}" y="30" width="{CW}" height="{bh}" rx="8" '
                       f'fill="{FILL["pack"]}" stroke="{STROKE["pack"]}"/>')
            svg.append(f'<text x="{x+CW/2:.0f}" y="52" text-anchor="middle" font-size="13" '
                       f'font-weight="bold">{esc(sec)}</text>')
            pd.rectangle([x * S, 30 * S, (x + CW) * S, (30 + bh) * S],
                         fill=FILL["pack"], outline=STROKE["pack"], width=S)
            pd.text(((x + CW / 2) * S, 52 * S), sec, fill="#1a1a1a", font=font_b, anchor="mm")
            for ti, t in enumerate(tasks):
                ty = 78 + ti * RH
                actors = ", ".join(t[2]) if isinstance(t[2], (list, tuple)) else str(t[2])
                lab = clean(t[0])
                svg.append(f'<rect x="{x+14}" y="{ty}" width="{CW-28}" height="36" rx="5" '
                           f'fill="{FILL["client"]}" stroke="{STROKE["client"]}"/>')
                svg.append(f'<text x="{x+CW/2:.0f}" y="{ty+15}" text-anchor="middle" '
                           f'font-size="10">{esc(lab[:38])}</text>')
                svg.append(f'<text x="{x+CW/2:.0f}" y="{ty+28}" text-anchor="middle" '
                           f'font-size="9" fill="#555">score {t[1]} - {esc(actors)}</text>')
                pd.rectangle([(x + 14) * S, ty * S, (x + CW - 14) * S, (ty + 36) * S],
                             fill=FILL["client"], outline=STROKE["client"], width=S)
                pd.text(((x + CW / 2) * S, (ty + 15) * S), lab[:38], fill="#1a1a1a",
                        font=font_s, anchor="mm")
                pd.text(((x + CW / 2) * S, (ty + 28) * S), f"score {t[1]} - {actors}",
                        fill="#555555", font=font_s, anchor="mm")
        svg.append("</svg>")
        return "\n".join(svg), png
    raise ValueError(d["kind"])

# ---------------------------------------------------------------- emit
def main():
    for f in FOLDERS:
        (OUT / "Mermaid" / f).mkdir(parents=True, exist_ok=True)
    (OUT / "Drawio" / "XML-Files").mkdir(parents=True, exist_ok=True)
    (OUT / "Blueprints").mkdir(parents=True, exist_ok=True)
    (OUT / "SVG").mkdir(parents=True, exist_ok=True)
    (OUT / "PNG").mkdir(parents=True, exist_ok=True)

    rows = []
    for d in DIAGRAMS:
        mid = d["id"]
        msrc = mermaid_src(d)
        header = (f'%% {d["title"]}\n%% Source document: {d["source_doc"]}\n'
                  f'%% Draw.io twin: /15-DIAGRAMS/Drawio/XML-Files/{mid}.drawio\n'
                  f'%% Renditions: SVG + PNG in /15-DIAGRAMS (same model, guaranteed 1:1)\n')
        (OUT / "Mermaid" / d["folder"] / f"{mid}.mmd").write_text(header + msrc + "\n")
        if d["kind"] == "graph":
            xml = drawio_graph(d)
        elif d["kind"] == "erd":
            xml = drawio_erd(d)
        elif d["kind"] == "sequence":
            xml = drawio_seq(d)
        else:
            xml = drawio_journey(d)
        (OUT / "Drawio" / "XML-Files" / f"{mid}.drawio").write_text(xml)
        svg_text, png_img = svg_png(d)
        (OUT / "SVG" / f"{mid}.svg").write_text(svg_text)
        png_img.save(OUT / "PNG" / f"{mid}.png")
        rows.append((mid, d["title"], d["folder"], d["kind"], d["source_doc"]))
        print(f"  {mid}: mermaid {len(msrc)}B, drawio {len(xml)}B, svg {len(svg_text)}B, "
              f"png {png_img.size}")

    # blueprints per folder
    for f in FOLDERS:
        items = [d for d in DIAGRAMS if d["folder"] == f]
        if not items:
            continue
        lines = [f"# {f} Blueprint Pack", "",
                 f"{len(items)} diagram(s). Every Mermaid file has a matching Draw.io XML, "
                 "SVG and PNG rendition generated from one model. Each diagram cites the "
                 "document it belongs to.", "",
                 "| Diagram | Title | Mermaid | Draw.io | Source document |",
                 "| --- | --- | --- | --- | --- |"]
        for d in items:
            lines.append(f'| `{d["id"]}` | {d["title"]} | `Mermaid/{f}/{d["id"]}.mmd` | '
                         f'`Drawio/XML-Files/{d["id"]}.drawio` | {d["source_doc"]} |')
        lines.append("")
        for d in items:
            lines.append(f'## {d["id"]} - {d["title"]}')
            lines.append("")
            lines.append(f"Source document: `{d['source_doc']}`")
            lines.append("")
            lines.append("```mermaid")
            lines.append(mermaid_src(d))
            lines.append("```")
            lines.append("")
            if d.get("note"):
                lines.append(f"**Note**: {d['note']}")
                lines.append("")
        (OUT / "Blueprints" / f"{f}-Blueprint.md").write_text("\n".join(lines))

    # index
    idx = ["# Diagram Catalog - /15-DIAGRAMS", "",
           f"{len(DIAGRAMS)} diagrams. Every diagram exists as Mermaid + Draw.io XML + SVG + PNG, "
           "all four generated from one structured model. Every diagram references its source "
           "document; every architecture document references its diagrams by ID.", "",
           "| ID | Title | Folder | Kind | Mermaid | Draw.io | SVG | PNG | Source document |",
           "| --- | --- | --- | --- | --- | --- | --- | --- | --- |"]
    for mid, title, folder, kind, src in rows:
        idx.append(f"| `{mid}` | {title} | {folder} | {kind} | `Mermaid/{folder}/{mid}.mmd` | "
                   f"`Drawio/XML-Files/{mid}.drawio` | `SVG/{mid}.svg` | `PNG/{mid}.png` | {src} |")
    (OUT / "INDEX.md").write_text("\n".join(idx) + "\n")
    print(f"TOTAL: {len(DIAGRAMS)} diagrams x 4 renditions + {len(FOLDERS)} blueprints + INDEX.md")

if __name__ == "__main__":
    main()
