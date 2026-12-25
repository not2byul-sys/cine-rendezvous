"""관리자 페이지에서 받은 cine-media-*.zip 을 게임에 적용: python3 -I box/apply_media.py <zip>
목록(media_slots.json)에 있는 자리 · 정해진 확장자 · 크기만 받아 media_custom/ 에 넣고 media_map.json 을 고침"""
import sys, json, zipfile, hashlib, pathlib
B = pathlib.Path(__file__).resolve().parent; S = json.loads((B / 'media_slots.json').read_text()); M = json.loads((B / 'media_map.json').read_text())
OK = {'image': ({i['id']: 2 for i in S['images']}, {'webp', 'jpg'}), 'sound': ({i['id']: i['mb'] for g in S['sounds'] for i in g['items']}, {'mp3', 'm4a', 'wav'})}
HEAD = {'webp': lambda b: b[:4] == b'RIFF' and b[8:12] == b'WEBP', 'jpg': lambda b: b[:3] == b'\xff\xd8\xff', 'wav': lambda b: b[:4] == b'RIFF' and b[8:12] == b'WAVE', 'm4a': lambda b: b[4:8] == b'ftyp', 'mp3': lambda b: b[:3] == b'ID3' or b[0] == 0xff and b[1] & 0xe0 == 0xe0}
with zipfile.ZipFile(sys.argv[1]) as z:
    for q in json.loads(z.read('manifest.json'))['items']:
        ids, ext = OK[q['kind']]; e = q['file'].rsplit('.', 1)[-1]; assert q['id'] in ids and e in ext and q['file'] == f"{q['kind']}/{q['id']}.{e}", q
        assert z.getinfo(q['file']).file_size <= ids[q['id']] * 1048576 * 1.01, ('너무 큼', q); d = z.read(q['file']); assert HEAD[e](d), ('형식이 다름', q)
        n = f"media_custom/{q['id']}-{hashlib.sha1(d).hexdigest()[:8]}.{e}"; (B / 'media_custom').mkdir(exist_ok=True); old = M[q['kind'] + 's'].get(q['id'])
        if old and old != n: (B / old).unlink(missing_ok=True)
        (B / n).write_bytes(d); M[q['kind'] + 's'][q['id']] = n; print('적용', q['kind'], q['id'], len(d) // 1024, 'KB')
(B / 'media_map.json').write_text(json.dumps(M, ensure_ascii=False, indent=1) + '\n')
