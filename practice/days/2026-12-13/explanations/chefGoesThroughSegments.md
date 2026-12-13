# Chef Goes Through Segments (CodeChef CC-GERALD03)

- **ID:** CC-GERALD03 | **Rating:** 1864 | **File:** `solutions/chefGoesThroughSegments.js`

## Core Insight
Each transition from $[L_i, R_i]$ to $[L_{i+1}, R_{i+1}]$ is independent and requires at least $|L_{i+1} - L_i| + |R_{i+1} - R_i|$ unit shifts. Since `L` precedes `R` lexicographically, greedily perform the `L` shift whenever $L \ne L_{i+1}$ and shifting $L$ preserves $L < R$; otherwise perform the `R` shift. When $L + 1 = R$ and $L < L_{i+1}$, we must have $R < R_{i+1}$, so `R+` is always valid and unblocks `L+`.

## Complexity
- **Time:** $O(\sum |\Delta L| + |\Delta R|)$ total.
- **Space:** $O(\sum |\Delta L| + |\Delta R|)$ for output string.

## Edge Cases
- Identical consecutive segments or $N = 1$: prints `0` followed by an empty line.
