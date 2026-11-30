const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const n = parseInt(tokens[ptr++], 10);
const k = parseInt(tokens[ptr++], 10);

const aliceOnly = [];
const bobOnly = [];
const both = [];

for (let i = 0; i < n; i++) {
  const t = parseInt(tokens[ptr++], 10);
  const a = parseInt(tokens[ptr++], 10);
  const b = parseInt(tokens[ptr++], 10);

  if (a === 1 && b === 1) {
    both.push(t);
  } else if (a === 1) {
    aliceOnly.push(t);
  } else if (b === 1) {
    bobOnly.push(t);
  }
}

aliceOnly.sort((a, b) => a - b);
bobOnly.sort((a, b) => a - b);
both.sort((a, b) => a - b);

const combined = [];
let i = 0;
let j = 0;

while (i < aliceOnly.length && j < bobOnly.length) {
  combined.push(aliceOnly[i] + bobOnly[j]);
  i++;
  j++;
}

combined.sort((a, b) => a - b);

const allBooks = [];
let ptrBoth = 0;
let ptrCombined = 0;

while (ptrBoth < both.length && ptrCombined < combined.length) {
  if (both[ptrBoth] < combined[ptrCombined]) {
    allBooks.push(both[ptrBoth]);
    ptrBoth++;
  } else {
    allBooks.push(combined[ptrCombined]);
    ptrCombined++;
  }
}

while (ptrBoth < both.length) {
  allBooks.push(both[ptrBoth]);
  ptrBoth++;
}

while (ptrCombined < combined.length) {
  allBooks.push(combined[ptrCombined]);
  ptrCombined++;
}

if (allBooks.length < k) {
  console.log(-1);
} else {
  let totalTime = 0;
  for (let l = 0; l < k; l++) {
    totalTime += allBooks[l];
  }
  console.log(totalTime);
}
