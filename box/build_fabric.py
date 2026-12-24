"""12/24 23:28 서인님 「원단 4종 + 전통 무늬」: 이어 붙는 원단 결 그림(회색 = 0.5 가 원래 색, 밝으면 솟은 곳). 옷 색 위에 곱해서 씀(box/rig.js).
   코듀로이 · 가죽 · 니트 · 데님 · 헤링본 · 하운드투스 · 타탄 · 트윌. python3 box/build_fabric.py → models/tex/fabric_*.webp"""
import numpy as np, os
from PIL import Image
N = 256; y, x = np.mgrid[0:N, 0:N] / N; T = 2 * np.pi; R = np.random.default_rng(7); out = os.path.join(os.path.dirname(__file__), 'models/tex')
def blur(a, sx, sy=None):  # 이어 붙는(주기) 흐림
    sy = sx if sy is None else sy; f = np.fft.fftfreq(N) * N; g = np.exp(-2 * np.pi ** 2 * ((f[None, :] * sx / N) ** 2 + (f[:, None] * sy / N) ** 2)); return np.fft.ifft2(np.fft.fft2(a) * g).real
def noise(sx, sy=None): a = blur(R.standard_normal((N, N)), sx, sy); return a / a.std()
def save(n, h, k=1.): h = (h - h.mean()) * k + .5; Image.fromarray((np.clip(h, 0, 1) * 255).astype('uint8')).save(f'{out}/fabric_{n}.webp', quality=88, method=6)
# 코듀로이: 둥근 골 10줄 + 잔털
c = np.abs(np.cos(np.pi * 10 * (x + .004 * noise(10)))) ; save('cord', .36 * np.sqrt(c) + .10 * c * noise(.8, 3) * .4 + .02 * noise(.7))
# 가죽: 불규칙한 알갱이(보로노이 경계) + 큰 주름
P = R.random((420, 2)); d1 = np.full((N, N), 9.); d2 = d1.copy()
for px, py in P:
    dx = np.abs(x - px); dy = np.abs(y - py); d = np.hypot(np.minimum(dx, 1 - dx), np.minimum(dy, 1 - dy)); m = d < d1; d2 = np.where(m, d1, np.minimum(d2, d)); d1 = np.where(m, d, d1)
g = np.clip((d2 - d1) * 60, 0, 1); save('leather', blur(.20 * g, .8) + .025 * noise(6) + .012 * noise(1))
# 니트: V 자 코
K = 9; u = (x * K) % 1; s = np.abs(u - .5) * 2; v = (y * K * 1.25 // 1, 0)[0]; ph = (y * 11 - s * .75) % 1; st = np.sin(np.pi * ph) ** .7 * np.sin(np.pi * np.clip((s * .92 + .04), 0, 1)) ** .5; save('knit', .42 * st + .03 * noise(.8) + .02 * noise(5))
# 데님: 비스듬한 능직 + 굵기가 고르지 않은 세로 실
tw = ((x * 32 + y * 32) % 1); save('denim', .20 * (tw > .42) * (.8 + .2 * noise(.6, 2)) + .045 * noise(.7, 14) + .02 * noise(9), 1.05)
# 트윌: 잔잔한 양복지
save('twill', .10 * np.sin(T * (x * 28 + y * 28)) + .03 * noise(.7, 3) + .02 * noise(1))
# 헤링본
z = (x * 8) % 2; up = z < 1; ph = np.where(up, y * 16 + x * 16, y * 16 - x * 16) % 1; save('herring', .26 * blur((ph > .5).astype(float), .5) - .08 * ((x * 8) % 1 < .06) + .03 * noise(.8))
# 하운드투스(8×8 능직 규칙: 날실 · 씨실이 4올씩 밝고 어두움)
n = 32; i, j = (y * n).astype(int), (x * n).astype(int); warp = (j // 4) % 2; weft = (i // 4) % 2; over = ((i + j) % 4) < 2; hd = np.where(over, warp, weft).astype(float); save('hound', .56 * blur(hd, .45) + .03 * noise(.7))
# 타탄: 넓은 띠 2겹 + 가는 줄, 2/2 능직
def band(t): t = t % 1; return .55 * ((t > .08) & (t < .36)) + .55 * ((t > .5) & (t < .64)) + 0. - .9 * (np.abs(t - .82) < .012) - .5 * (np.abs(t - .22) < .01)
i, j = (y * 64).astype(int), (x * 64).astype(int); over = ((i + j) % 4) < 2; save('tartan', -.42 * blur(np.where(over, band(x), band(y)), .4) + .02 * noise(.7))
