# [1249E — By Elevator or Stairs?](https://codeforces.com/problemset/problem/1249/E)

**Platform:** Codeforces | **Rating / Difficulty:** 1700 | **Tags:** dp, shortest paths

## 1. Intuition & Core Invariant
Since all edge weights $a_i, b_i$ and elevator overhead $c$ are positive, moving backward to a lower floor can never decrease total travel time to a higher floor.
We maintain two DP states at each floor $i$:
- `d0`: minimum time to reach floor $i$ ending outside the elevator (no active elevator ride).
- `d1`: minimum time to reach floor $i$ currently inside the elevator (so continuing to $i + 1$ via elevator avoids paying $c$ again).

## 2. Algorithm Walkthrough
1. Initialize `d0 = 0`, `d1 = c`, and `res[0] = 0`.
2. For each floor step $i = 0..n-2$:
   - `nd0 = min(d0, d1) + a[i]` (exiting the elevator costs 0).
   - `nd1 = min(d0 + c, d1) + b[i]` (enter elevator by paying $c$, or stay inside).
   - Update `d0, d1` and record `res[i + 1] = min(d0, d1)`.

## 3. Complexity
- **Time Complexity:** $O(n)$.
- **Space Complexity:** $O(n)$ for input/output arrays ($O(1)$ DP state).

## 4. Reference Solution
See `solutions/byElevatorOrStairs.js`.
