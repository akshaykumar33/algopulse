# Channel Switching (CodeChef CC-CHSWTCH)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-CHSWTCH](https://www.codechef.com/problems/CHSWTCH)
- **Difficulty / Rating:** 1651
- **Tags:** codechef, two-pointers, simulation
- **Solution File:** `channelSwitching.js`
- **Starter Template:** `templates/codechef.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Sorted Merge Simulation:** Both $F$ (channel 1) and $C$ (channel 2) are already sorted in strictly increasing order and are disjoint.
2. **Two-Pointer Pass:** Maintain pointers `i` into $F$, `j` into $C$, and current channel `cur` (initialized to `1`). At each step, advance the smaller timestamp; whenever the next event occurs on the channel not equal to `cur`, increment `ans` and flip `cur`.

---

## 3. Algorithmic Complexity
| Dimension | Bound | Rationale |
|---|---|---|
| **Time Complexity** | $O(N + M)$ per test case ($O(\sum (N+M))$ total) | Single two-pointer merge. |
| **Space Complexity** | $O(N + M)$ | Typed `Int32Array` storage for $F$ and $C$. |

---

## 4. Edge Cases & Boundary Conditions
- **High test count ($T \le 2 \cdot 10^5$):** Byte/charCode integer scanner avoids per-line `.split()` allocation overhead.
- **All events on channel 1 first or channel 2 first:** Handled identically by the merge condition `j === m || (i < n && f[i] < c[j])`.
