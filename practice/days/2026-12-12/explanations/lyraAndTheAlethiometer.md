# Lyra and the Alethiometer (CodeChef CC-ALETHIO)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-ALETHIO](https://www.codechef.com/problems/ALETHIO)
- **Difficulty / Rating:** 1865
- **Tags:** codechef, strings, greedy
- **Solution File:** `lyraAndTheAlethiometer.js`
- **Starter Template:** `templates/codechef.js`

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Optimal Letter Replacement:** Any substring containing at most one uppercase letter maximizes its numeric value by replacing that letter (if present) with `'9'`.
2. **Arbitrary-Precision Comparison:** Since $|S| \le 1000$, valid substrings can have up to $1000$ digits, far exceeding 64-bit integers and IEEE-754 precision. We strip leading `'0'`s (keeping `"0"` for all-zero runs) and compare by string length first, then lexicographically.
3. **Enumeration:** Test the original string (`rep = -1`) plus every single letter index replaced with `'9'`, extracting all maximal contiguous digit runs.

```mermaid
flowchart TD
    A[Read single string S] --> B[Scan S with no replacements]
    B --> C[For each letter index i, treat S i as '9']
    C --> D[Extract maximal digit runs & strip leading zeros]
    D --> E[Track maximum via length then lexicographical compare]
```

## 3. Algorithmic Complexity
| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(|S|^2)$ | Up to $|S| \le 1000$ scans of length $|S|$. |
| **Space Complexity** | $O(|S|)$ | Stores candidate substrings of length at most $|S|$. |

## 4. Edge Cases & Boundary Conditions
- **Single Testcase:** No $T$ in input.
- **Leading Zeros / All Zeros:** `"06454"` strips to `"6454"`, `"000"` strips to `"0"`.
- **Huge Numbers:** Up to $1000$-digit outputs handled exactly via string comparison.
