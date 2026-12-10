# Concatenated Words (LeetCode LC-472)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-472](https://leetcode.com/problems/concatenated-words/)
- **Difficulty:** Hard
- **Tags:** algorithms
- **Solution File:** `concatenatedWords.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. Sort word indices by length ascending so that every valid constituent word of $w$ has already been processed before $w$.
2. Run word-break DP on $w$ directly over a flat `Int32Array` Trie (`next`) of primitive non-concatenated words, avoiding substring allocations.
3. Only non-concatenated words are inserted into the Trie; any concatenated word is already expressible using its shorter primitive components.

---

## 3. Algorithmic Complexity

| Dimension | Bound | Rationale |
|---|:---:|---|
| **Time Complexity** | $O(N \log N + \sum L_i^2)$ | Matches optimal algorithmic bound for constraints. |
| **Space Complexity** | $O(26 \sum L_i)$ | Preallocated typed buffers / minimal auxiliary state. |
| **Recursion Depth** | $O(1)$ (iterative) | Safe against call-stack overflow under max constraints. |

---

## 4. Edge Cases & Boundary Conditions
- Empty-like single-word dictionary or no concatenated words.
- Repeated copies of the same shorter word (`"catcatcat"`).
- Original input order preserved via `isConcat` marker array.

---

## 5. Implementation Reference
- Solution: [`concatenatedWords.js`](../solutions/concatenatedWords.js)
- Tests: [`concatenatedWords.json`](../tests/concatenatedWords.json)
