# Tandem Repeats? (Codeforces 1948D)

## 1. Problem Overview
- **Platform:** Codeforces
- **Problem ID:** [1948D](https://codeforces.com/problemset/problem/1948/D)
- **Difficulty / Rating:** 1700
- **Tags:** brute force, strings, two pointers
- **Solution File:** `tandemRepeats.js`
- **Starter Template:** `templates/codeforces.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Disjoint Matching Pairs:** A substring $s[l \dots l + 2d - 1]$ can form a tandem repeat of length $2d$ if and only if for every $i \in [l, l + d - 1]$, characters $s[i]$ and $s[i + d]$ are compatible (equal or at least one is `?`). Since the pairs $(i, i + d)$ for $i \in [l, l + d - 1]$ span $2d$ distinct indices, wildcards never conflict across pairs.
2. **Consecutive Run Scan:** Fixing half-length $d$ from $\lfloor n/2 \rfloor$ down to $1$, sweep $i$ from $0$ to $n - d - 1$ counting consecutive compatible positions `run`. The first $d$ that achieves `run === d` gives the maximum length $2d$.

---

## 3. Algorithmic Complexity

| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(n^2)$ per testcase | Outer loop on $d \le n/2$, inner linear scan of $n - d$ steps ($\sum n \le 5000$). |
| **Space Complexity** | $O(1)$ auxiliary | Only scalar counters over the input string. |

---

## 4. Edge Cases & Boundary Conditions
- **$n = 1$:** Loop `d = n >> 1` starts at `0` and skips, returning `0`.
- **All `?` of odd length (e.g., `?????`):** Largest even length is $2 \lfloor n/2 \rfloor = 4$.
- **No match possible:** Returns `0`.
