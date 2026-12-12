# [1473D — Program](https://codeforces.com/problemset/problem/1473/D)

**Platform:** Codeforces | **Rating / Difficulty:** 1700 | **Tags:** data structures, dp, implementation, math

## 1. Intuition & Core Invariant
Each instruction changes $x$ by $\pm 1$, so the set of values visited by any contiguous execution is a contiguous integer interval.
When ignoring instructions $[l, r]$, the remaining program executes prefix $[1, l - 1]$ (visiting `[pMin[l-1], pMax[l-1]]`, ending at `pref[l-1]`) followed by suffix $[r + 1, n]$ shifted by `sh = pref[l-1] - pref[r]` (visiting `[sMin[r] + sh, sMax[r] + sh]`).
Because both intervals contain `pref[l-1]`, their union is always a single contiguous interval `[lo, hi]`, containing `hi - lo + 1` distinct integers.

## 2. Algorithm Walkthrough
1. Precompute `pref[i]`, prefix min/max (`pMin`, `pMax`), and suffix min/max (`sMin`, `sMax`).
2. For each query `(l, r)`:
   - `sh = pref[l - 1] - pref[r]`
   - `lo = min(pMin[l - 1], sMin[r] + sh)`
   - `hi = max(pMax[l - 1], sMax[r] + sh)`
   - Print `hi - lo + 1`.

## 3. Complexity
- **Time Complexity:** $O(n + m)$ per testcase; $O(\sum (n + m))$ total.
- **Space Complexity:** $O(n)$ per testcase.

## 4. Reference Solution
See `solutions/program.js`.
