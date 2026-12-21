"""Build the standalone npm tarball using the same sources as the DSH adapter."""
import argparse
import json
from pathlib import Path
import shutil
import subprocess
import tempfile

ROOT = Path(__file__).resolve().parents[1]
PLUGIN = ROOT / 'dsh-cognition-profile'


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('destination', nargs='?', default='dist')
    output = Path(parser.parse_args().destination).resolve()
    output.mkdir(parents=True, exist_ok=True)
    plugin = json.loads((PLUGIN / 'package.json').read_text(encoding='utf-8'))
    package = {
        'name': 'forget-the-names-core',
        'version': plugin['version'],
        'private': True,
        'description': 'Forget the Names 群像探索核心与命令行工具',
        'license': plugin['license'],
        'type': 'module',
        'exports': {'.': plugin['exports']['./core']},
        'bin': {'ftn-explore': 'scripts/explore.mjs'},
        'engines': {'node': plugin['engines']['node']},
        'scripts': {'test': 'node --test', 'explore': plugin['scripts']['explore']},
    }
    npm = shutil.which('npm')
    if not npm:
        raise SystemExit('npm is required for packing.')
    with tempfile.TemporaryDirectory() as work:
        target = Path(work)
        for folder, pattern in [('lib', '*.js'), ('lenses', '*.json'), ('lenses/delabeled', '*.md'),
                                ('dsh-cards/build', 'personas.json'), ('scripts', 'explore.mjs'),
                                ('test', '*.test.*')]:
            (target / folder).mkdir(parents=True, exist_ok=True)
            for f in (PLUGIN / folder).glob(pattern):
                if f.name != 'settings.test.js':
                    shutil.copy2(f, target / folder / f.name)
        shutil.copy2(PLUGIN / 'LICENSE', target)
        shutil.copy2(ROOT / 'CORE.md', target / 'README.md')
        (target / 'package.json').write_text(json.dumps(package, ensure_ascii=False, indent=2)+'\n', encoding='utf-8')
        subprocess.run([npm, 'pack', '--silent', '--ignore-scripts', '--offline',
                        '--pack-destination', str(output)], cwd=target, check=True)


if __name__ == '__main__':
    main()
