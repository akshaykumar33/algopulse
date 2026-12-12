# [CC-J3 — The N Queens Puzzle Revisited](https://www.codechef.com/problems/J3)

**Platform:** CodeChef | **Rating / Difficulty:** 1925 | **Tags:** codechef

## 1. Intuition & Core Invariant
Blocked cells split each row, main diagonal ($r - c$), and anti-diagonal ($r + c$) into independent contiguous unblocked segments. Each segment may hold at most one queen, and every column must hold exactly one queen.

## 2. Algorithm Walkthrough
1. Assign segment IDs `rowSeg`, `d1Seg`, and `d2Seg` to every unblocked cell.
2. Order columns by Minimum Remaining Values (fewest unblocked rows) and construct an initial greedy min-conflict placement.
3. Iteratively pick a conflicted column and move its queen to a conflict-minimizing row (with periodic random kicks and restarts) until zero conflicts remain.

## 3. Complexity
- **Time Complexity:** Typically $O(N^2)$ per test case.
- **Space Complexity:** $O(N^2)$ for board and segment IDs.

## 4. Reference Solution
See [theNQueensPuzzleRevisited.js](file:///d:/pro/CP/practice/days/2026-12-12/solutions/theNQueensPuzzleRevisited.js).
