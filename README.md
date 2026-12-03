# together-ledger-server

Together Ledger 앱의 데이터 동기화를 담당하는 백엔드 서버입니다.

## 기술 스택

- **Runtime:** Node.js >= 20
- **Framework:** Express
- **Database:** PostgreSQL
- **Auth:** JWT + bcryptjs

## 주요 기능

- 회원 인증 (회원가입 / 로그인)
- 가계부 데이터 동기화
- 식단 앱(meal-plan) 데이터 동기화: `/meal/push`, `/meal/pull`. 계정은 가계부와 같이 쓰고 테이블은 `meal_` 접두어(`meal_menus`, `meal_plans`)로 따로 둔다. 서버 시작 시 `src/mealSchema.js`가 없으면 만든다. 주고받는 모양은 meal-plan 레포의 `docs/sync-api.md`

## 시작하기

```bash
# 의존성 설치
npm install

# 환경변수 설정
cp .env.example .env

# 개발 서버 실행
npm run dev

# 프로덕션 실행
npm start
```

## 환경변수

| 변수명 | 설명 |
|---|---|
| `PORT` | 서버 포트 (기본값: 3000) |
| `JWT_SECRET` | JWT 서명 시크릿 키 |
| `DB_PATH` | 데이터베이스 경로 |
| `MAX_ACCOUNTS_PER_DEVICE` | 디바이스당 최대 계정 수 |
