# Smallest Rotation with Highest Score (LeetCode LC-798)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-798](https://leetcode.com/problems/smallest-rotation-with-highest-score/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms, prefix-sum, difference-array
- **Solution File:** `smallestRotationWithHighestScore.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Score Transition per Element:** Under left rotation by $k$, `nums[i]` moves to index $(i - k + n) \bmod n$ and scores a point iff its index is $\ge \text{nums}[i]$.
2. **Exact Difference Array:** As $k$ increments from $k - 1$ to $k$:
   - `nums[i]` **loses** its point when its new index steps from $\text{nums}[i]$ down to $\text{nums}[i] - 1$, which occurs at $k = (i - \text{nums}[i] + 1 + n) \bmod n$.
   - `nums[i]` **gains** a point when it wraps from index $0$ to $n - 1$, which occurs at $k = (i + 1) \bmod n$.
   - When $\text{nums}[i] = 0$, both indices coincide and cancel (`-1 + 1 = 0`), reflecting that $0$ always scores.
3. **Sweep:** Compute the initial score at $k = 0$ and accumulate `diff[k]` for $k = 1 \dots n - 1$, updating the answer only on strict improvement (`score > best`) to return the smallest optimal $k$.

---

## 3. Algorithmic Complexity

| Dimension | Bound | Rationale |
|---|---|---|
| **Time Complexity** | $O(n)$ | Single pass to populate `diff`, single pass to scan $k = 1 \dots n - 1$. |
| **Space Complexity** | $O(n)$ | `Int32Array(n)` difference array. |
| **Recursion Depth** | $O(1)$ | Fully iterative. |

---

## 4. Edge Cases & Boundary Conditions
- **$n = 1$:** Loop $k = 1 \dots n-1$ is empty; returns `0`.
- **Constant score across all $k$:** Strict `score > best` keeps `ans = 0`.
- **Tie-breaking:** Always returns smallest $k$.
