# Game of chess unfinished (Codeforces 42B)

## 1. Problem Overview
- **Platform:** Codeforces
- **Problem ID:** [42B](https://codeforces.com/problemset/problem/42/B)
- **Difficulty / Rating:** 1700
- **Tags:** implementation
- **Solution File:** `gameOfChessUnfinished.js`
- **Starter Template:** `templates/codeforces.js`

## 2. Core Intuition & Logic
- White checkmates Black if and only if the Black king is currently under attack by at least one rook and every $8$-neighbor square $(nr, nc)$ on the board is also attacked by White.
- When testing whether $(nr, nc)$ is attacked, remove the Black king from its original square (so it cannot shield a square behind it) and remove any rook standing on $(nr, nc)$ (simulating capture to check if that rook is defended).

## 3. Complexity
- **Time Complexity:** $O(1)$
- **Space Complexity:** $O(1)$
