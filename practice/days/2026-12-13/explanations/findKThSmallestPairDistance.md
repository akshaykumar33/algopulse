# Find K-th Smallest Pair Distance (LeetCode LC-719)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-719](https://leetcode.com/problems/find-k-th-smallest-pair-distance/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms, binary-search, two-pointers, sorting
- **Solution File:** `findKThSmallestPairDistance.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Binary Search on Distance:** Sort `nums` ascending with explicit numeric comparator `(a, b) => a - b`. The number of pairs $(i < j)$ with `nums[j] - nums[i] <= mid` is monotonically non-decreasing in `mid` over $[0, \text{nums}[n-1] - \text{nums}[0]]$.
2. **Sliding Window Counting ($O(n)$):** For each `right`, advance `left` until `nums[right] - nums[left] <= mid`, adding `right - left` valid pairs.
3. **Lower Bound:** Find the smallest `mid` whose pair count is $\ge k$.

---

## 3. Algorithmic Complexity

| Dimension | Bound | Rationale |
|---|---|---|
| **Time Complexity** | $O(n \log n + n \log W)$ | Sorting plus $\log_2(10^6) \approx 20$ linear two-pointer passes. |
| **Space Complexity** | $O(\log n)$ | In-place sort stack overhead. |
| **Recursion Depth** | $O(1)$ | Fully iterative binary search and sliding window. |

---

## 4. Edge Cases & Boundary Conditions
- **All identical elements:** `hi = 0`, returns `0` immediately.
- **Duplicate distances / $k = n(n - 1)/2$:** Upper bound `nums[n - 1] - nums[0]` always achieves `cnt === n*(n-1)/2 >= k`.
- **Comparator discipline:** Explicit `(a, b) => a - b` avoids lexicographic sorting bugs.
