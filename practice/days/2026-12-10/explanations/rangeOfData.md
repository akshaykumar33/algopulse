# Range of Data (CodeChef CC-DRANGE)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-DRANGE](https://www.codechef.com/problems/DRANGE)
- **Solution File:** `rangeOfData.js`
- **Starter Template:** `templates/codechef.js`

---

## 2. Core Intuition & Mathematical Rationale
Initially $A[i] = i$ for $1 \le i \le N$. Each operation adds $+z$ or $-z$ to a contiguous range $[x, y]$.
1. **Coordinate Compression:** Collect all boundary points $\{1, N + 1\} \cup \{x_i, y_i + 1\}$, sort and deduplicate them into $pts[0..u-1]$.
2. **Interval Sweep:** On any elementary interval $[pts[i], pts[i+1] - 1]$, all indices receive the exact same cumulative offset $\Delta$ (tracked via a difference array of length $u$). Since the initial values in the interval are strictly increasing from $pts[i]$ to $pts[i+1] - 1$:
   - Minimum value in the interval is $pts[i] + \Delta$.
   - Maximum value in the interval is $pts[i+1] - 1 + \Delta$.
3. **Range:** Compute $\max - \min$ across all elementary intervals.

---

## 3. Algorithmic Complexity
- **Time Complexity:** $O(M \log M)$ per test case ($M \le 10^4$), independent of $N \le 10^6$.
- **Space Complexity:** $O(M)$ for endpoints and difference array.

---

## 4. Edge Cases & Boundary Conditions
- $N = 1$: single elementary interval $[1, 1]$, range is always $0$.
- Cumulative deltas up to $\pm M \cdot z = \pm 10^9$ fit comfortably in `Float64Array` / JS `Number`.
- Notice range is $\max(A) - \min(A)$ (verified by sample: $10 - (-1) = 11$).

---

## 5. Reference Implementation
`solutions/rangeOfData.js`
