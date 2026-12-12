# Maximize Palindrome Length From Subsequences (LeetCode LC-1771)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-1771](https://leetcode.com/problems/maximize-palindrome-length-from-subsequences/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `maximizePalindromeLengthFromSubsequences.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. Concatenate `s = word1 + word2` of length `n = n1 + n2`. Any valid palindrome subsequence taking at least one character from `word1` and one from `word2` must have its outermost matching pair `(s[i], s[j])` with `i < n1 <= j` and `s[i] === s[j]`.
2. Once an outer matching pair `(i, j)` spanning the boundary `n1` is chosen, any palindromic subsequence inside `s[i+1..j-1]` (including empty) extends it into a valid palindrome.
3. Running standard Longest Palindromic Subsequence (LPS) DP `dp[i][j]` on `s` and updating `ans` only when `s[i] === s[j]` and `i < n1 <= j` enforces non-empty contributions from both strings.

```mermaid
flowchart TD
    A["Concatenate s = word1 + word2"] --> B["Bottom-up LPS DP: i from n-1 down to 0"]
    B --> C{"s[i] == s[j]?"}
    C -- Yes --> D["dp[j] = 2 + inner LPS"]
    D --> E{"i < n1 and j >= n1?"}
    E -- Yes --> F["ans = max(ans, dp[j])"]
    C -- No --> G["dp[j] = max(prev[j], dp[j-1])"]
```

---

## 3. Algorithmic Complexity

| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O((n_1 + n_2)^2)$ | Nested loop over all `(i, j)` pairs in `s` (`n <= 2000`). |
| **Space Complexity** | $O(n_1 + n_2)$ | Two rolling `Int32Array(n)` rows instead of an `n x n` matrix. |

---

## 4. Edge Cases & Boundary Conditions
- No shared characters between `word1` and `word2` (`ans = 0`, even if each word alone contains palindromes).
- Adjacent boundary match `i = n1 - 1, j = n1` yielding length 2.
- Maximum `n1 = n2 = 1000` (`n = 2000`) runs in `< 10ms` with rolling arrays.

---

## 5. Idiomatic Implementation
```javascript
// Reference: solutions/maximizePalindromeLengthFromSubsequences.js
```
