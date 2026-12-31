from PIL import Image, ImageDraw, ImageFont
W, H = 1200, 630
im = Image.new('RGB', (W, H), '#fbf5ef')
d = ImageDraw.Draw(im)
# soft blobs
d.ellipse((-160, -200, 520, 420), fill='#f8e6dc')
d.ellipse((820, 330, 1400, 860), fill='#e3efe9')
F = '/usr/share/fonts/truetype/sand-box/google/Figtree/Figtree-VariableFont_wght.ttf'
def font(sz, w='Bold'):
    f = ImageFont.truetype(F, sz)
    try: f.set_variation_by_name(w)
    except Exception: pass
    return f
d.text((80, 120), 'Ma peau et son pH', font=font(76, 'ExtraBold'), fill='#2b2622')
d.text((82, 240), 'Routine douce pour ados', font=font(46, 'SemiBold'), fill='#2f6f68')
lines = ['Le pH de la peau, le nettoyage doux', 'du visage et la prévention des rougeurs.']
for i, l in enumerate(lines):
    d.text((82, 330 + i * 50), l, font=font(34, 'Medium'), fill='#5b514a')
# chips
x = 82
for t in ['Quiz', 'Routine', 'Guide pas à pas', 'Labo du pH']:
    f = font(28, 'SemiBold')
    w = d.textlength(t, font=f)
    d.rounded_rectangle((x, 480, x + w + 40, 532), radius=26, fill='#ffffff', outline='#cdbba9', width=2)
    d.text((x + 20, 489), t, font=f, fill='#2b2622')
    x += w + 56
# face art : même illustration SVG que dans l’appli (rendu par tools/render-icons.mjs)
from PIL import Image as _Image
av = _Image.open('tools/avatar-og.png').convert('RGBA').resize((340, 340), _Image.Resampling.LANCZOS)
im.paste(av, (800, 85), av)
# scale
bx0, bx1, by = 820, 1100, 500
d.rounded_rectangle((bx0 - 20, by - 22, bx1 + 20, by + 50), radius=26, fill='#ffffff')
segs = [('#e0675f', 0, .33), ('#f0b35a', .33, .45), ('#8cc27a', .45, .52), ('#5fb3b0', .52, .62), ('#6d6fb8', .62, 1)]
bar = _Image.new('RGBA', (bx1 - bx0, 29), (0, 0, 0, 0))
bd = ImageDraw.Draw(bar)
for col, a, b in segs:
    bd.rectangle((round((bx1 - bx0) * a), 0, round((bx1 - bx0) * b), 28), fill=col)
mask = _Image.new('L', bar.size, 0)
ImageDraw.Draw(mask).rounded_rectangle((0, 0, bar.size[0] - 1, bar.size[1] - 1), radius=14, fill=255)
im.paste(bar, (bx0, by), mask)
kx = bx0 + (bx1 - bx0) * (5 / 14)
d.ellipse((kx - 24, by - 10, kx + 24, by + 38), fill='#ffffff', outline='#2f6f68', width=7)
im.save('og-card.png', optimize=True)
print(im.size)
