# Target Infection (Codeforces 2271D)

- **Link:** https://codeforces.com/problemset/problem/2271/D
- **Rating:** 1700
- **Solution:** `solutions/targetInfection.js`
- **Stress test:** `stress/targetInfection_stress.js`

## Key idea
f(s+1)-f(s) is in {-1,0,1}, so every value between 0 (far right) and max f is reached. The maximum is attained at a window starting at some l_i or ending at some r_i. Binary search for a crossing point between the argmax and r_n+1, keeping f(lo)>=k>f(hi).

## Complexity
O(n log n)
