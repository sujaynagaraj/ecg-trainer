#!/usr/bin/env python3
"""
After fetch_ecgs.py runs, call this to update imageUrl in src/cases/index.js
for every case that now has a matching file in public/ecgs/.
"""

import os
import re

CASES_FILE = os.path.join(os.path.dirname(__file__), '..', 'src', 'cases', 'index.js')
ECG_DIR    = os.path.join(os.path.dirname(__file__), '..', 'public', 'ecgs')

with open(CASES_FILE, 'r') as f:
    src = f.read()

updated = 0
available = {os.path.splitext(fn)[0] for fn in os.listdir(ECG_DIR) if fn.endswith('.jpg')}

for case_id in available:
    # Match:  id: 'case_id',\n    ...\n    imageUrl: null,
    # Replace imageUrl: null → imageUrl: '/ecgs/case_id.jpg'
    pattern = rf"(id:\s*'{re.escape(case_id)}'.*?imageUrl:\s*)(?:null|placeholder)"
    replacement = rf"\1'/ecgs/{case_id}.jpg'"
    new_src, n = re.subn(pattern, replacement, src, flags=re.DOTALL)
    if n:
        src = new_src
        updated += 1
        print(f'  Updated {case_id}')
    else:
        print(f'  (no change needed for {case_id})')

with open(CASES_FILE, 'w') as f:
    f.write(src)

print(f'\nDone — {updated} imageUrl(s) updated in src/cases/index.js')
