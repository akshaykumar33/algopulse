# Binary Sorting (CodeChef CC-BINBSR)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-BINBSR](https://www.codechef.com/problems/BINBSR)
- **Solution File:** `binarySorting.js`
- **Starter Template:** `templates/codechef.js`

---

## 2. Core Intuition & Mathematical Rationale
1. **Pass Count Formula:** In one left-to-right bubble-sort pass on a binary array $B$, every `1` slides rightward across any contiguous run of `0`s immediately following it, shifting every `0` that has at least one `1` to its left by **exactly $1$ position** to the left. Thus the number of successful passes equals $\max_{B_i = 0}(\text{count of } 1\text{s before } i)$.
2. **Simplification to Last Zero:** Since the prefix count of `1`s is monotonically non-decreasing with $i$, the maximum occurs at the **last** `0` index `last0`:
   $$f(B) = 1 + \text{totalOnes} - (N - \text{last0})$$
   (or $1$ if no `0` exists).
3. **Lazy Segment Tree:** Maintain `sum` (count of `1`s) and `last0` (rightmost index with `0`, or `0` if all `1`s) under range assignment (`0` or `1`). Operation `2` (sort) simply sets $[1..N - c]$ to `0` and $[N - c + 1..N]$ to `1`, where $c = \text{sum}[1]$.

---

## 3. Algorithmic Complexity
- **Time Complexity:** $O((N + Q) \log N)$ per test case, $O(\sum (N + Q) \log N)$ total.
- **Space Complexity:** $O(N)$ for `Int32Array` / `Int8Array` segment tree nodes.

---

## 4. Edge Cases & Boundary Conditions
- All `1`s (`last0 === 0`) or all `0`s (`sum === 0`): $f(A) = 1$.
- $N = 1$: always sorted, $f(A) = 1$.
- Sorting when $c = 0$ or $c = N$ issues a single range update on $[1..N]$.

---

## 5. Reference Implementation
`solutions/binarySorting.js`
