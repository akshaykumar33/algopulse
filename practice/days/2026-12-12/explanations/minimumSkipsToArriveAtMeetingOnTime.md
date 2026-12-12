# Minimum Skips to Arrive at Meeting On Time (LeetCode LC-1883)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-1883](https://leetcode.com/problems/minimum-skips-to-arrive-at-meeting-on-time/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `minimumSkipsToArriveAtMeetingOnTime.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. Avoid floating-point precision bugs by scaling all times by `speed`: traversing road $i$ takes `dist[i]` scaled units, and resting rounds up to the next multiple of `speed`.
2. Let `dp[j]` be the minimum scaled time after processing road $i$ using $j$ skips. Without skipping road $i$, round `dp[j] + dist[i]` up to a multiple of `speed`; with skipping, transition from `dp[j - 1] + dist[i]` without rounding.
3. The final road has no rest after it, so return the smallest $j$ with `dp[j] + dist[n - 1] <= hoursBefore * speed`.

---

## 3. Algorithmic Complexity

| Dimension | Bound |
|---|:---:|
| **Time Complexity** | $O(N^2)$ |
| **Space Complexity** | $O(N)$ |

---

## 4. Edge Cases & Boundary Conditions
- `n = 1` requires no rests; directly check `dist[0] <= hoursBefore * speed`.
- Exact multiples of `speed` (`rem === 0`) incur zero wait time even without using a skip.

---

## 5. Idiomatic Implementation
```javascript
// Reference: solutions/minimumSkipsToArriveAtMeetingOnTime.js
```