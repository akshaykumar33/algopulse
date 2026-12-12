# Lexicographically Smallest Beautiful String (LeetCode LC-2663)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-2663](https://leetcode.com/problems/lexicographically-smallest-beautiful-string/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `lexicographicallySmallestBeautifulString.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. A string has no palindrome substring of length $\ge 2$ if and only if no character equals its neighbor (`s[i] !== s[i - 1]`) or the character two steps back (`s[i] !== s[i - 2]`).
2. Scan from right to left (`i = n - 1` down to `0`) to find the rightmost position where `s[i]` can be incremented to some `c < k` without creating a length-2 or length-3 palindrome.
3. Greedily fill suffix `i + 1 .. n - 1` with the smallest valid character in `[0, k)` avoiding the previous two characters (guaranteed to exist since $k \ge 4$).

---

## 3. Algorithmic Complexity

| Dimension | Bound |
|---|:---:|
| **Time Complexity** | $O(N \cdot K)$ |
| **Space Complexity** | $O(N)$ |

---

## 4. Edge Cases & Boundary Conditions
- When `s` is already the lexicographically largest beautiful string for alphabet size `k`, return `""`.
- `n = 1` increments the single character if `< k - 1`, otherwise returns `""`.

---

## 5. Idiomatic Implementation
```javascript
// Reference: solutions/lexicographicallySmallestBeautifulString.js
```