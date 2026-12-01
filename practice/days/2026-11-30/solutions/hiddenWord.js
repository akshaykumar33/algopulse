const fs = require('fs');

function solve() {
  const input = fs.readFileSync(0, 'utf-8').trim();
  if (!input) return;
  const s = input;

  const firstOcc = new Map();
  let dupChar = '';
  let dupIdx1 = -1;
  let dupIdx2 = -1;

  for (let i = 0; i < s.length; i++) {
    const char = s[i];
    if (firstOcc.has(char)) {
      dupChar = char;
      dupIdx1 = firstOcc.get(char);
      dupIdx2 = i;
      break;
    } else {
      firstOcc.set(char, i);
    }
  }

  const diff = dupIdx2 - dupIdx1;
  const leftLen = diff === 1 ? 0 : Math.floor((diff - 1) / 2);
  const rightLen = diff === 1 ? 0 : Math.ceil((diff - 1) / 2);

  const topRow = new Array(13).fill('');
  const bottomRow = new Array(13).fill('');

  let curSIdx = dupIdx1;
  let curTopCol = leftLen;
  let curBottomCol = leftLen;

  for (let i = 0; i < leftLen; i++) {
    curSIdx = (curSIdx - 1 + 27) % 27;
    if (s[curSIdx] === dupChar) {
      curSIdx = (curSIdx - 1 + 27) % 27;
    }
    topRow[curTopCol - 1 - i] = s[curSIdx];
  }

  topRow[leftLen] = dupChar;

  for (let i = 0; i < rightLen; i++) {
    curSIdx = (curSIdx + 1) % 27;
    if (s[curSIdx] === dupChar) {
      curSIdx = (curSIdx + 1) % 27;
    }
    topRow[leftLen + 1 + i] = s[curSIdx];
  }

  let curSIdxBottom = dupIdx2;
  for (let i = 0; i < 13 - (leftLen + 1 + rightLen); i++) {
    curSIdxBottom = (curSIdxBottom + 1) % 27;
    if (s[curSIdxBottom] === dupChar) {
      curSIdxBottom = (curSIdxBottom + 1) % 27;
    }
    bottomRow[13 - 1 - i] = s[curSIdxBottom];
  }

  const out = [];
  out.push(topRow.join(''));
  out.push(bottomRow.join(''));
  console.log(out.join('\n'));
}

solve();
