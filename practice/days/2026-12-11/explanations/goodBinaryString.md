# Good Binary String (CodeChef CC-GDST)

- **Platform:** CodeChef ([CC-GDST](https://www.codechef.com/problems/GDST)) | **Rating:** 1921 | **File:** `goodBinaryString.js`

## Core Intuition
- A binary string of even length $N$ is *good* iff every adjacent pair $(S_{2j}, S_{2j+1})$ ($0 \le j < N/2$) has equal characters ($S_{2j} = S_{2j+1}$).
- If $S_{2j} = S_{2j+1}$, an alternating subsequence cannot contain both indices $2j$ and $2j+1$ (they would be adjacent equal characters in the subsequence), so neither can be flipped.
- If $S_{2j} \ne S_{2j+1}$, exactly one of the two must be flipped — and every such bad pair contains one `'0'` and one `'1'`.
- Therefore, scanning bad pairs from left to right and alternating between picking the `'0'` index and the `'1'` index always forms a valid alternating subsequence that fixes every pair, so a solution always exists.

## Complexity
- **Time:** $O(N)$ per test case ($\sum N \le 3 \cdot 10^5$).
- **Space:** $O(N)$ for storing chosen indices.

## Edge Cases
- When all pairs already match ($M = 0$), output `0` (empty subsequence).
- Output uses 1-based indices.
