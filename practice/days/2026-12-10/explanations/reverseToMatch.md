# Reverse to Match (CodeChef CC-RVTM)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-RVTM](https://www.codechef.com/problems/RVTM)
- **Difficulty / Rating:** 1620
- **Tags:** codechef, strings, two-pointers
- **Solution File:** `reverseToMatch.js`
- **Starter Template:** `templates/codechef.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Minimal Mismatch Interval:** Since $A \neq B$, let $L$ be the smallest index and $R$ the largest index where $A_i \neq B_i$. Any valid reversed segment $[l, r]$ must cover $[L, R]$ ($l \le L$ and $r \ge R$).
2. **Symmetry Requirement ($L - l = r - R$):** Suppose $L - l > r - R$ (the other side is symmetric). Under reversal of $[l, r]$, index $R$ swaps with $p = l + r - R < L$. Since $p < L$, $A_p = B_p$, and reversal gives $B_R = A_p = B_p = A_R$, contradicting $A_R \neq B_R$. Hence every valid segment has the form $[L - k, R + k]$ for $k \ge 0$.
3. **Expanding Outward:** First verify $\text{rev}(A[L \dots R]) = B[L \dots R]$ (otherwise `0`). Then count $1$ plus the maximum $k$ such that $A_{L-t} = A_{R+t}$ for $1 \le t \le k$.

---

## 3. Algorithmic Complexity
| Dimension | Bound | Rationale |
|---|---|---|
| **Time Complexity** | $O(N)$ | Single pass to find $[L, R]$, check core reversal, and expand symmetrically. |
| **Space Complexity** | $O(1)$ auxiliary | Compares character codes directly on $A$ and $B$. |

---

## 4. Edge Cases & Boundary Conditions
- **Single test case:** Input has no $T$ header, just strings $A$ and $B$.
- **Core reversal fails:** Immediately outputs `0`.
- **Full string palindrome around mismatch:** Expansion stops cleanly at $0$ or $N-1$.
