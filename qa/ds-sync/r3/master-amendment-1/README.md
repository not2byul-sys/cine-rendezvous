# 마스터 계약 수정안 1 — List_1 / List_2 footer 버튼 선택자 (12/10)

- 수정안 작성: ChatGPT(14-A 브랜치 `b1f0967` `qa/ds-sync/evidence/14-a/master-contract-footer-amendment-proposal.json`, 여기 `proposal-b1f0967.json`).
- 검수 · 잠금: Claude 자체 검수(서인님 위임 12/10 00:32 "검수도 너가 진행해"). Figma 읽기 확인: 1341:25571 · 1305:44869의 Action 1 = Button XLarge Rounded **Secondary**, Action 2 = **Primary**, 둘 다 보임 · 높이 54.
- 내용: 두 계약 파일의 Primary 버튼 줄 26개(파일당 13) 대상 선택자를 `… .cine-dialog-footer > .cine-btn` → `… > .cine-btn[data-style="primary"]`로 좁힘, Basic 재사용 Primary 선택자 같게, Secondary 재사용(이전 "미표현") 선택자 `[data-style="secondary"]` 지정. 줄 수 · 보류 수 · 변수 ID 순서 그대로(6,043 · 1,184).
- 적용: `python3 qa/ds-sync/r3/apply-master-amendment.py <원본 r3/prep 마스터 계약 폴더> qa/ds-sync/r3/master-amendment-1/proposal-b1f0967.json <출력 폴더> <원본 교차 인덱스> <출력 교차 인덱스>` — 원본 blob(ddb3cba · 16061bc) 확인 후 정확히 1줄씩만 바꾸고 인덱스 blob을 갱신. 결과 파일(두 계약 · 인덱스 · 교차 인덱스)도 이 폴더에 있음.
- 잠금: `qa/ds-sync/r3/master-contract.lock.json` 인덱스 sha256 `3def0b9f…`(이전 `10b0067e…`는 `previous-master-contract.lock.json`).
- 검사 실행: `--master=<출력 폴더> --dom-index=<출력 교차 인덱스>`.
