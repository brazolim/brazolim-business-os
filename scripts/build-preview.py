"""Build a dependency-free HTML preview with the same application code."""
from pathlib import Path
from base64 import b64encode

root = Path(__file__).resolve().parent.parent
html = (root / 'index.html').read_text()
css = (root / 'assets/styles.css').read_text()
mark = 'data:image/svg+xml;base64,' + b64encode((root / 'assets/mark.svg').read_bytes()).decode()
core = (root / 'src/core.js').read_text().replace('export ', '')
i18n = (root / 'src/i18n.js').read_text().replace('export ', '')
app = '\n'.join(line for line in (root / 'src/app.js').read_text().splitlines() if not line.startswith('import '))
html = html.replace('assets/mark.svg', mark)
html = html.replace('<link rel="stylesheet" href="assets/styles.css">', '<style>\n' + css + '\n</style>')
html = html.replace('<script type="module" src="src/app.js"></script>', '')
html = html.replace('</body>', '<script>\n' + core + '\n' + i18n + '\n' + app + '\n</script>\n</body>')
output = root.parent / 'Brazolim_Business_OS_Preview.html'
output.write_text(html)
print(output)
