# Rupsa and Equilateral Triangle (CC-ADTRI)

- **Link:** [ADTRI](https://www.codechef.com/problems/ADTRI)
- **Core Insight:** Keeping two sides equal to $N$ and altering the third side to $2k$ ($1 \le k < N$) with integer median $h$ makes the median perpendicular to the base, giving $h^2 + k^2 = N^2$. By Fermat's theorem on sums of two squares, $N$ is the hypotenuse of a positive integer right triangle iff $N$ has at least one prime factor $p \equiv 1 \pmod 4$.
- **Algorithm:** Precompute a sieve up to $5 \cdot 10^6$ marking all multiples of primes $p \equiv 1 \pmod 4$, then answer each query in $O(1)$.
- **Complexity:** $O(M \log \log M + T)$ time ($M = 5 \cdot 10^6$), $O(M)$ space.
