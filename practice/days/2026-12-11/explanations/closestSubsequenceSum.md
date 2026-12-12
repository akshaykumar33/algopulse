# Closest Subsequence Sum (LeetCode LC-1755)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-1755](https://leetcode.com/problems/closest-subsequence-sum/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `closestSubsequenceSum.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. With `N <= 40`, pure $O(2^N)$ enumeration is infeasible, so split `nums` into two halves of size `<= 20` (meet-in-the-middle).
2. Generate sorted subset sums for each half in $O(2^{N/2})$ using an iterative two-pointer merge of `cur` and `cur + v` in preallocated `Int32Array` buffers.
3. Scan `left` ascending and `right` descending with two pointers to minimize `|left[l] + right[r] - goal|`.

```mermaid
flowchart TD
    A["Split nums at mid = n >> 1"] --> B["Build sorted subset sums via merge"]
    B --> C["Two pointers: l=0 on left, r=last on right"]
    C --> D["Update min |left[l] + right[r] - goal|"]
    D --> E{"sum < goal?"}
    E -- Yes --> F["l++"]
    E -- No --> G["r--"]
```

---

## 3. Algorithmic Complexity

| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(2^{N/2})$ | Merge-sort construction avoids $O(K \log K)$ post-sort (`<= 2^20` per half). |
| **Space Complexity** | $O(2^{N/2})$ | Preallocated `Int32Array` buffers (max sum `2 * 10^8` fits in 32-bit signed int). |

---

## 4. Edge Cases & Boundary Conditions
- `N = 1`: `left = [0]`, `right = sorted([0, nums[0]])`, handles empty and single-element subsets.
- Exact match (`ans === 0`) exits immediately.
- All negative or all positive values with extreme `goal = +/- 10^9`.

---

## 5. Idiomatic Implementation
```javascript
// Reference: solutions/closestSubsequenceSum.js
```
