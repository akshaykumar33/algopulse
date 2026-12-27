var flipAndInvertImage = function(image) {
  for (let i = 0; i < image.length; i++) {
    const row = image[i];
    let l = 0;
    let r = row.length - 1;
    while (l <= r) {
      const t = row[l] ^ 1;
      row[l] = row[r] ^ 1;
      row[r] = t;
      l++;
      r--;
    }
  }
  return image;
};
