"""Subset the existing variable fonts for the static UI.

Requires fonttools[woff]. Run from the repository root after changing UI text.
The full fonts remain available for new or dynamic characters.
"""

from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont

characters = set("".join(
    source.read_text(encoding="utf-8")
    for source in Path("src").rglob("*")
    if source.suffix in {".js", ".jsx"}
))
characters.update(chr(codepoint) for codepoint in range(32, 127))

for name in ("NotoSans", "NotoSansKR"):
    font = TTFont(f"public/fonts/{name}.woff2")
    options = subset.Options()
    options.flavor = "woff2"
    subsetter = subset.Subsetter(options=options)
    subsetter.populate(text="".join(sorted(characters)))
    subsetter.subset(font)
    font.save(f"public/fonts/{name}-UI.woff2")
