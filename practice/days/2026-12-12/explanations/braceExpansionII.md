# Brace Expansion II (LeetCode LC-1096)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-1096](https://leetcode.com/problems/brace-expansion-ii/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `braceExpansionII.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. Model the grammar via recursive descent: `parseExpr` computes set union across comma-separated `term`s, `parseTerm` computes Cartesian product concatenation across adjacent `factor`s, and `parseFactor` handles `{ expr }` or maximal lowercase letter runs.
2. Storing intermediate sets in `Set<string>` deduplicates repeated words at every level before sorting the final unique list lexicographically.

---

## 3. Algorithmic Complexity

| Dimension | Bound |
|---|:---:|
| **Time Complexity** | $O(L \cdot |S| \log |S|)$ |
| **Space Complexity** | $O(|S| \cdot L)$ |

---

## 4. Edge Cases & Boundary Conditions
- Nested unions with overlapping words such as `{{a,z},a{b,c},{ab,z}}` must be deduplicated.
- Single-letter or multi-letter runs without braces (`ab`, `a{b,c}`).

---

## 5. Idiomatic Implementation
```javascript
// Reference: solutions/braceExpansionII.js
```
