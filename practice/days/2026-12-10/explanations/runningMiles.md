# [1826D — Running Miles](https://codeforces.com/problemset/problem/1826/D)

**Platform:** Codeforces | **Rating / Difficulty:** 1700 | **Tags:** brute force, dp, greedy

## 1. Intuition & Core Invariant
If an optimal segment $[l, r]$ does not have its endpoints $l$ and $r$ among the top 3 sights in $[l, r]$, shrinking $[l, r]$ to the leftmost and rightmost of those 3 sights preserves the top-3 sum while decreasing $r - l$. Therefore, the optimum is achieved by choosing three indices $i < j < k$ maximizing:
$$(b_i + i) + b_j + (b_k - k)$$

## 2. Algorithm Walkthrough
1. Compute suffix maximums `suf[i] = max_{k >= i} (b[k] - k)`.
2. Iterate over the middle sight $j$ from $1$ to $n - 2$ while maintaining the running prefix maximum `leftBest = max_{i < j} (b[i] + i)`.
3. Update `ans = max(ans, leftBest + b[j] + suf[j + 1])`.

## 3. Complexity & Edge Cases
- **Time Complexity:** $O(n)$ per test case, $O(\sum n)$ overall.
- **Space Complexity:** $O(n)$.
- **Edge Cases:** $n = 3$; `b[k] - k` can be negative when $b_k < k$, so `suf` and `ans` must not be clamped at $0$.

## 4. Reference Solution
See `solutions/runningMiles.js`.
