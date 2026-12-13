# Find Array Given Subset Sums (LeetCode LC-1982)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-1982](https://leetcode.com/problems/find-array-given-subset-sums/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms, divide-and-conquer, sorting, two-pointers
- **Solution File:** `findArrayGivenSubsetSums.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Smallest Absolute Element:** After sorting `cur` ascending, the gap $d = \text{cur}[1] - \text{cur}[0] \ge 0$ equals $|x|$ for some element $x$ in the remaining unknown array (since $\text{cur}[0]$ is the sum of all negative elements, and $\text{cur}[1]$ either adds the smallest non-negative or removes the negative closest to $0$).
2. **Unique Multiset Split:** Using a two-pointer greedy sweep over the sorted array `cur` (when $d > 0$, or even/odd pairing when $d = 0$), partition `cur` into sorted halves `s0` and `s1` where `s1[i] = s0[i] + d`.
3. **Sign Selection:** If $0 \in s_0$, picking $+d$ leaves valid subset sums $s_0$; otherwise $0 \in s_1$ and picking $-d$ leaves valid subset sums $s_1$. Repeating $n$ times recovers all $n$ elements without re-sorting because `s0` and `s1` preserve sorted order.

---

## 3. Algorithmic Complexity

| Dimension | Bound | Rationale |
|---|---|---|
| **Time Complexity** | $O(n \cdot 2^n)$ | Initial sort is $O(n \cdot 2^n)$; each of the $n$ halving steps takes $O(2^{n-k})$ via two pointers. |
| **Space Complexity** | $O(2^n)$ | Auxiliary arrays `s0`, `s1`, and `used` (`Uint8Array`). |
| **Recursion Depth** | $O(1)$ | Iterative $n$-step reduction. |

---

## 4. Edge Cases & Boundary Conditions
- **All zeros (`[0, 0, 0, 0]`):** $d = 0$ pairs adjacent elements cleanly and recovers `[0, 0]`.
- **Both `s0` and `s1` contain `0`:** Choosing `+d` with `s0` is always valid (proven by subset sign-flipping invariance).
- **Single element ($n = 1$):** Handles positive, negative, or zero element directly.
