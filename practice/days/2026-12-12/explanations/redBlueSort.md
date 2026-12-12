# Red-Blue Sort (CodeChef CC-RBGM)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-RBGM](https://www.codechef.com/problems/RBGM)
- **Difficulty / Rating:** 1841
- **Tags:** codechef, greedy, permutations
- **Solution File:** `redBlueSort.js`
- **Starter Template:** `templates/codechef.js`

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Zero Operations (`fixed == N`):** Already sorted, earning $N$ coins.
2. **One Operation (`1 <= fixed < N`):** Choose any single fixed point $k$ ($P_k = k$) as the blue set and $S = \{1..N\} \setminus \{k\}$ as red. Sorting $S$ ascending places every element into its identity position, yielding $N - 1$ profit (optimal since 0 ops gives $\le N - 2$ and $\ge 1$ op gives $\le N - 1$).
3. **Zero Initial Fixed Points (`fixed == 0`):**
   - For $N = 2$ (`[2, 1]`): Any valid $S$ ($|S| = 1$) leaves the array unchanged, so 0 ops ($0$) is optimal.
   - For $N \ge 3$: Creating all $N$ fixed points in $1$ op is impossible (since $|N \setminus S| \ge 1$ cannot produce a fixed point outside $S$ when none existed), and $N - 1$ fixed points is impossible in any permutation, so $1$ op gives profit $\le N - 3$. Meanwhile, $2$ ops always suffice (leave one index outside $S$ to create a fixed point, then sort the rest), giving optimal profit $N - 2$.

```mermaid
flowchart TD
    A[Count fixed points f where P i == i] --> B{f == N?}
    B -- Yes --> C[Output N]
    B -- No --> D{f >= 1?}
    D -- Yes --> E[Output N - 1]
    D -- No --> F[Output N == 2 ? 0 : N - 2]
```

## 3. Algorithmic Complexity
| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(N)$ | Single scan counting fixed points. |
| **Space Complexity** | $O(1)$ auxiliary | Constant memory per testcase. |

## 4. Edge Cases & Boundary Conditions
- **$N = 2, P = [2, 1]$:** Handled explicitly returning `0`.
- **$N = 3, P = [2, 3, 1]$ or `[3, 1, 2]`:** $N - 2 = 1 > 0$, achievable in 2 operations.
