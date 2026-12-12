# Length of the Longest Valid Substring (LeetCode LC-2781)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-2781](https://leetcode.com/problems/length-of-the-longest-valid-substring/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `lengthOfTheLongestValidSubstring.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. Each `forbidden[i]` has length $\le 10$, so encode every forbidden string reversely in base 27 (`ch - 96` in `1..26`) into a collision-free JS safe integer (`27^{10} < 2.1 \cdot 10^{14} < 2^{53}`).
2. Slide `right` from `0` to `n - 1` and scan `j` backwards up to `max(left, right - maxLen + 1)` computing the same reverse base-27 hash.
3. Whenever `word[j..right]` is in `bad`, shrink `left` to `j + 1` and break immediately because any smaller `j` yields a tighter window already invalidated.

---

## 3. Algorithmic Complexity

| Dimension | Bound |
|---|:---:|
| **Time Complexity** | $O(N \cdot L_{\max} + \sum |\text{forbidden}[i]|)$ |
| **Space Complexity** | $O(|\text{forbidden}|)$ |

---

## 4. Edge Cases & Boundary Conditions
- Single-character forbidden strings shrink `left` to `right + 1`, giving window length `0`.
- Non-zero digits `1..26` in base `27` prevent prefix/leading-zero hash collisions.

---

## 5. Idiomatic Implementation
```javascript
// Reference: solutions/lengthOfTheLongestValidSubstring.js
```