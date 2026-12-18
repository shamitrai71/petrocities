"""Rebuild index.html from template.html and data/cities-public.json (public data only)."""
from pathlib import Path
import json
root = Path(__file__).resolve().parent.parent
html = (root / 'template.html').read_text(encoding='utf-8')
data = (root / 'data' / 'cities-public.json').read_text(encoding='utf-8')
for key in ('"fac"', '"ops"', '"cap"'):
    assert key not in data, f'{key} found: facility data must stay out of the public file'
assert '__DATA__' in html
(root / 'index.html').write_text(html.replace('__DATA__', data), encoding='utf-8')
print('index.html rebuilt')
