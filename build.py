from pathlib import Path
from subprocess import run

for kind, name in [('css','style'),('js','script')]:
    source = Path(f'src/{kind}/{name}.{kind}')
    target = Path(f'dist/{name}.min.{kind}')
    target.parent.mkdir(exist_ok=True)
    run(['node_modules/.bin/esbuild',str(source),'--minify','--target=es2020',f'--outfile={target}'],check=True)
