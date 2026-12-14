# Count the Number of Powerful Integers (LeetCode LC-2999)

- **Platform / ID:** LeetCode [LC-2999](https://leetcode.com/problems/count-the-number-of-powerful-integers/) (`Hard`)
- **Solution File:** `countTheNumberOfPowerfulIntegers.js`

## Core Intuition
Compute `countUpTo(finish) - countUpTo(start - 1)`, where `countUpTo(x)` counts positive integers $\le x$ ending with suffix `s` and having all digits $\le \text{limit}$.

For a bound string `str` of length $L \ge |s|$, the prefix has length $P = L - |s|$. Iterating left-to-right over the $P$ prefix digits:
- If `str[i] > limit`, all $(\text{limit}+1)^{P-i}$ remaining prefix choices are strictly smaller than `str[0..P-1]`.
- Otherwise, digits $< \text{str}[i]$ contribute $\text{str}[i] \cdot (\text{limit}+1)^{P-1-i}$ combinations.
- If the prefix matches `str[0..P-1]` completely, add 1 iff `str.slice(P) >= s`.

## Complexity
- **Time:** $O(\log_{10}(\text{finish}))$.
- **Space:** $O(\log_{10}(\text{finish}))$.
