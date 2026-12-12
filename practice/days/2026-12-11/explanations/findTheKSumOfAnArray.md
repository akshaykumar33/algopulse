# Find the K-Sum of an Array (LeetCode LC-2386)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-2386](https://leetcode.com/problems/find-the-k-sum-of-an-array/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `findTheKSumOfAnArray.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. The maximum subsequence sum `maxSum` is the sum of all non-negative elements.
2. Every subsequence sum equals `maxSum - S`, where `S` is a subset sum of `[|nums[0]|, ..., |nums[n-1]|]`. Thus the `k`-th largest sum is `maxSum - (k-th smallest subset sum of absNums)`.
3. After sorting `absNums` ascending, generate the smallest `k` subset sums in non-decreasing order using a min-heap branching on `(extend with i+1)` and `(replace i with i+1)`.

```mermaid
flowchart TD
    A["maxSum = sum of positives; sort absNums"] --> B["If k == 1 return maxSum"]
    B --> C["Min-heap seeded with (absNums[0], 0)"]
    C --> D["Pop smallest (s, i) for k-1 steps"]
    D --> E["Push (s + abs[i+1], i+1) and (s - abs[i] + abs[i+1], i+1)"]
    E --> F["Return maxSum - s_k"]
```

---

## 3. Algorithmic Complexity

| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(N \log N + K \log K)$ | Sort `N <= 10^5` elements plus `K <= 2000` heap operations. |
| **Space Complexity** | $O(N + K)$ | `Float64Array` for `absNums` and parallel heap arrays. |

---

## 4. Edge Cases & Boundary Conditions
- `k = 1` returns `maxSum` (empty subset subtraction `0`).
- All negative numbers: `maxSum = 0` (empty subsequence), subsequent sums become negative.
- `maxSum <= 10^14 < 2^53`, exact in `Number` / `Float64Array`.

---

## 5. Idiomatic Implementation
```javascript
// Reference: solutions/findTheKSumOfAnArray.js
```
