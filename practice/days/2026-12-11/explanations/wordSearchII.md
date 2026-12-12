# Word Search II (LeetCode LC-212)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-212](https://leetcode.com/problems/word-search-ii/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `wordSearchII.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. Insert all `words` into a compact flat-array Trie (`next`, `wordId`, and subtree remaining count `cnt`).
2. Run DFS from every cell of the `m x n` board (`m, n <= 12`), marking visited cells in-place on `grid` (`-1`).
3. Whenever a word is matched, clear `wordId[v] = -1` and decrement `cnt` up the recursion so finished Trie branches (`cnt[v] === 0`) are never revisited.

```mermaid
flowchart TD
    A["Build flat-array Trie with subtree counts"] --> B["For each board cell (r, c)"]
    B --> C{"Trie child exists & cnt > 0?"}
    C -- Yes --> D["Record word if wordId != -1"]
    D --> E["Recurse 4 neighbors while cnt[v] > found"]
    E --> F["Decrement cnt[v] -= found"]
```

---

## 3. Algorithmic Complexity

| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(W \cdot L + M \cdot N \cdot 4 \cdot 3^{L-1})$ | Subtree count pruning collapses redundant paths on dense boards. |
| **Space Complexity** | $O(W \cdot L)$ | Single flat `Int32Array` allocation for Trie transitions. |

---

## 4. Edge Cases & Boundary Conditions
- Max recursion depth is `words[i].length <= 10`, zero stack overflow risk.
- Early exit once `res.length === cnt[0]` (all dictionary words found).
- Board smaller than word length or no matching starting letters returns `[]`.

---

## 5. Idiomatic Implementation
```javascript
// Reference: solutions/wordSearchII.js
```
