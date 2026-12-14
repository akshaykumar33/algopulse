# Worst Case Analysis (CC-ICL1704)

- **Link:** [ICL1704](https://www.codechef.com/problems/ICL1704)
- **Core Insight:** Merging sorted arrays of sizes $x$ and $y$ takes at most $x + y - 1$ comparisons (loop stops once one array exhausts with $\ge 1$ element left in the other). Across $M - 1$ merges, the $-1$ term contributes $-(M - 1)$ identically, leaving the classic Huffman optimal merge pattern on array sizes.
- **Algorithm:** Sort the sizes ascending and run two-queue linear Huffman merging using a `Float64Array` queue for merged sizes and `BigInt` accumulator for total comparisons.
- **Complexity:** $O(M \log M)$ time, $O(M)$ space.
