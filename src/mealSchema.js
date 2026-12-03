const pool = require('./db');

// meal-plan(식단) 앱 전용 테이블. ledger 테이블과 한 DB를 쓰므로 전부 meal_ 접두어.
// updated_at = 기기에서 고친 시각(충돌 판정용), changed_at = 서버가 받은 시각(pull 커서용)
const STATEMENTS = [
  `CREATE TABLE IF NOT EXISTS meal_menus (
     id TEXT PRIMARY KEY,
     sync_id TEXT NOT NULL,
     name TEXT NOT NULL,
     is_out INTEGER NOT NULL DEFAULT 0,
     updated_at BIGINT NOT NULL,
     changed_at BIGINT NOT NULL,
     is_deleted INTEGER NOT NULL DEFAULT 0
   )`,
  `CREATE TABLE IF NOT EXISTS meal_plans (
     id TEXT PRIMARY KEY,
     sync_id TEXT NOT NULL,
     menu_server_id TEXT NOT NULL,
     date TEXT NOT NULL,
     slot TEXT NOT NULL,
     ord INTEGER NOT NULL DEFAULT 0,
     memo TEXT,
     is_out INTEGER NOT NULL DEFAULT 0,
     updated_at BIGINT NOT NULL,
     changed_at BIGINT NOT NULL,
     is_deleted INTEGER NOT NULL DEFAULT 0
   )`,
  'CREATE INDEX IF NOT EXISTS meal_menus_pull ON meal_menus (sync_id, changed_at)',
  'CREATE INDEX IF NOT EXISTS meal_plans_pull ON meal_plans (sync_id, changed_at)',
];

async function ensureMealSchema() {
  for (const sql of STATEMENTS) await pool.query(sql);
}

module.exports = { ensureMealSchema };
