"""Write the versioned <script> tags into index.html.

Run this after changing any file in data/ or components/, before committing:

    python update_versions.py

Each file gets ?v=<first 10 chars of its MD5>, so its URL changes exactly when its
content changes: the browser downloads a file again only when it was edited.
The tags go between <!-- scripts:start --> and <!-- scripts:end --> in index.html.
"""
import hashlib
import os
import re

ROOT = os.path.dirname(os.path.abspath(__file__))
INDEX = os.path.join(ROOT, 'index.html')

# Load order matters: course data first, then normalization (store.jsx), then the UI, then App last.
DATA = ['ch1.js', 'ch2.js', 'ch3.js', 'ch4.js', 'ch5.js', 'ch6.js', 'mock.js', 'patterns.js']
COMPONENTS = ['store.jsx', 'Quiz.jsx', 'Exam.jsx', 'Chapter.jsx', 'Home.jsx', 'Review.jsx', 'Search.jsx', 'Notes.jsx', 'App.jsx']

START = '<!-- scripts:start -->'
END = '<!-- scripts:end -->'


def versioned(path):
    with open(os.path.join(ROOT, path), 'rb') as f:
        # Hash with normalized line endings so Windows and Linux checkouts agree.
        digest = hashlib.md5(f.read().replace(b'\r\n', b'\n')).hexdigest()[:10]
    return path + '?v=' + digest


def main():
    data = [versioned('data/' + f) for f in DATA]
    comps = [versioned('components/' + f) for f in COMPONENTS]
    tags = [f'<script src="{p}"></script>' for p in data]
    tags += [f'<script type="text/babel" data-presets="react" src="{p}"></script>' for p in comps]

    with open(INDEX, encoding='utf8', newline='') as f:
        html = f.read()
    nl = '\r\n' if '\r\n' in html else '\n'
    pattern = re.compile(re.escape(START) + r'.*?' + re.escape(END), re.S)
    if not pattern.search(html):
        raise SystemExit(f'index.html is missing the {START} ... {END} markers')
    block = nl.join([START] + tags + [END])
    html = pattern.sub(lambda m: block, html)
    with open(INDEX, 'w', encoding='utf8', newline='') as f:
        f.write(html)

    for p in data + comps:
        print(p)


if __name__ == '__main__':
    main()
