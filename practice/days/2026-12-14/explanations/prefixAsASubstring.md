# Prefix as a Substring (CodeChef CC-SSTRPREF)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-SSTRPREF](https://www.codechef.com/problems/SSTRPREF)
- **Difficulty / Rating:** 2450
- **Solution File:** `prefixAsASubstring.js`

## 2. Core Intuition
We count non-empty substrings $X[l \dots r]$ ($0 \le l \le r < |X|$) expressible as $P + Q$, where $P$ is a prefix of $S_1$ and $Q$ is a prefix of $S_2$. Fix the start index $l$: a split point $k$ works iff $k \in [l, l + L_1[l]]$ and $r + 1 \in [k, k + L_2[k]]$, where $L_1[l] = \text{LCP}(S_1, X[l \dots])$ and $L_2[k] = \text{LCP}(S_2, X[k \dots])$. Since consecutive intervals $[k, k + L_2[k]]$ overlap along $[l + 1, l + L_1[l]]$, the valid end positions $e = r + 1$ form a single contiguous range $[l + 1, \max_{l \le k \le l + L_1[l]} (k + L_2[k])]$. Precomputing $L_1, L_2$ via the Z-algorithm and querying range maxima with an iterative segment tree computes the exact count in $O(|X| \log |X|)$.

## 3. Complexity
- **Time:** $O(|S_1| + |S_2| + |X| \log |X|)$ per test case.
- **Space:** $O(|S_1| + |S_2| + |X|)$.
