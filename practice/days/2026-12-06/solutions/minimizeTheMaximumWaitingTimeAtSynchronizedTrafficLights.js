var minPenalty = function(period, lights, arrivalTime) {
  let gMax = 0;
  for (let i = 0; i < lights.length; i++) {
    if (lights[i] > gMax) gMax = lights[i];
  }
  let ans = 0;
  for (let i = 0; i < arrivalTime.length; i++) {
    const r = arrivalTime[i] % period;
    if (r >= gMax) {
      const wait = period - r;
      if (wait > ans) ans = wait;
    }
  }
  return ans;
};
