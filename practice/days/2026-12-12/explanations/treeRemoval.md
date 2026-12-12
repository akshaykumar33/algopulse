# Tree Removal (CodeChef CC-TREEREMOVAL)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-TREEREMOVAL](https://www.codechef.com/problems/TREEREMOVAL)
- **Difficulty / Rating:** 1837
- **Tags:** codechef, trees, greedy, bfs
- **Solution File:** `treeRemoval.js`
- **Starter Template:** `templates/codechef.js`

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Upper Bound on Removed Vertices:** In any connected component, the final remaining vertex has degree $0$ (even) and cannot be removed. Hence at least $1$ vertex must remain, so at most $N - 1$ vertices can be removed.
2. **Optimal Choice of Survivor:** Since all $A_u \ge 1$, maximizing the score of removed vertices is equivalent to leaving only the single vertex $r$ with the minimum value $A_r$.
3. **Constructive Achievability:** Root the tree at $r$ and run an iterative BFS from $r$. Removing all $N - 1$ non-root vertices in reverse BFS order guarantees each removed vertex $u \ne r$ currently has all its children removed, leaving only the edge to its parent (degree $1$, which is odd).

```mermaid
flowchart TD
    A[Find vertex r with minimum A r] --> B[Run iterative BFS from r]
    B --> C[Collect BFS order q 0..N-1]
    C --> D[Output K = N-1 and reverse order q N-1 .. q 1]
```

## 3. Algorithmic Complexity
| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(N)$ | Iterative BFS over flat adjacency arrays. |
| **Space Complexity** | $O(N)$ | `Int32Array` edge list and BFS queue avoid stack overflow. |

## 4. Edge Cases & Boundary Conditions
- **Path / Deep Trees ($N = 2 \cdot 10^5$):** Iterative BFS prevents recursion stack overflow.
- **Ties in Minimum $A_u$:** Any vertex achieving $\min A_u$ yields the same optimal score.
