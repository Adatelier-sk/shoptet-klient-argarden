from pathlib import Path
import re
for kind, name in [('css','style'),('js','script')]:
    source = Path(f'src/{kind}/{name}.{kind}').read_text()
    result = ''.join(line.strip() for line in source.splitlines())
    if kind == 'css':
        result = re.sub(r' *([{};,]) *',r'\1',result).replace(': ',':').replace(';}','}')
    Path(f'dist/{name}.min.{kind}').write_text(result)
