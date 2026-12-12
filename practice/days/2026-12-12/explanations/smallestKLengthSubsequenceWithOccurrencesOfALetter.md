# Smallest K-Length Subsequence With Occurrences of a Letter (LeetCode LC-2030)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-2030](https://leetcode.com/problems/smallest-k-length-subsequence-with-occurrences-of-a-letter/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `smallestKLengthSubsequenceWithOccurrencesOfALetter.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. Maintain a monotonic increasing character stack `st` of at most `k` characters while tracking `cnt` (copies of `letter` in `st`) and `remLetter` (copies of `letter` in `s[i..n-1]`).
2. Pop `st` top if `top > ch`, enough total characters remain to still reach length `k` (`st.length - 1 + n - i >= k`), and popping `top` will not prevent reaching `repetition` copies of `letter`.
3. Push `ch` when `st.length < k` only if `ch === letter` or enough free slots remain for needed `letter`s (`k - st.length > repetition - cnt`).

---

## 3. Algorithmic Complexity

| Dimension | Bound |
|---|:---:|
| **Time Complexity** | $O(N)$ |
| **Space Complexity** | $O(K)$ |

---

## 4. Edge Cases & Boundary Conditions
- `k === repetition` forces every chosen character to be `letter`.
- When `cnt` already exceeds `repetition`, `repetition - cnt` is negative so non-`letter` characters can fill remaining slots.

---

## 5. Idiomatic Implementation
```javascript
// Reference: solutions/smallestKLengthSubsequenceWithOccurrencesOfALetter.js
```