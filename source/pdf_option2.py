"""Option 2 "Postal tropical" look for every PDF (fact sheet, venue and experience sheets, itineraries).

BMAC chose Option 2 on 11 Dec 2026. The three build scripts still write their pages in the
Option 1 vocabulary; restyle() turns a finished HTML page into Option 2 before it is printed:
- type: Jost (light headings, italic for emphasis) and Figtree (text), embedded as WOFF2;
- colours: ocean blue, deep blue, jungle green, teal, mint, sun yellow;
- solid borders, no dashes; small-radius labels instead of pills; "Por confirmar" as a text marker.
"""
import base64
import pathlib
import re

FONTS = pathlib.Path('/home/claude/fs/node_modules/@fontsource')


def _face(family, file, weight, style='normal'):
    data = base64.b64encode((FONTS / file).read_bytes()).decode()
    return (f"@font-face{{font-family:'{family}';font-style:{style};font-weight:{weight};"
            f"src:url(data:font/woff2;base64,{data}) format('woff2');}}")


def _faces():
    j = 'jost/files/jost-latin-{}-{}.woff2'
    f = 'figtree/files/figtree-latin-{}-normal.woff2'
    out = [
        # Jost: the page's old serif weights map to light and regular, never heavy
        _face('Jost', j.format(300, 'normal'), 300), _face('Jost', j.format(300, 'italic'), 300, 'italic'),
        _face('Jost', j.format(400, 'normal'), 400), _face('Jost', j.format(400, 'italic'), 400, 'italic'),
        _face('Jost', j.format(400, 'normal'), 500),
        _face('Jost', j.format(400, 'normal'), 600), _face('Jost', j.format(500, 'normal'), 700),
    ]
    out += [_face('Figtree', f.format(w), w) for w in (400, 500, 600, 700)]
    return ''.join(out)


COLOURS = {
    '#0A3D5C': '#0A5277',  # navy -> deep blue (headings, bands)
    '#FFF9EE': '#FFFFFF',  # cream cards -> white
    '#F6EEDF': '#E8F7F3',  # sand page -> mint
    '#1C3747': '#163C36',  # body ink
    '#0D2533': '#062420',
    '#062A40': '#062420',
    '#4A5E6A': '#2D5A52',  # muted text
    '#0E7C86': '#0B6E99',  # teal labels -> ocean blue
    '#0A5C8A': '#0B6E99',
    '#8FD8E8': '#F8C24B',  # aqua accent on blue -> sun yellow
    '#CFE6EE': '#BFE6F2',
    '#E1D6C2': '#CFEFEA',  # rules
    '#CFC3AC': '#BFE6DE',
    '#E9DFCB': '#F8C24B',  # draft strip
    '#E4F0F5': '#DDF0F7',
    '#DDEFF2': '#DDF0F7',
    '#F3F8FA': '#F5FCFA',
    '#EAF3F6': '#EAF6F9',
    '#FCEFD8': '#FFF1CF',  # Zihuatanejo panel
    '#FCE3D8': '#FFF1CF',
    '#8A3416': '#8A4B00',
    '#2F7D4F': '#1E7A46',  # jungle green
    '#1E5B38': '#0F4D2C',
    '#14537A': '#1E6A93',  # fret on blue
    '#124B6F': '#0A4F73',
}

OVERRIDES = '''
.flag{background:none !important;color:#8A4B00 !important;padding:0 !important;border-radius:0 !important;letter-spacing:.05em}
.flag::before{content:"\\25B2\\00A0";font-size:5pt;font-family:'DejaVu Sans',sans-serif}
.umb{color:#BFE6F2 !important}
h2{letter-spacing:-.005em}
'''


def restyle(html):
    html = re.sub(r"@font-face\{font-family:'(?:Cormorant|Outfit)'[^}]*\}", '', html)
    html = html.replace("'Cormorant'", "'Jost'").replace("'Outfit'", "'Figtree'")
    html = html.replace('font-family="Outfit, sans-serif"', 'font-family="Figtree, sans-serif"')
    html = re.sub(r'fill="#E9DFCB"', 'fill="#F4EAD0"', html, flags=re.I)  # map land stays sand, not the draft-strip yellow
    for a, b in COLOURS.items():
        html = re.sub(re.escape(a), b, html, flags=re.I)
    html = html.replace('dashed', 'solid')
    html = re.sub(r'border-radius:\s*99pt', 'border-radius:3pt', html)
    html = html.replace('<style>', '<style>' + _faces(), 1)
    html = html.replace('</style>', OVERRIDES + '</style>', 1)
    return html
