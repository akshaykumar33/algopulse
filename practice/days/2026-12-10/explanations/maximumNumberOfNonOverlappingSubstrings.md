# Maximum Number of Non-Overlapping Substrings (LeetCode LC-1520)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-1520](https://leetcode.com/problems/maximum-number-of-non-overlapping-substrings/)
- **Difficulty:** Hard
- **Tags:** algorithms
- **Solution File:** `maximumNumberOfNonOverlappingSubstrings.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. A valid substring must contain all occurrences of every character appearing inside it, so for each character $c$ its minimal interval must start at $\text{first}[c]$ and expand to cover $\text{last}[x]$ for every character $x$ inside.
2. If expanding from $\text{first}[c]$ encounters a character $x$ with $\text{first}[x] < \text{first}[c]$, then $\text{first}[c]$ cannot be the left endpoint of any minimal valid substring (any valid interval containing $c$ must start at $\le \text{first}[x]$).
3. The resulting $\le 26$ valid intervals form a laminar (nested or disjoint) family, so greedy activity selection sorted by right endpoint ascending (tie-broken by shorter length) simultaneously maximizes count and minimizes total length.

---

## 3. Algorithmic Complexity

| Dimension | Bound | Rationale |
|---|:---:|---|
| **Time Complexity** | $O(26N)$ | Matches optimal algorithmic bound for constraints. |
| **Space Complexity** | $O(26)$ | Preallocated typed buffers / minimal auxiliary state. |
| **Recursion Depth** | $O(1)$ (iterative) | Safe against call-stack overflow under max constraints. |

---

## 4. Edge Cases & Boundary Conditions
- Single-character string (`"a"` -> `["a"]`).
- String with all occurrences interleaved (`"abab"` -> `["abab"]`).
- Nested valid intervals where the outer interval shares a right endpoint with an inner one (`"abbaccd"`).

---

## 5. Implementation Reference
- Solution: [`maximumNumberOfNonOverlappingSubstrings.js`](../solutions/maximumNumberOfNonOverlappingSubstrings.js)
- Tests: [`maximumNumberOfNonOverlappingSubstrings.json`](../tests/maximumNumberOfNonOverlappingSubstrings.json)
