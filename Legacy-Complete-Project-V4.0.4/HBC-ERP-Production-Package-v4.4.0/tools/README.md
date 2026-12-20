# Diagram tooling

`emit_diagrams.py` (with its data module `diagrams_data.py`) regenerates the suite's 40
blueprint diagrams (Mermaid + Draw.io + SVG + PNG) from the definitions in
`diagrams_data.py`, keeping the four renderings 1:1. Run it after editing any blueprint in
`pkg/15-DIAGRAMS/Blueprints/` - never hand-edit rendered output.

Requires: Python 3.11+, graphviz `dot` on PATH. Output lands in `pkg/15-DIAGRAMS/{Mermaid,Drawio,SVG,PNG}/`.
