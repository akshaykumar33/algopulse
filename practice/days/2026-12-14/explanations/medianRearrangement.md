# Median Rearrangement (CodeChef CC-MEDMAX)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-MEDMAX](https://www.codechef.com/problems/MEDMAX)
- **Difficulty / Rating:** 2364
- **Solution File:** `medianRearrangement.js`

## 2. Core Intuition
Sort all $n^2$ elements ascending into $b[0 \dots n^2 - 1]$. Each row needs $p = \lfloor n/2 \rfloor$ smaller elements, $1$ median, and $q - 1 = \lceil n/2 \rceil - 1$ larger elements. Assigning the largest $n(q-1)$ elements to the large slots leaves $b[0 \dots n(p+1) - 1]$ for $n$ medians at indices $idx_1 < \dots < idx_n$. By Hall's condition, a valid assignment of $p$ small elements per row exists iff $idx_i \ge i(p+1) - 1$ for all $1 \le i \le n$. Binary searching the largest starting index $L \in [0, n \cdot p]$ such that $\sum_{i=1}^n b[\max(L + i - 1, i(p+1) - 1)] \le k$ minimizes cost for goodness $b[L]$.

## 3. Complexity
- **Time:** $O(n^2 \log n)$ per test case.
- **Space:** $O(n^2)$.
