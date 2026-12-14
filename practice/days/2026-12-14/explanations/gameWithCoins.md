# Game with Coins (Codeforces 245C)

- **ID:** 245C | **Rating:** 1700 | **File:** `solutions/gameWithCoins.js`

## Core Insight
Every move selects $x \ge 1$ with $2x + 1 \le n$ and decrements chests $x, 2x, 2x+1$. If $n < 3$ or $n$ is even, chest $n$ can never be covered by any valid move, so the answer is `-1`. For odd $n \ge 3$, processing internal nodes $x$ from $(n-1)/2$ down to $2$, chests $2x$ and $2x+1$ are only affected by move $x$ among remaining moves $\le x$, so we must perform $\max(0, a_{2x}, a_{2x+1})$ moves at $x$ (which also decreases $a_x$). Any remaining coins in $a_x$ are better cleared by its parent $\lfloor x/2 \rfloor$. Finally, at $x = 1$, $\max(0, a_1, a_2, a_3)$ moves clear the root triple.

## Complexity
- **Time:** $O(n)$
- **Space:** $O(n)$
