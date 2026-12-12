# Stamping The Sequence (LeetCode LC-936)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-936](https://leetcode.com/problems/stamping-the-sequence/)
- **Difficulty:** Hard
- **Tags:** Greedy, Topological BFS, String
- **Solution File:** `stampingTheSequence.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Reverse Un-Stamping:** The last stamp applied must match `target` completely on its window. Once un-stamped, its characters become wildcards `'?'`, which match anything in earlier stamps.
2. **Topological Queue (Kahn's Algorithm):** For each window $i \in [0, N - M]$, track `diff[i]` (count of non-matching positions) and `need[p]` (windows blocked by position $p$). Enqueue any window with `diff[i] === 0`. Popping window $i$ marks all its characters as wildcards `'?'`, decrementing `diff` of overlapping windows.
3. **Move Bound:** Each window enters the queue at most once, producing $\le N - M + 1 \le N$ moves (far below the $10N$ limit). Reversing the order gives the forward stamping sequence.

```mermaid
flowchart TD
    A[Compute diff i and need p for all windows] --> B[Enqueue windows with diff == 0]
    B --> C[Pop window i, append to res]
    C --> D[Mark positions i..i+m-1 done and decrement overlapping diff]
    D --> E[Enqueue newly zeroed windows]
    E --> F{doneCount == N?}
    F -- Yes --> G[Return res.reverse]
    F -- No --> H[Return empty array]
```

---

## 3. Algorithmic Complexity

| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(N \cdot M)$ | Each window and character edge is processed at most once ($N, M \le 1000$). |
| **Space Complexity** | $O(N \cdot M)$ | Adjacency lists `need[p]` hold at most $(N - M + 1) \cdot M$ entries. |

---

## 4. Edge Cases & Boundary Conditions
- **`stamp === target`:** Window `0` starts with `diff[0] = 0`, marks all characters done, returns `[0]`.
- **Impossible `target`:** `doneCount < N` after BFS finishes, returning `[]`.

---

## 5. Idiomatic Implementation
Reference: `solutions/stampingTheSequence.js`
