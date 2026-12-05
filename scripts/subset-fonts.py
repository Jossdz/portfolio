"""Subset the site fonts to Latin-1 + typographic punctuation, keeping the wght axis.

Run from the repo root (needs `pip install fonttools brotli`; the .ttf originals are local-only):
  python3 scripts/subset-fonts.py \
    fonts/chillax/Chillax-Variable.ttf fonts/chillax/Chillax-Variable.subset.woff2 \
    fonts/synonym/Synonym-Variable.ttf fonts/synonym/Synonym-Variable.subset.woff2 \
    <ibm-plex-mono-latin-500-normal.woff2 from @fontsource/ibm-plex-mono> fonts/plex-mono/IBMPlexMono-500.subset.woff2
"""
import sys
from fontTools.ttLib import TTFont
from fontTools import subset

# Latin-1 + typographic punctuation + UI arrows/minus/dots/™
RANGES = [(0x20, 0x7E), (0xA0, 0xFF), (0x2010, 0x2027), (0x2030, 0x203A), (0x2190, 0x2199), (0x21BB, 0x21BB),
          (0x2212, 0x2212), (0x25CB, 0x25CB), (0x25CF, 0x25CF), (0x2122, 0x2122), (0x20AC, 0x20AC)]
WANTED = sorted({c for a, b in RANGES for c in range(a, b + 1)})
# Characters the site actually renders outside Basic Latin
SITE = "áéíóúñÁÉÍÓÚÑ¿¡ü—–’‘“”·…→←↗↻−○●•©"

for src, dst in zip(sys.argv[1::2], sys.argv[2::2]):
    cmap = TTFont(src).getBestCmap()
    missing = [ch for ch in SITE if ord(ch) not in cmap]
    opts = subset.Options()
    opts.flavor = "woff2"
    opts.layout_features = ["*"]  # keep kerning, ligatures etc.
    opts.name_IDs = ["*"]
    opts.notdef_outline = True
    opts.hinting = False  # like Google Fonts; macOS ignores hints, DirectWrite renders fine without
    font = subset.load_font(src, opts)
    sub = subset.Subsetter(opts)
    sub.populate(unicodes=WANTED)
    sub.subset(font)
    subset.save_font(font, dst, opts)
    print(f"{src.split('/')[-1]}: glyph-less site chars (fall back already, unchanged by subsetting): {''.join(missing) or 'none'}")
