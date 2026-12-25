#!/bin/sh
# 動く図（-play）を GIF にする。README に載せる用。Python と Pillow が要る。
#   sh scripts/gif.sh <図.html> <出力.gif> <秒数> [幅]
# 0.125 秒ごとに render.mjs の --at でコマを書き出し、絵柄の色に合わせたパレットで1つの GIF にまとめる。
set -e
src=$1; out=$2; secs=$3; width=${4:-900}
dir=$(mktemp -d)
i=0
for t in $(python3 -c "print(' '.join(f'{k*0.125:.3f}' for k in range(int($secs/0.125))))"); do
  node "$(dirname "$0")/render.mjs" "$src" "$dir/$(printf %03d $i).png" --at=$t >/dev/null 2>&1
  i=$((i+1))
done
python3 - "$dir" "$out" "$width" <<'P'
import sys, glob
from PIL import Image
d, out, w = sys.argv[1], sys.argv[2], int(sys.argv[3])
fs = sorted(glob.glob(d + '/*.png'))
ims = []
for f in fs:
    im = Image.open(f).convert('RGB'); im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
    ims.append(im)
pal = Image.new("P", (1, 1)); base = [(255,255,255),(26,26,26),(125,125,125),(29,95,209),(214,51,42),(26,143,60),(207,230,247),(170,179,188),(119,130,141),(46,46,46),(236,236,236),(199,199,199)]
ramp = [tuple(round(255 + (c - 255) * t) for c in col) for col in base[1:6] for t in (0.25, 0.5, 0.75)]
cols = base + ramp + [(v, v, v) for v in range(40, 250, 14)]
pal.putpalette([c for col in cols for c in col] + [255] * (768 - 3 * len(cols)))
ims = [im.quantize(palette=pal, dither=Image.NONE) for im in ims]
ims[0].save(out, save_all=True, append_images=ims[1:], duration=125, loop=0, optimize=True)
print(len(ims), 'frames')
P
ls -la "$out"
