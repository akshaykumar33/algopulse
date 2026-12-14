# Find Minimum Time to Finish All Jobs (LeetCode LC-1723)

- **Platform / ID:** LeetCode [LC-1723](https://leetcode.com/problems/find-minimum-time-to-finish-all-jobs/) (`Hard`)
- **Solution File:** `findMinimumTimeToFinishAllJobs.js`

## Core Intuition
Binary search the maximum allowed worker load `limit` in $[\max(\text{jobs}), \sum \text{jobs}]$. For a candidate `limit`, sort `jobs` descending and check feasibility via DFS with three key prunings:
1. Skip assigning a job to a worker whose current load equals an earlier worker's load (symmetry breaking).
2. If assigning `cur` to an empty worker fails, fail immediately (all empty workers are equivalent).
3. If `work[j] + cur === limit` fails, fail immediately (any valid completion could swap `cur` with the remaining jobs filling worker `j`).

## Complexity
- **Time:** $O(\log(\sum \text{jobs}) \cdot \text{pruned DFS})$ ($n \le 12$).
- **Space:** $O(n + k)$.
