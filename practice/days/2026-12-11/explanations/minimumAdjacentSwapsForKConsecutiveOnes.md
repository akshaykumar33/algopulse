# Minimum Adjacent Swaps for K Consecutive Ones (LeetCode LC-1703)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-1703](https://leetcode.com/problems/minimum-adjacent-swaps-for-k-consecutive-ones/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `minimumAdjacentSwapsForKConsecutiveOnes.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. Let `pos[0..m-1]` be the indices of `1`s. Gathering `k` ones `[l..r]` into contiguous positions `[x..x+k-1]` costs $\sum_{j=0}^{k-1} |(pos[l+j] - (l+j)) - (x - l)|$.
2. Transforming `q[t] = pos[t] - t` reduces the problem to finding the minimum $L_1$ distance to a single point `c = x - l` in every window of size `k` of the non-decreasing array `q`.
3. The optimal `c` is the window median `q[l + (k >> 1)]`, whose cost is computed in $O(1)$ per window using prefix sums of `q`.

```mermaid
flowchart TD
    A["Build q[t] = pos[t] - t and prefix sums pref"] --> B["Slide window [l, l+k-1]"]
    B --> C["mid = l + (k >> 1)"]
    C --> D["cost = leftCnt*q[mid] - leftSum + rightSum - rightCnt*q[mid]"]
    D --> E["Return min cost"]
```

---

## 3. Algorithmic Complexity

| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(N)$ | Single pass to extract `q`, build `pref`, and slide the `k`-window. |
| **Space Complexity** | $O(N)$ | `q` and `Float64Array` prefix sum array (`pref <= 10^10 < 2^53`). |

---

## 4. Edge Cases & Boundary Conditions
- `k = 1` immediately returns `0`.
- `k = sum(nums)` evaluates a single window across all ones.
- The median placement `x = l + q[mid]` is guaranteed within `[0, nums.length - k]`.

---

## 5. Idiomatic Implementation
```javascript
// Reference: solutions/minimumAdjacentSwapsForKConsecutiveOnes.js
```
