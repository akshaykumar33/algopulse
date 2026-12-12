# Minimum Distance (CodeChef CC-CIELDIST)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-CIELDIST](https://www.codechef.com/problems/CIELDIST)
- **Rating:** 1646
- **Solution File:** `minimumDistancecccieldist.js`

## 2. Core Intuition & Algorithm
The two restaurants lie on circles centered at $S$ and $T$ with radii $DS$ and $DT$, where $|ST| = D$.

By the triangle inequality between the two centers and the two points on the circles:
- If $D > DS + DT$, the circles are disjoint and the closest points are at distance $D - DS - DT$.
- If $DS > D + DT$, circle $T$ lies strictly inside circle $S$ and the closest distance is $DS - D - DT$.
- If $DT > D + DS$, circle $S$ lies strictly inside circle $T$ and the closest distance is $DT - D - DS$.
- Otherwise the circles intersect or touch, so the two restaurants can coincide at distance `0`.

Hence the exact minimum distance is $\max(0, D - DS - DT, DS - D - DT, DT - D - DS)$.

## 3. Complexity
- **Time Complexity:** $O(1)$ per test case.
- **Space Complexity:** $O(1)$ auxiliary.
