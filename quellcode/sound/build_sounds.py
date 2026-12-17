"""Rechnet alle Klaenge und packt sie als ADPCM-JSON nach sounds/"""
import numpy as np, subprocess, os, json, base64, sys
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, '..', 'sounds'); os.makedirs(OUT, exist_ok=True); SR = 32000; R = np.random.default_rng(4)
STEP = [7,8,9,10,11,12,13,14,16,17,19,21,23,25,28,31,34,37,41,45,50,55,60,66,73,80,88,97,107,118,130,143,157,173,190,209,230,253,279,307,337,371,408,449,494,544,598,658,724,796,876,963,1060,1166,1282,1411,1552,1707,1878,2066,2272,2499,2749,3024,3327,3660,4026,4428,4871,5358,5894,6484,7132,7845,8630,9493,10442,11487,12635,13899,15289,16818,18500,20350,22385,24623,27086,29794,32767]
IDX = [-1,-1,-1,-1,2,4,6,8] * 2
def adpcm(x):
    x = np.clip(np.round(x * 32000), -32768, 32767).astype(int).tolist(); p, i, o = 0, 0, []
    for lap in range(1):
        for v in x:
            d = v - p; c = 8 if d < 0 else 0; d = abs(d); s = STEP[i]; q = s >> 3
            if d >= s: c |= 4; d -= s; q += s
            s >>= 1
            if d >= s: c |= 2; d -= s; q += s
            s >>= 1
            if d >= s: c |= 1; q += s
            p = max(-32768, min(32767, p - q if c & 8 else p + q)); i = max(0, min(88, i + IDX[c])); o.append(c)
    if len(o) % 2: o.append(0)
    a = np.array(o, np.uint8); return base64.b64encode((a[0::2] | a[1::2] << 4).tobytes()).decode()
def pack(x, loop=False): return dict(n=len(x), pre=256 if loop else 0, d=adpcm(np.r_[x[-256:], x] if loop else x))      # Vorlauf, damit die Naht nicht knackt
# ------------------------------------------------ Motoren
RP = {0: [1600, 2300, 3200, 4300, 5500, 6900, 8400, 10000, 11500], 1: [1300, 2000, 2900, 4000, 5200, 6400, 7600, 8800, 10000], 2: [1600, 2300, 3200, 4300, 5500, 6900, 8400, 10000, 11500], 3: [1500, 2150, 3000, 4000, 5100, 6300, 7600, 9000, 10400], 4: [1300, 1800, 2500, 3300, 4200, 5200, 6200, 7300], 5: [1500, 2200, 3100, 4200, 5500, 7000, 8600, 10200, 11800], 6: [1500, 2200, 3100, 4200, 5500, 7000, 8600, 10200, 11800], 7: [1500, 2300, 3300, 4600, 6000, 7400, 8800, 10400, 12400]}
def engines():
    subprocess.run(['gcc', '-O2', '-o', '/tmp/engine', HERE + '/engine.c', '-lm'], check=True)
    for t, n in enumerate(['gams', 'krampus', 'lawine', 'foehn', 'gelse50', 'gelse70', 'gelse100', 'hornisse']):
        if '--nur' in sys.argv and n not in sys.argv: continue
        L = []
        for r in RP[t]:
            for l in (0, 1):
                s = subprocess.run(['/tmp/engine', str(t), str(r), str(l), '1.7' if t == 1 else '1.7' if t == 7 else '1.2' if t > 3 else '1.0', '/tmp/o.raw'], capture_output=True, text=True).stdout.split(); x = np.fromfile('/tmp/o.raw', 'f4'); N, K = int(s[0]), int(s[1]); x -= x.mean(); x /= np.sqrt((x ** 2).mean())
                if t == 3: # 500er: mehr Druck unten, rotzige Mitten, kraeftig uebersteuert
                    x = filt(x, lambda F: (1 + 1.9 / (1 + (np.maximum(F, 1) / 1700 - 1700 / np.maximum(F, 1)) ** 2 / 2.2)) / np.sqrt(1 + (85 / np.maximum(F, 1)) ** 2)); x /= np.sqrt((x ** 2).mean())
                if t == 4: x = filt(x, lambda F: (1 + 1.1 / (1 + (np.maximum(F, 1) / 520 - 520 / np.maximum(F, 1)) ** 2 / .8)) / np.sqrt(1 + (95 / np.maximum(F, 1)) ** 2) / np.sqrt(1 + (F / 5200) ** 2)); x /= x.std() # 50er: blechernes Knattern aus dem Topf
                if t in (1, 5, 6, 7): # Zweitakter: Birne aus duennem Blech klingt bei jedem Stoss mit, dazu heiseres Raspeln
                    h = filt(x, lambda F: F ** 2 / (F ** 2 + 900 ** 2)); sh = filt(h, lambda F: sum(a / (1 + 1j * (F - f) / b) for f, b, a in [(f_ * (1.28 if t == 5 else 1.14 if t in (6, 7) else 1), b_, a_) for f_, b_, a_ in ((1180, 38, 1.), (1760, 50, .9), (2540, 65, .8), (3620, 90, .7), (5150, 130, .5))])); x = filt(x, lambda F: (1 + .9 * F ** 2 / (F ** 2 + 1500 ** 2)) / np.sqrt(1 + (110 / np.maximum(F, 1)) ** 2)) / x.std() + sh / sh.std() * ((.30 if l else .14) if r > 2500 else .12); x /= x.std()
                g = .95 if t == 3 else .22 if t in (1, 4, 5, 6, 7) else .30; x = np.tanh(x * g) / g; x *= .19 / np.sqrt((x ** 2).mean()) * (1.3 if t == 3 else 1)                                             # Mikrofon und Vorverstaerker saettigen leicht
                pk = abs(x).max(); x = x * min(1, .97 / pk); L.append(dict(rpm=K * (60 if t in (1, 4, 5, 6, 7) else 120) / (N / SR), load=l, K=K, **pack(x, True))); np.save(f'/tmp/L_{n}_{r}_{l}.npy', x)
        json.dump(dict(rate=SR, loops=L), open(f'{OUT}/{n + ("-v7" if t == 1 else "-v4" if t == 3 else "")}.json', 'w')); print(n, len(L))
# ------------------------------------------------ Geraeusche
t_ = lambda s: np.arange(int(s * SR)) / SR
def band(n, f0, f1, tilt=0, per=True):
    """Rauschen mit Spektrum, von sich aus schleifenfaehig"""
    F = np.fft.rfftfreq(n, 1 / SR); m = (1 / (1 + (f0 / np.maximum(F, 1)) ** 6)) * (1 / (1 + (F / f1) ** 6)) * np.maximum(F, 20.) ** (tilt / 6.02); x = np.fft.irfft(m * np.exp(2j * np.pi * R.random(len(F))), n); return x / np.sqrt((x ** 2).mean())
def filt(x, H): F = np.fft.rfftfreq(len(x), 1 / SR); return np.fft.irfft(np.fft.rfft(x) * H(F), len(x))
def modes(n, fs, amps, decs, jit=0):
    t = np.arange(n) / SR; y = np.zeros(n)
    for f, a, d in zip(fs, amps, decs): y += a * np.sin(2 * np.pi * f * (1 + jit * R.normal()) * t + R.random() * .4) * np.exp(-t / d)
    return y
def norm(x, p=.9): return x / abs(x).max() * p
def rms(x, r=.16): x = x / np.sqrt((x ** 2).mean()) * r; return np.tanh(x * 1.1) / 1.1
def add(y, x, at, g=1.): i = int(at * SR); e = min(len(y), i + len(x)); y[i:e] += x[:e - i] * g
def addloop(y, x, i, g=1.): idx = (i + np.arange(len(x))) % len(y); np.add.at(y, idx, x * g)
def res(x, fs, bw, am): return filt(x, lambda F: sum(a / (1 + ((F - f) / b) ** 2) for f, b, a in zip(fs, bw, am)))
def fx():
    f = {}; n = int(2.4 * SR); slow = lambda a, b: band(n, a, b)
    # Reifen auf Asphalt: Haften-Gleiten, unruhige Tonhoehe, dazu breites Reiben
    y = np.zeros(n)
    for f0, a in ((690, 1.), (742, .7), (1010, .45)):
        ph = 2 * np.pi * np.cumsum(f0 * (1 + .035 * slow(.3, 5) + .012 * slow(10, 60))) / SR; ph *= np.round(ph[-1] / 2 / np.pi) * 2 * np.pi / ph[-1]; y += a * (np.sin(ph + .8 * np.sin(ph)) + .35 * np.sin(2 * ph) + .2 * np.sin(3 * ph)) * np.clip(.65 + .5 * slow(2, 25), 0, 2)
    f['skid'] = rms(y * .42 + res(band(n, 250, 7000, -4), [780, 1600, 2900], [300, 600, 1400], [1, .6, .4]) * 1.5 * (1 + .3 * slow(8, 60)))
    # Schotter: tausende kleine Steine
    y = band(n, 40, 420, -3) * .10
    for _ in range(5200): m = R.lognormal(7.75, .42); L = int(SR * R.uniform(.0015, .008)); t = np.arange(L) / SR; addloop(y, np.sin(2 * np.pi * m * t) * np.exp(-t * R.uniform(350, 1300)) * R.choice((-1, 1)), R.integers(n), R.exponential(.16))
    f['gravel'] = rms(y + .05 * band(n, 1500, 9000, -3))
    # Erde und Wiese: dumpf, mit Halmen
    y = band(n, 45, 260, -4) * (1 + .45 * slow(3, 18)) + .22 * band(n, 900, 6500, -5) * np.clip(1 + .8 * slow(5, 40), 0, 4)
    for _ in range(260): L = int(SR * .03); t = np.arange(L) / SR; addloop(y, np.sin(2 * np.pi * R.uniform(60, 190) * t) * np.exp(-t * 130), R.integers(n), R.exponential(.7))
    f['dirt'] = rms(y)
    # Schleifen: Metall und Plastik auf Asphalt
    ex = band(n, 300, 13000, -1) * np.clip(1 + .75 * slow(25, 240) + .4 * slow(2, 9), .05, 5); mf = [870, 1430, 2210, 2960, 3870, 5120, 6340, 8100]; f['scrape'] = rms(res(ex, mf, [60, 70, 90, 120, 150, 200, 260, 400], [.7, .9, 1, 1, .9, .7, .6, .4]) * 5 + .30 * ex + band(n, 70, 300) * .22)
    # Fahrtwind mit Verwirbelungen am Helm
    n2 = int(4 * SR); g = 1 + .55 * band(n2, .4, 4) ; f['wind'] = rms((band(n2, 25, 220, -5) * 1.1 + band(n2, 180, 1500, -6) * .55 + band(n2, 1200, 6000, -6) * .12) * np.clip(g, .25, 3))
    # Abrollgeraeusch
    f['roll'] = rms(band(n, 60, 1100, -5) * (1 + .15 * slow(5, 40)) + .25 * res(band(n, 100, 4000), [320, 900], [80, 220], [1, .5]))
    # Landung: Reifen, Federung, klappernde Teile
    m = int(.7 * SR); t = np.arange(m) / SR; y = np.sin(2 * np.pi * (48 * t + 60 * .035 * (1 - np.exp(-t / .035)))) * np.exp(-t / .085) * 1.3 + band(m, 90, 900, -6) * np.exp(-t / .035) * .55 + band(m, 900, 7000, -4) * np.exp(-t / .010) * .28
    for at, g in ((.012, .22), (.045, .16), (.085, .13), (.14, .08), (.19, .06)): add(y, modes(int(.16 * SR), R.uniform(900, 5200, 7), R.uniform(.3, 1, 7), R.uniform(.006, .028, 7)), at + R.uniform(0, .01), g)
    f['land'] = norm(np.tanh(y * 1.2))
    # Schaltklauen
    m = int(.16 * SR); y = np.zeros(m); add(y, modes(int(.07 * SR), [310, 640, 1180, 2050, 3300], [1, .8, .7, .5, .35], [.012, .009, .007, .005, .004]), 0); add(y, modes(int(.08 * SR), [240, 560, 990, 2600], [.8, .7, .5, .3], [.014, .010, .007, .004]), .032, .7); f['shift'] = norm(y, .8)
    # Sturz
    m = int(2.6 * SR); t = np.arange(m) / SR; y = np.zeros(m); imp = lambda k: np.tanh(2 * (modes(int(.45 * SR), np.r_[R.uniform(90, 400, 4), R.uniform(500, 4800, 12)], np.r_[np.full(4, 1.2), R.uniform(.2, .7, 12)], np.r_[np.full(4, .05), R.uniform(.012, .075, 12)]) * .25 + band(int(.45 * SR), 200, 7000, -4) * np.exp(-np.arange(int(.45 * SR)) / SR / .022) * .5)) * k
    for at, k in ((0, 1.), (.09, .55), (.31, .8), (.52, .4), (.83, .5), (1.12, .25), (1.5, .16)): add(y, imp(k), at)
    sc = np.tile(f['scrape'], 2)[:m]; y += sc * 2.0 * np.interp(t, [0, .12, .35, 1.1, 2.2, 2.6], [0, .2, .55, .45, .05, 0]) * np.clip(1 + .6 * band(m, 3, 20), 0, 3)
    for _ in range(60): add(y, modes(int(.05 * SR), R.uniform(1500, 7000, 3), [1, .6, .4], [.006, .005, .003]), R.uniform(.1, 2.1), R.exponential(.05))
    f['crash'] = norm(np.tanh(y * .9) * np.interp(t, [0, 2.2, 2.6], [1, 1, 0]))
    # Anlasser: Getriebeheulen, das bei jeder Verdichtung einbricht
    m = int(.85 * SR); t = np.arange(m) / SR; w = 1 - .22 * np.clip(np.sin(2 * np.pi * 5.6 * t), 0, 1) ** 2; w *= np.interp(t, [0, .06, .85], [.3, 1, 1.05]); ph = 2 * np.pi * np.cumsum(w) / SR; y = sum(a * np.sin(k * ph * 1.0 + k) for k, a in ((96, .5), (192, .45), (288, .3), (505, .8), (1010, .5), (1515, .25), (2020, .15))) + band(m, 400, 5000, -3) * .22 * w + np.sin(ph * 11.2) ** 8 * band(m, 60, 400) * .5; f['starter'] = norm(y * np.interp(t, [0, .015, .78, .85], [0, 1, 1, 0]), .55)
    # Schubknallen
    for i in range(3):
        m = int(.34 * SR); t = np.arange(m) / SR; d = R.uniform(.006, .011); y = (np.exp(-t / d) * (1 - t / d * .9)) * 1.4 + band(m, 130, 3800, -4) * np.exp(-t / .020) * .75 + np.sin(2 * np.pi * R.uniform(120, 175) * t) * np.exp(-t / .045) * .7; f[f'pop{i}'] = norm(np.tanh(y * 1.6))
    # Kuhglocke aus Blech, zweimal angeschlagen
    m = int(1.5 * SR); y = np.zeros(m); cf = np.array([548, 811, 1124, 1497, 1973, 2630, 3390, 4480]); 
    for at, g in ((0, 1.), (.19, .62), (.40, .8), (.62, .4)): k = int(.85 * SR); add(y, modes(k, cf, [.8, 1, .7, .6, .45, .35, .25, .15], [.22, .19, .13, .10, .07, .05, .035, .02]) + band(k, 1500, 9000) * np.exp(-np.arange(k) / SR / .003) * .5, at, g)
    f['bell'] = norm(y, .7)
    # Kirchenglocke mit Mollterz
    m = int(5 * SR); b = 233.; f['church'] = norm(modes(m, np.array([.5, 1, 1.002, 1.19, 1.5, 2, 2.004, 2.52, 3.01, 4.1, 5.3]) * b, [.8, .75, .4, .8, .3, 1, .5, .4, .35, .25, .12], [3.2, 1.9, 1.7, 1.3, .8, 1.2, 1.1, .6, .5, .3, .2]) * np.interp(np.arange(m) / SR, [0, .004, 4.6, 5], [0, 1, 1, 0]), .6)
    # Vogelstimmen
    for i in range(4):
        m = int(R.uniform(1.3, 1.9) * SR); y = np.zeros(m); at = .03; base = [2300, 3600, 4300, 2900][i]
        while at < m / SR - .3:
            L = R.uniform(.05, .20) if i != 2 else .07; k = int(L * SR); u = np.linspace(0, 1, k); f0 = base * R.uniform(.82, 1.22); fr = f0 * (1 + R.uniform(-.22, .22) * u + R.uniform(-.1, .1) * np.sin(u * np.pi * R.integers(1, 5))) + (R.random() < .4) * 260 * np.sin(2 * np.pi * R.uniform(22, 45) * u * L); ph = 2 * np.pi * np.cumsum(fr) / SR; add(y, (np.sin(ph) + .10 * np.sin(2 * ph)) * np.sin(np.pi * u) ** .8, at, R.uniform(.5, 1)); at += L + (R.uniform(.02, .14) if i != 2 else .055)
        f[f'bird{i}'] = norm(y, .5)
    # Umgebung: Wind in den Baeumen und weit weg ein Bach
    n3 = int(6 * SR); f['air'] = rms(band(n3, 120, 900, -5) * np.clip(1 + .5 * band(n3, .2, 1.2), .2, 3) + .30 * band(n3, 1500, 7500, -5) * np.clip(1 + .8 * band(n3, .25, 2.5), .05, 4), .12)
    # fremdes Auto: Vierzylinder und Reifen
    ph = 2 * np.pi * np.round(84 * 2.4) / 2.4 * np.arange(n) / SR; y = sum(np.sin(k * ph / 2 + k * k) * a for k, a in ((1, .12), (2, 1), (3, .1), (4, .55), (6, .3), (8, .16), (10, .08))); f['car'] = rms(y * .35 + band(n, 150, 2200, -5) * (1 + .1 * slow(4, 30)) * .8)
    # Fehlzuendungen der 500er: Druckstoss, Nachschwingen im Rohr, Druckwelle. Gleichmaessig laut, ganz ohne Einschwingen
    def shot(L, boom, ring, crack, tail, drive):
        m = int(L * SR); t = np.arange(m) / SR; d = R.uniform(.0016, .0026) * (1 + boom); y = np.exp(-t / d) * (1 - t / d * .8) * 2.2 * crack
        f1 = R.uniform(128, 168); y += ring * sum(a * np.sin(2 * np.pi * f1 * k * t * (1 - .06 * np.minimum(t / .1, 1)) + R.random()) * np.exp(-t / q) for k, a, q in ((1, 1, .050), (2.04, .8, .034), (3.1, .6, .022), (4.9, .4, .014), (7.2, .28, .009)))
        y += boom * 1.0 * np.sin(2 * np.pi * (64 * t + 70 * .03 * (1 - np.exp(-t / .03)))) * np.exp(-t / .075)
        y += band(m, 500, 11000, -3) * np.exp(-t / .006) * 1.3 * crack + band(m, 160, 3600, -4) * (np.exp(-t / .022) * 1.5 + np.exp(-t / tail) * .22) * (.4 + boom)
        y = np.tanh(y * drive); y = filt(y, lambda F: (1 + 2.2 * F ** 2 / (F ** 2 + 1100 ** 2)) / np.sqrt(1 + (70 / np.maximum(F, 1)) ** 2)); return norm(y * np.interp(t, [0, L * .75, L], [1, 1, 0]), .95)
    for i in range(4): f[f'crk{i}'] = shot(.11, .05, .55, 1.0, .02, 1.5); f[f'pow{i}'] = shot(.30, .5, .95, 1.1, .05, 2.0); f[f'boom{i}'] = shot(.60, 1.1, 1.0, 1.25, .11, 2.6)
    # Fehlzuendung vom Zweitakter: BAMM. Harter Druckstoss, kurzer tiefer Koerper, rauher Gasschwall. Keine stehenden Toene
    for i in range(8):
        m = int(.34 * SR); t = np.arange(m) / SR; d = R.uniform(.0016, .0026); y = np.exp(-t / d) * (1 - t / d * .72) * 2.8; f0 = R.uniform(74, 98)
        y += 1.9 * np.sin(2 * np.pi * (f0 * t + 1.1 * (1 - np.exp(-t / .008)))) * np.exp(-t / R.uniform(.026, .036))
        y += band(m, 150, 1300, -3) * (np.exp(-t / R.uniform(.018, .026)) * 1.5 + np.exp(-t / .07) * .16) + band(m, 900, 7000, -3) * np.exp(-t / R.uniform(.005, .010)) * 1.3
        at = int(R.uniform(.008, .018) * SR); e = np.zeros(m); e[at:] = (band(m, 180, 2600, -4) * np.exp(-t / .014))[:m - at]; y += e * R.uniform(.3, .8)
        y = np.tanh(y * R.uniform(2.2, 3.0)); y = filt(y, lambda F: (1 + 1.0 * F ** 2 / (F ** 2 + 1300 ** 2)) / np.sqrt(1 + (55 / np.maximum(F, 1)) ** 2) / np.sqrt(1 + (F / 7500) ** 4)); f[f'two{i}'] = norm(y * np.interp(t, [0, .26, .34], [1, 1, 0]), .97)
    loops = ['skid', 'gravel', 'dirt', 'scrape', 'wind', 'roll', 'air', 'car']; J = {k: dict(loop=k in loops, **pack(v, k in loops)) for k, v in f.items()}; json.dump(dict(rate=SR, fx=J), open(OUT + '/fx-v8.json', 'w')); print('fx', len(J), os.path.getsize(OUT + '/fx-v8.json'), round(sum(len(v) for v in f.values()) / SR, 1), 's'); np.savez('/tmp/fx.npz', **f)
if '--fx' not in sys.argv: engines()
if '--nur' in sys.argv: sys.exit()
fx()
