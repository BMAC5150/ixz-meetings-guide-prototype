"""Rebuild index.html from app.source.jsx.

app.source.jsx is the editable source of the prototype (copy, both design options and the page shell).
This script bundles it with React 18.3.1 and writes the single-file index.html at the repo root.

Needs Node, with esbuild, react@18.3.1 and react-dom@18.3.1 installed in a work folder:
    mkdir -p /tmp/ixz-build && cd /tmp/ixz-build && npm init -y && npm install esbuild react@18.3.1 react-dom@18.3.1
Then, from the repo root:
    python3 source/guide/build_index.py /tmp/ixz-build
"""
import os
import shutil
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))

HEAD = '''<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Guía para organizadores de reuniones · Ixtapa-Zihuatanejo · Prototipo</title>
<meta name="robots" content="noindex, nofollow, noarchive">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&amp;family=Outfit:wght@400;500;600&amp;display=swap">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Jost:ital,wght@0,300;0,400;0,500;1,300&amp;family=Figtree:wght@400;500;600;700&amp;display=swap">
<style>body{margin:0}</style>
</head>
<body>
<noscript>Este prototipo necesita JavaScript. / This prototype needs JavaScript.</noscript>
<div id="root"></div>
<script>'''

TAIL = '''</script>
</body>
</html>
'''


def main():
    work = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else '/tmp/ixz-build')
    shutil.copy(os.path.join(HERE, 'app.source.jsx'), os.path.join(work, 'app.jsx'))
    out = os.path.join(work, 'bundle.js')
    subprocess.run([os.path.join(work, 'node_modules', '.bin', 'esbuild'), 'app.jsx', '--bundle', '--minify',
                    '--format=iife', '--define:process.env.NODE_ENV="production"', '--charset=ascii',
                    '--outfile=' + out], cwd=work, check=True)
    js = open(out, encoding='utf-8').read()
    assert '</script' not in js.lower()
    with open(os.path.join(ROOT, 'index.html'), 'w', encoding='utf-8') as f:
        f.write(HEAD + js + TAIL)
    print('index.html', os.path.getsize(os.path.join(ROOT, 'index.html')) // 1024, 'KB')


if __name__ == '__main__':
    main()
