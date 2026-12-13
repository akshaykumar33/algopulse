# Count Vowels Permutation (LeetCode LC-1220)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-1220](https://leetcode.com/problems/count-vowels-permutation/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms, dp
- **Solution File:** `countVowelsPermutation.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Rolling-State DP:** Maintain counts `(a, e, i, o, u)` of valid strings of current length ending in each vowel (`1` each at length `1`).
2. **Predecessor Transitions:**
   - `'a'` can follow `'e'`, `'i'`, `'u'` $\implies na = (e + i + u) \bmod M$
   - `'e'` can follow `'a'`, `'i'` $\implies ne = (a + i) \bmod M$
   - `'i'` can follow `'e'`, `'o'` $\implies ni = (e + o) \bmod M$
   - `'o'` can follow `'i'` $\implies no = i$
   - `'u'` can follow `'i'`, `'o'` $\implies nu = (i + o) \bmod M$
3. **Final Answer:** Sum $(a + e + i + o + u) \bmod (10^9 + 7)$.

---

## 3. Algorithmic Complexity

| Dimension | Bound | Rationale |
|---|---|---|
| **Time Complexity** | $O(n)$ | $n - 1$ constant-time transitions ($n \le 2 \cdot 10^4$). |
| **Space Complexity** | $O(1)$ | Five scalar accumulators. |
| **Recursion Depth** | $O(1)$ | Fully iterative. |

---

## 4. Edge Cases & Boundary Conditions
- **$n = 1$:** Loop executes 0 times; returns `5`.
- **Intermediate sum overflow:** At most $5 \cdot 10^9$, well within JS safe integers ($9 \cdot 10^{15}$).
