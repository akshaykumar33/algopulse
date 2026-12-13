# Find Servers That Handled Most Number of Requests (LeetCode LC-1606)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-1606](https://leetcode.com/problems/find-servers-that-handled-most-number-of-requests/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms, heap, simulation
- **Solution File:** `findServersThatHandledMostNumberOfRequests.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Two Min-Heaps (No TreeSet Needed):**
   - `busy`: Min-heap ordered by `freeTime` tracking `(finishTime, serverId)`.
   - `avail`: Min-heap of adjusted server keys $x \ge i$ with $x \equiv s \pmod k$.
2. **Wrap-Around via Modular Key Lifting:** When server $s$ becomes free at step $i$, we push $i + ((s - (i \bmod k) + k) \bmod k) \in [i, i + k - 1]$. Before assigning request $i$, any key $< i$ in `avail` (at most one, since all keys in `avail` are distinct mod $k$ and were $\ge i - 1$) is popped and re-pushed as `key + k`.
3. **Minimum Key = First Available Server:** The minimum key in `avail` now directly gives the first available server starting at $i \bmod k$ wrapping around.

---

## 3. Algorithmic Complexity

| Dimension | Bound | Rationale |
|---|---|---|
| **Time Complexity** | $O(n \log k)$ | Each request pops/pushes at most $O(1)$ times amortized across both binary heaps. |
| **Space Complexity** | $O(k)$ | Both heaps together hold at most $k$ servers at any moment. |
| **Recursion Depth** | $O(1)$ | Fully iterative heap operations. |

---

## 4. Edge Cases & Boundary Conditions
- **$k = 1$:** Only server `0` exists; key lifting adds `1` seamlessly.
- **All servers busy:** Request is dropped when `avail.length === 0`.
- **Large timestamps (`arrival[i] + load[i] <= 2e9`):** Stored in plain JS arrays (safe up to $9 \cdot 10^{15}$).
