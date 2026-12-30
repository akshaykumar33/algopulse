var oddCells = function(m, n, indices) {
  const row = new Uint8Array(m);
  const col = new Uint8Array(n);
  for (let i = 0; i < indices.length; i++) {
    row[indices[i][0]] ^= 1;
    col[indices[i][1]] ^= 1;
  }
  let oddR = 0;
  for (let i = 0; i < m; i++) oddR += row[i];
  let oddC = 0;
  for (let j = 0; j < n; j++) oddC += col[j];
  return oddR * (n - oddC) + (m - oddR) * oddC;
};
