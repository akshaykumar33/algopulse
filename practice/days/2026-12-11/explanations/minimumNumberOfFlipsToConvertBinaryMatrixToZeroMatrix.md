# Minimum Number of Flips to Convert Binary Matrix to Zero Matrix (LeetCode LC-1284)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-1284](https://leetcode.com/problems/minimum-number-of-flips-to-convert-binary-matrix-to-zero-matrix/)
- **Difficulty:** Hard
- **Tags:** Bitmask BFS, Graph
- **Solution File:** `minimumNumberOfFlipsToConvertBinaryMatrixToZeroMatrix.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Bitmask State Space:** Since $1 \le m, n \le 3$, the entire matrix fits in at most $m \cdot n \le 9$ bits, giving at most $2^9 = 512$ states.
2. **Shortest Path via BFS:** Precompute the XOR mask `flips[i]` for flipping cell `i` and its orthogonal neighbors. Run BFS from the initial mask `start` to `0` using a flat `Int32Array` distance table and index-pointer queue.

```mermaid
flowchart TD
    A[Encode mat as bitmask start] --> B{start == 0?}
    B -- Yes --> C[Return 0]
    B -- No --> D[Precompute XOR flip masks for each cell]
    D --> E[Run BFS from start to target mask 0]
    E --> F[Return min steps or -1 if unreachable]
```

---

## 3. Algorithmic Complexity

| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(M \cdot N \cdot 2^{M \cdot N})$ | At most $512$ states, each trying $M \cdot N \le 9$ flips. |
| **Space Complexity** | $O(2^{M \cdot N})$ | `dist` and queue `Int32Array` of size $2^{M \cdot N} \le 512$. |

---

## 4. Edge Cases & Boundary Conditions
- **Already zero (`[[0]]`):** Early exit returns `0`.
- **Unreachable states (e.g. `[[1,0,0],[1,0,0]]`):** BFS exhausts reachable component and returns `-1`.

---

## 5. Idiomatic Implementation
Reference: `solutions/minimumNumberOfFlipsToConvertBinaryMatrixToZeroMatrix.js`
