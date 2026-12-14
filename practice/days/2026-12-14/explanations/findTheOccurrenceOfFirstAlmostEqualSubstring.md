# Find the Occurrence of First Almost Equal Substring (LeetCode LC-3303)

- **Platform / ID:** LeetCode [LC-3303](https://leetcode.com/problems/find-the-occurrence-of-first-almost-equal-substring/) (`Hard`)
- **Solution File:** `findTheOccurrenceOfFirstAlmostEqualSubstring.js`

## Core Intuition
A substring $s[i..i+m-1]$ differs from `pattern` in at most 1 character if and only if the longest common prefix $\text{lcp}(i)$ and longest common suffix $\text{lcs}(i)$ satisfy:
$$\text{lcp}(i) + \text{lcs}(i) \ge m - 1$$
Compute all $\text{lcp}(i)$ in linear time with the Z-function on `pattern + '#' + s`, and all $\text{lcs}(i)$ with the Z-function on `rev(pattern) + '#' + rev(s)`. Return the smallest $i \in [0, n - m]$ passing the check.

## Complexity
- **Time:** $O(n + m)$.
- **Space:** $O(n + m)$.
