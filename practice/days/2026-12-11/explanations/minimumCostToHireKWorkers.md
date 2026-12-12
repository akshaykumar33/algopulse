# Minimum Cost to Hire K Workers (LeetCode LC-857)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-857](https://leetcode.com/problems/minimum-cost-to-hire-k-workers/)
- **Difficulty:** Hard
- **Tags:** Greedy, Heap, Sorting
- **Solution File:** `minimumCostToHireKWorkers.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Rate Invariant:** Every worker $i$ in a paid group of $k$ workers must be paid at a common wage-to-quality rate $R = \frac{\text{pay}_i}{\text{quality}_i}$ satisfying $R \ge \frac{\text{wage}_i}{\text{quality}_i}$.
2. **Optimal Rate Choice:** For any fixed subset $S$ of $k$ workers, the minimum valid rate is $R = \max_{i \in S} \frac{\text{wage}_i}{\text{quality}_i}$, giving total cost $R \cdot \sum_{i \in S} \text{quality}_i$.
3. **Greedy Heap Sweep:** Sort workers by ratio $\frac{\text{wage}_i}{\text{quality}_i}$ ascending (using cross-multiplication `wage[a]*quality[b] - wage[b]*quality[a]` to avoid precision loss). Fixing worker $i$ as the maximum-ratio worker in the group, we want the $k$ smallest qualities among workers $0 \dots i$, maintained with a max-heap of size $k$.

```mermaid
flowchart TD
    A[Sort workers by wage/quality ascending] --> B[Iterate worker i with ratio R_i]
    B --> C[Push quality_i into Max-Heap & add to qSum]
    C --> D{Heap size > k?}
    D -- Yes --> E[Pop largest quality & subtract from qSum]
    D -- No --> F{Heap size == k?}
    E --> F
    F -- Yes --> G[Update min cost = min ans, qSum * R_i]
    F -- No --> B
```

---

## 3. Algorithmic Complexity

| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(N \log N)$ | Sorting $N$ workers takes $O(N \log N)$; each of the $N$ heap pushes/pops takes $O(\log K)$. |
| **Space Complexity** | $O(N)$ | Index array of length $N$ and fixed-capacity max-heap of size $K + 1$. |

---

## 4. Edge Cases & Boundary Conditions
- **$k = 1$:** Cost equals the minimum `wage[i]` among all workers.
- **Tied ratios:** Cross-multiplication avoids floating-point tie ambiguity, and processing equal-ratio workers in any order still keeps the $k$ smallest qualities.
- **Numeric safety:** `qSum <= 10^8`, `cost <= 10^{12}`, well within JS safe integers (`2^{53} - 1`).

---

## 5. Idiomatic Implementation
Reference: `solutions/minimumCostToHireKWorkers.js`
