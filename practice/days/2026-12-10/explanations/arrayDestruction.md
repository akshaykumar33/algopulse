# [1474C — Array Destruction](https://codeforces.com/problemset/problem/1474/C)

**Platform:** Codeforces | **Rating / Difficulty:** 1700 | **Tags:** brute force, constructive algorithms, data structures, greedy, implementation, sortings

## 1. Intuition & Core Invariant
Because all $a_i > 0$, after each step the target $x$ strictly decreases ($x_{\text{new}} = \max(u, v) < u + v = x_{\text{old}}$). Consequently, the global maximum element $M$ can never be removed after the first step, so it **must** be paired in step 1 with one of the other $2n - 1$ elements, fixing $x_{\text{init}} = M + a_{\text{idx}}$. Once $x_{\text{init}}$ is chosen, every subsequent step is forced: the current largest remaining element `hi` must be paired with `x - hi`.

## 2. Algorithm Walkthrough
1. Sort the $2n$ elements ascending.
2. Maintain a single global frequency array `freq` of size $10^6 + 1$ (zeroed out after each trial in $O(n)$).
3. For each candidate partner index `idx` in $0 \dots 2n - 2$:
   - Simulate $n$ steps using a downward pointer `p` to find the largest remaining `hi`, decrement `freq[hi]`, and require `freq[x - hi] > 0`.
   - Clean up `freq` for the $2n$ elements and output `YES`, `initX`, and the $n$ pairs if successful.
4. If all $2n - 1$ candidates fail, output `NO`.

## 3. Complexity & Edge Cases
- **Time Complexity:** $O(n^2)$ per test case, $O(\sum n^2)$ overall ($\sum n \le 1000$).
- **Space Complexity:** $O(\max a_i)$ global frequency buffer.
- **Edge Cases:** Duplicate elements where `hi === x - hi` (handled safely by decrementing `freq[hi]` *before* checking `freq[x - hi] > 0`); dirty `freq` cleanup on early `break`.

## 4. Reference Solution
See `solutions/arrayDestruction.js`.
