import sys, torch, numpy as np, spandrel
from PIL import Image
torch.set_num_threads(2)
m = spandrel.ModelLoader().load_from_file('/tmp/up/RealESRGAN_x4plus.pth').model.eval()
def up(src, dst, T=192, P=12):
    im = np.asarray(Image.open(src).convert('RGB')).astype(np.float32)/255; H, W, _ = im.shape; out = np.zeros((H*4, W*4, 3), np.float32)
    for y in range(0, H, T):
        for x in range(0, W, T):
            y0, x0 = max(0, y-P), max(0, x-P); y1, x1 = min(H, y+T+P), min(W, x+T+P)
            t = torch.from_numpy(im[y0:y1, x0:x1].transpose(2, 0, 1))[None]
            with torch.no_grad(): r = m(t)[0].clamp(0, 1).numpy().transpose(1, 2, 0)
            oy, ox = (y-y0)*4, (x-x0)*4; h, w = min(T, H-y)*4, min(T, W-x)*4
            out[y*4:y*4+h, x*4:x*4+w] = r[oy:oy+h, ox:ox+w]
    Image.fromarray((out*255+.5).astype(np.uint8)).save(dst); print(dst, out.shape, flush=True)
for a, b in zip(sys.argv[1::2], sys.argv[2::2]): up(a, b)
