# Substring with Concatenation of All Words (LeetCode LC-30)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-30](https://leetcode.com/problems/substring-with-concatenation-of-all-words/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `substringWithConcatenationOfAllWords.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. Partition starting positions into `wLen` residue classes (`offset = 0..wLen-1`) and run a word-aligned sliding window over integer word IDs.
2. Track touched IDs in an array so resetting on an invalid word takes $O(1)$ amortized time instead of clearing the full frequency array.

---

## 3. Algorithmic Complexity

| Dimension | Bound |
|---|:---:|
| **Time Complexity** | $O(N \cdot W + M \cdot W)$ |
| **Space Complexity** | $O(M \cdot W)$ |

---

## 4. Edge Cases & Boundary Conditions
- `s.length < words.length * words[0].length` returns `[]`.
- Duplicate words in `words` and overlapping valid concatenations (`[6, 9, 12]`).

---

## 5. Idiomatic Implementation
```javascript
// Reference: solutions/substringWithConcatenationOfAllWords.js
```
