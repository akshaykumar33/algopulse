# Longest Substring of One Repeating Character (LeetCode LC-2213)

- **Platform / ID:** LeetCode [LC-2213](https://leetcode.com/problems/longest-substring-of-one-repeating-character/) (`Hard`)
- **Solution File:** `longestSubstringOfOneRepeatingCharacter.js`

## Core Intuition
Maintain a segment tree over the character array `chars`. Each node covering $[l, r]$ stores:
- `pref`: length of the longest single-character prefix of $[l, r]$,
- `suff`: length of the longest single-character suffix of $[l, r]$,
- `best`: length of the longest single-character substring inside $[l, r]$.

When merging left $[l, \text{mid}]$ and right $[\text{mid}+1, r]$, if `chars[mid] === chars[mid+1]`, the two runs bridge across the midpoint (`suff[lc] + pref[rc]`) and extend `pref`/`suff` when a child is uniform.

## Complexity
- **Time:** $O(n + k \log n)$.
- **Space:** $O(n)$ using flat `Int32Array`s.
