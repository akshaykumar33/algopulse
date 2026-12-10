# Number of Distinct Roll Sequences (LeetCode LC-2318)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-2318](https://leetcode.com/problems/number-of-distinct-roll-sequences/)
- **Difficulty:** Hard
- **Tags:** algorithms
- **Solution File:** `numberOfDistinctRollSequences.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. The constraints depend only on the previous two rolls $(a, b)$: $\gcd(b, c) = 1$, $c \ne b$, and $c \ne a$ (gap $> 2$ between equal rolls).
2. This yields a tiny 36-state Markov DP (`dp[a * 6 + b]`) precomputed with a $6 \times 6$ coprime adjacency matrix.
3. Since each `dp` state is $< 10^9 + 7$, adding states modulo $10^9 + 7$ stays well within 32-bit signed integer range.

---

## 3. Algorithmic Complexity

| Dimension | Bound | Rationale |
|---|:---:|---|
| **Time Complexity** | $O(216 N)$ | Matches optimal algorithmic bound for constraints. |
| **Space Complexity** | $O(36) = O(1)$ | Preallocated typed buffers / minimal auxiliary state. |
| **Recursion Depth** | $O(1)$ (iterative) | Safe against call-stack overflow under max constraints. |

---

## 4. Edge Cases & Boundary Conditions
- Base case $n = 1$ returns `6` directly.
- Base case $n = 2$ sums all $22$ valid coprime pairs $(a, b)$ with $a \ne b$.
- Adjacent identical $1$s are forbidden by the gap $> 2$ rule even though $\gcd(1, 1) = 1$.

---

## 5. Implementation Reference
- Solution: [`numberOfDistinctRollSequences.js`](../solutions/numberOfDistinctRollSequences.js)
- Tests: [`numberOfDistinctRollSequences.json`](../tests/numberOfDistinctRollSequences.json)
