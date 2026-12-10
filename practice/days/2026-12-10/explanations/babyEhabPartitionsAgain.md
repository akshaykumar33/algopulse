# [1516C — Baby Ehab Partitions Again](https://codeforces.com/problemset/problem/1516/C)

**Platform:** Codeforces | **Rating / Difficulty:** 1700 | **Tags:** bitmasks, constructive algorithms, dp, math

## 1. Intuition & Core Invariant
An array is already good if its total sum $S$ is odd or if $S / 2$ cannot be formed as a subset sum. If $S / 2$ *is* achievable, removing **at most 1 element** always suffices: divide every element by $2^k$, the largest power of $2$ dividing all elements (`lowbit = (a_1 | ... | a_n) & -(a_1 | ... | a_n)`). This preserves all equal-sum partitions, and after division at least one element becomes odd. Removing any such element flips the parity of the normalized sum from even to odd, making any equal-sum partition impossible.

## 2. Algorithm Walkthrough
1. Compute total sum $S$ and bitwise OR `orAll` of all elements. If $S$ is odd, output `0`.
2. Run 1D subset-sum DP (`Uint8Array(S / 2 + 1)`) to check whether $S / 2$ is reachable. If not, output `0`.
3. Otherwise let `lowbit = orAll & -orAll`, find the first index `i` with `(a[i] & lowbit) !== 0`, and output `1` followed by `i + 1`.

## 3. Complexity & Edge Cases
- **Time Complexity:** $O(n \cdot S)$ ($\le 10^7$ simple operations for $n \le 100, a_i \le 2000$).
- **Space Complexity:** $O(S)$.
- **Edge Cases:** Odd total sum; even total sum with no valid partition (e.g. `[2, 4]`); all elements even (`[6, 3, 9, 12]` or `[4, 8, 12]`).

## 4. Reference Solution
See `solutions/babyEhabPartitionsAgain.js`.
