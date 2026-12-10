# Cleaning Tables (CodeChef CC-CLETAB)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-CLETAB](https://www.codechef.com/problems/CLETAB)
- **Solution File:** `cleaningTables.js`
- **Starter Template:** `templates/codechef.js`

---

## 2. Core Intuition & Mathematical Rationale
This is the offline optimal page replacement problem (Belady's MIN algorithm), where tables are cache slots ($N$) and customer orders are page requests ($M$).
1. **Hit:** If the requesting customer already occupies a table, $0$ cleanings occur.
2. **Miss with Free Table:** Clean a free table and seat the customer.
3. **Eviction Rule:** When all $N$ tables are occupied, evict the seated customer whose **next** appearance in the remaining sequence $[i+1..M-1]$ is farthest in the future (or never appears again). By Belady's exchange argument, keeping customers needed sooner never increases total evictions.

---

## 3. Algorithmic Complexity
- **Time Complexity:** $O(N \cdot M)$ per test case ($N \le 200, M \le 400$).
- **Space Complexity:** $O(M + \max C)$ for order sequence and seated bitmask.

---

## 4. Edge Cases & Boundary Conditions
- $N \ge$ number of distinct customers: each distinct customer causes exactly $1$ cleaning.
- $N = 1$: every change in consecutive customer ID increments cleanings.
- Customer IDs up to $400$: `seated` array of size $405$ resets cleanly per test case.

---

## 5. Reference Implementation
`solutions/cleaningTables.js`
