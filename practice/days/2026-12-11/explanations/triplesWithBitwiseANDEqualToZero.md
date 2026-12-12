# Triples with Bitwise AND Equal To Zero (LeetCode LC-982)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-982](https://leetcode.com/problems/triples-with-bitwise-and-equal-to-zero/)
- **Difficulty:** Hard
- **Tags:** Bit Manipulation, SOS DP
- **Solution File:** `triplesWithBitwiseANDEqualToZero.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Pairwise Reduction:** Since $0 \le \text{nums}[i] < 2^{16}$ and $N \le 1000$, we can count the frequency `dp[m]` of every pairwise bitwise AND `nums[i] & nums[j]` in $O(N^2)$ time.
2. **Subset Sum / SOS DP:** A pair AND `m` satisfies `(m & nums[k]) == 0` if and only if `m` is a submask of `(2^{16} - 1) ^ nums[k]`.
3. **O(1) Query per Element:** Applying Sum-over-Subsets (SOS) DP transforms `dp[mask]` into $\sum_{\text{sub} \subseteq \text{mask}} \text{cnt}[\text{sub}]$ in $16 \cdot 2^{16}$ operations, allowing each `nums[k]` to be queried in $O(1)$.

```mermaid
flowchart TD
    A[Count all N^2 pairwise ANDs in dp of size 65536] --> B[Run 16-bit SOS DP over dp]
    B --> C[For each nums k, query complement mask ALL ^ nums k]
    C --> D[Accumulate total triples]
```

---

## 3. Algorithmic Complexity

| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(N^2 + B \cdot 2^B)$ | $N^2 \le 10^6$ pair accumulations plus $16 \cdot 2^{16} \approx 10^6$ SOS transitions ($B=16$). |
| **Space Complexity** | $O(2^B)$ | One `Int32Array` of length $65536$. |

---

## 4. Edge Cases & Boundary Conditions
- **All zeros (`[0, 0, 0]`):** All $N^3$ triples match; complement of `0` is `65535`, which sums all $N^2$ pairs per $k$.
- **Single element (`[0]` or `[5]`):** Handled cleanly via `dp[a]++` for `i == j` and `dp[a & b] += 2` for `i < j`.
- **Numeric safety:** Max answer $1000^3 = 10^9 < 2^{31} - 1$, safe in both `Int32Array` and JS `number`.

---

## 5. Idiomatic Implementation
Reference: `solutions/triplesWithBitwiseANDEqualToZero.js`
