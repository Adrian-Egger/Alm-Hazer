"""Oberflaechen-Texturen rechnen: Normal Maps, Rauheit, Reifen, Sitzbank"""
import numpy as np, cv2, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); T = ROOT + '/tex/'; os.makedirs(T, exist_ok=True)
FB = ROOT + '/node_modules/@expo-google-fonts/barlow-condensed/800ExtraBold/BarlowCondensed_800ExtraBold.ttf'
FI = ROOT + '/node_modules/@expo-google-fonts/barlow-condensed/900Black_Italic/BarlowCondensed_900Black_Italic.ttf'
from PIL import Image, ImageDraw, ImageFont
R = np.random.default_rng(3)
def noise(h, w, lo, hi):
    fy, fx = np.meshgrid(np.fft.fftfreq(h) * h, np.fft.fftfreq(w) * w, indexing='ij'); f = np.hypot(fy, fx)
    a = np.fft.ifft2(np.fft.fft2(R.standard_normal((h, w))) * ((f >= lo) & (f <= hi))).real; return a / (abs(a).max() + 1e-9)
def nrm(h, k, f):
    gx = (np.roll(h, -1, 1) - np.roll(h, 1, 1)) * k; gy = (np.roll(h, -1, 0) - np.roll(h, 1, 0)) * k; n = np.dstack([-gx, gy, np.ones_like(h)]); n /= np.linalg.norm(n, axis=2, keepdims=True)
    cv2.imwrite(T + f, ((n * .5 + .5) * 255).round().astype(np.uint8)[..., ::-1], [cv2.IMWRITE_JPEG_QUALITY, 86])
def mr(r, f): cv2.imwrite(T + f, np.dstack([np.zeros_like(r), np.clip(r, 0, 1) * 255, np.zeros_like(r)]).astype(np.uint8), [cv2.IMWRITE_JPEG_QUALITY, 90])
def textmask(w, h, items):
    im = Image.new('L', (w, h), 0); d = ImageDraw.Draw(im)
    for s, x, y, size, f in items: d.text((x, y), s, font=ImageFont.truetype(f, size), fill=255, anchor='mm')
    return np.asarray(im).astype(np.float32) / 255
def run():
    n = 384
    g = noise(n, n, 30, 110); nrm(g + .5 * noise(n, n, 8, 30), 1.5, 'cast_n.jpg'); mr(.46 + .22 * noise(n, n, 2, 14) + .10 * g, 'cast_r.jpg')
    v = np.abs(noise(n, n, 40, 70)) ** .5; nrm(v, .8, 'grain_n.jpg')
    b = np.repeat(noise(1, n, 20, 240), n, 0) * .6 + noise(n, n, 4, 90) * .25; nrm(b, .28, 'brush_n.jpg'); mr(.36 + .07 * noise(n, n, 3, 14) + .05 * b, 'brush_r.jpg')
    # feine Kratzer und Schlieren auf Lack/Plastik
    s = np.zeros((n, n), np.float32)
    for _ in range(160): x, y = R.integers(0, n, 2); a = R.normal(.3, .5); L = R.integers(15, 120); cv2.line(s, (int(x), int(y)), (int(x + L * np.cos(a)), int(y + L * np.sin(a))), float(R.uniform(.2, .8)), 1, cv2.LINE_AA)
    mr(.27 + .10 * noise(n, n, 2, 9) + .22 * s, 'gloss_r.jpg')
    # Reifen: Lauffläche (wiederholt) und Flanke
    h, w = 512, 512; H = np.ones((h, w), np.float32)
    def groove(p, t): cv2.polylines(H, [np.array(p, np.int32)], False, 0., t, cv2.LINE_AA)
    for o in (-w, 0, w): groove([(o + 60, 150), (o + 130, 235), (o + 215, 262)], 15); groove([(o + 315, 362), (o + 385, 277), (o + 470, 250)], 15); groove([(o + 250, 60), (o + 300, 120), (o + 380, 165)], 11); groove([(o - 10, 452), (o + 45, 392), (o + 125, 347)], 11)
    H = cv2.GaussianBlur(H, (0, 0), 1.6); nrm(H * 1.0 + .05 * noise(h, w, 60, 200), 2.2, 'tread_n.jpg')
    c = 33 + 5 * noise(h, w, 3, 40); c = c * (.45 + .55 * H); cv2.imwrite(T + 'tread_c.jpg', np.dstack([c, c, c]).astype(np.uint8)); mr(.78 + .1 * noise(h, w, 3, 30), 'tread_r.jpg')
    w, h = 2048, 128; m = textmask(w, h, [('VOLLGAS', 330, 62, 74, FI), ('SM 17', 720, 62, 50, FB), ('SUPERMOTO RACING', 1180, 62, 42, FB), ('160/60 R17', 1640, 62, 46, FB), ('TUBELESS', 1900, 62, 26, FB)])
    r = np.zeros((h, w), np.float32); r[10:13] = 1; r[112:116] = 1; r[100:102] = .6
    nrm(cv2.GaussianBlur(np.maximum(m, r), (0, 0), .9), 1.6, 'wall_n.jpg'); c = 30 + 4 * noise(h, w, 3, 60) + m * 26; cv2.imwrite(T + 'wall_c.jpg', np.dstack([c, c, c]).astype(np.uint8))
    # Auspuff mit Anlauffarben (u laengs)
    w, h = 1024, 64; x = np.linspace(0, 1, w); st = [(0, (120, 96, 70)), (.05, (72, 84, 150)), (.12, (120, 92, 150)), (.2, (176, 130, 84)), (.34, (196, 172, 130)), (.6, (190, 182, 168)), (1, (180, 178, 172))]
    C = np.dstack([np.interp(x, [a for a, _ in st], [q[i] for _, q in st]) for i in range(3)])[0]; C = np.repeat(C[None], h, 0) * (1 + .07 * noise(h, w, 2, 50)[..., None]); cv2.imwrite(T + 'pipe_c.jpg', np.clip(C, 0, 255).astype(np.uint8)[..., ::-1], [cv2.IMWRITE_JPEG_QUALITY, 92])
    # Stoff
    yy, xx = np.mgrid[0:256, 0:256]; f = np.sin(xx * np.pi / 4) * np.sin(yy * np.pi / 4) * .5 + noise(256, 256, 20, 120) * .4; nrm(f, .55, 'fabric_n.jpg')
if __name__ == '__main__': run()
