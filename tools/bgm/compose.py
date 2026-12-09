"""网站 BGM：原创氛围电子循环（程序化合成，无采样）
88 BPM，D 小调，16 小节无缝循环。
层次：超锯齿铺底 + 次低音 + 八分音符拨弦琶音（乒乓延迟）+ 后半段 FM 铃音 + 轻鼓组，整体接混响与侧链。
"""
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve
import wave, sys

SR = 44100
BPM = 88
BEAT = 60 / BPM
BAR = 4 * BEAT
BARS = 16
LOOP = BARS * BAR
rng = np.random.default_rng(7)


def mtof(m):
    return 440.0 * 2 ** ((m - 69) / 12)


def lp(x, hz, order=2):
    return sosfilt(butter(order, hz, 'low', fs=SR, output='sos'), x, axis=0)


def hp(x, hz, order=2):
    return sosfilt(butter(order, hz, 'high', fs=SR, output='sos'), x, axis=0)


def bp(x, lo, hi, order=2):
    return sosfilt(butter(order, [lo, hi], 'band', fs=SR, output='sos'), x, axis=0)


def env_adsr(n, a, d, s, r, hold):
    """n 采样总长；hold 为按住时长（秒），之后进入释放。"""
    t = np.arange(n) / SR
    e = np.zeros(n)
    a = max(a, 1e-4)
    e = np.where(t < a, t / a, e)
    dmask = (t >= a) & (t < a + d)
    e = np.where(dmask, 1 - (1 - s) * (t - a) / max(d, 1e-4), e)
    e = np.where((t >= a + d) & (t < hold), s, e)
    rel = t >= hold
    level_at_hold = np.interp(hold, t, np.where(t < hold, e, 0)) if hold < t[-1] else s
    e = np.where(rel, level_at_hold * np.exp(-(t - hold) / max(r, 1e-4)), e)
    return e


def saw(f, t, ph=0.0):
    x = (f * t + ph) % 1.0
    return 2 * x - 1


def add(buf, start, sig):
    i = int(round(start * SR))
    if i >= len(buf):
        return
    j = min(len(buf), i + len(sig))
    buf[i:j] += sig[: j - i]


# ---------------- 和声 ----------------
# 每个和弦 2 小节；16 小节 = 进行走两遍
CHORDS = [
    ('Dm9', [50, 53, 57, 60, 64], 38),
    ('Bbmaj9', [46, 50, 53, 57, 60], 34),
    ('Fmaj7', [48, 53, 57, 60, 64], 41),
    ('Csus2', [48, 50, 55, 60, 62], 36),
]
PROG = CHORDS * 2

TOTAL = 2 * LOOP + 6.0  # 渲染两遍 + 尾巴，取第二遍保证无缝
N = int(TOTAL * SR)
pad = np.zeros((N, 2)); bass = np.zeros(N); arp = np.zeros((N, 2)); bell = np.zeros((N, 2))
kick = np.zeros(N); hat = np.zeros((N, 2)); snare = np.zeros((N, 2))
kick_env = np.zeros(N)  # 侧链用

for rep in range(2):
    base = rep * LOOP
    for ci, (name, notes, root) in enumerate(PROG):
        t0 = base + ci * 2 * BAR
        dur = 2 * BAR
        # ---- 铺底：每个音 5 根失谐锯齿，左右声道不同失谐 ----
        n = int((dur + 2.5) * SR)
        t = np.arange(n) / SR
        e = env_adsr(n, 1.1, 0.8, 0.85, 1.3, dur)
        chord = np.zeros((n, 2))
        for m in notes:
            f = mtof(m + 12)
            for k, cents in enumerate([-11, -5, 0, 6, 12]):
                ph = rng.random()
                det = 2 ** (cents / 1200)
                pan = (k - 2) / 2 * 0.6
                s = saw(f * det, t, ph)
                chord[:, 0] += s * (1 - pan) * 0.5
                chord[:, 1] += s * (1 + pan) * 0.5
        chord = lp(chord, 1500, 2)
        chord = lp(chord, 2600, 2)
        chord = hp(chord, 170, 2)
        chord *= e[:, None] * 0.014
        add(pad, t0, chord)

        # ---- 次低音：正弦 + 少量二次谐波，长音 ----
        nb = int((dur + 0.6) * SR)
        tb = np.arange(nb) / SR
        fb = mtof(root)
        sb = np.sin(2 * np.pi * fb * tb) + 0.18 * np.sin(4 * np.pi * fb * tb)
        sb *= env_adsr(nb, 0.04, 0.3, 0.8, 0.35, dur - 0.05) * 0.13
        add(bass, t0, sb)

        # ---- 拨弦琶音：八分音符，和弦音上行下行 ----
        pattern = [0, 2, 4, 3, 1, 3, 2, 4] if ci % 2 == 0 else [0, 3, 2, 4, 1, 4, 3, 2]
        tones = [x + 24 for x in notes]
        steps = int(dur / (BEAT / 2))
        intensity = 0.55 if ci < 4 else 0.85  # 后半段更饱满
        for s_i in range(steps):
            m = tones[pattern[s_i % 8]] + (12 if (s_i % 16) in (6, 14) and ci >= 4 else 0)
            st = t0 + s_i * BEAT / 2 + (0.012 if s_i % 2 else 0)  # 轻微摇摆
            npk = int(0.9 * SR)
            tp = np.arange(npk) / SR
            f = mtof(m)
            tri = 2 * np.abs(2 * ((f * tp) % 1) - 1) - 1
            sq = np.sign(np.sin(2 * np.pi * f * tp)) * 0.25
            pk = (tri + sq) * np.exp(-tp / 0.22) * (1 - np.exp(-tp / 0.003))
            vel = (0.75 + 0.25 * (s_i % 4 == 0)) * intensity
            pk = lp(pk, 4200, 2) * 0.2 * vel
            panv = 0.25 * np.sin(s_i * 0.9)
            add(arp, st, np.stack([pk * (1 - panv), pk * (1 + panv)], 1))

        # ---- 鼓：底鼓 1、3 拍；军鼓 2、4 拍（第 3 小节起）；开头两小节只留轻踩镲 ----
        bar_in_loop = ci * 2
        for b in range(2):
            bar_t = t0 + b * BAR
            bar_idx = bar_in_loop + b
            if bar_idx >= 2:
                for beat in (0, 2):
                    nk = int(0.5 * SR); tk = np.arange(nk) / SR
                    fk = 45 + 75 * np.exp(-tk / 0.035)
                    ph = 2 * np.pi * np.cumsum(fk) / SR
                    kk = np.sin(ph) * np.exp(-tk / 0.14) * 0.36
                    add(kick, bar_t + beat * BEAT, kk)
                    ke = np.exp(-tk / 0.22)
                    add(kick_env, bar_t + beat * BEAT, ke)
                for beat in (1, 3):
                    ns = int(0.6 * SR); ts = np.arange(ns) / SR
                    nz = rng.standard_normal((ns, 2))
                    sn = bp(nz, 900, 5200) * np.exp(-ts / 0.09)[:, None] * 0.16
                    body = np.sin(2 * np.pi * 190 * ts) * np.exp(-ts / 0.05) * 0.12
                    sn += body[:, None]
                    add(snare, bar_t + beat * BEAT, sn)
            for eighth in range(8):
                if eighth % 2 == 1 or bar_idx >= 4:
                    nh = int(0.12 * SR); th = np.arange(nh) / SR
                    nz = rng.standard_normal((nh, 2))
                    hh = hp(nz, 7500, 2) * np.exp(-th / (0.03 if eighth % 2 else 0.018))[:, None]
                    vel = 0.06 if eighth % 2 else 0.034
                    add(hat, bar_t + eighth * BEAT / 2 + (0.014 if eighth % 2 else 0), hh * vel)

    # ---- 后半段铃音旋律（第 9–16 小节）：D 小调五声，稀疏 ----
    melody = [(8, 0, 74), (8, 2.5, 77), (9, 1, 81), (10, 0, 79), (10, 3, 77), (11, 2, 74),
              (12, 0, 72), (12, 2, 74), (13, 1.5, 77), (14, 0, 81), (14, 2, 84), (15, 1, 81), (15, 3, 79)]
    for bar_i, beat_off, m in melody:
        st = base + bar_i * BAR + beat_off * BEAT
        nn = int(3.0 * SR); tt = np.arange(nn) / SR
        f = mtof(m)
        idx = 2.4 * np.exp(-tt / 0.35)
        bl = np.sin(2 * np.pi * f * tt + idx * np.sin(2 * np.pi * f * 3.5 * tt))
        bl *= np.exp(-tt / 0.9) * (1 - np.exp(-tt / 0.002)) * 0.11
        add(bell, st, np.stack([bl * 0.8, bl * 1.0], 1))

# ---------------- 效果 ----------------
# 乒乓延迟（附点八分）
def pingpong(x, delay, fb, n=7):
    out = x.copy()
    d = int(delay * SR)
    for k in range(1, n + 1):
        g = fb ** k
        src = x[:, 0] + x[:, 1]
        shifted = np.zeros(len(x))
        shifted[k * d:] = src[: len(x) - k * d]
        shifted = lp(shifted, 4000 - 300 * k, 1)
        ch = k % 2
        out[:, ch] += shifted * g * 0.5
    return out

arp = pingpong(arp, BEAT * 0.75, 0.42)
bell = pingpong(bell, BEAT * 0.75, 0.35, 5)

# 侧链：底鼓压铺底和低音
duck = 1 - 0.35 * np.clip(kick_env, 0, 1)
pad *= duck[:, None]
bass *= duck

# 合成混响冲激响应（立体声，3.4 秒）
ir_len = int(3.4 * SR)
ti = np.arange(ir_len) / SR
ir = rng.standard_normal((ir_len, 2)) * np.exp(-ti / 0.75)[:, None]
ir = lp(ir, 5500, 2)
ir[: int(0.018 * SR)] = 0
ir /= np.sqrt((ir ** 2).sum(0))

def reverb(x, send):
    wet = np.stack([fftconvolve(x[:, c], ir[:, c])[: len(x)] for c in range(2)], 1)
    return wet * send

dry = pad + arp + bell + hat + snare
dry[:, 0] += bass + kick
dry[:, 1] += bass + kick
wet = reverb(pad * 0.45 + arp * 0.55 + bell * 0.9 + snare * 0.35, 1.0) * 0.9
mix = dry + wet

# 取第二遍，保证循环首尾的混响/延迟尾巴连续
s0 = int(LOOP * SR); s1 = int(2 * LOOP * SR)
loop = mix[s0:s1]
loop = hp(loop, 28, 2)
# 柔和压缩 + 软削波
peak = np.max(np.abs(loop))
loop = loop / peak * 0.9
loop = np.tanh(loop * 1.1) / np.tanh(1.1)
loop = loop / np.max(np.abs(loop)) * 0.89

out = (np.clip(loop, -1, 1) * 32767).astype(np.int16)
with wave.open(sys.argv[1] if len(sys.argv) > 1 else 'bgm.wav', 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(out.tobytes())
print('loop seconds', round(LOOP, 3), 'peak', round(float(np.max(np.abs(loop))), 3),
      'rms dBFS', round(float(20 * np.log10(np.sqrt((loop ** 2).mean()))), 1),
      'nan', bool(np.isnan(loop).any()))
