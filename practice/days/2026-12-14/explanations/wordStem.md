# Word Stem (CC-STEM)

- **Link:** [STEM](https://www.codechef.com/problems/STEM)
- **Core Insight:** Any common substring of all $n$ words must appear as a substring of $w_0$. With $|w_0| \le 20$ and $n \le 10$, checking all substrings of $w_0$ from longest to shortest suffices.
- **Algorithm:** Iterate length `l` from `w0.length` down to `1`, collect all substrings of length `l` present in every word, sort lexicographically, and return the first match.
- **Complexity:** $O(|w_0|^3 \cdot n)$ time, $O(|w_0|^2)$ space.
