# Dr. Agos's Dark Mode (Codeforces 2264D)

- **Link:** https://codeforces.com/problemset/problem/2264/D
- **Rating:** 1900
- **Solution:** `solutions/drAgosSDarkMode.js`
- **Stress test:** `stress/drAgosSDarkMode_stress.js`

## Key idea
2 is -1 mod 3, so a segment is divisible by 3 iff its ones' alternating signs sum to 0 or +-3. f is a closed form in the zero-run lengths a,b,c,d. Small n is solved exhaustively, and large n searches a in [0,3] and b,c within +-6 of (n-3)/3. Checked against exhaustive search up to n=260.

## Complexity
O(1) window search per test
