"""12/24 20:26 서인님: 노션 간식 테이블에 있는 새 카페 그림 → 메뉴 그림(models/snacks/*.webp). 원본(흰 배경 1024) 폴더를 인수로 받음: python3 box/build_snack_icons.py <폴더>
바깥 흰 배경만 지우고 물건에 꼭 맞게 잘라 긴 변 512."""
import sys, os, numpy as np
from PIL import Image
from scipy import ndimage as nd
MAP = {'espresso': 'cafe-01-espresso', 'creme': 'cafe-02-cafe-au-lait', 'croi': 'cafe-04-croissant', 'eclair': 'cafe-05-eclair', 'cake': 'cafe-06-strawberry-cake', 'tea_black': 'cafe-07-black-tea', 'tea_mint': 'cafe-08-mint-tea',
  'pain_choc': 'cafe-11-pain-chocolat', 'apple_pie': 'cafe-12-apple-pie', 'jus_orange': 'cafe-25-orange-juice', 'iced_coffee': 'cafe-16-iced-coffee-v2', 'iced_latte': 'cafe-17-iced-latte-v2', 'soda_mint': 'cafe-19-mint-soda-v2', 'milk_tea': 'cafe-24-milk-tea',
  'vienna': 'cafe-15-vienna-coffee', 'tea_chamomile': 'cafe-18-chamomile-tea', 'soda_peach': 'cafe-20-peach-soda-v2', 'tarte_citron': 'cafe-13-lemon-tart', 'almond_cake': 'cafe-almond-jam-cake-slice'}
KIND = lambda k: 'cup' if k in ('espresso', 'creme', 'tea_black', 'tea_mint', 'milk_tea', 'vienna', 'tea_chamomile') else ''
for k, f in MAP.items():
  a = np.asarray(Image.open(os.path.join(sys.argv[1], f + '.png')).convert('RGB')).astype('f4'); m = a.min(2)
  lab, n = nd.label(m >= 250); edge = np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]])); bg = np.isin(lab, edge[edge > 0])
  if 'cup' in KIND(k): sz = nd.sum(m >= 250, lab, range(1, n + 1)); bg |= np.isin(lab, [i + 1 for i, v in enumerate(sz) if v > 700 and i + 1 not in edge])  # 손잡이 구멍
  near = nd.binary_dilation(bg, iterations=3) & ~bg; al = np.where(bg, 0., 1.); al[near] = np.clip((253 - m[near]) / 26, 0, 1)
  L, q = nd.label(al > .08); S = nd.sum(al > .08, L, range(1, q + 1)); al[np.isin(L, [i + 1 for i, v in enumerate(S) if v < 400])] = 0  # 흩어진 점
  rgb = np.where((al > 0)[..., None], (a - 255 * (1 - al[..., None])) / np.maximum(al[..., None], .05), 255).clip(0, 255)
  im = Image.fromarray(np.dstack([rgb, al * 255]).astype('u1')); im = im.crop(Image.fromarray((al > .08).astype('u1') * 255).getbbox()); im.thumbnail((512, 512), Image.LANCZOS); im.save(f'box/models/snacks/{k}.webp', quality=88, method=6); print(k, im.size)
