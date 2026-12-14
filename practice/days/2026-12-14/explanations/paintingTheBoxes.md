# Painting the Boxes (CodeChef CC-PAINTBOX)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-PAINTBOX](https://www.codechef.com/problems/PAINTBOX)
- **Difficulty / Rating:** 2411
- **Solution File:** `paintingTheBoxes.js`

## 2. Core Intuition
Maintain an iterative bottom-up segment tree over the $N$ boxes. Each node stores its leftmost and rightmost colors, maximal monochromatic prefix and suffix lengths, and the number of valid length-$W$ monochromatic windows inside its range. When merging two adjacent halves whose boundary colors match (with suffix $a$ on the left and prefix $b$ on the right), the window count increases by $\max(0, a + b - W + 1) - \max(0, a - W + 1) - \max(0, b - W + 1)$.

## 3. Complexity
- **Time:** $O(N + Q \log N)$ per test case.
- **Space:** $O(N)$.
