# Count Unique Characters of All Substrings of a Given String (LeetCode LC-828)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-828](https://leetcode.com/problems/count-unique-characters-of-all-substrings-of-a-given-string/)
- **Difficulty:** Hard
- **Tags:** algorithms
- **Solution File:** `countUniqueCharactersOfAllSubstringsOfAGivenString.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. Invert the sum by counting how many substrings contain index $i$ as a unique occurrence of character $s[i]$.
2. Index $i$ contributes $1$ to substring $s[l..r]$ iff $\text{prev}[i] < l \le i \le r < \text{next}[i]$, yielding $(i - \text{prev}[i]) \cdot (\text{next}[i] - i)$ substrings.
3. Tracking only the last two indices (`last1`, `last2`) of each of the 26 uppercase letters computes all contributions in a single linear pass.

---

## 3. Algorithmic Complexity

| Dimension | Bound | Rationale |
|---|:---:|---|
| **Time Complexity** | $O(N)$ | Matches optimal algorithmic bound for constraints. |
| **Space Complexity** | $O(26) = O(1)$ | Preallocated typed buffers / minimal auxiliary state. |
| **Recursion Depth** | $O(1)$ (iterative) | Safe against call-stack overflow under max constraints. |

---

## 4. Edge Cases & Boundary Conditions
- Single-character string (`"A"` -> `1`).
- All identical characters (`"AAAA"` -> `4`, only length-1 substrings contribute).
- All distinct characters (`"ABC"` -> `10`).

---

## 5. Implementation Reference
- Solution: [`countUniqueCharactersOfAllSubstringsOfAGivenString.js`](../solutions/countUniqueCharactersOfAllSubstringsOfAGivenString.js)
- Tests: [`countUniqueCharactersOfAllSubstringsOfAGivenString.json`](../tests/countUniqueCharactersOfAllSubstringsOfAGivenString.json)
