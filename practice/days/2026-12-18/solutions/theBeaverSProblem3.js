const fs = require('fs');

function solve() {
  const txt = fs.readFileSync(0, 'utf-8').toLowerCase();
  if (!txt.trim()) return;
  const trade = ['торгов', 'рынок', 'рынк', 'товар', 'эконом', 'финанс', 'банк', 'рубл', 'доллар', 'нефт', 'газ', 'бизнес', 'компан', 'акци', 'инвест', 'налог', 'бюджет', 'цен', 'экспорт', 'импорт', 'продаж', 'прибыл', 'бирж', 'ввп', 'trade', 'market', 'bank', 'econom', 'price'];
  const sci = ['наук', 'учен', 'исслед', 'космос', 'планет', 'физик', 'техн', 'компьют', 'программ', 'интернет', 'информац', 'данн', 'систем', 'разраб', 'модел', 'университет', 'лаборатор', 'ген', 'клетк', 'биолог', 'энерг', 'спутник'];
  let s1 = 0, s2 = 0, s3 = 0;
  for (let i = 0; i < trade.length; i++) if (txt.includes(trade[i])) s3++;
  for (let i = 0; i < sci.length; i++) if (txt.includes(sci[i])) s2++;
  if (s3 >= s2 && s3 > 0) console.log(3);
  else if (s2 > s3) console.log(2);
  else console.log(1);
}

solve();
