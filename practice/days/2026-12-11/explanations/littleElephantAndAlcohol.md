# Little Elephant and Alcohol (CodeChef CC-LEALCO)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-LEALCO](https://www.codechef.com/problems/LEALCO)
- **Rating:** 1811
- **Solution File:** `littleElephantAndAlcohol.js`

## 2. Core Intuition & Algorithm
Each of the $N$ elephants ($N \le 17$) can either keep $R[i]$ (`add = 0`) or increment to $R[i] + 1$ (`add = 1`), giving at most $2^N \le 131072$ configurations.

- If $M = 1$, every window of length $K$ has at least one maximum element, so arrest is unavoidable (`-1`).
- Otherwise, we perform left-to-right backtracking (`idx = 0 .. N-1`), branching `add = 0` before `add = 1`.
- As soon as `idx >= K - 1`, the window `[idx - K + 1 .. idx]` is completely determined; we immediately verify that the maximum value inside that window occurs strictly fewer than $M$ times and prune immediately if violated.
- We also prune whenever `ops >= best`.

```mermaid
flowchart LR
  A["Choose add in {0, 1} at idx"] --> B{"idx >= K - 1?"}
  B -- No --> C["Recurse idx + 1"]
  B -- Yes --> D{"max count in last K < M?"}
  D -- No --> E["Prune branch"]
  D -- Yes --> C
```

## 3. Complexity
- **Time Complexity:** $O(2^N \cdot K)$ worst-case per test case ($N \le 17, T \le 10$), heavily pruned in practice.
- **Space Complexity:** $O(N)$ recursion stack and `Int32Array`.
