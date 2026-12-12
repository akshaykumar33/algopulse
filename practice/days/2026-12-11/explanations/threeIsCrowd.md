# Three is Crowd (CodeChef CC-CROWD)

- **Platform:** CodeChef ([CC-CROWD](https://www.codechef.com/problems/CROWD)) | **Rating:** 1875 | **File:** `threeIsCrowd.js`

## Core Intuition
- Count binary strings of length $N$ containing at least one `"111"` as $2^N - f(N) \pmod{10^9 + 7}$, where $f(N)$ is the number of binary strings of length $N$ avoiding `"111"`.
- Conditioning on the trailing `0` / `01` / `011` suffix gives the Tribonacci recurrence:
  $$f(n) = f(n-1) + f(n-2) + f(n-3), \quad f(0)=1, f(1)=2, f(2)=4.$$
- Precompute binary powers $M^{2^k}$ of the $3 \times 3$ transition matrix and $2^{2^k}$ once, then answer each query in $O(\log N)$ vector-matrix steps using 30-bit split modular multiplication.

## Complexity
- **Time:** $O(\log N)$ per test case after $O(\log N)$ precomputation ($N \le 10^{15}$).
- **Space:** $O(\log N)$.

## Edge Cases
- $N \in \{1, 2\}$ outputs `0`.
- Uses `BigInt` for reading $N$ up to $10^{15}$ and 30-bit split `mulMod` to avoid 53-bit overflow on $(a \cdot b) \bmod (10^9 + 7)$.
