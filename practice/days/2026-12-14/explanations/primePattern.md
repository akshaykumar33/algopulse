# Prime Pattern (CC-PRIMPATT)

- **Link:** [PRIMPATT](https://www.codechef.com/problems/PRIMPATT)
- **Core Insight:** Each spiral segment maps $(x, y)$ to its step number $n(x, y) \le 1.6 \cdot 10^{13}$ in $O(1)$ via the ring index $c$. Moreover, every grid step flips $(x + y) \bmod 2$, so $n(x, y) \equiv x + y \pmod 2$; every prime $> 2$ has odd $x' + y'$, allowing half of all Manhattan shells $d$ to be skipped (using $|x-1|+|y-1|$ as the bound for $n=2$).
- **Algorithm:** Search Manhattan shells $d$ in parity-matched steps of 2 using small-prime trial division plus deterministic Miller-Rabin (`[2, 3, 5, 7, 11, 13, 17]`).
- **Complexity:** $O(d_{\min}^2 \log^2 n)$ per query, negligible in practice for $T \le 500$.
