# No Two Alike (CodeChef CC-CPYD)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-CPYD](https://www.codechef.com/problems/CPYD)
- **Solution File:** `noTwoAlike.js`
- **Starter Template:** `templates/codechef.js`

---

## 2. Core Intuition & Mathematical Rationale
For every duplicated value $v$ (appearing more than once), all occurrences between its first index $\text{first}[v]$ and last index $\text{last}[v]$ must eventually be collapsed into one.
1. **Interval Merging:** Any two overlapping spans $[\text{first}[u], \text{last}[u]]$ and $[\text{first}[v], \text{last}[v]]$ are strictly cheaper to process together in one merged operation (counting elements in their intersection once instead of twice).
2. **Closed Value Components:** After merging all overlapping $[\text{first}[v], \text{last}[v]]$ intervals into disjoint intervals $[L_k, R_k]$, every value inside $[L_k, R_k]$ appears exclusively inside $[L_k, R_k]$.
3. **Linear Sweep:** Track `last[v]` for each value, maintain `curR = max(curR, last[A[i]])` whenever `last[A[i]] > i`, and count distinct elements seen while `i <= curR`. Reset `curR = -1` when `i === curR`.

---

## 3. Algorithmic Complexity
- **Time Complexity:** $O(N)$ per test case, $O(\sum N)$ total.
- **Space Complexity:** $O(N)$ for `arr`, `last`, and `seen`.

---

## 4. Edge Cases & Boundary Conditions
- All elements distinct: `last[v] === i` everywhere, cost is $0$.
- $N = 1$: cost is $0$.
- Nested spans like `[1, 1, 2, 3, 3, 2]` vs `[1, 2, 3, 2, 1]`: `curR` stays extended until the outermost span closes.

---

## 5. Reference Implementation
`solutions/noTwoAlike.js`
