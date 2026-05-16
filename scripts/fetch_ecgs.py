#!/usr/bin/env python3
"""
Fetch 12-lead ECG records from PhysioNet PTB-XL and render them as JPEG images.
Output: ecg-trainer/public/ecgs/<case-id>.jpg

Covers 21/26 cases — 5 not in PTB-XL (brugada, wellens, pe, hypokalemia, hypercalcemia).
"""

import io
import os
import ast
import sys
import subprocess

# ---------------------------------------------------------------------------
# PTB-XL SCP code mapping (verified against actual dataset codes)
# confidence_min: require scp_codes[code] >= this value
# pick: if multiple records match, use this index (0=best, 1=second-best, etc.)
# ---------------------------------------------------------------------------
CASES = [
    dict(id='nsr',          scp='NORM',  confidence_min=100),
    dict(id='afib',         scp='AFIB',  confidence_min=100),
    dict(id='aflutter',     scp='AFLT',  confidence_min=100),
    dict(id='ant-stemi',    scp='AMI',   confidence_min=80),
    dict(id='inf-stemi',    scp='IMI',   confidence_min=80),
    dict(id='lbbb',         scp='CLBBB', confidence_min=80),
    dict(id='rbbb',         scp='CRBBB', confidence_min=80),
    dict(id='lvh',          scp='LVH',   confidence_min=80),
    dict(id='chb',          scp='3AVB',  confidence_min=50),
    dict(id='mobitz2',      scp='2AVB',  confidence_min=100, pick=0),
    dict(id='wenckebach',   scp='2AVB',  confidence_min=100, pick=1),
    dict(id='first-avb',    scp='1AVB',  confidence_min=80),
    dict(id='wpw',          scp='WPW',   confidence_min=80),
    dict(id='lat-stemi',    scp='ISCLA', confidence_min=50),
    dict(id='svt',          scp='SVTAC', confidence_min=0),
    dict(id='long-qt',      scp='LNGQT', confidence_min=50),
    dict(id='digitalis',    scp='DIG',   confidence_min=50),
    dict(id='sinus-brady',  scp='SBRAD', confidence_min=0),
    dict(id='hyperkalemia', scp='HVOLT', confidence_min=50),  # closest proxy
    dict(id='pericarditis', scp='STE_',  confidence_min=50),  # diffuse STE
    dict(id='vt',           scp='PVC',   confidence_min=80),  # closest available
    # No reasonable PTB-XL match
    dict(id='brugada',      scp=None),
    dict(id='wellens',      scp=None),
    dict(id='pe',           scp=None),
    dict(id='hypokalemia',  scp=None),
    dict(id='hypercalcemia',scp=None),
]

LEAD_NAMES = ['I', 'II', 'III', 'aVR', 'aVL', 'aVF', 'V1', 'V2', 'V3', 'V4', 'V5', 'V6']
LAYOUT = [
    ['I',   'aVR', 'V1', 'V4'],
    ['II',  'aVL', 'V2', 'V5'],
    ['III', 'aVF', 'V3', 'V6'],
]
RHYTHM_LEAD = 'II'

OUTPUT_DIR   = os.path.join(os.path.dirname(__file__), '..', 'public', 'ecgs')
PHYSIONET_DB = 'ptb-xl/1.0.3'
META_URL     = 'https://physionet.org/files/ptb-xl/1.0.3/ptbxl_database.csv'

# ---------------------------------------------------------------------------

def install_deps():
    req = os.path.join(os.path.dirname(__file__), 'requirements.txt')
    subprocess.check_call([sys.executable, '-m', 'pip', 'install', '-q', '-r', req])

def load_metadata():
    import requests, pandas as pd
    from io import StringIO
    print('Downloading PTB-XL metadata CSV...')
    r = requests.get(META_URL, timeout=60)
    r.raise_for_status()
    df = pd.read_csv(StringIO(r.text))
    df['scp_parsed'] = df['scp_codes'].apply(ast.literal_eval)
    return df

def find_record(df, scp_code, confidence_min, pick=0):
    """Return filename_lr of the matching record at rank `pick`."""
    matched = df[df['scp_parsed'].apply(
        lambda x: scp_code in x and x[scp_code] >= confidence_min
    )].copy()

    if matched.empty:
        return None

    matched['_conf'] = matched['scp_parsed'].apply(lambda x: x[scp_code])
    matched = matched.sort_values('_conf', ascending=False)

    if pick >= len(matched):
        pick = len(matched) - 1
    return matched.iloc[pick]['filename_lr']

def detrend(sig):
    """Remove per-lead linear baseline wander."""
    import numpy as np
    out = sig.copy()
    x = np.arange(len(sig))
    for i in range(sig.shape[1]):
        coeffs = np.polyfit(x, sig[:, i], 1)
        out[:, i] = sig[:, i] - np.polyval(coeffs, x)
    return out

def render_ecg(signal, fs, output_path):
    import matplotlib
    matplotlib.use('Agg')
    import matplotlib.pyplot as plt
    import matplotlib.gridspec as gridspec
    import numpy as np
    from PIL import Image

    signal = detrend(signal)
    signal = signal.astype(float)

    BG       = '#fffef8'
    GRID_MIN = '#ffdddd'
    GRID_MAJ = '#ffaaaa'
    LINE_COL = '#111111'

    spc = int(fs * 2.5)  # samples per 2.5-second strip

    fig = plt.figure(figsize=(14, 8), facecolor=BG)
    gs = gridspec.GridSpec(
        4, 4, figure=fig,
        hspace=0.0, wspace=0.0,
        left=0.01, right=0.99, top=0.97, bottom=0.01,
        height_ratios=[1, 1, 1, 1],
    )

    def style_ax(ax, xlim, sig_seg):
        mid = float(np.median(sig_seg))
        rng = max(float(np.ptp(sig_seg)) * 0.6, 1.0)
        ylim = (mid - rng, mid + rng)
        ax.set_facecolor(BG)
        ax.set_xlim(xlim)
        ax.set_ylim(ylim)
        ax.minorticks_on()
        ax.xaxis.set_minor_locator(plt.MultipleLocator(0.04))
        ax.xaxis.set_major_locator(plt.MultipleLocator(0.2))
        ax.yaxis.set_minor_locator(plt.MultipleLocator(0.1))
        ax.yaxis.set_major_locator(plt.MultipleLocator(0.5))
        ax.grid(which='minor', color=GRID_MIN, linewidth=0.3, zorder=0)
        ax.grid(which='major', color=GRID_MAJ, linewidth=0.6, zorder=0)
        ax.tick_params(which='both', length=0)
        ax.set_xticklabels([])
        ax.set_yticklabels([])
        for spine in ax.spines.values():
            spine.set_visible(False)
        return ylim

    for row_idx, lead_row in enumerate(LAYOUT):
        for col_idx, lead_name in enumerate(lead_row):
            li = LEAD_NAMES.index(lead_name)
            ax = fig.add_subplot(gs[row_idx, col_idx])

            start = col_idx * spc
            seg = signal[start : start + spc, li]
            t = np.arange(len(seg)) / fs

            style_ax(ax, (0, 2.5), seg)
            ax.plot(t, seg, color=LINE_COL, linewidth=0.8, zorder=2)
            ax.text(0.01, 0.97, lead_name,
                    transform=ax.transAxes, fontsize=8,
                    fontweight='bold', va='top', color='#222',
                    bbox=dict(facecolor=BG, edgecolor='none', pad=1))

    # Rhythm strip — full 10 s, lead II
    li_r = LEAD_NAMES.index(RHYTHM_LEAD)
    ax_r = fig.add_subplot(gs[3, :])
    sig_r = signal[:, li_r]
    t_r = np.arange(len(sig_r)) / fs
    style_ax(ax_r, (0, len(sig_r) / fs), sig_r)
    ax_r.plot(t_r, sig_r, color=LINE_COL, linewidth=0.8, zorder=2)
    ax_r.text(0.002, 0.97, f'{RHYTHM_LEAD} — Rhythm Strip',
              transform=ax_r.transAxes, fontsize=8,
              fontweight='bold', va='top', color='#222',
              bbox=dict(facecolor=BG, edgecolor='none', pad=1))

    buf = io.BytesIO()
    fig.savefig(buf, format='png', dpi=100, bbox_inches='tight', facecolor=BG)
    plt.close(fig)
    buf.seek(0)

    img = Image.open(buf).convert('RGB')
    w, h = img.size
    new_h = int(h * 900 / w)
    img = img.resize((900, new_h), Image.LANCZOS)
    img.save(output_path, 'JPEG', quality=82, optimize=True)
    size_kb = os.path.getsize(output_path) // 1024
    print(f'    Saved → {os.path.basename(output_path)}  ({size_kb} KB, {img.size[0]}×{img.size[1]})')

# ---------------------------------------------------------------------------

def main():
    install_deps()
    import wfdb

    os.makedirs(OUTPUT_DIR, exist_ok=True)
    df = load_metadata()
    print(f'Loaded {len(df)} records\n')

    results = {'ok': [], 'skip': [], 'fail': []}

    for case in CASES:
        cid  = case['id']
        scp  = case.get('scp')
        out  = os.path.join(OUTPUT_DIR, f'{cid}.jpg')
        pick = case.get('pick', 0)

        if scp is None:
            print(f'[SKIP]   {cid} — no PTB-XL match')
            results['skip'].append(cid)
            continue

        if os.path.exists(out):
            print(f'[EXISTS] {cid}.jpg')
            results['ok'].append(cid)
            continue

        print(f'[{cid}]  SCP={scp}  min_conf={case.get("confidence_min",80)}')
        filename_lr = find_record(df, scp, case.get('confidence_min', 80), pick)

        if filename_lr is None:
            print(f'    WARNING: no matching record — keeping placeholder')
            results['fail'].append(cid)
            continue

        # Split "records100/00000/00001_lr" → pn_dir + record name
        parts    = filename_lr.rsplit('/', 1)
        pn_dir   = f'{PHYSIONET_DB}/{parts[0]}'
        rec_name = parts[1]

        try:
            import numpy as np
            record = wfdb.rdrecord(rec_name, pn_dir=pn_dir)
            signal = record.p_signal
            fs     = record.fs

            if signal is None or signal.shape[1] < 12:
                raise ValueError(f'Bad signal shape: {getattr(signal, "shape", None)}')

            signal = np.clip(signal, -5, 5)
            render_ecg(signal, fs, out)
            results['ok'].append(cid)

        except Exception as e:
            print(f'    ERROR: {e}')
            results['fail'].append(cid)

    print('\n--- Done ---')
    print(f"OK    ({len(results['ok'])}):   {', '.join(results['ok'])}")
    print(f"Skip  ({len(results['skip'])}):  {', '.join(results['skip'])}")
    if results['fail']:
        print(f"FAIL  ({len(results['fail'])}):  {', '.join(results['fail'])}")

if __name__ == '__main__':
    main()
