# The Birthday Tears (CC-IOPC17A)

- **Link:** [IOPC17A](https://www.codechef.com/problems/IOPC17A)
- **Core Insight:** Only even-length substrings can be torn in half. Reaching a monochromatic piece of length $|S| / 2^d$ takes exactly $d$ tears along its dyadic path from the root.
- **Algorithm:** Precompute `same[i]` (rightmost index with the same character as $S_i$) in $O(|S|)$. Recursively split even-length ranges $[l, r)$ until `same[l] >= r - 1` (0 tears) or an odd unsplit length is reached ($\infty$).
- **Complexity:** $O(|S|)$ time and space per test case (recursion depth $\le \log_2 |S| \le 17$).
