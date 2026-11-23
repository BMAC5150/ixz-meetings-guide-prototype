"""Convert the canvas .dc.html templates into React (JSX) components and build one page."""
import re, sys, json, base64, html
from html.parser import HTMLParser

SRC = '/home/claude/ixz/src'
ASSETS = '/home/claude/ixz/assets'

VOID = {'img', 'input', 'br', 'hr', 'meta', 'link', 'source'}
TAG_CASE = {'lineargradient': 'linearGradient', 'radialgradient': 'radialGradient', 'feturbulence': 'feTurbulence',
            'clippath': 'clipPath', 'textpath': 'textPath'}
ATTR_CASE = {'onclick': 'onClick', 'onsubmit': 'onSubmit', 'viewbox': 'viewBox', 'preserveaspectratio': 'preserveAspectRatio',
             'patternunits': 'patternUnits', 'basefrequency': 'baseFrequency', 'numoctaves': 'numOctaves',
             'stitchtiles': 'stitchTiles', 'gradientunits': 'gradientUnits', 'class': 'className', 'for': 'htmlFor',
             'tabindex': 'tabIndex', 'readonly': 'readOnly', 'maxlength': 'maxLength'}

BLOBS = {
    '79f8e710af44852ff2c3a202ec021a6c': 'aerial-hero.jpg', 'c98e18b2162e37e5ef51c729307743e0': 'ballet.jpg',
    'd98dd333cf9051f18eeae15aa1df4be0': 'partenon.jpg', 'fa15092c826dffcb0c1508d0e20e9397': 'cas-dia1.jpg',
    '701199071f4321312fad82e63328430d': 'cena.jpg', 'a29b8c097b354e6e15cc981ea49c7f79': 'brisas-sesion.jpg',
    '00a286f471567cf571a880b432eec7e9': 'cas-dia2.jpg', '692c6d40c4b0ff3cc0638b876cdbe4c8': 'thompson.jpg',
    'a48dc6b6068ccfc1e64071d3a443aaae': 'azul-ixtapa.jpg'}


class Node:
    def __init__(self, tag, attrs):
        self.tag, self.attrs, self.children = tag, attrs, []


class TreeBuilder(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=False)
        self.root = Node('#root', [])
        self.stack = [self.root]

    def handle_starttag(self, tag, attrs):
        n = Node(tag, attrs)
        self.stack[-1].children.append(n)
        if tag not in VOID:
            self.stack.append(n)

    def handle_startendtag(self, tag, attrs):
        self.stack[-1].children.append(Node(tag, attrs))

    def handle_endtag(self, tag):
        if tag in VOID:
            return
        assert self.stack[-1].tag == tag, (tag, self.stack[-1].tag, self.getpos())
        self.stack.pop()

    def handle_data(self, data):
        self.stack[-1].children.append(data)

    def handle_entityref(self, name):
        self.stack[-1].children.append('&%s;' % name)

    def handle_charref(self, name):
        self.stack[-1].children.append('&#%s;' % name)


HOLE = re.compile(r'\{\{\s*([^}]+?)\s*\}\}')


def resolve(path, scope):
    path = path.strip()
    if path in ('true', 'false'):
        return path
    head = path.split('.')[0]
    if head in scope or head == '$index':
        return path.replace('$index', '__i')
    return 'V.' + path


def blob_expr(s):
    m = re.fullmatch(r'/_blob/([0-9a-f]+)', s)
    return 'IMG["%s"]' % m.group(1) if m else None


def attr_value(name, val, scope):
    if name == 'style':
        m = HOLE.fullmatch(val.strip())
        if m:
            return '{css(%s)}' % resolve(m.group(1), scope)
        return '{css(%s)}' % json.dumps(html.unescape(val), ensure_ascii=False)
    m = HOLE.fullmatch(val.strip()) if val is not None else None
    if m:
        return '{%s}' % resolve(m.group(1), scope)
    if val is None:
        return '{true}'
    if HOLE.search(val):
        parts = []
        last = 0
        for mm in HOLE.finditer(val):
            parts.append(val[last:mm.start()].replace('`', '\\`').replace('${', '\\${'))
            parts.append('${%s}' % resolve(mm.group(1), scope))
            last = mm.end()
        parts.append(val[last:])
        return '{`%s`}' % ''.join(parts)
    b = blob_expr(val)
    if b:
        return '{%s}' % b
    return json.dumps(html.unescape(val), ensure_ascii=False)


def conv_attr_name(name):
    if name in ATTR_CASE:
        return ATTR_CASE[name]
    if name.startswith('aria-') or name.startswith('data-'):
        return name
    if '-' in name:
        p = name.split('-')
        return p[0] + ''.join(x.capitalize() for x in p[1:])
    return name


def text_jsx(t, scope):
    out = []
    last = 0
    for m in HOLE.finditer(t):
        out.append(esc_text(t[last:m.start()]))
        out.append('{%s}' % resolve(m.group(1), scope))
        last = m.end()
    out.append(esc_text(t[last:]))
    return ''.join(out)


def esc_text(s):
    return s.replace('{', "{'{'}").replace('}', "{'}'}").replace('>', '&gt;').replace('<', '&lt;')


def emit(node, scope, ind=''):
    if isinstance(node, str):
        return text_jsx(node, scope)
    tag = node.tag
    attrs = dict(node.attrs)
    if tag == 'sc-for':
        lst = HOLE.fullmatch(attrs['list'].strip()).group(1)
        var = attrs['as']
        inner = ''.join(emit(c, scope | {var}, ind) for c in node.children)
        return '{(%s || []).map((%s, __i) => (<React.Fragment key={__i}>%s</React.Fragment>))}' % (resolve(lst, scope), var, inner)
    if tag == 'sc-if':
        cond = HOLE.fullmatch(attrs['value'].strip()).group(1)
        inner = ''.join(emit(c, scope, ind) for c in node.children)
        return '{%s ? (<React.Fragment>%s</React.Fragment>) : null}' % (resolve(cond, scope), inner)
    jtag = TAG_CASE.get(tag, tag)
    parts = []
    for k, v in node.attrs:
        if k.startswith('hint-'):
            continue
        parts.append('%s=%s' % (conv_attr_name(k), attr_value(k, v, scope)))
    a = (' ' + ' '.join(parts)) if parts else ''
    if tag in VOID:
        return '<%s%s />' % (jtag, a)
    inner = ''.join(emit(c, scope, ind) for c in node.children)
    return '<%s%s>%s</%s>' % (jtag, a, inner, jtag)


def convert(tpl_path, comp_name):
    s = open(tpl_path, encoding='utf-8').read()
    body = re.search(r'<x-dc>(.*)</x-dc>', s, re.S).group(1)
    helmet = re.search(r'<helmet>(.*?)</helmet>', body, re.S).group(1)
    fonts = re.findall(r'<link href="(https://fonts\.googleapis\.com/css2[^"]+)"', helmet)
    style = re.search(r'<style>(.*?)</style>', helmet, re.S).group(1)
    body = re.sub(r'<helmet>.*?</helmet>', '', body, flags=re.S)
    tb = TreeBuilder()
    tb.feed(body)
    roots = [c for c in tb.root.children if not (isinstance(c, str) and not c.strip())]
    assert len(roots) == 1, len(roots)
    jsx = emit(roots[0], set())
    script = re.search(r'<script type="text/x-dc"[^>]*>(.*?)</script>', s, re.S).group(1)
    cls = script[script.index('class Component'):]
    cls = cls.replace('class Component extends DCLogic', 'class %s extends React.Component' % comp_name, 1)
    # keep the chosen language when switching between design options
    assert "this.state = { lang: 'es', sent: false, mode: 'road' };" in cls
    cls = cls.replace("this.state = { lang: 'es', sent: false, mode: 'road' };", "this.state = { lang: window.__ixzLang || 'es', sent: false, mode: 'road' };")
    cls = cls.replace("self.setState({ lang: 'es', sent: false });", "window.__ixzLang = 'es'; self.setState({ lang: 'es', sent: false });")
    cls = cls.replace("self.setState({ lang: 'en', sent: false });", "window.__ixzLang = 'en'; self.setState({ lang: 'en', sent: false });")
    assert cls.count('window.__ixzLang') == 3
    style = style.replace('body{margin:0}', '')
    render = ('  render() {\n    const V = this.renderVals();\n    return (<React.Fragment><style>{%s}</style>%s</React.Fragment>);\n  }\n}' %
              (json.dumps(style), jsx))
    cls = cls.rstrip()
    assert cls.endswith('}')
    cls = cls[:-1].rstrip() + '\n' + render + '\n'
    return cls, [html.unescape(f) for f in fonts]


def main():
    copy = open(SRC + '/copy2.js', encoding='utf-8').read()
    copy = re.sub(r"'(/_blob/[0-9a-f]+)'", lambda m: blob_expr(m.group(1)), copy)
    c1, f1 = convert(SRC + '/C.tpl.html', 'OptionSelvaYMar')
    c2, f2 = convert(SRC + '/D.tpl.html', 'OptionPostalTropical')
    imgs = {}
    for bid, fn in BLOBS.items():
        imgs[bid] = 'data:image/jpeg;base64,' + base64.b64encode(open(ASSETS + '/' + fn, 'rb').read()).decode()
    app = open('/home/claude/rx/tools/app_shell.jsx', encoding='utf-8').read()
    src = (app.replace('/*IMG*/', 'const IMG = ' + json.dumps(imgs) + ';')
              .replace('/*COPY*/', copy)
              .replace('/*OPTION1*/', c1)
              .replace('/*OPTION2*/', c2))
    open('/home/claude/rx/build/app.jsx', 'w', encoding='utf-8').write(src)
    # readable source for developers, without the embedded photos
    readable = (app.replace('/*IMG*/', 'const IMG = ' + json.dumps({k: 'images/' + v for k, v in BLOBS.items()}, indent=2) + ';')
                   .replace('/*COPY*/', copy).replace('/*OPTION1*/', c1).replace('/*OPTION2*/', c2))
    open('/home/claude/rx/build/guia-organizadores-ixtapa-zihuatanejo.source.jsx', 'w', encoding='utf-8').write(readable)
    json.dump(sorted(set(f1 + f2)), open('/home/claude/rx/build/fonts.json', 'w'))
    print('ok', len(src) // 1024, 'KB jsx')


if __name__ == '__main__':
    main()
