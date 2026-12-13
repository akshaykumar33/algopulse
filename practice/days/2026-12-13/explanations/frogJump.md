# Frog Jump (LeetCode LC-403)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-403](https://leetcode.com/problems/frog-jump/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `frogJump.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Algorithm
- The first jump must be 1, so `stones[1] === 1` is necessary; moreover, at stone index `i`, the largest reachable jump is at most `i`, so any gap `stones[i] - stones[i - 1] > i` is immediately impossible.
- Store a `Map` from stone coordinate to index and a `Set` `dp[i]` of valid jump lengths that can land on stone `i`.
- Propagate forward from `i = 1` to `n - 2` over steps `k - 1, k, k + 1` (for positive steps), returning `true` immediately upon reaching `stones[n - 1]`.

---

## 3. Complexity

| Dimension | Bound | Rationale |
|---|---|---|
| **Time Complexity** | $O(n^2)$ worst case | At most $i$ distinct jump lengths can reach stone $i$, each branching 3 ways. |
| **Space Complexity** | $O(n^2)$ worst case | Position map of size $n$ and jump sets per stone. |
| **Numeric Range** | $\le 2^{31} + n$ | Addition `pos + step` fits well within JS safe integers. |

---

## 4. Edge Cases
- **`stones = [0, 1]`:** Returns `true` immediately after validating the first jump.
- **Large gaps (`stones[i] <= 2^31 - 1`):** Early gap check `stones[i] - stones[i - 1] > i` rejects unreachable arrays in $O(n)$.
