# Odd Even Jump (LeetCode LC-975)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-975](https://leetcode.com/problems/odd-even-jump/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `oddEvenJump.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. Sorting indices by `(arr[i], i)` ascending and scanning with a monotonic decreasing index stack yields each index’s unique odd-jump target `oddNext[i]`; sorting by `(-arr[i], i)` yields `evenNext[i]`.
2. Right-to-left DP propagates `odd[i] = even[oddNext[i]]` and `even[i] = odd[evenNext[i]]`; every starting index begins with an odd jump, so the answer is `sum(odd)`.

---

## 3. Algorithmic Complexity

| Dimension | Bound |
|---|:---:|
| **Time Complexity** | $O(N \log N)$ |
| **Space Complexity** | $O(N)$ |

---

## 4. Edge Cases & Boundary Conditions
- Duplicate values always break ties by smallest index `j > i`.
- `n = 1` always returns `1`.

---

## 5. Idiomatic Implementation
```javascript
// Reference: solutions/oddEvenJump.js
```
