# [632C — The Smallest String Concatenation](https://codeforces.com/problemset/problem/632/C)

**Platform:** Codeforces | **Rating / Difficulty:** 1700 | **Tags:** sortings, strings

## 1. Intuition & Core Invariant
In any optimal concatenation, adjacent strings $a$ and $b$ satisfy $a + b \le b + a$ lexicographically; otherwise swapping them strictly improves the concatenation while leaving the prefix and suffix unchanged.
Since the relation $a + b < b + a$ defines a strict weak ordering, sorting all strings by comparing $a + b$ against $b + a$ produces the lexicographically minimum concatenation.

## 2. Algorithm Walkthrough
1. Read all $n$ strings into `arr`.
2. Sort `arr` with a zero-allocation comparator checking character-by-character across `a + b` vs `b + a`.
3. Concatenate with `arr.join('')` and print.

## 3. Complexity
- **Time Complexity:** $O(\sum |a_i| \log n)$.
- **Space Complexity:** $O(\sum |a_i|)$.

## 4. Reference Solution
See `solutions/theSmallestStringConcatenation.js`.
