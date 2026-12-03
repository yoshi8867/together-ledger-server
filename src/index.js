require('dotenv').config();

const express = require('express');
const app = express();

app.use(express.json());

app.use('/auth', require('./routes/auth'));
app.use('/sync', require('./routes/sync'));
app.use('/meal', require('./routes/meal')); // meal-plan(식단) 앱. 테이블은 meal_ 접두어

app.get('/health', (_, res) => res.json({ status: 'ok' }));

const PORT = process.env.PORT || 3000;
// meal_ 테이블 준비가 실패해도 ledger 쪽(/auth, /sync)은 그대로 뜨게 한다
require('./mealSchema').ensureMealSchema()
  .catch(e => console.error('meal_ 테이블 준비 실패:', e))
  .finally(() => {
    app.listen(PORT, () => {
      console.log(`Together Ledger 서버 실행 중: http://localhost:${PORT}`);
    });
  });
