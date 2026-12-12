# Permutation Sequence (LeetCode LC-60)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-60](https://leetcode.com/problems/permutation-sequence/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `permutationSequence.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. Using the factorial number system (Lehmer code), the $(k-1)$-th permutation fixes each remaining digit from left to right.
2. With $i$ positions remaining, each block of first-digit choices has size $(i - 1)!$, so index `Math.floor(rem / fact[i - 1])` in the sorted remaining digits is chosen and removed, and `rem %= fact[i - 1]`.

---

## 3. Algorithmic Complexity

| Dimension | Bound |
|---|:---:|
| **Time Complexity** | $O(N^2)$ |
| **Space Complexity** | $O(N)$ |

---

## 4. Edge Cases & Boundary Conditions
- `n = 1, k = 1` returns `"1"`.
- `k = n!` selects the last element at every step (`"n...1"`).

---

## 5. Idiomatic Implementation
```javascript
// Reference: solutions/permutationSequence.js
```