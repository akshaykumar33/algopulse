# Minimum Difficulty of a Job Schedule (LeetCode LC-1335)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-1335](https://leetcode.com/problems/minimum-difficulty-of-a-job-schedule/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `minimumDifficultyOfAJobSchedule.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. Partitioning `n` jobs into `d` non-empty contiguous subarrays requires `n >= d`; otherwise return `-1`.
2. Let `dp[i]` be the minimum total difficulty for scheduling the first `i` jobs in the current number of days.
3. For each day `2..d` and endpoint `i`, scan `j` backwards from `i - 1` down to `day - 1`, maintaining the running maximum `curMax = max(jobDifficulty[j..i-1])` and updating `ndp[i] = min(ndp[i], dp[j] + curMax)`.

---

## 3. Algorithmic Complexity

| Dimension | Bound |
|---|:---:|
| **Time Complexity** | $O(N^2 \cdot D)$ |
| **Space Complexity** | $O(N)$ |

---

## 4. Edge Cases & Boundary Conditions
- `n < d` immediately returns `-1`.
- `d = 1` returns the global maximum of `jobDifficulty`.
- `jobDifficulty[i] = 0` values still work cleanly because `INF = 1e9` dwarfs the maximum possible total `10 * 1000`.

---

## 5. Idiomatic Implementation
```javascript
// Reference: solutions/minimumDifficultyOfAJobSchedule.js
```