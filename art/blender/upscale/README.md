# 참고 이미지 4배 업스케일 (12/20)

- `up.py` — Real-ESRGAN x4plus(무료 공개 모델)를 CPU로 돌려 참고 이미지를 4배로 키움. `python3 up.py 원본.png 결과.png ...`
- 모델 파일은 저장소에 넣지 않음(67 MB): https://github.com/xinntao/Real-ESRGAN/releases/download/v0.1.0/RealESRGAN_x4plus.pth → `/tmp/up/`
- 필요: `pip install torch spandrel`. 2코어 CPU에서 이미지 3장에 약 10분.
- 매점(`buvette.py`) · 살롱 문(`salon_door.py`)은 업스케일 결과(`/tmp/up/*_x4.png`)를 읽고, 자르는 좌표는 원본 픽셀 기준 그대로.
