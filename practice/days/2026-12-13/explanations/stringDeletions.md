# String Deletions (CodeChef CC-STRDEL7)

## Core Intuition
- $S_0$ and $S_{N-1}$ can never be deleted, nor can the maximal prefix matching $S_0$ or the maximal suffix matching $S_{N-1}$.
- Let $L$ be the first index with $S_L \ne S_0$ and $R$ be the last index with $S_R \ne S_{N-1}$.
- If all characters are equal ($L = N$), answer is $N$.
- If $S_0 = S_{N-1}$, everything in $[L, R]$ can be deleted, leaving $L + (N - 1 - R)$.
- If $S_0 \ne S_{N-1}$: if $L > R$, no operation is possible (answer $N$); if $L < R$, $[L, R]$ shrinks to $1$ surviving character, giving $L + 1 + (N - 1 - R)$.

## Complexity
- **Time:** $O(N)$ per test case
- **Space:** $O(1)$ auxiliary

## Edge Cases
- Monochromatic strings (`000`, `111`) and `0011`.
- Single opposite character inside (`00100` $\to 4$).
