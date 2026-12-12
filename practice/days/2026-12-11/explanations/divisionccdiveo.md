# Division (CodeChef CC-DIVEO)

- **Platform:** CodeChef ([CC-DIVEO](https://www.codechef.com/problems/DIVEO)) | **Rating:** 1923 | **File:** `divisionccdiveo.js`

## Core Intuition
- Factor $N = 2^E \cdot \prod p_i^{f_i}$ where $O = \sum f_i$ is the total multiplicity of odd prime factors.
- Every even divisor removes $\ge 1$ factor of $2$ (at most $E$ even moves) and can absorb any number of odd prime factors. Every odd divisor removes $\ge 1$ odd prime factor (at most $O$ odd moves).
- If $E = 0$ ($N$ is odd): only odd moves are possible ($1 \le m \le O$), so optimal score is $O \cdot B$ if $B \ge 0$, else $B$ ($m = 1$).
- If $E > 0$: at least one even move is required ($1 \le k \le E$), and any $0 \le m \le O$ odd moves can be taken before the final even move absorbs the remaining odd factors. Thus optimal score is $(A \ge 0 ? E \cdot A : A) + (B \ge 0 ? O \cdot B : 0)$.

## Complexity
- **Time:** $O(\pi(\sqrt{N}))$ per test case using precomputed primes up to $31623$ ($T \le 2000$, TL `0.5s`).
- **Space:** $O(\sqrt{\max N})$.

## Edge Cases
- Negative $A$ or $B$ handled cleanly by `nextInt()` sign parsing and $m = 0$ / $k = 1$ clamping.
