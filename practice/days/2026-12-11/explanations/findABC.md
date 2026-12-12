# Find A, B, C (CodeChef CC-FINDABC)

- **Platform:** CodeChef ([CC-FINDABC](https://www.codechef.com/problems/FINDABC)) | **Rating:** 1843 | **File:** `findABC.js`

## Core Intuition
- For any bit position $k$ with $2^k \le N$, flipping bit $k$ in $i = 2^k$ increases each term by $2^k$ if that number has bit $k = 0$, and decreases it by $2^k$ if it has bit $k = 1$.
- Let $c_k \in \{0, 1, 2, 3\}$ be how many of $A, B, C$ have bit $k$ set. Then:
  $$f(2^k) - f(0) = (3 - 2c_k) \cdot 2^k \implies c_k = \frac{3 - (f(2^k) - f(0)) / 2^k}{2}.$$
- Because $f(i)$ depends solely on the bit counts $\{c_k\}$, any assignment of $c_k$ ones among $A, B, C$ for each bit $k$ matches every $f(i)$ — we only need $A, B, C \le N$.
- Assigning $2^k$ from the highest bit down to bit $0$ to the $c_k$ currently smallest values among $(A, B, C)$ keeps the partial triple majorized by any valid solution, guaranteeing $A, B, C \le N$.

## Complexity
- **Time:** $O(N)$ per test case to read `f` and $O(\log N)$ to reconstruct `A, B, C`.
- **Space:** $O(N)$.

## Edge Cases
- No bits above $\lfloor \log_2 N \rfloor$ can be set since $0 \le A, B, C \le N$.
