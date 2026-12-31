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
lines = ['Le pH de la peau, le nettoyage doux du visage', 'et la prévention des rougeurs, expliqués simplement.']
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
# face art
cx, cy = 990, 250
d.ellipse((cx - 150, cy - 150, cx + 150, cy + 150), fill='#fff8f3')
d.pieslice((cx - 150, cy - 150, cx + 150, cy + 150), 180, 360, fill='#fff8f3')
d.chord((cx - 113, cy - 132, cx + 113, cy + 53), 180, 360, fill='#6b4a3a')
d.ellipse((cx - 99, cy - 97, cx + 99, cy + 119), fill='#f8d3c2')
d.ellipse((cx - 46, cy - 7, cx - 28, cy + 11), fill='#3b2a24')
d.ellipse((cx + 28, cy - 7, cx + 46, cy + 11), fill='#3b2a24')
d.ellipse((cx - 76, cy + 26, cx - 40, cy + 46), fill='#ef9f98')
d.ellipse((cx + 40, cy + 26, cx + 76, cy + 46), fill='#ef9f98')
d.arc((cx - 35, cy + 26, cx + 35, cy + 80), 20, 160, fill='#3b2a24', width=8)
# scale
bx0, bx1, by = 800, 1150, 520
d.rounded_rectangle((bx0 - 10, by - 12, bx1 + 10, by + 40), radius=26, fill='#ffffff')
segs = [('#e0675f', 0, .33), ('#f0b35a', .33, .45), ('#8cc27a', .45, .52), ('#5fb3b0', .52, .62), ('#6d6fb8', .62, 1)]
for col, a, b in segs:
    d.rectangle((bx0 + (bx1 - bx0) * a, by, bx0 + (bx1 - bx0) * b, by + 28), fill=col)
d.rounded_rectangle((bx0, by, bx1, by + 28), radius=14, outline=None)
kx = bx0 + (bx1 - bx0) * (5 / 14)
d.ellipse((kx - 24, by - 10, kx + 24, by + 38), fill='#ffffff', outline='#2f6f68', width=7)
im.save('og-card.png', optimize=True)
print(im.size)
