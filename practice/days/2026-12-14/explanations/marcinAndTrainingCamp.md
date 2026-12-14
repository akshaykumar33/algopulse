# Marcin and Training Camp (Codeforces 1210B)

## 1. Problem Overview
- **Platform:** Codeforces
- **Problem ID:** [1210B](https://codeforces.com/problemset/problem/1210/B)
- **Difficulty / Rating:** 1700
- **Tags:** brute force, greedy
- **Solution File:** `marcinAndTrainingCamp.js`
- **Starter Template:** `templates/codeforces.js`

## 2. Core Intuition & Logic
- A group $S$ of size $\ge 2$ is calm if and only if every $x \in S$ has some $y \in S \setminus \{x\}$ with $a_x \subseteq a_y$.
- In any calm group, any $\subseteq$-maximal mask $m$ must appear at least twice in $S$, and conversely every student whose mask is a subset of any duplicated mask $m \in D$ can be included without upsetting anyone.
- Split each $60$-bit mask into two $30$-bit integers for fast `Int32Array` bitwise subset checks against the set $D$ of masks appearing at least twice.

## 3. Complexity
- **Time Complexity:** $O(n \log n + n |D|)$
- **Space Complexity:** $O(n)$
