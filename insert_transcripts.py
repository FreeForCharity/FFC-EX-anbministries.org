import json, pathlib
here = pathlib.Path(__file__).parent
items = json.load(open(here / 'items.json'))
target = here / 'src/components/church-site/content.ts'
out = target.read_text()
for it in items:
    assert it['slug'] not in out, it['slug'] + ' already present'

def esc_js(s):
    return s.replace('\\', '\\\\').replace("'", "\\'").replace('\n', '\\n')

cards = [(here / f"{it['slug']}-card.html").read_text() for it in items]
pages = [(here / f"{it['slug']}-page.html").read_text() for it in items]
anchor = esc_js('    <p class="archive-note" style="margin:0">New transcripts are added')
assert anchor in out, 'index anchor missing'
out = out.replace(anchor, esc_js('\n'.join(cards) + '\n') + anchor, 1)
marker = esc_js('</div><!-- /page transcript -->')
assert marker in out, 'bless page marker missing'
idx = out.index(marker) + len(marker)
out = out[:idx] + esc_js('\n\n' + '\n\n'.join(pages)) + out[idx:]

def add_map(mapname, entries):
    global out
    i = out.index(mapname + '={')
    j = out.index('}', i)
    out = out[:j] + ',' + ','.join(entries) + out[j:]

add_map('routeToPage', [f"'transcripts/{it['slug']}':'{it['page_id']}'" for it in items])
add_map('pageToNav', [f"'{it['page_id']}':'transcripts'" for it in items])
add_map('pageTitles', [f"'{it['page_id']}':'\\u201c{it['title']}\\u201d Transcript \\u2014 A New Beginning'" for it in items])
add_map('pagePaths', [f"'{it['page_id']}':'/transcripts/{it['slug']}'" for it in items])
add_map('pageLabels', [f"'{it['page_id']}':'Transcript \\u2014 \\u201c{it['title']}\\u201d'" for it in items])
target.write_text(out)
print('patched content.ts to', len(out))
