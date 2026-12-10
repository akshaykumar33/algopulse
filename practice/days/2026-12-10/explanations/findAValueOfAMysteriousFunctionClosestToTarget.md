# Find a Value of a Mysterious Function Closest to Target (LeetCode LC-1521)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-1521](https://leetcode.com/problems/find-a-value-of-a-mysterious-function-closest-to-target/)
- **Difficulty:** Hard
- **Tags:** algorithms
- **Solution File:** `findAValueOfAMysteriousFunctionClosestToTarget.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. The mysterious function $\text{func}(\text{arr}, l, r)$ computes the bitwise AND $\text{arr}[l] \& \dots \& \text{arr}[r]$ for $l \le r$.
2. Fixing the right endpoint $r$ and extending $l$ leftward can only clear set bits, so at most $\lceil \log_2(\max A) \rceil + 1 \le 21$ distinct AND values can end at index $r$.
3. Each distinct value ending at $r - 1$ is a bitmask superset of the next, so `v & arr[r]` stays monotonically sorted and deduplicates in $O(1)$ per value.

---

## 3. Algorithmic Complexity

| Dimension | Bound | Rationale |
|---|:---:|---|
| **Time Complexity** | $O(N \log(\max A))$ | Matches optimal algorithmic bound for constraints. |
| **Space Complexity** | $O(\log(\max A))$ | Preallocated typed buffers / minimal auxiliary state. |
| **Recursion Depth** | $O(1)$ (iterative) | Safe against call-stack overflow under max constraints. |

---

## 4. Edge Cases & Boundary Conditions
- Single-element array (`arr.length = 1`).
- Target outside the range of all `arr[i]` (e.g. `target = 0` or `target = 10^7`).
- All identical elements where the AND never changes.

---

## 5. Implementation Reference
- Solution: [`findAValueOfAMysteriousFunctionClosestToTarget.js`](../solutions/findAValueOfAMysteriousFunctionClosestToTarget.js)
- Tests: [`findAValueOfAMysteriousFunctionClosestToTarget.json`](../tests/findAValueOfAMysteriousFunctionClosestToTarget.json)
