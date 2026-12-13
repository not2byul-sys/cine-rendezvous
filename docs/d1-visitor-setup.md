# 칸반 98 · 방문객 번호 D1 — preview 연결 안내 (서인님 작업)

비용: Cloudflare 무료 플랜 그대로(D1 무료 한도 안). 운영 데이터베이스 · 운영 설정은 건드리지 않습니다.

## 1. preview 용 D1 만들기
1. Cloudflare 대시보드 → **Storage & Databases → D1 SQL Database** → **Create**
2. 이름: `cine-visitor-preview` (위치 기본값) → Create

## 2. 표 만들기(한 번만)
1. 방금 만든 `cine-visitor-preview` → **Console** 탭
2. 아래 SQL 을 그대로 붙여 넣고 **Execute**

```sql
CREATE TABLE IF NOT EXISTS visitor (
  no        INTEGER PRIMARY KEY CHECK (no BETWEEN 1 AND 999999),
  uid       TEXT    NOT NULL UNIQUE,
  issued_at INTEGER NOT NULL
);
```
(같은 내용: `migrations/d1/0001_visitor.sql`)

## 3. Pages 에 연결(preview 만)
1. **Workers & Pages → cine-rendezvous → Settings → Bindings**
2. 환경 선택에서 **Preview** 를 고른 뒤 **Add → D1 database**
3. Variable name: `VISITOR_DB` · D1 database: `cine-visitor-preview` → Save
4. **Production 에는 추가하지 않습니다**(운영은 별도 승인 후 `cine-visitor-prod` 로).

연결 후 Claude 가 preview 브랜치를 다시 배포해 `/api/visit` 실제 동시성 · 응답 시간을 확인합니다.

## 되돌리기
Settings → Bindings(Preview) 에서 `VISITOR_DB` 삭제 → 코드가 503(storage_unbound)을 돌려주고, 화면은 번호를 비워 둔 채 정상 진행합니다. 데이터베이스는 지우지 않습니다(테스트 데이터 보존).
