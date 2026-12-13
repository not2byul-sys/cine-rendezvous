-- 칸반 98(#9 7670595027 확정): 방문객 번호 전용 D1. preview / production 은 서로 다른 데이터베이스(바인딩 이름은 둘 다 VISITOR_DB).
-- 번호(no)는 1~999999, 행 삭제 · 번호 재사용 금지. uid 하나에 번호 하나(UNIQUE).
CREATE TABLE IF NOT EXISTS visitor (
  no        INTEGER PRIMARY KEY CHECK (no BETWEEN 1 AND 999999),
  uid       TEXT    NOT NULL UNIQUE,
  issued_at INTEGER NOT NULL
);
