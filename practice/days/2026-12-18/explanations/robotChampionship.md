# Robot Championship (Codeforces 2273B)

- **Link:** https://codeforces.com/problemset/problem/2273/B
- **Rating:** 1900
- **Solution:** `solutions/robotChampionship.js`
- **Stress test:** `stress/robotChampionship_stress.js`

## Key idea
Each move changes the diagonal by +1 or -2, so its residue mod 3 shifts by exactly +1 every second. Sweeping the laser downward 2 per step keeps a robot below the laser in the same class at gap +0 or +3, so it can never jump past. Three sweeps from the top, one per residue class, fit in 3n shots.

## Complexity
O(n)
