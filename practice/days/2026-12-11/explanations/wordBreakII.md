# Word Break II (LeetCode LC-140)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-140](https://leetcode.com/problems/word-break-ii/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `wordBreakII.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. Convert `wordDict` to a `Set` and track `maxLen` to bound substring checks at each position `i`.
2. Memoized DFS `dfs(i)` computes all valid space-separated segmentations of `s[i..n-1]`, caching empty lists for dead-end indices.
3. Since `s.length <= 20`, recursion depth is at most `20` and shared suffix segmentations are never recomputed.

```mermaid
flowchart TD
    A["Set(wordDict), maxLen"] --> B["dfs(i): check memo[i]"]
    B --> C["For j = i+1 .. min(n, i+maxLen)"]
    C --> D{"s[i..j) in dict?"}
    D -- Yes --> E["Combine w with dfs(j) results"]
    E --> F["Cache and return memo[i]"]
```

---

## 3. Algorithmic Complexity

| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(N^2 + \text{output})$ | Memoization prevents repeated failure exploration; `N <= 20`. |
| **Space Complexity** | $O(N + \text{output})$ | Memo table of size `N + 1` storing suffix segmentations. |

---

## 4. Edge Cases & Boundary Conditions
- Unsatisfiable string (e.g. `"catsandog"`) returns `[]` cleanly.
- Dictionary words longer than `s.length` are ignored by `min(n, i + maxLen)`.
- Single-character strings matching or missing dictionary.

---

## 5. Idiomatic Implementation
```javascript
// Reference: solutions/wordBreakII.js
```
