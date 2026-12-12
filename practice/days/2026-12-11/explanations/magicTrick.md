# Magic Trick (CodeChef CC-MTRICK)

- **Platform:** CodeChef ([CC-MTRICK](https://www.codechef.com/problems/MTRICK)) | **Rating:** 1892 | **File:** `magicTrick.js`

## Core Intuition
- Simulating `R`, `A`, and `M` on the entire suffix `L[i..N]` directly takes $O(N^2)$ time and overflows 53-bit `Number` because $L_i, A, B, C \le 10^{18}$.
- Maintain two pointers `l`, `r` and a boolean `rev` to handle reversals in $O(1)$ per step without mutating the array.
- Represent the cumulative affine transformation modulo $C$ on every unannounced element as $x \mapsto (\text{mul} \cdot x + \text{add}) \bmod C$ using `BigInt` (`mul = 1n`, `add = 0n`):
  - `'A'`: `add = (add + A) % C`
  - `'M'`: `mul = (mul * B) % C`, `add = (add * B) % C`
  - `'R'`: toggle `rev`
- At step $i$, pop `idx = rev ? r-- : l++` and print `(mul * (L[idx] % C) + add) % C`.

## Complexity
- **Time:** $O(N)$ per test case ($\le 10^5$ `BigInt` operations total).
- **Space:** $O(N)$.

## Edge Cases
- $L_i, A, B, C$ up to $10^{18}$ require `BigInt` so `(mul * x)` up to $10^{36}$ does not lose precision.
- Initial `L[i]` may exceed `C` if not reduced first, so reduce `L[idx] % C` and `A % C`, `B % C`.
