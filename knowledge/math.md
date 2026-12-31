# Mathematics & Parity Invariants — Algorithmic Patterns & Knowledge Base

## 1. Core Principles & Mental Model
Mathematical competitive programming problems require discovering conservation laws, parity invariants, closed-form equations, or boundary conditions that eliminate the need for step-by-step simulation.

### Fundamental Concepts:
1. **Parity Invariant:** The sum or difference of two integers has the same parity as their XOR. Operations like adding/subtracting 1 change parity; adding/subtracting 2 preserves parity.
2. **Floor / Ceil Arithmetic:** 
   - Integer division rounding up: $\lceil \frac{A}{B} \rceil = \lfloor \frac{A + B - 1}{B} \rfloor$ (for $A, B > 0$).
   - In JavaScript: `Math.floor((A + B - 1) / B)` or `Math.ceil(A / B)`.
3. **Pigeonhole Principle:** If $n$ items are placed into $m$ containers and $n > m$, at least one container must contain at least $\lceil n / m \rceil$ items.

---

## 2. Recognition Signals ("When you see X, think Y")
- **$N \ge 10^9$ or $T \le 10^5$ with large values:** $\implies O(1)$ closed-form mathematical formula.
- **"Determine if it is possible to make all elements equal":** $\implies$ Check total sum divisibility or invariant preservation.
- **"Divide array into equal parts":** $\implies$ Total sum must be even; check subset sum or parity.
- **"Coordinate distance / Manhattan distance":** $\implies |x_1 - x_2| + |y_1 - y_2|$; parity of Manhattan distance is invariant under orthogonal steps.

---

## 3. Key Mathematical Theorems & Formulas
1. **Arithmetic Progression Sum:**
   $$S_n = \frac{n(a_1 + a_n)}{2} = \frac{n(2a + (n-1)d)}{2}$$
2. **Sum of First $N$ Integers:**
   $$\sum_{i=1}^n i = \frac{n(n+1)}{2}$$
3. **Parity Addition Rules:**
   - $\text{Even} \pm \text{Even} = \text{Even}$
   - $\text{Odd} \pm \text{Odd} = \text{Even}$
   - $\text{Even} \pm \text{Odd} = \text{Odd}$
   - Sum of $K$ odd numbers is odd if and only if $K$ is odd.

---

## 4. Node.js / JavaScript Implementation Patterns & Traps

### Pattern: Safe Ceiling Integer Division
```javascript
// Safe integer division rounding up (for positive a, b)
function ceilDiv(a, b) {
  return Math.floor((a + b - 1) / b);
}
```

### Pattern: Large Number Safety Check ($2^{53} - 1$)
```javascript
// If product exceeds 9e15, use BigInt
const a = 1000000000;
const b = 1000000000;
// a * b = 1e18 > 9e15 -> USE BIGINT!
const safeProduct = BigInt(a) * BigInt(b);
```

### Critical Traps:
- **Integer Division in JavaScript:** In JS, `/` produces a float (`7 / 2 === 3.5`). You MUST explicitly wrap in `Math.floor(a / b)` or `Math.trunc(a / b)`. Bitwise `(a / b) | 0` only works up to $2^{31}-1$ (wraps at $2.14 \times 10^9$)!
- **Negative Modulo:** In JavaScript, `-5 % 3 === -2` (not 1). Safe modulo:
  ```javascript
  const mod = (n, m) => ((n % m) + m) % m;
  ```

---

## 5. Sub-Patterns & Archetypes
1. **Sum & Parity Balance:** Checking if sum of elements allows even split into two subsets (e.g. `Fair Division`).
2. **Coordinate Displacement Invariants:** Measuring distance on grids via Manhattan metric and checking reachability in $K$ steps ($K \ge \text{dist}$ and $(K - \text{dist}) \pmod 2 == 0$).
3. **Prefix Arithmetic Progressions:** Calculating consecutive step costs where the $k$-th step costs $k$.

---

## 6. Solved Problems Catalog & Takeaways

| Problem | Platform | Rating | Solution File | Core Insight / Takeaway |
|---|---|---|---|---|
| [Watermelon](https://codeforces.com/problemset/problem/4/A) | `Codeforces` | `800` | `watermelon.js` | $w$ can be split into two positive even parts iff $w$ is even and $w \ge 4$. |
| [Collecting Coins](https://codeforces.com/problemset/problem/1294/A) | `Codeforces` | `800` | `collectingCoins.js` | Total sum $(a+b+c+n)$ must be divisible by 3 and $n \ge$ deficit to reach $\max(a,b,c)$. |
| [Magical Sticks](https://codeforces.com/problemset/problem/1371/A) | `Codeforces` | `800` | `magicalSticks.js` | Pair sticks $i + (n - i)$ to form equal sticks: result is $\lceil n / 2 \rceil = \lfloor (n + 1) / 2 \rfloor$. |
| [Minimize!](https://codeforces.com/problemset/problem/2009/A) | `Codeforces` | `800` | `minimize.js` | $(c - a) + (b - c) = b - a$ for any $c \in [a, b]$. Independent of $c$! |

---
| [Domino piling](https://codeforces.com/problemset/problem/50/A) | `undefined` | `800` | `dominoPiling.js` | Key algorithmic application from Day 2026-09-25. |
| [Candies and Two Sisters](https://codeforces.com/problemset/problem/1335/A) | `undefined` | `800` | `candiesAndTwoSisters.js` | Key algorithmic application from Day 2026-09-26. |
| [Only Pluses](https://codeforces.com/problemset/problem/1992/A) | `undefined` | `800` | `onlyPluses.js` | Key algorithmic application from Day 2026-09-27. |
| [Buttons](https://codeforces.com/problemset/problem/1858/A) | `undefined` | `800` | `buttons.js` | Key algorithmic application from Day 2026-09-27. |
| [Two Vessels](https://codeforces.com/problemset/problem/1872/A) | `undefined` | `800` | `twoVessels.js` | Key algorithmic application from Day 2026-09-27. |
| [Sum of Round Numbers](https://codeforces.com/problemset/problem/1352/A) | `Codeforces` | `800` | `sumOfRoundNumbers.js` | Key algorithmic application from Day 2026-09-28. |
| [One and Two](https://codeforces.com/problemset/problem/1788/A) | `Codeforces` | `800` | `oneAndTwo.js` | Key algorithmic application from Day 2026-09-28. |
| [Game with Integers](https://codeforces.com/problemset/problem/1899/A) | `Codeforces` | `800` | `gameWithIntegers.js` | Key algorithmic application from Day 2026-09-28. |
| [Following Directions](https://codeforces.com/problemset/problem/1791/B) | `Codeforces` | `800` | `followingDirections.js` | Key algorithmic application from Day 2026-09-29. |
| [Most Unstable Array](https://codeforces.com/problemset/problem/1353/A) | `Codeforces` | `800` | `mostUnstableArray.js` | Key algorithmic application from Day 2026-09-29. |
| [Calculating Function](https://codeforces.com/problemset/problem/486/A) | `Codeforces` | `800` | `calculatingFunction.js` | Key algorithmic application from Day 2026-09-30. |
| [Ordinary Numbers](https://codeforces.com/problemset/problem/1520/B) | `Codeforces` | `800` | `ordinaryNumbers.js` | Key algorithmic application from Day 2026-09-30. |
| [New World, New Me, New Array](https://codeforces.com/problemset/problem/2072/A) | `Codeforces` | `800` | `newWorldNewMeNewArray.js` | Key algorithmic application from Day 2026-09-30. |
| [Chess For Three](https://codeforces.com/problemset/problem/1973/A) | `Codeforces` | `900` | `chessForThree.js` | Key algorithmic application from Day 2026-09-30. |
| [Sandwiches](https://www.codechef.com) | `CodeChef` | `500` | `sandwiches.js` | Resource bottleneck formulation: min(floor(B/2), H + C). |
| [Chocolate Cutting](https://www.codechef.com) | `CodeChef` | `500` | `chocolateCutting.js` | Grid line bipartition parity: rectangle N x M can be split into two equal pieces with a parallel cut iff N is even or M is even. |
| [Staircase Edits](https://www.codechef.com) | `CodeChef` | `1000` | `staircaseEdits.js` | Arithmetic invariant transformation: array is staircase iff A[i] - i = C. Minimum edits is N - max_freq(A[i] - i). |
| [Shuffle (Easy)](https://www.codechef.com) | `CodeChef` | `1200` | `shuffleEasy.js` | Permutation window-sort preimage counting: K! * K^(N - K) mod 998244353. |
| [MEX Game (Easy)](https://www.codechef.com) | `CodeChef` | `1200` | `mexGameEasy.js` | Arithmetic sum invariant under MEX preservation: sum_{x > M} (x - (M+1)) + sum_{x < M} x - M(M-1)/2. |
| [Shuffle (Hard)](https://www.codechef.com) | `CodeChef` | `1700` | `shuffleHard.js` | Preimage count of sliding window sort on general Q: K! * K^(prefix_maxima - 1). |
| [Divisibility Problem](https://codeforces.com/problemset/problem/1328/A) | `Codeforces` | `800` | `divisibilityProblem.js` | Key algorithmic application from Day 2026-10-01. |
| [Sum in Binary Tree](https://codeforces.com/problemset/problem/1843/C) | `Codeforces` | `800` | `sumInBinaryTree.js` | Key algorithmic application from Day 2026-10-01. |
| [Elephant](https://codeforces.com/problemset/problem/617/A) | `Codeforces` | `800` | `elephant.js` | Key algorithmic application from Day 2026-10-01. |
| [Yogurt Sale](https://codeforces.com/problemset/problem/1955/A) | `Codeforces` | `800` | `yogurtSale.js` | Bundle promotion optimization: compare 2*a <= b; if promo is cheaper, greedily buy floor(n/2)*b + (n%2)*a, else n*a. |
| [Legs](https://codeforces.com/problemset/problem/1996/A) | `Codeforces` | `800` | `legs.js` | Key algorithmic application from Day 2026-10-01. |
| [Permutation Swap](https://codeforces.com/problemset/problem/1828/B) | `Codeforces` | `900` | `permutationSwap.js` | Key algorithmic application from Day 2026-10-01. |
| [Make it Divisible by 25](https://codeforces.com/problemset/problem/1593/B) | `Codeforces` | `900` | `makeItDivisibleBy25.js` | Key algorithmic application from Day 2026-10-01. |
| [Everyone Loves to Sleep](https://codeforces.com/problemset/problem/1714/A) | `Codeforces` | `900` | `everyoneLovesToSleep.js` | Key algorithmic application from Day 2026-10-01. |
| [Wizard of Orz](https://codeforces.com/problemset/problem/1467/A) | `Codeforces` | `900` | `wizardOfOrz.js` | Key algorithmic application from Day 2026-10-02. |
| [PizzaForces](https://codeforces.com/problemset/problem/1555/A) | `Codeforces` | `900` | `pizzaForces.js` | Key algorithmic application from Day 2026-10-02. |
| [Vasilije in Cacak](https://codeforces.com/problemset/problem/1878/C) | `Codeforces` | `900` | `vasilijeInCacak.js` | Key algorithmic application from Day 2026-10-02. |
| [Board Moves](https://codeforces.com/problemset/problem/1353/C) | `Codeforces` | `1000` | `boardMoves.js` | Key algorithmic application from Day 2026-10-02. |
| [Minimum LCM](https://codeforces.com/problemset/problem/1765/M) | `Codeforces` | `1000` | `minimumLCM.js` | Key algorithmic application from Day 2026-10-02. |
| [Food Buying](https://codeforces.com/problemset/problem/1296/B) | `Codeforces` | `900` | `foodBuying.js` | Key algorithmic application from Day 2026-10-03. |
| [Mocha and Math](https://codeforces.com/problemset/problem/1559/A) | `Codeforces` | `900` | `mochaAndMath.js` | Key algorithmic application from Day 2026-10-03. |
| [Berland Poker](https://codeforces.com/problemset/problem/1359/A) | `Codeforces` | `1000` | `berlandPoker.js` | Key algorithmic application from Day 2026-10-03. |
| [Prime Subtraction](https://codeforces.com/problemset/problem/1238/A) | `Codeforces` | `900` | `primeSubtraction.js` | Key algorithmic application from Day 2026-10-04. |
| [Strange Partition](https://codeforces.com/problemset/problem/1471/A) | `Codeforces` | `900` | `strangePartition.js` | Key algorithmic application from Day 2026-10-04. |
| [XORinacci](https://codeforces.com/problemset/problem/1208/A) | `Codeforces` | `900` | `xORinacci.js` | Key algorithmic application from Day 2026-10-04. |
| [Drazil and Date](https://codeforces.com/problemset/problem/515/A) | `Codeforces` | `1000` | `drazilAndDate.js` | Key algorithmic application from Day 2026-10-04. |
| [Customising the Track](https://codeforces.com/problemset/problem/1543/B) | `Codeforces` | `900` | `customisingTheTrack.js` | Key algorithmic application from Day 2026-10-05. |
| [Perpendicular Segments](https://codeforces.com/problemset/problem/2026/A) | `Codeforces` | `900` | `perpendicularSegments.js` | Key algorithmic application from Day 2026-10-05. |
| [Maximums](https://codeforces.com/problemset/problem/1326/B) | `Codeforces` | `900` | `maximums.js` | Key algorithmic application from Day 2026-10-05. |
| [Left and Down](https://codeforces.com/problemset/problem/2125/B) | `Codeforces` | `900` | `leftAndDown.js` | Key algorithmic application from Day 2026-10-05. |
| [K-divisible Sum](https://codeforces.com/problemset/problem/1476/A) | `Codeforces` | `1000` | `kDivisibleSum.js` | Key algorithmic application from Day 2026-10-05. |
| [Pyramid of Bricks](https://www.codechef.com/problems/PYRAMID) | `CodeChef` | `Easy` | `pyramidOfBricks.js` | Closed-form quadratic solver for triangular sum k*(k+1)/2 <= N. |
| [Sasha and His Trip](https://codeforces.com/problemset/problem/1113/A) | `Codeforces` | `900` | `sashaAndHisTrip.js` | Key algorithmic application from Day 2026-10-06. |
| [Avoiding Zero](https://codeforces.com/problemset/problem/1427/A) | `Codeforces` | `900` | `avoidingZero.js` | Key algorithmic application from Day 2026-10-06. |
| [Rudolf and 121](https://codeforces.com/problemset/problem/1941/B) | `Codeforces` | `1000` | `rudolfAnd121.js` | Key algorithmic application from Day 2026-10-06. |
| [Theatre Square](https://codeforces.com/problemset/problem/1/A) | `Codeforces` | `1000` | `theatreSquare.js` | Key algorithmic application from Day 2026-10-06. |
| [Number of Apartments](https://codeforces.com/problemset/problem/1430/A) | `Codeforces` | `900` | `numberOfApartments.js` | Key algorithmic application from Day 2026-10-07. |
| [Cubes Sorting](https://codeforces.com/problemset/problem/1420/A) | `Codeforces` | `900` | `cubesSorting.js` | Key algorithmic application from Day 2026-10-07. |
| [Multiply by 2, divide by 6](https://codeforces.com/problemset/problem/1374/B) | `Codeforces` | `900` | `multiplyBy2DivideBy6.js` | Key algorithmic application from Day 2026-10-07. |
| [The Strict Teacher (Easy Version)](https://codeforces.com/problemset/problem/2005/B1) | `Codeforces` | `1000` | `theStrictTeacherEasyVersion.js` | Key algorithmic application from Day 2026-10-07. |
| [Dinner Time](https://codeforces.com/problemset/problem/2102/A) | `Codeforces` | `900` | `dinnerTime.js` | Key algorithmic application from Day 2026-10-08. |
| [Lunar New Year and Number Division](https://codeforces.com/problemset/problem/1106/C) | `Codeforces` | `900` | `lunarNewYearAndNumberDivision.js` | Key algorithmic application from Day 2026-10-08. |
| [Filling Diamonds](https://codeforces.com/problemset/problem/1339/A) | `Codeforces` | `900` | `fillingDiamonds.js` | Key algorithmic application from Day 2026-10-08. |
| [The number of positions](https://codeforces.com/problemset/problem/124/A) | `Codeforces` | `1000` | `theNumberOfPositions.js` | Key algorithmic application from Day 2026-10-08. |
| [Minimize Equal Sum Subarrays](https://codeforces.com/problemset/problem/1998/B) | `Codeforces` | `1000` | `minimizeEqualSumSubarrays.js` | Key algorithmic application from Day 2026-10-09. |
| [Parallelepiped](https://codeforces.com/problemset/problem/224/A) | `Codeforces` | `1100` | `parallelepiped.js` | Key algorithmic application from Day 2026-10-09. |
| [Permutation Minimization by Deque](https://codeforces.com/problemset/problem/1579/E1) | `Codeforces` | `1000` | `permutationMinimizationByDeque.js` | Key algorithmic application from Day 2026-10-10. |
| [Offshores](https://codeforces.com/problemset/problem/2194/B) | `Codeforces` | `1000` | `offshores.js` | Key algorithmic application from Day 2026-10-10. |
| [Consecutive Points Segment](https://codeforces.com/problemset/problem/1671/B) | `Codeforces` | `1000` | `consecutivePointsSegment.js` | Key algorithmic application from Day 2026-10-10. |
| [Maximum Rounding](https://codeforces.com/problemset/problem/1857/B) | `Codeforces` | `1100` | `maximumRounding.js` | Key algorithmic application from Day 2026-10-10. |
| [Relatively Prime Pairs](https://codeforces.com/problemset/problem/1051/B) | `Codeforces` | `1000` | `relativelyPrimePairs.js` | Key algorithmic application from Day 2026-10-11. |
| [Non-coprime Split](https://codeforces.com/problemset/problem/1872/C) | `Codeforces` | `1100` | `nonCoprimeSplit.js` | Key algorithmic application from Day 2026-10-11. |
| [Spring](https://codeforces.com/problemset/problem/2204/C) | `Codeforces` | `1000` | `spring.js` | Key algorithmic application from Day 2026-10-12. |
| [Water Lily](https://codeforces.com/problemset/problem/1199/B) | `Codeforces` | `1000` | `waterLily.js` | Key algorithmic application from Day 2026-10-12. |
| [Books Exchange (easy version)](https://codeforces.com/problemset/problem/1249/B1) | `Codeforces` | `1000` | `booksExchangeEasyVersion.js` | Key algorithmic application from Day 2026-10-13. |
| [Tavas and SaDDas](https://codeforces.com/problemset/problem/535/B) | `Codeforces` | `1100` | `tavasAndSaDDas.js` | Key algorithmic application from Day 2026-10-13. |
| [Special Numbers](https://codeforces.com/problemset/problem/1594/B) | `Codeforces` | `1100` | `specialNumbers.js` | Key algorithmic application from Day 2026-10-14. |
| [Sum of Odd Integers](https://codeforces.com/problemset/problem/1327/A) | `Codeforces` | `1100` | `sumOfOddIntegers.js` | Key algorithmic application from Day 2026-10-14. |
| [378QAQ and Mocha's Array](https://codeforces.com/problemset/problem/1975/B) | `Codeforces` | `1000` | `p378QAQAndMochaSArray.js` | Key algorithmic application from Day 2026-10-15. |
| [Boboniu Likes to Color Balls](https://codeforces.com/problemset/problem/1395/A) | `Codeforces` | `1000` | `boboniuLikesToColorBalls.js` | Key algorithmic application from Day 2026-10-15. |
| [Difference of GCDs](https://codeforces.com/problemset/problem/1708/B) | `Codeforces` | `1100` | `differenceOfGCDs.js` | Key algorithmic application from Day 2026-10-15. |
| [Division by Two and Permutation](https://codeforces.com/problemset/problem/1624/C) | `Codeforces` | `1100` | `divisionByTwoAndPermutation.js` | Key algorithmic application from Day 2026-10-15. |
| [GCD Length](https://codeforces.com/problemset/problem/1511/B) | `Codeforces` | `1100` | `gCDLength.js` | Key algorithmic application from Day 2026-10-16. |
| [Digits](https://codeforces.com/problemset/problem/2043/B) | `Codeforces` | `1100` | `digits.js` | Key algorithmic application from Day 2026-10-16. |
| [Uninteresting Number](https://codeforces.com/problemset/problem/2050/C) | `Codeforces` | `1200` | `uninterestingNumber.js` | Key algorithmic application from Day 2026-10-16. |
| [Yet Another Coin Problem](https://codeforces.com/problemset/problem/1934/B) | `Codeforces` | `1200` | `yetAnotherCoinProblem.js` | Key algorithmic application from Day 2026-10-16. |
| [Palindromic Subsequences](https://codeforces.com/problemset/problem/2056/C) | `Codeforces` | `1200` | `palindromicSubsequences.js` | Key algorithmic application from Day 2026-10-16. |
| [Vicious Labyrinth](https://codeforces.com/problemset/problem/2078/B) | `Codeforces` | `1100` | `viciousLabyrinth.js` | Key algorithmic application from Day 2026-10-17. |
| [Niko's Tactical Cards](https://codeforces.com/problemset/problem/2173/B) | `Codeforces` | `1100` | `nikoSTacticalCards.js` | Key algorithmic application from Day 2026-10-17. |
| [Fear of the Dark](https://codeforces.com/problemset/problem/1886/B) | `Codeforces` | `1200` | `fearOfTheDark.js` | Key algorithmic application from Day 2026-10-17. |
| [Binary Inversions](https://codeforces.com/problemset/problem/1760/E) | `Codeforces` | `1100` | `binaryInversions.js` | Key algorithmic application from Day 2026-10-18. |
| [The 67th OEIS Problem](https://codeforces.com/problemset/problem/2218/D) | `Codeforces` | `1100` | `the67thOEISProblem.js` | Key algorithmic application from Day 2026-10-18. |
| [Maximum Even Sum](https://codeforces.com/problemset/problem/2137/C) | `Codeforces` | `1100` | `maximumEvenSum.js` | Key algorithmic application from Day 2026-10-18. |
| [Quests](https://codeforces.com/problemset/problem/1914/C) | `Codeforces` | `1100` | `quests.js` | Key algorithmic application from Day 2026-10-18. |
| [Summation Game](https://codeforces.com/problemset/problem/1920/B) | `Codeforces` | `1100` | `summationGame.js` | Key algorithmic application from Day 2026-10-18. |
| [Kill the Monster](https://codeforces.com/problemset/problem/1633/C) | `Codeforces` | `1100` | `killTheMonster.js` | Key algorithmic application from Day 2026-10-18. |
| [Binomial Coefficients, Kind Of](https://codeforces.com/problemset/problem/2025/B) | `Codeforces` | `1100` | `binomialCoefficientsKindOf.js` | Key algorithmic application from Day 2026-10-18. |
| [Hungry Sequence](https://codeforces.com/problemset/problem/327/B) | `Codeforces` | `1200` | `hungrySequence.js` | Key algorithmic application from Day 2026-10-18. |
| [Transfusion](https://codeforces.com/problemset/problem/2050/B) | `Codeforces` | `1100` | `transfusion.js` | Key algorithmic application from Day 2026-10-19. |
| [Minimize the Thickness](https://codeforces.com/problemset/problem/1741/C) | `Codeforces` | `1100` | `minimizeTheThickness.js` | Key algorithmic application from Day 2026-10-19. |
| [Shovels and Swords](https://codeforces.com/problemset/problem/1366/A) | `Codeforces` | `1100` | `shovelsAndSwords.js` | Key algorithmic application from Day 2026-10-19. |
| [All Pairs Segments](https://codeforces.com/problemset/problem/2019/B) | `Codeforces` | `1200` | `allPairsSegments.js` | Key algorithmic application from Day 2026-10-19. |
| [Ternary Sequence](https://codeforces.com/problemset/problem/1401/B) | `Codeforces` | `1100` | `ternarySequence.js` | Key algorithmic application from Day 2026-10-20. |
| [Large Addition](https://codeforces.com/problemset/problem/1984/B) | `Codeforces` | `1100` | `largeAddition.js` | Key algorithmic application from Day 2026-10-20. |
| [Level Statistics](https://codeforces.com/problemset/problem/1334/A) | `Codeforces` | `1200` | `levelStatistics.js` | Key algorithmic application from Day 2026-10-20. |
| [Make Them Equal](https://codeforces.com/problemset/problem/1154/B) | `Codeforces` | `1200` | `makeThemEqual.js` | Key algorithmic application from Day 2026-10-20. |
| [Medians](https://codeforces.com/problemset/problem/2032/B) | `Codeforces` | `1100` | `medians.js` | Key algorithmic application from Day 2026-10-21. |
| [Lucky Numbers](https://codeforces.com/problemset/problem/630/C) | `Codeforces` | `1100` | `luckyNumbers.js` | Key algorithmic application from Day 2026-10-21. |
| [Kill Demodogs](https://codeforces.com/problemset/problem/1731/B) | `Codeforces` | `1100` | `killDemodogs.js` | Key algorithmic application from Day 2026-10-21. |
| [Binary Colouring](https://codeforces.com/problemset/problem/1977/B) | `Codeforces` | `1100` | `binaryColouring.js` | Key algorithmic application from Day 2026-10-21. |
| [Hemose Shopping](https://codeforces.com/problemset/problem/1592/B) | `Codeforces` | `1200` | `hemoseShopping.js` | Key algorithmic application from Day 2026-10-21. |
| [Sign Flipping](https://codeforces.com/problemset/problem/1375/A) | `Codeforces` | `1100` | `signFlipping.js` | Key algorithmic application from Day 2026-10-22. |
| [All are Same](https://codeforces.com/problemset/problem/1593/D1) | `Codeforces` | `1100` | `allAreSame.js` | Key algorithmic application from Day 2026-10-22. |
| [Long Multiplication](https://codeforces.com/problemset/problem/1954/C) | `Codeforces` | `1200` | `longMultiplication.js` | Key algorithmic application from Day 2026-10-22. |
| [Pashmak and Flowers](https://codeforces.com/problemset/problem/459/B) | `Codeforces` | `1300` | `pashmakAndFlowers.js` | Key algorithmic application from Day 2026-10-23. |
| [A Good Problem](https://codeforces.com/problemset/problem/2119/C) | `Codeforces` | `1300` | `aGoodProblem.js` | Key algorithmic application from Day 2026-10-23. |
| [Forever Winter](https://codeforces.com/problemset/problem/1829/F) | `Codeforces` | `1300` | `foreverWinter.js` | Key algorithmic application from Day 2026-10-23. |
| [Odd Selection](https://codeforces.com/problemset/problem/1363/A) | `Codeforces` | `1200` | `oddSelection.js` | Key algorithmic application from Day 2026-10-24. |
| [Removal of Unattractive Pairs](https://codeforces.com/problemset/problem/1907/C) | `Codeforces` | `1200` | `removalOfUnattractivePairs.js` | Key algorithmic application from Day 2026-10-24. |
| [Vika and the Bridge](https://codeforces.com/problemset/problem/1848/B) | `Codeforces` | `1200` | `vikaAndTheBridge.js` | Key algorithmic application from Day 2026-10-24. |
| [Kar Salesman](https://codeforces.com/problemset/problem/2022/B) | `Codeforces` | `1300` | `karSalesman.js` | Key algorithmic application from Day 2026-10-24. |
| [Inversion Graph](https://codeforces.com/problemset/problem/1638/C) | `Codeforces` | `1300` | `inversionGraph.js` | Key algorithmic application from Day 2026-10-24. |
| [Odd Sum Segments](https://codeforces.com/problemset/problem/1196/B) | `Codeforces` | `1200` | `oddSumSegments.js` | Key algorithmic application from Day 2026-10-24. |
| [Sanatorium](https://codeforces.com/problemset/problem/732/C) | `Codeforces` | `1200` | `sanatorium.js` | Key algorithmic application from Day 2026-10-24. |
| [Another Permutation Problem](https://codeforces.com/problemset/problem/1859/C) | `Codeforces` | `1200` | `anotherPermutationProblem.js` | Key algorithmic application from Day 2026-10-24. |
| [Plus Minus Permutation](https://codeforces.com/problemset/problem/1872/D) | `Codeforces` | `1200` | `plusMinusPermutation.js` | Key algorithmic application from Day 2026-10-24. |
| [The Strict Teacher (Hard Version)](https://codeforces.com/problemset/problem/2005/B2) | `Codeforces` | `1200` | `theStrictTeacherHardVersion.js` | Key algorithmic application from Day 2026-10-24. |
| [Build Permutation](https://codeforces.com/problemset/problem/1713/C) | `Codeforces` | `1200` | `buildPermutation.js` | Key algorithmic application from Day 2026-10-24. |
| [Fedya and Maths](https://codeforces.com/problemset/problem/456/B) | `Codeforces` | `1200` | `fedyaAndMaths.js` | Key algorithmic application from Day 2026-10-24. |
| [Divisor Chain](https://codeforces.com/problemset/problem/1864/C) | `Codeforces` | `1300` | `divisorChain.js` | Key algorithmic application from Day 2026-10-24. |
| [Magnitude (Easy Version)](https://codeforces.com/problemset/problem/1984/C1) | `Codeforces` | `1300` | `magnitudeEasyVersion.js` | Key algorithmic application from Day 2026-10-24. |
| [Divide and Equalize](https://codeforces.com/problemset/problem/1881/D) | `Codeforces` | `1300` | `divideAndEqualize.js` | Key algorithmic application from Day 2026-10-24. |
| [Nice Matrix](https://codeforces.com/problemset/problem/1422/B) | `Codeforces` | `1300` | `niceMatrix.js` | Key algorithmic application from Day 2026-10-24. |
| [Minimum Notation](https://codeforces.com/problemset/problem/1730/C) | `Codeforces` | `1200` | `minimumNotation.js` | Key algorithmic application from Day 2026-10-25. |
| [Almost Equal](https://codeforces.com/problemset/problem/1205/A) | `Codeforces` | `1200` | `almostEqual.js` | Key algorithmic application from Day 2026-10-25. |
| [The Bits](https://codeforces.com/problemset/problem/1017/B) | `Codeforces` | `1200` | `theBits.js` | Key algorithmic application from Day 2026-10-25. |
| [Playing with GCD](https://codeforces.com/problemset/problem/1736/B) | `Codeforces` | `1200` | `playingWithGCD.js` | Key algorithmic application from Day 2026-10-25. |
| [Super-Permutation](https://codeforces.com/problemset/problem/1822/D) | `Codeforces` | `1200` | `superPermutation.js` | Key algorithmic application from Day 2026-10-25. |
| [Classroom Watch](https://codeforces.com/problemset/problem/875/A) | `Codeforces` | `1200` | `classroomWatch.js` | Key algorithmic application from Day 2026-10-25. |
| [The Monster](https://codeforces.com/problemset/problem/787/A) | `Codeforces` | `1200` | `theMonster.js` | Key algorithmic application from Day 2026-10-25. |
| [Inflation](https://codeforces.com/problemset/problem/1476/B) | `Codeforces` | `1300` | `inflation.js` | Key algorithmic application from Day 2026-10-25. |
| [Nastia and a Good Array](https://codeforces.com/problemset/problem/1521/B) | `Codeforces` | `1300` | `nastiaAndAGoodArray.js` | Key algorithmic application from Day 2026-10-25. |
| [All-in-one Gun](https://codeforces.com/problemset/problem/2192/C) | `Codeforces` | `1300` | `allInOneGun.js` | Key algorithmic application from Day 2026-10-25. |
| [The Wall](https://codeforces.com/problemset/problem/340/A) | `Codeforces` | `1200` | `theWall.js` | Key algorithmic application from Day 2026-10-26. |
| [Honey Cake](https://codeforces.com/problemset/problem/2181/H) | `Codeforces` | `1200` | `honeyCake.js` | Key algorithmic application from Day 2026-10-26. |
| [Unnatural Conditions](https://codeforces.com/problemset/problem/1028/B) | `Codeforces` | `1200` | `unnaturalConditions.js` | Key algorithmic application from Day 2026-10-26. |
| [A Balanced Problemset?](https://codeforces.com/problemset/problem/1925/B) | `Codeforces` | `1200` | `aBalancedProblemset.js` | Key algorithmic application from Day 2026-10-26. |
| [Vanya and Books](https://codeforces.com/problemset/problem/552/B) | `Codeforces` | `1200` | `vanyaAndBooks.js` | Key algorithmic application from Day 2026-10-26. |
| [Equal Rectangles](https://codeforces.com/problemset/problem/1203/B) | `Codeforces` | `1200` | `equalRectangles.js` | Key algorithmic application from Day 2026-10-26. |
| [Diameter of Graph](https://codeforces.com/problemset/problem/1581/B) | `Codeforces` | `1200` | `diameterOfGraph.js` | Key algorithmic application from Day 2026-10-26. |
| [Add 0 or K](https://codeforces.com/problemset/problem/2134/B) | `Codeforces` | `1200` | `add0OrK.js` | Key algorithmic application from Day 2026-10-26. |
| [Slice to Survive](https://codeforces.com/problemset/problem/2109/B) | `Codeforces` | `1200` | `sliceToSurvive.js` | Key algorithmic application from Day 2026-10-26. |
| [Yet Another Array Restoration](https://codeforces.com/problemset/problem/1409/C) | `Codeforces` | `1200` | `yetAnotherArrayRestoration.js` | Key algorithmic application from Day 2026-10-26. |
| [Delete Two Elements](https://codeforces.com/problemset/problem/1598/C) | `Codeforces` | `1200` | `deleteTwoElements.js` | Key algorithmic application from Day 2026-10-26. |
| [Sereja and Contests](https://codeforces.com/problemset/problem/401/B) | `Codeforces` | `1200` | `serejaAndContests.js` | Key algorithmic application from Day 2026-10-26. |
| [Vasya and Book](https://codeforces.com/problemset/problem/1082/A) | `Codeforces` | `1200` | `vasyaAndBook.js` | Key algorithmic application from Day 2026-10-26. |
| [T-primes](https://codeforces.com/problemset/problem/230/B) | `Codeforces` | `1300` | `tPrimes.js` | Key algorithmic application from Day 2026-10-26. |
| [Points on Line](https://codeforces.com/problemset/problem/251/A) | `Codeforces` | `1300` | `pointsOnLine.js` | Key algorithmic application from Day 2026-10-26. |
| [Fox Dividing Cheese](https://codeforces.com/problemset/problem/371/B) | `Codeforces` | `1300` | `foxDividingCheese.js` | Key algorithmic application from Day 2026-10-26. |
| [Divisibility by 2^n](https://codeforces.com/problemset/problem/1744/D) | `Codeforces` | `1200` | `divisibilityBy2N.js` | Key algorithmic application from Day 2026-10-27. |
| [Beautiful Array](https://codeforces.com/problemset/problem/2041/E) | `Codeforces` | `1200` | `beautifulArray.js` | Key algorithmic application from Day 2026-10-27. |
| [Training Before the Olympiad](https://codeforces.com/problemset/problem/1916/C) | `Codeforces` | `1200` | `trainingBeforeTheOlympiad.js` | Key algorithmic application from Day 2026-10-27. |
| [3SUM](https://codeforces.com/problemset/problem/1692/F) | `Codeforces` | `1300` | `threeSum1692F.js` | Key algorithmic application from Day 2026-10-27. |
| [Stamina and Tasks](https://codeforces.com/problemset/problem/2208/C) | `Codeforces` | `1300` | `staminaAndTasks.js` | Key algorithmic application from Day 2026-10-27. |
| [Closest Cities](https://codeforces.com/problemset/problem/1922/C) | `Codeforces` | `1300` | `closestCities.js` | Key algorithmic application from Day 2026-10-27. |
| [Rudolph and Christmas Tree](https://codeforces.com/problemset/problem/1846/D) | `Codeforces` | `1200` | `rudolphAndChristmasTree.js` | Key algorithmic application from Day 2026-10-28. |
| [Game with a Fraction](https://codeforces.com/problemset/problem/2196/A) | `Codeforces` | `1200` | `gameWithAFraction.js` | Key algorithmic application from Day 2026-10-28. |
| [Production of Snowmen](https://codeforces.com/problemset/problem/2182/C) | `Codeforces` | `1200` | `productionOfSnowmen.js` | Key algorithmic application from Day 2026-10-28. |
| [Leftmost Below](https://codeforces.com/problemset/problem/2128/C) | `Codeforces` | `1200` | `leftmostBelow.js` | Key algorithmic application from Day 2026-10-28. |
| [Replace and Keep Sorted](https://codeforces.com/problemset/problem/1485/B) | `Codeforces` | `1200` | `replaceAndKeepSorted.js` | Key algorithmic application from Day 2026-10-28. |
| [Ian and Array Sorting](https://codeforces.com/problemset/problem/1815/A) | `Codeforces` | `1300` | `ianAndArraySorting.js` | Key algorithmic application from Day 2026-10-28. |
| [Heidi Learns Hashing (Easy)](https://codeforces.com/problemset/problem/1184/A1) | `Codeforces` | `1200` | `heidiLearnsHashingEasy.js` | Key algorithmic application from Day 2026-10-29. |
| [Prefix Sum Addicts](https://codeforces.com/problemset/problem/1738/B) | `Codeforces` | `1200` | `prefixSumAddicts.js` | Key algorithmic application from Day 2026-10-29. |
| [Magical Calendar](https://codeforces.com/problemset/problem/1371/B) | `Codeforces` | `1200` | `magicalCalendar.js` | Key algorithmic application from Day 2026-10-29. |
| [Parallelogram is Back](https://codeforces.com/problemset/problem/749/B) | `Codeforces` | `1200` | `parallelogramIsBack.js` | Key algorithmic application from Day 2026-10-29. |
| [Asuna and the Mosquitoes](https://codeforces.com/problemset/problem/2092/C) | `Codeforces` | `1200` | `asunaAndTheMosquitoes.js` | Key algorithmic application from Day 2026-10-29. |
| [Divisor Subtraction](https://codeforces.com/problemset/problem/1076/B) | `Codeforces` | `1200` | `divisorSubtraction.js` | Key algorithmic application from Day 2026-10-29. |
| [Collatz Conjecture](https://codeforces.com/problemset/problem/1982/B) | `Codeforces` | `1200` | `collatzConjecture.js` | Key algorithmic application from Day 2026-10-29. |
| [NN and the Optical Illusion](https://codeforces.com/problemset/problem/1100/C) | `Codeforces` | `1200` | `nNAndTheOpticalIllusion.js` | Key algorithmic application from Day 2026-10-29. |
| [Black Circles](https://codeforces.com/problemset/problem/2002/C) | `Codeforces` | `1200` | `blackCircles.js` | Key algorithmic application from Day 2026-10-29. |
| [Selection of Personnel](https://codeforces.com/problemset/problem/630/F) | `Codeforces` | `1300` | `selectionOfPersonnel.js` | Key algorithmic application from Day 2026-10-29. |
| [Omkar and Last Class of Math](https://codeforces.com/problemset/problem/1372/B) | `Codeforces` | `1300` | `omkarAndLastClassOfMath.js` | Key algorithmic application from Day 2026-10-29. |
| [Concatenation of Arrays](https://codeforces.com/problemset/problem/2023/A) | `Codeforces` | `1300` | `concatenationOfArrays.js` | Key algorithmic application from Day 2026-10-29. |
| [Product of Three Numbers](https://codeforces.com/problemset/problem/1294/C) | `Codeforces` | `1300` | `productOfThreeNumbers.js` | Key algorithmic application from Day 2026-10-29. |
| [Sonya and Exhibition](https://codeforces.com/problemset/problem/1004/B) | `Codeforces` | `1300` | `sonyaAndExhibition.js` | Key algorithmic application from Day 2026-10-30. |
| [Expansion coefficient of the array](https://codeforces.com/problemset/problem/1159/B) | `Codeforces` | `1300` | `expansionCoefficientOfTheArray.js` | Key algorithmic application from Day 2026-10-30. |
| [Money Trees](https://codeforces.com/problemset/problem/1873/F) | `Codeforces` | `1300` | `moneyTrees.js` | Key algorithmic application from Day 2026-10-30. |
| [Colorful Table](https://codeforces.com/problemset/problem/1870/C) | `Codeforces` | `1300` | `colorfulTable.js` | Key algorithmic application from Day 2026-10-30. |
| [Cow and Friend](https://codeforces.com/problemset/problem/1307/B) | `Codeforces` | `1300` | `cowAndFriend.js` | Key algorithmic application from Day 2026-10-30. |
| [Twist the Permutation](https://codeforces.com/problemset/problem/1650/D) | `Codeforces` | `1300` | `twistThePermutation.js` | Key algorithmic application from Day 2026-10-30. |
| [Dreaming of Freedom](https://codeforces.com/problemset/problem/1826/C) | `Codeforces` | `1300` | `dreamingOfFreedom.js` | Key algorithmic application from Day 2026-10-30. |
| [Di-visible Confusion](https://codeforces.com/problemset/problem/1603/A) | `Codeforces` | `1300` | `diVisibleConfusion.js` | Key algorithmic application from Day 2026-10-30. |
| [XOR Convenience (Easy Version)](https://codeforces.com/problemset/problem/2189/C1) | `Codeforces` | `1300` | `xORConvenienceEasyVersion.js` | Key algorithmic application from Day 2026-10-30. |
| [Particles](https://codeforces.com/problemset/problem/1844/C) | `Codeforces` | `1300` | `particles.js` | Key algorithmic application from Day 2026-10-30. |
| [Insane Problem](https://codeforces.com/problemset/problem/2044/E) | `Codeforces` | `1300` | `insaneProblem.js` | Key algorithmic application from Day 2026-10-30. |
| [Prefix Permutation Sums](https://codeforces.com/problemset/problem/1851/D) | `Codeforces` | `1300` | `prefixPermutationSums.js` | Key algorithmic application from Day 2026-10-30. |
| [Birthday](https://codeforces.com/problemset/problem/1068/A) | `Codeforces` | `1400` | `birthday.js` | Key algorithmic application from Day 2026-10-30. |
| [Good Pair Queries](https://codeforces.com/problemset/problem/2248/D) | `Codeforces` | `1400` | `goodPairQueries.js` | Key algorithmic application from Day 2026-10-30. |
| [Composite Coloring](https://codeforces.com/problemset/problem/1332/B) | `Codeforces` | `1400` | `compositeColoring.js` | Key algorithmic application from Day 2026-10-30. |
| [Ela's Fitness and the Luxury Number](https://codeforces.com/problemset/problem/1737/B) | `Codeforces` | `1300` | `elaSFitnessAndTheLuxuryNumber.js` | Key algorithmic application from Day 2026-10-31. |
| [Subset Multiplication](https://codeforces.com/problemset/problem/2124/C) | `Codeforces` | `1300` | `subsetMultiplication.js` | Key algorithmic application from Day 2026-10-31. |
| [Permutation Operations](https://codeforces.com/problemset/problem/1746/C) | `Codeforces` | `1300` | `permutationOperations.js` | Key algorithmic application from Day 2026-10-31. |
| [Absolute Cinema](https://codeforces.com/problemset/problem/2195/D) | `Codeforces` | `1300` | `absoluteCinema.js` | Key algorithmic application from Day 2026-10-31. |
| [Books Exchange (hard version)](https://codeforces.com/problemset/problem/1249/B2) | `Codeforces` | `1300` | `booksExchangeHardVersion.js` | Key algorithmic application from Day 2026-10-31. |
| [Where do I Turn?](https://codeforces.com/problemset/problem/227/A) | `Codeforces` | `1300` | `whereDoITurn.js` | Key algorithmic application from Day 2026-10-31. |
| [Forecast](https://codeforces.com/problemset/problem/630/N) | `Codeforces` | `1300` | `forecast.js` | Key algorithmic application from Day 2026-10-31. |
| [Position in Fraction](https://codeforces.com/problemset/problem/900/B) | `Codeforces` | `1300` | `positionInFraction.js` | Key algorithmic application from Day 2026-10-31. |
| [Dasha and friends](https://codeforces.com/problemset/problem/761/B) | `Codeforces` | `1300` | `dashaAndFriends.js` | Key algorithmic application from Day 2026-10-31. |
| [Mister B and Angle in Polygon](https://codeforces.com/problemset/problem/820/B) | `Codeforces` | `1300` | `misterBAndAngleInPolygon.js` | Key algorithmic application from Day 2026-10-31. |
| [Archer](https://codeforces.com/problemset/problem/312/B) | `Codeforces` | `1300` | `archer.js` | Key algorithmic application from Day 2026-10-31. |
| [Blue-Red Permutation](https://codeforces.com/problemset/problem/1607/D) | `Codeforces` | `1300` | `blueRedPermutation.js` | Key algorithmic application from Day 2026-10-31. |
| [Make a Power of Two](https://codeforces.com/problemset/problem/1560/D) | `Codeforces` | `1300` | `makeAPowerOfTwo.js` | Key algorithmic application from Day 2026-10-31. |
| [Alice's Adventures in Permuting](https://codeforces.com/problemset/problem/2028/B) | `Codeforces` | `1400` | `aliceSAdventuresInPermuting.js` | Key algorithmic application from Day 2026-10-31. |
| [Trinity](https://codeforces.com/problemset/problem/2032/C) | `Codeforces` | `1400` | `trinity.js` | Key algorithmic application from Day 2026-10-31. |
| [Absolute Sorting](https://codeforces.com/problemset/problem/1772/D) | `Codeforces` | `1400` | `absoluteSorting.js` | Key algorithmic application from Day 2026-10-31. |
| [Lucky Permutation Triple](https://codeforces.com/problemset/problem/303/A) | `Codeforces` | `1300` | `luckyPermutationTriple.js` | Key algorithmic application from Day 2026-11-01. |
| [SUMdamental Decomposition](https://codeforces.com/problemset/problem/2108/B) | `Codeforces` | `1300` | `sUMdamentalDecomposition.js` | Key algorithmic application from Day 2026-11-01. |
| [And It's Non-Zero](https://codeforces.com/problemset/problem/1615/B) | `Codeforces` | `1300` | `andItSNonZero.js` | Key algorithmic application from Day 2026-11-01. |
| [Replace To Make Regular Bracket Sequence](https://codeforces.com/problemset/problem/612/C) | `Codeforces` | `1400` | `replaceToMakeRegularBracketSequence.js` | Key algorithmic application from Day 2026-11-01. |
| [K-th Not Divisible by n](https://codeforces.com/problemset/problem/1352/C) | `Codeforces` | `1200` | `kThNotDivisibleByN.js` | Key algorithmic application from Day 2026-11-01. |
| [Secret message](https://codeforces.com/problemset/problem/2194/C) | `Codeforces` | `1300` | `secretMessage.js` | Key algorithmic application from Day 2026-11-02. |
| [Array and Operations](https://codeforces.com/problemset/problem/1618/D) | `Codeforces` | `1300` | `arrayAndOperations.js` | Key algorithmic application from Day 2026-11-02. |
| [Progress Bar](https://codeforces.com/problemset/problem/71/B) | `Codeforces` | `1300` | `progressBar.js` | Key algorithmic application from Day 2026-11-02. |
| [Counting Rhombi](https://codeforces.com/problemset/problem/189/B) | `Codeforces` | `1300` | `countingRhombi.js` | Key algorithmic application from Day 2026-11-02. |
| [Blackslex and Penguin Civilization](https://codeforces.com/problemset/problem/2179/D) | `Codeforces` | `1300` | `blackslexAndPenguinCivilization.js` | Key algorithmic application from Day 2026-11-02. |
| [Number into Sequence](https://codeforces.com/problemset/problem/1454/D) | `Codeforces` | `1300` | `numberIntoSequence.js` | Key algorithmic application from Day 2026-11-02. |
| [Tear It Apart](https://codeforces.com/problemset/problem/1821/C) | `Codeforces` | `1300` | `tearItApart.js` | Key algorithmic application from Day 2026-11-02. |
| [Packets](https://codeforces.com/problemset/problem/1037/A) | `Codeforces` | `1300` | `packets.js` | Key algorithmic application from Day 2026-11-02. |
| [Intense Heat](https://codeforces.com/problemset/problem/1003/C) | `Codeforces` | `1300` | `intenseHeat.js` | Key algorithmic application from Day 2026-11-02. |
| [Array and GCD](https://codeforces.com/problemset/problem/2104/D) | `Codeforces` | `1400` | `arrayAndGCD.js` | Key algorithmic application from Day 2026-11-02. |
| [Incremental Stay](https://codeforces.com/problemset/problem/2151/C) | `Codeforces` | `1400` | `incrementalStay.js` | Key algorithmic application from Day 2026-11-02. |
| [Add Modulo 10](https://codeforces.com/problemset/problem/1714/E) | `Codeforces` | `1400` | `addModulo10.js` | Key algorithmic application from Day 2026-11-02. |
| [Common Divisors](https://codeforces.com/problemset/problem/182/D) | `Codeforces` | `1400` | `commonDivisors.js` | Key algorithmic application from Day 2026-11-02. |
| [Bash's Big Day](https://codeforces.com/problemset/problem/757/B) | `Codeforces` | `1400` | `bashSBigDay.js` | Key algorithmic application from Day 2026-11-02. |
| [Bridge Renovation](https://codeforces.com/problemset/problem/2038/L) | `Codeforces` | `1400` | `bridgeRenovation.js` | Key algorithmic application from Day 2026-11-02. |
| [Penalty Shots](https://www.codechef.com/problems/PENALTY) | `CodeChef` | `925` | `penaltyShots.js` | Key algorithmic application from Day 2026-11-02. |
| [The Old Saint And Three Questions](https://www.codechef.com/problems/THREEQ) | `CodeChef` | `954` | `theOldSaintAndThreeQuestions.js` | Key algorithmic application from Day 2026-11-02. |
| [Ciel and Receipt](https://www.codechef.com/problems/CIELRCPT) | `CodeChef` | `936` | `cielAndReceipt.js` | Key algorithmic application from Day 2026-11-02. |
| [Nice Garland](https://codeforces.com/problemset/problem/1108/C) | `Codeforces` | `1300` | `niceGarland.js` | Key algorithmic application from Day 2026-11-03. |
| [Find Color](https://codeforces.com/problemset/problem/40/A) | `Codeforces` | `1300` | `findColor.js` | Key algorithmic application from Day 2026-11-03. |
| [Leha and Function](https://codeforces.com/problemset/problem/840/A) | `Codeforces` | `1300` | `lehaAndFunction.js` | Key algorithmic application from Day 2026-11-03. |
| [Make it Increasing](https://codeforces.com/problemset/problem/1667/A) | `Codeforces` | `1300` | `makeItIncreasing.js` | Key algorithmic application from Day 2026-11-03. |
| [Come Be My Friend, Don't Be So Scared (Easy Version)](https://codeforces.com/problemset/problem/2261/D1) | `Codeforces` | `1300` | `comeBeMyFriendDonTBeSoScaredEasyVersion.js` | Key algorithmic application from Day 2026-11-03. |
| [Dividing the numbers](https://codeforces.com/problemset/problem/899/C) | `Codeforces` | `1300` | `dividingTheNumbers.js` | Key algorithmic application from Day 2026-11-03. |
| [Mere Array](https://codeforces.com/problemset/problem/1401/C) | `Codeforces` | `1300` | `mereArray.js` | Key algorithmic application from Day 2026-11-03. |
| [Divide by three, multiply by two](https://codeforces.com/problemset/problem/977/D) | `Codeforces` | `1400` | `divideByThreeMultiplyByTwo.js` | Key algorithmic application from Day 2026-11-03. |
| [The Cunning Seller (hard version)](https://codeforces.com/problemset/problem/2132/C2) | `Codeforces` | `1400` | `theCunningSellerHardVersion.js` | Key algorithmic application from Day 2026-11-03. |
| [Jellyfish and Green Apple](https://codeforces.com/problemset/problem/1875/C) | `Codeforces` | `1400` | `jellyfishAndGreenApple.js` | Key algorithmic application from Day 2026-11-03. |
| [Triple Removal](https://codeforces.com/problemset/problem/2152/C) | `Codeforces` | `1400` | `tripleRemoval.js` | Key algorithmic application from Day 2026-11-03. |
| [Manhattan Permutations](https://codeforces.com/problemset/problem/1978/C) | `Codeforces` | `1300` | `manhattanPermutations.js` | Key algorithmic application from Day 2026-11-04. |
| [Strongly Composite](https://codeforces.com/problemset/problem/1823/C) | `Codeforces` | `1300` | `stronglyComposite.js` | Key algorithmic application from Day 2026-11-04. |
| [Arrange the Numbers in a Circle](https://codeforces.com/problemset/problem/2230/C) | `Codeforces` | `1300` | `arrangeTheNumbersInACircle.js` | Key algorithmic application from Day 2026-11-04. |
| [Range Operation](https://codeforces.com/problemset/problem/2169/C) | `Codeforces` | `1300` | `rangeOperation.js` | Key algorithmic application from Day 2026-11-04. |
| [Cost of the Array](https://codeforces.com/problemset/problem/2059/B) | `Codeforces` | `1300` | `costOfTheArray.js` | Key algorithmic application from Day 2026-11-04. |
| [Alarm Clocks Everywhere](https://codeforces.com/problemset/problem/1155/C) | `Codeforces` | `1300` | `alarmClocksEverywhere.js` | Key algorithmic application from Day 2026-11-04. |
| [Number of Pairs](https://codeforces.com/problemset/problem/1538/C) | `Codeforces` | `1300` | `numberOfPairs.js` | Key algorithmic application from Day 2026-11-04. |
| [K-th Beautiful String](https://codeforces.com/problemset/problem/1328/B) | `Codeforces` | `1300` | `kThBeautifulString.js` | Key algorithmic application from Day 2026-11-04. |
| [2-3-numbers](https://codeforces.com/problemset/problem/926/A) | `Codeforces` | `1300` | `p23Numbers.js` | Key algorithmic application from Day 2026-11-04. |
| [Place for a Selfie](https://codeforces.com/problemset/problem/1805/C) | `Codeforces` | `1400` | `placeForASelfie.js` | Key algorithmic application from Day 2026-11-04. |
| [Sakurako's Box](https://codeforces.com/problemset/problem/2008/F) | `Codeforces` | `1400` | `sakurakoSBox.js` | Key algorithmic application from Day 2026-11-04. |
| [Limit](https://codeforces.com/problemset/problem/197/B) | `Codeforces` | `1400` | `limit.js` | Key algorithmic application from Day 2026-11-04. |
| [Interesting Ratio](https://codeforces.com/problemset/problem/2091/E) | `Codeforces` | `1300` | `interestingRatio.js` | Key algorithmic application from Day 2026-11-05. |
| [Triple Operations](https://codeforces.com/problemset/problem/1999/E) | `Codeforces` | `1300` | `tripleOperations.js` | Key algorithmic application from Day 2026-11-05. |
| [Strong Vertices](https://codeforces.com/problemset/problem/1857/D) | `Codeforces` | `1300` | `strongVertices.js` | Key algorithmic application from Day 2026-11-05. |
| [Okabe and Banana Trees](https://codeforces.com/problemset/problem/821/B) | `Codeforces` | `1300` | `okabeAndBananaTrees.js` | Key algorithmic application from Day 2026-11-05. |
| [Maximal AND](https://codeforces.com/problemset/problem/1669/H) | `Codeforces` | `1300` | `maximalAND.js` | Key algorithmic application from Day 2026-11-05. |
| [Brand New Tatar TV Show](https://codeforces.com/problemset/problem/2236/D) | `Codeforces` | `1300` | `brandNewTatarTVShow.js` | Key algorithmic application from Day 2026-11-05. |
| [Bear and Poker](https://codeforces.com/problemset/problem/573/A) | `Codeforces` | `1300` | `bearAndPoker.js` | Key algorithmic application from Day 2026-11-05. |
| [Array Elimination](https://codeforces.com/problemset/problem/1601/A) | `Codeforces` | `1300` | `arrayElimination.js` | Key algorithmic application from Day 2026-11-05. |
| [Arranging The Sheep](https://codeforces.com/problemset/problem/1520/E) | `Codeforces` | `1400` | `arrangingTheSheep.js` | Key algorithmic application from Day 2026-11-05. |
| [Zero Remainder Array](https://codeforces.com/problemset/problem/1374/D) | `Codeforces` | `1400` | `zeroRemainderArray.js` | Key algorithmic application from Day 2026-11-05. |
| [Hopscotch](https://codeforces.com/problemset/problem/141/B) | `Codeforces` | `1400` | `hopscotch.js` | Key algorithmic application from Day 2026-11-06. |
| [Reverse Card (Easy Version)](https://codeforces.com/problemset/problem/1967/B1) | `Codeforces` | `1400` | `reverseCardEasyVersion.js` | Key algorithmic application from Day 2026-11-06. |
| [Gena's Code](https://codeforces.com/problemset/problem/614/B) | `Codeforces` | `1400` | `genaSCode.js` | Key algorithmic application from Day 2026-11-06. |
| [Where is the Pizza?](https://codeforces.com/problemset/problem/1670/C) | `Codeforces` | `1400` | `whereIsThePizza.js` | Key algorithmic application from Day 2026-11-06. |
| [Cracking the Code](https://codeforces.com/problemset/problem/630/L) | `Codeforces` | `1400` | `crackingTheCode.js` | Key algorithmic application from Day 2026-11-06. |
| [Jeopardy!](https://codeforces.com/problemset/problem/413/C) | `Codeforces` | `1400` | `jeopardy.js` | Key algorithmic application from Day 2026-11-06. |
| [Adding Powers](https://codeforces.com/problemset/problem/1312/C) | `Codeforces` | `1400` | `addingPowers.js` | Key algorithmic application from Day 2026-11-06. |
| [Minimum number of steps](https://codeforces.com/problemset/problem/804/B) | `Codeforces` | `1400` | `minimumNumberOfSteps.js` | Key algorithmic application from Day 2026-11-06. |
| [Add to Neighbour and Remove](https://codeforces.com/problemset/problem/1462/D) | `Codeforces` | `1400` | `addToNeighbourAndRemove.js` | Key algorithmic application from Day 2026-11-06. |
| [k-th divisor](https://codeforces.com/problemset/problem/762/A) | `Codeforces` | `1400` | `kThDivisor.js` | Key algorithmic application from Day 2026-11-06. |
| [Serval and Toxel's Arrays](https://codeforces.com/problemset/problem/1789/C) | `Codeforces` | `1500` | `servalAndToxelSArrays.js` | Key algorithmic application from Day 2026-11-06. |
| [Zero Quantity Maximization](https://codeforces.com/problemset/problem/1133/D) | `Codeforces` | `1500` | `zeroQuantityMaximization.js` | Key algorithmic application from Day 2026-11-06. |
| [Vasya and Petya's Game](https://codeforces.com/problemset/problem/576/A) | `Codeforces` | `1500` | `vasyaAndPetyaSGame.js` | Key algorithmic application from Day 2026-11-06. |
| [Om Nom and Spiders](https://codeforces.com/problemset/problem/436/B) | `Codeforces` | `1400` | `omNomAndSpiders.js` | Key algorithmic application from Day 2026-11-06. |
| [The Trail](https://codeforces.com/problemset/problem/2055/C) | `Codeforces` | `1400` | `theTrail.js` | Key algorithmic application from Day 2026-11-06. |
| [Optimal Currency Exchange](https://codeforces.com/problemset/problem/1214/A) | `Codeforces` | `1400` | `optimalCurrencyExchange.js` | Key algorithmic application from Day 2026-11-06. |
| [Cows and Primitive Roots](https://codeforces.com/problemset/problem/284/A) | `Codeforces` | `1400` | `cowsAndPrimitiveRoots.js` | Key algorithmic application from Day 2026-11-06. |
| [Meximum Array](https://codeforces.com/problemset/problem/1628/A) | `Codeforces` | `1400` | `meximumArray.js` | Key algorithmic application from Day 2026-11-06. |
| [LIS or Reverse LIS?](https://codeforces.com/problemset/problem/1682/C) | `Codeforces` | `1400` | `lISOrReverseLIS.js` | Key algorithmic application from Day 2026-11-06. |
| [Fishingprince Plays With Array](https://codeforces.com/problemset/problem/1696/C) | `Codeforces` | `1400` | `fishingprincePlaysWithArray.js` | Key algorithmic application from Day 2026-11-06. |
| [The Fair Nut and String](https://codeforces.com/problemset/problem/1084/C) | `Codeforces` | `1500` | `theFairNutAndString.js` | Key algorithmic application from Day 2026-11-06. |
| [Bewitching Stargazer](https://codeforces.com/problemset/problem/2053/C) | `Codeforces` | `1500` | `bewitchingStargazer.js` | Key algorithmic application from Day 2026-11-06. |
| [Power Sequence](https://codeforces.com/problemset/problem/1397/B) | `Codeforces` | `1500` | `powerSequence.js` | Key algorithmic application from Day 2026-11-06. |
| [Friends and Gifts](https://codeforces.com/problemset/problem/1283/C) | `Codeforces` | `1500` | `friendsAndGifts.js` | Key algorithmic application from Day 2026-11-06. |
| [Two Colors](https://codeforces.com/problemset/problem/2075/C) | `Codeforces` | `1500` | `twoColors.js` | Key algorithmic application from Day 2026-11-06. |
| [Two Buttons](https://codeforces.com/problemset/problem/520/B) | `Codeforces` | `1400` | `twoButtons.js` | Key algorithmic application from Day 2026-11-07. |
| [Bus Video System](https://codeforces.com/problemset/problem/978/E) | `Codeforces` | `1400` | `busVideoSystem.js` | Key algorithmic application from Day 2026-11-07. |
| [Game With Array](https://codeforces.com/problemset/problem/1355/D) | `Codeforces` | `1400` | `gameWithArray.js` | Key algorithmic application from Day 2026-11-07. |
| [Put Knight!](https://codeforces.com/problemset/problem/120/E) | `Codeforces` | `1400` | `putKnight.js` | Key algorithmic application from Day 2026-11-07. |
| [Amr and Pins](https://codeforces.com/problemset/problem/507/B) | `Codeforces` | `1400` | `amrAndPins.js` | Key algorithmic application from Day 2026-11-07. |
| [XOR-distance](https://codeforces.com/problemset/problem/1918/C) | `Codeforces` | `1400` | `xORDistance.js` | Key algorithmic application from Day 2026-11-07. |
| [Measuring Lengths in Baden](https://codeforces.com/problemset/problem/125/A) | `Codeforces` | `1400` | `measuringLengthsInBaden.js` | Key algorithmic application from Day 2026-11-07. |
| [Anna and the Valentine's Day Gift](https://codeforces.com/problemset/problem/1931/E) | `Codeforces` | `1400` | `annaAndTheValentineSDayGift.js` | Key algorithmic application from Day 2026-11-07. |
| [Everything Nim](https://codeforces.com/problemset/problem/1965/A) | `Codeforces` | `1400` | `everythingNim.js` | Key algorithmic application from Day 2026-11-07. |
| [Ticket Hoarding](https://codeforces.com/problemset/problem/1951/C) | `Codeforces` | `1400` | `ticketHoarding.js` | Key algorithmic application from Day 2026-11-07. |
| [Swap Adjacent Elements](https://codeforces.com/problemset/problem/920/C) | `Codeforces` | `1400` | `swapAdjacentElements.js` | Key algorithmic application from Day 2026-11-07. |
| [Trains](https://codeforces.com/problemset/problem/87/A) | `Codeforces` | `1500` | `trains.js` | Key algorithmic application from Day 2026-11-07. |
| [Dubious Cyrpto](https://codeforces.com/problemset/problem/1379/B) | `Codeforces` | `1500` | `dubiousCyrpto.js` | Key algorithmic application from Day 2026-11-07. |
| [Minimum Ties](https://codeforces.com/problemset/problem/1487/C) | `Codeforces` | `1500` | `minimumTies.js` | Key algorithmic application from Day 2026-11-07. |
| [Datatypes](https://codeforces.com/problemset/problem/108/B) | `Codeforces` | `1400` | `datatypes.js` | Key algorithmic application from Day 2026-11-08. |
| [Benches](https://codeforces.com/problemset/problem/630/H) | `Codeforces` | `1400` | `benches.js` | Key algorithmic application from Day 2026-11-08. |
| [Suit and Tie](https://codeforces.com/problemset/problem/995/B) | `Codeforces` | `1400` | `suitAndTie.js` | Key algorithmic application from Day 2026-11-08. |
| [Bitwise Balancing](https://codeforces.com/problemset/problem/2020/C) | `Codeforces` | `1400` | `bitwiseBalancing.js` | Key algorithmic application from Day 2026-11-08. |
| [Battling with Numbers](https://codeforces.com/problemset/problem/1866/B) | `Codeforces` | `1400` | `battlingWithNumbers.js` | Key algorithmic application from Day 2026-11-08. |
| [Santa Claus and Robot](https://codeforces.com/problemset/problem/748/C) | `Codeforces` | `1400` | `santaClausAndRobot.js` | Key algorithmic application from Day 2026-11-08. |
| [Kolya and Tanya ](https://codeforces.com/problemset/problem/584/B) | `Codeforces` | `1500` | `kolyaAndTanya.js` | Key algorithmic application from Day 2026-11-08. |
| [Accounting](https://codeforces.com/problemset/problem/30/A) | `Codeforces` | `1400` | `accounting.js` | Key algorithmic application from Day 2026-11-09. |
| [Han Solo and Lazer Gun](https://codeforces.com/problemset/problem/514/B) | `Codeforces` | `1400` | `hanSoloAndLazerGun.js` | Key algorithmic application from Day 2026-11-09. |
| [LR-remainders](https://codeforces.com/problemset/problem/1932/C) | `Codeforces` | `1400` | `lRRemainders.js` | Key algorithmic application from Day 2026-11-09. |
| [Orac and Models](https://codeforces.com/problemset/problem/1350/B) | `Codeforces` | `1400` | `oracAndModels.js` | Key algorithmic application from Day 2026-11-09. |
| [The World is a Theatre](https://codeforces.com/problemset/problem/131/C) | `Codeforces` | `1400` | `theWorldIsATheatre.js` | Key algorithmic application from Day 2026-11-09. |
| [Satyam and Counting](https://codeforces.com/problemset/problem/2009/D) | `Codeforces` | `1400` | `satyamAndCounting.js` | Key algorithmic application from Day 2026-11-09. |
| [Gourmet Cat](https://codeforces.com/problemset/problem/1154/C) | `Codeforces` | `1400` | `gourmetCat.js` | Key algorithmic application from Day 2026-11-09. |
| [DIY](https://codeforces.com/problemset/problem/2038/C) | `Codeforces` | `1400` | `dIY.js` | Key algorithmic application from Day 2026-11-09. |
| [No Prime Differences](https://codeforces.com/problemset/problem/1838/C) | `Codeforces` | `1400` | `noPrimeDifferences.js` | Key algorithmic application from Day 2026-11-09. |
| [Mishka and trip](https://codeforces.com/problemset/problem/703/B) | `Codeforces` | `1400` | `mishkaAndTrip.js` | Key algorithmic application from Day 2026-11-09. |
| [Alya and Permutation](https://codeforces.com/problemset/problem/2035/C) | `Codeforces` | `1400` | `alyaAndPermutation.js` | Key algorithmic application from Day 2026-11-09. |
| [Win or Freeze](https://codeforces.com/problemset/problem/150/A) | `Codeforces` | `1400` | `winOrFreeze.js` | Key algorithmic application from Day 2026-11-09. |
| [XOR and OR](https://codeforces.com/problemset/problem/282/C) | `Codeforces` | `1500` | `xORAndOR.js` | Key algorithmic application from Day 2026-11-09. |
| [Rings](https://codeforces.com/problemset/problem/1562/C) | `Codeforces` | `1500` | `rings.js` | Key algorithmic application from Day 2026-11-09. |
| [Factory](https://codeforces.com/problemset/problem/485/A) | `Codeforces` | `1400` | `factory.js` | Key algorithmic application from Day 2026-11-10. |
| [Drazil and Factorial](https://codeforces.com/problemset/problem/515/C) | `Codeforces` | `1400` | `drazilAndFactorial.js` | Key algorithmic application from Day 2026-11-10. |
| [Flying Saucer Segments](https://codeforces.com/problemset/problem/226/A) | `Codeforces` | `1400` | `flyingSaucerSegments.js` | Key algorithmic application from Day 2026-11-10. |
| [Hyperspace Jump (easy)](https://codeforces.com/problemset/problem/958/D1) | `Codeforces` | `1400` | `hyperspaceJumpEasy.js` | Key algorithmic application from Day 2026-11-10. |
| [Permutation Counting](https://codeforces.com/problemset/problem/1967/A) | `Codeforces` | `1400` | `permutationCounting.js` | Key algorithmic application from Day 2026-11-10. |
| [Breach of Faith](https://codeforces.com/problemset/problem/2077/A) | `Codeforces` | `1500` | `breachOfFaith.js` | Key algorithmic application from Day 2026-11-10. |
| [Vlad and an Odd Ordering](https://codeforces.com/problemset/problem/1926/E) | `Codeforces` | `1500` | `vladAndAnOddOrdering.js` | Key algorithmic application from Day 2026-11-10. |
| [Close Tuples (easy version)](https://codeforces.com/problemset/problem/1462/E1) | `Codeforces` | `1500` | `closeTuplesEasyVersion.js` | Key algorithmic application from Day 2026-11-10. |
| [Binary Strings are Fun](https://codeforces.com/problemset/problem/1762/C) | `Codeforces` | `1400` | `binaryStringsAreFun.js` | Key algorithmic application from Day 2026-11-11. |
| [Mashmokh and ACM](https://codeforces.com/problemset/problem/414/B) | `Codeforces` | `1400` | `mashmokhAndACM.js` | Key algorithmic application from Day 2026-11-11. |
| [Inscribed Figures](https://codeforces.com/problemset/problem/1156/A) | `Codeforces` | `1400` | `inscribedFigures.js` | Key algorithmic application from Day 2026-11-11. |
| [Dreamoon Likes Permutations](https://codeforces.com/problemset/problem/1330/B) | `Codeforces` | `1400` | `dreamoonLikesPermutations.js` | Key algorithmic application from Day 2026-11-11. |
| [National Project](https://codeforces.com/problemset/problem/1303/B) | `Codeforces` | `1400` | `nationalProject.js` | Key algorithmic application from Day 2026-11-11. |
| [Gabriel and Caterpillar](https://codeforces.com/problemset/problem/652/A) | `Codeforces` | `1400` | `gabrielAndCaterpillar.js` | Key algorithmic application from Day 2026-11-11. |
| [Johnny and Another Rating Drop](https://codeforces.com/problemset/problem/1362/C) | `Codeforces` | `1400` | `johnnyAndAnotherRatingDrop.js` | Key algorithmic application from Day 2026-11-11. |
| [Beautiful Triple Pairs](https://codeforces.com/problemset/problem/1974/C) | `Codeforces` | `1400` | `beautifulTriplePairs.js` | Key algorithmic application from Day 2026-11-11. |
| [Pocket Book](https://codeforces.com/problemset/problem/152/C) | `Codeforces` | `1400` | `pocketBook.js` | Key algorithmic application from Day 2026-11-11. |
| [Weird Sum](https://codeforces.com/problemset/problem/1648/A) | `Codeforces` | `1400` | `weirdSum.js` | Key algorithmic application from Day 2026-11-11. |
| [Sports Betting](https://codeforces.com/problemset/problem/2097/A) | `Codeforces` | `1400` | `sportsBetting.js` | Key algorithmic application from Day 2026-11-11. |
| [New Year and the Sphere Transmission](https://codeforces.com/problemset/problem/1091/C) | `Codeforces` | `1400` | `newYearAndTheSphereTransmission.js` | Key algorithmic application from Day 2026-11-11. |
| [Fadi and LCM](https://codeforces.com/problemset/problem/1285/C) | `Codeforces` | `1400` | `fadiAndLCM.js` | Key algorithmic application from Day 2026-11-11. |
| [Ball in Berland](https://codeforces.com/problemset/problem/1475/C) | `Codeforces` | `1400` | `ballInBerland.js` | Key algorithmic application from Day 2026-11-11. |
| [Factorials and Powers of Two](https://codeforces.com/problemset/problem/1646/C) | `Codeforces` | `1500` | `factorialsAndPowersOfTwo.js` | Key algorithmic application from Day 2026-11-11. |
| [Chase Possible](https://www.codechef.com) | `CodeChef` | `-` | `chasePossible.js` | Max runs is $6B$ (6 per ball); answer is Yes iff $6B \ge R$. Upper-bound feasibility check. |
| [Shopping 2](https://www.codechef.com) | `CodeChef` | `-` | `shopping2.js` | Enumerate the 3 shop choices: $\min(\sum A + D, \sum B + D, \sum \min(A_i,B_i) + 2D)$. |
| [Rotational 4](https://www.codechef.com) | `CodeChef` | `-` | `rotational4.js` | Divisibility by 4 depends only on the last two digits; each cyclic shift ends with an adjacent cyclic pair $(S_j, S_{j+1 \bmod N})$, so count pairs with $10a+b \equiv 0 \pmod 4$ in $O(N)$. |
| [Stone Moving](https://www.codechef.com) | `CodeChef` | `-` | `stoneMoving.js` | Simulate with a difference array: pile $i$ gets $+1$ from each earlier pile whose range covers it; $X_i=\min(A_i+\text{recv}_i, N-i)$, add $+1$ on $[i+1, i+X_i]$. Answer up to $N^2/2 \approx 2\cdot10^{10}$ fits in Number. |
| [Zero-One (Easy Version)](https://codeforces.com/problemset/problem/1733/D1) | `Codeforces` | `1400` | `zeroOneEasyVersion.js` | Key algorithmic application from Day 2026-11-12. |
| [Maximum Median](https://codeforces.com/problemset/problem/1201/C) | `Codeforces` | `1400` | `maximumMedian.js` | Key algorithmic application from Day 2026-11-12. |
| [Klever Permutation](https://codeforces.com/problemset/problem/1927/E) | `Codeforces` | `1400` | `kleverPermutation.js` | Key algorithmic application from Day 2026-11-12. |
| [Watchmen](https://codeforces.com/problemset/problem/650/A) | `Codeforces` | `1400` | `watchmen.js` | Key algorithmic application from Day 2026-11-12. |
| [Sum of Substrings](https://codeforces.com/problemset/problem/1691/C) | `Codeforces` | `1400` | `sumOfSubstrings.js` | Key algorithmic application from Day 2026-11-12. |
| [Two Semiknights Meet](https://codeforces.com/problemset/problem/362/A) | `Codeforces` | `1500` | `twoSemiknightsMeet.js` | Key algorithmic application from Day 2026-11-12. |
| [Meaningless Operations](https://codeforces.com/problemset/problem/1110/C) | `Codeforces` | `1500` | `meaninglessOperations.js` | Key algorithmic application from Day 2026-11-12. |
| [Price Maximization](https://codeforces.com/problemset/problem/1690/E) | `Codeforces` | `1500` | `priceMaximization.js` | Key algorithmic application from Day 2026-11-12. |
| [Killjoy](https://codeforces.com/problemset/problem/1419/C) | `Codeforces` | `1500` | `killjoy.js` | Key algorithmic application from Day 2026-11-13. |
| [Edgy Trees](https://codeforces.com/problemset/problem/1139/C) | `Codeforces` | `1500` | `edgyTrees.js` | Key algorithmic application from Day 2026-11-13. |
| [Tile Painting](https://codeforces.com/problemset/problem/1242/A) | `Codeforces` | `1500` | `tilePainting.js` | Key algorithmic application from Day 2026-11-13. |
| [Pull Your Luck](https://codeforces.com/problemset/problem/1804/C) | `Codeforces` | `1500` | `pullYourLuck.js` | Key algorithmic application from Day 2026-11-13. |
| [Ramesses and Corner Inversion](https://codeforces.com/problemset/problem/1119/C) | `Codeforces` | `1500` | `ramessesAndCornerInversion.js` | Key algorithmic application from Day 2026-11-13. |
| [Effects of Anti Pimples](https://codeforces.com/problemset/problem/1876/B) | `Codeforces` | `1500` | `effectsOfAntiPimples.js` | Key algorithmic application from Day 2026-11-13. |
| [Power of Points](https://codeforces.com/problemset/problem/1857/E) | `Codeforces` | `1500` | `powerOfPoints.js` | Key algorithmic application from Day 2026-11-13. |
| [Mad MAD Sum](https://codeforces.com/problemset/problem/1990/C) | `Codeforces` | `1500` | `madMADSum.js` | Key algorithmic application from Day 2026-11-13. |
| [No More Inversions](https://codeforces.com/problemset/problem/1473/C) | `Codeforces` | `1500` | `noMoreInversions.js` | Key algorithmic application from Day 2026-11-13. |
| [Ordered Permutations](https://codeforces.com/problemset/problem/2040/C) | `Codeforces` | `1600` | `orderedPermutations.js` | Key algorithmic application from Day 2026-11-13. |
| [New Year Book Reading](https://codeforces.com/problemset/problem/500/C) | `Codeforces` | `1600` | `newYearBookReading.js` | Key algorithmic application from Day 2026-11-13. |
| [Vasya and Multisets](https://codeforces.com/problemset/problem/1051/C) | `Codeforces` | `1500` | `vasyaAndMultisets.js` | Key algorithmic application from Day 2026-11-14. |
| [The Walkway](https://codeforces.com/problemset/problem/1858/B) | `Codeforces` | `1500` | `theWalkway.js` | Key algorithmic application from Day 2026-11-14. |
| [Playoff](https://codeforces.com/problemset/problem/1767/D) | `Codeforces` | `1500` | `playoff.js` | Key algorithmic application from Day 2026-11-14. |
| [Magic Odd Square](https://codeforces.com/problemset/problem/710/C) | `Codeforces` | `1500` | `magicOddSquare.js` | Key algorithmic application from Day 2026-11-14. |
| [Plus and Multiply](https://codeforces.com/problemset/problem/1542/B) | `Codeforces` | `1500` | `plusAndMultiply.js` | Key algorithmic application from Day 2026-11-14. |
| [Living Sequence](https://codeforces.com/problemset/problem/1811/E) | `Codeforces` | `1500` | `livingSequence.js` | Key algorithmic application from Day 2026-11-14. |
| [Running for Gold](https://codeforces.com/problemset/problem/1552/B) | `Codeforces` | `1500` | `runningForGold.js` | Key algorithmic application from Day 2026-11-14. |
| [Anu Has a Function](https://codeforces.com/problemset/problem/1299/A) | `Codeforces` | `1500` | `anuHasAFunction.js` | Key algorithmic application from Day 2026-11-14. |
| [Vasya and Robot](https://codeforces.com/problemset/problem/354/A) | `Codeforces` | `1500` | `vasyaAndRobot.js` | Key algorithmic application from Day 2026-11-14. |
| [Milena and Admirer](https://codeforces.com/problemset/problem/1898/B) | `Codeforces` | `1500` | `milenaAndAdmirer.js` | Key algorithmic application from Day 2026-11-14. |
| [Jury Meeting](https://codeforces.com/problemset/problem/1569/C) | `Codeforces` | `1500` | `juryMeeting.js` | Key algorithmic application from Day 2026-11-14. |
| [Good Triples](https://codeforces.com/problemset/problem/1907/E) | `Codeforces` | `1600` | `goodTriples.js` | Key algorithmic application from Day 2026-11-14. |
| [Constellation](https://codeforces.com/problemset/problem/618/C) | `Codeforces` | `1600` | `constellation.js` | Key algorithmic application from Day 2026-11-14. |
| [Modular Equations](https://codeforces.com/problemset/problem/495/B) | `Codeforces` | `1600` | `modularEquations.js` | Key algorithmic application from Day 2026-11-14. |
| [Palindromic Paths](https://codeforces.com/problemset/problem/1366/C) | `Codeforces` | `1500` | `palindromicPaths.js` | Key algorithmic application from Day 2026-11-14. |
| [Binary Search](https://codeforces.com/problemset/problem/1436/C) | `Codeforces` | `1500` | `binarySearch.js` | Key algorithmic application from Day 2026-11-14. |
| [Ela and Crickets](https://codeforces.com/problemset/problem/1737/C) | `Codeforces` | `1500` | `elaAndCrickets.js` | Key algorithmic application from Day 2026-11-14. |
| [Cow and Message](https://codeforces.com/problemset/problem/1307/C) | `Codeforces` | `1500` | `cowAndMessage.js` | Key algorithmic application from Day 2026-11-14. |
| [Colorful Bricks](https://codeforces.com/problemset/problem/1081/C) | `Codeforces` | `1500` | `colorfulBricks.js` | Key algorithmic application from Day 2026-11-14. |
| [Kyoya and Colored Balls](https://codeforces.com/problemset/problem/553/A) | `Codeforces` | `1500` | `kyoyaAndColoredBalls.js` | Key algorithmic application from Day 2026-11-14. |
| [Equalize the Array](https://codeforces.com/problemset/problem/1490/F) | `Codeforces` | `1500` | `equalizeTheArray.js` | Key algorithmic application from Day 2026-11-14. |
| [Codeforces Subsequences](https://codeforces.com/problemset/problem/1368/B) | `Codeforces` | `1500` | `codeforcesSubsequences.js` | Key algorithmic application from Day 2026-11-14. |
| [Inna and Huge Candy Matrix](https://codeforces.com/problemset/problem/400/C) | `Codeforces` | `1500` | `innaAndHugeCandyMatrix.js` | Key algorithmic application from Day 2026-11-14. |
| [The Morning Star](https://codeforces.com/problemset/problem/1850/G) | `Codeforces` | `1500` | `theMorningStar.js` | Key algorithmic application from Day 2026-11-14. |
| [Diagonal Walking v.2](https://codeforces.com/problemset/problem/1036/B) | `Codeforces` | `1600` | `diagonalWalkingV2.js` | Key algorithmic application from Day 2026-11-14. |
| [Fifa and Fafa](https://codeforces.com/problemset/problem/935/C) | `Codeforces` | `1600` | `fifaAndFafa.js` | Key algorithmic application from Day 2026-11-14. |
| [Lonely Numbers](https://codeforces.com/problemset/problem/1423/K) | `Codeforces` | `1600` | `lonelyNumbers.js` | Key algorithmic application from Day 2026-11-14. |
| [Zero Array](https://codeforces.com/problemset/problem/1201/B) | `Codeforces` | `1500` | `zeroArray.js` | Key algorithmic application from Day 2026-11-15. |
| [Interesting Function](https://codeforces.com/problemset/problem/1538/F) | `Codeforces` | `1500` | `interestingFunction.js` | Key algorithmic application from Day 2026-11-15. |
| [Dora and C++](https://codeforces.com/problemset/problem/2007/C) | `Codeforces` | `1500` | `doraAndCPlusPlus.js` | Key algorithmic application from Day 2026-11-15. |
| [Do you want a date?](https://codeforces.com/problemset/problem/809/A) | `Codeforces` | `1500` | `doYouWantADate.js` | Key algorithmic application from Day 2026-11-15. |
| [Load Balancing](https://codeforces.com/problemset/problem/609/C) | `Codeforces` | `1500` | `loadBalancing.js` | Key algorithmic application from Day 2026-11-15. |
| [Even Number Addicts](https://codeforces.com/problemset/problem/1738/C) | `Codeforces` | `1500` | `evenNumberAddicts.js` | Key algorithmic application from Day 2026-11-15. |
| [Omkar and Baseball](https://codeforces.com/problemset/problem/1372/C) | `Codeforces` | `1500` | `omkarAndBaseball.js` | Key algorithmic application from Day 2026-11-15. |
| [Green and Black Tea](https://codeforces.com/problemset/problem/746/D) | `Codeforces` | `1500` | `greenAndBlackTea.js` | Key algorithmic application from Day 2026-11-15. |
| [Maximum Product Strikes Back](https://codeforces.com/problemset/problem/1660/D) | `Codeforces` | `1600` | `maximumProductStrikesBack.js` | Key algorithmic application from Day 2026-11-15. |
| [Nene's Magical Matrix](https://codeforces.com/problemset/problem/1956/C) | `Codeforces` | `1600` | `neneSMagicalMatrix.js` | Key algorithmic application from Day 2026-11-15. |
| [Maximum Sum of Products](https://codeforces.com/problemset/problem/1519/D) | `Codeforces` | `1600` | `maximumSumOfProducts.js` | Key algorithmic application from Day 2026-11-15. |
| [Eat the Chip](https://codeforces.com/problemset/problem/1921/E) | `Codeforces` | `1600` | `eatTheChip.js` | Key algorithmic application from Day 2026-11-15. |
| [Binary String Reconstruction](https://codeforces.com/problemset/problem/1352/F) | `Codeforces` | `1500` | `binaryStringReconstruction.js` | Key algorithmic application from Day 2026-11-15. |
| [Discrete Acceleration](https://codeforces.com/problemset/problem/1408/C) | `Codeforces` | `1500` | `discreteAcceleration.js` | Key algorithmic application from Day 2026-11-15. |
| [Little Elephant and Interval](https://codeforces.com/problemset/problem/204/A) | `Codeforces` | `1500` | `littleElephantAndInterval.js` | Key algorithmic application from Day 2026-11-15. |
| [Expected Median](https://codeforces.com/problemset/problem/1999/F) | `Codeforces` | `1500` | `expectedMedian.js` | Key algorithmic application from Day 2026-11-15. |
| [Representative Edges](https://codeforces.com/problemset/problem/1616/C) | `Codeforces` | `1500` | `representativeEdges.js` | Key algorithmic application from Day 2026-11-15. |
| [Ayoub and Lost Array](https://codeforces.com/problemset/problem/1105/C) | `Codeforces` | `1500` | `ayoubAndLostArray.js` | Key algorithmic application from Day 2026-11-15. |
| [Sums on Segments](https://codeforces.com/problemset/problem/2043/C) | `Codeforces` | `1600` | `sumsOnSegments.js` | Key algorithmic application from Day 2026-11-15. |
| [Orac and LCM](https://codeforces.com/problemset/problem/1349/A) | `Codeforces` | `1600` | `oracAndLCM.js` | Key algorithmic application from Day 2026-11-15. |
| [Powered Addition](https://codeforces.com/problemset/problem/1338/A) | `Codeforces` | `1500` | `poweredAddition.js` | Key algorithmic application from Day 2026-11-16. |
| [Inna and Nine](https://codeforces.com/problemset/problem/374/B) | `Codeforces` | `1500` | `innaAndNine.js` | Key algorithmic application from Day 2026-11-16. |
| [Music](https://codeforces.com/problemset/problem/569/A) | `Codeforces` | `1500` | `music.js` | Key algorithmic application from Day 2026-11-16. |
| [Good Numbers (hard version)](https://codeforces.com/problemset/problem/1249/C2) | `Codeforces` | `1500` | `goodNumbersHardVersion.js` | Key algorithmic application from Day 2026-11-16. |
| [Sum on Subarrays](https://codeforces.com/problemset/problem/1809/C) | `Codeforces` | `1500` | `sumOnSubarrays.js` | Key algorithmic application from Day 2026-11-16. |
| [Almost Identity Permutations](https://codeforces.com/problemset/problem/888/D) | `Codeforces` | `1600` | `almostIdentityPermutations.js` | Key algorithmic application from Day 2026-11-16. |
| [Almost All Divisors](https://codeforces.com/problemset/problem/1165/D) | `Codeforces` | `1600` | `almostAllDivisors.js` | Key algorithmic application from Day 2026-11-16. |
| [The Party and Sweets](https://codeforces.com/problemset/problem/1158/A) | `Codeforces` | `1500` | `thePartyAndSweets.js` | Key algorithmic application from Day 2026-11-17. |
| [Division into Teams](https://codeforces.com/problemset/problem/149/C) | `Codeforces` | `1500` | `divisionIntoTeams.js` | Key algorithmic application from Day 2026-11-17. |
| [Divisibility by Eight](https://codeforces.com/problemset/problem/550/C) | `Codeforces` | `1500` | `divisibilityByEight.js` | Key algorithmic application from Day 2026-11-17. |
| [Convert to Ones](https://codeforces.com/problemset/problem/997/A) | `Codeforces` | `1500` | `convertToOnes.js` | Key algorithmic application from Day 2026-11-17. |
| [Controllers](https://codeforces.com/problemset/problem/1776/L) | `Codeforces` | `1500` | `controllers.js` | Key algorithmic application from Day 2026-11-17. |
| [Torus Path](https://codeforces.com/problemset/problem/1765/K) | `Codeforces` | `1500` | `torusPath.js` | Key algorithmic application from Day 2026-11-17. |
| [Divan and bitwise operations](https://codeforces.com/problemset/problem/1614/C) | `Codeforces` | `1500` | `divanAndBitwiseOperations.js` | Key algorithmic application from Day 2026-11-17. |
| [Turtle vs. Rabbit Race: Optimal Trainings](https://codeforces.com/problemset/problem/1933/E) | `Codeforces` | `1500` | `turtleVsRabbitRaceOptimalTrainings.js` | Key algorithmic application from Day 2026-11-18. |
| [Indivisibility](https://codeforces.com/problemset/problem/630/K) | `Codeforces` | `1500` | `indivisibility.js` | Key algorithmic application from Day 2026-11-18. |
| [Vladik and fractions](https://codeforces.com/problemset/problem/743/C) | `Codeforces` | `1500` | `vladikAndFractions.js` | Key algorithmic application from Day 2026-11-18. |
| [Vanya and Label](https://codeforces.com/problemset/problem/677/C) | `Codeforces` | `1500` | `vanyaAndLabel.js` | Key algorithmic application from Day 2026-11-18. |
| [Line Empire](https://codeforces.com/problemset/problem/1659/C) | `Codeforces` | `1500` | `lineEmpire.js` | Key algorithmic application from Day 2026-11-18. |
| [Anton and Fairy Tale](https://codeforces.com/problemset/problem/785/C) | `Codeforces` | `1600` | `antonAndFairyTale.js` | Key algorithmic application from Day 2026-11-18. |
| [Good Key, Bad Key](https://codeforces.com/problemset/problem/1703/G) | `Codeforces` | `1600` | `goodKeyBadKey.js` | Key algorithmic application from Day 2026-11-18. |
| [Two Arrays](https://codeforces.com/problemset/problem/1288/C) | `Codeforces` | `1600` | `twoArrays.js` | Key algorithmic application from Day 2026-11-18. |
| [24 Game](https://codeforces.com/problemset/problem/468/A) | `Codeforces` | `1500` | `p24Game.js` | Key algorithmic application from Day 2026-11-19. |
| [Eastern Exhibition](https://codeforces.com/problemset/problem/1486/B) | `Codeforces` | `1500` | `easternExhibition.js` | Key algorithmic application from Day 2026-11-19. |
| [New Year and Curling](https://codeforces.com/problemset/problem/908/C) | `Codeforces` | `1500` | `newYearAndCurling.js` | Key algorithmic application from Day 2026-11-19. |
| [Bertown Subway](https://codeforces.com/problemset/problem/884/C) | `Codeforces` | `1500` | `bertownSubway.js` | Key algorithmic application from Day 2026-11-19. |
| [Submarine in the Rybinsk Sea (easy edition)](https://codeforces.com/problemset/problem/1195/D1) | `Codeforces` | `1500` | `submarineInTheRybinskSeaEasyEdition.js` | Key algorithmic application from Day 2026-11-19. |
| [Beautiful Sequence](https://codeforces.com/problemset/problem/2069/C) | `Codeforces` | `1500` | `beautifulSequence.js` | Key algorithmic application from Day 2026-11-19. |
| [Pyramid of Glasses](https://codeforces.com/problemset/problem/676/B) | `Codeforces` | `1500` | `pyramidOfGlasses.js` | Key algorithmic application from Day 2026-11-19. |
| [Divide The Students](https://codeforces.com/problemset/problem/1250/L) | `Codeforces` | `1500` | `divideTheStudents.js` | Key algorithmic application from Day 2026-11-19. |
| [Physical Education Lesson](https://codeforces.com/problemset/problem/1928/C) | `Codeforces` | `1600` | `physicalEducationLesson.js` | Key algorithmic application from Day 2026-11-19. |
| [Quiz](https://codeforces.com/problemset/problem/337/C) | `Codeforces` | `1600` | `quiz.js` | Key algorithmic application from Day 2026-11-19. |
| [Gerald's Hexagon](https://codeforces.com/problemset/problem/559/A) | `Codeforces` | `1600` | `geraldSHexagon.js` | Key algorithmic application from Day 2026-11-19. |
| [Shocking Arrangement](https://codeforces.com/problemset/problem/1798/D) | `Codeforces` | `1600` | `shockingArrangement.js` | Key algorithmic application from Day 2026-11-20. |
| [New Year and Permutation](https://codeforces.com/problemset/problem/1284/C) | `Codeforces` | `1600` | `newYearAndPermutation.js` | Key algorithmic application from Day 2026-11-20. |
| [Magic Formulas](https://codeforces.com/problemset/problem/424/C) | `Codeforces` | `1600` | `magicFormulas.js` | Key algorithmic application from Day 2026-11-20. |
| [Jumping Jack](https://codeforces.com/problemset/problem/11/B) | `Codeforces` | `1600` | `jumpingJack.js` | Key algorithmic application from Day 2026-11-20. |
| [D-Function](https://codeforces.com/problemset/problem/1985/G) | `Codeforces` | `1600` | `dFunction.js` | Key algorithmic application from Day 2026-11-20. |
| [Plus and Square Root](https://codeforces.com/problemset/problem/715/A) | `Codeforces` | `1600` | `plusAndSquareRoot.js` | Key algorithmic application from Day 2026-11-20. |
| [Triangle Coloring](https://codeforces.com/problemset/problem/1795/D) | `Codeforces` | `1600` | `triangleColoring.js` | Key algorithmic application from Day 2026-11-20. |
| [New Year Permutation](https://codeforces.com/problemset/problem/500/B) | `Codeforces` | `1600` | `newYearPermutation.js` | Key algorithmic application from Day 2026-11-20. |
| [Anton and Lines](https://codeforces.com/problemset/problem/593/B) | `Codeforces` | `1600` | `antonAndLines.js` | Key algorithmic application from Day 2026-11-20. |
| [Maximum Set](https://codeforces.com/problemset/problem/1796/C) | `Codeforces` | `1600` | `maximumSet.js` | Key algorithmic application from Day 2026-11-21. |
| [Wallpaper](https://codeforces.com/problemset/problem/139/B) | `Codeforces` | `1600` | `wallpaper.js` | Key algorithmic application from Day 2026-11-21. |
| [Magical Boxes](https://codeforces.com/problemset/problem/269/A) | `Codeforces` | `1600` | `magicalBoxes.js` | Key algorithmic application from Day 2026-11-21. |
| [Divide Candies](https://codeforces.com/problemset/problem/1056/B) | `Codeforces` | `1600` | `divideCandies.js` | Key algorithmic application from Day 2026-11-21. |
| [New Year and Rating](https://codeforces.com/problemset/problem/750/C) | `Codeforces` | `1600` | `newYearAndRating.js` | Key algorithmic application from Day 2026-11-21. |
| [Sequence Transformation](https://codeforces.com/problemset/problem/1059/C) | `Codeforces` | `1600` | `sequenceTransformation.js` | Key algorithmic application from Day 2026-11-21. |
| [X-Magic Pair](https://codeforces.com/problemset/problem/1612/D) | `Codeforces` | `1600` | `xMagicPair.js` | Key algorithmic application from Day 2026-11-21. |
| [Lucky Chains](https://codeforces.com/problemset/problem/1766/D) | `Codeforces` | `1600` | `luckyChains.js` | Key algorithmic application from Day 2026-11-21. |
| [Row GCD](https://codeforces.com/problemset/problem/1458/A) | `Codeforces` | `1600` | `rowGCD.js` | Key algorithmic application from Day 2026-11-21. |
| [Quantity of Strings](https://codeforces.com/problemset/problem/150/B) | `Codeforces` | `1600` | `quantityOfStrings.js` | Key algorithmic application from Day 2026-11-22. |
| [Nastya and a Wardrobe](https://codeforces.com/problemset/problem/992/C) | `Codeforces` | `1600` | `nastyaAndAWardrobe.js` | Key algorithmic application from Day 2026-11-22. |
| [Circle of Monsters](https://codeforces.com/problemset/problem/1334/C) | `Codeforces` | `1600` | `circleOfMonsters.js` | Key algorithmic application from Day 2026-11-22. |
| [Hits Different](https://codeforces.com/problemset/problem/1829/G) | `Codeforces` | `1600` | `hitsDifferent.js` | Key algorithmic application from Day 2026-11-22. |
| [Carrying Conundrum](https://codeforces.com/problemset/problem/1567/C) | `Codeforces` | `1600` | `carryingConundrum.js` | Key algorithmic application from Day 2026-11-22. |
| [Sequence Pair Weight](https://codeforces.com/problemset/problem/1527/C) | `Codeforces` | `1600` | `sequencePairWeight.js` | Key algorithmic application from Day 2026-11-22. |
| [Standard Free2play](https://codeforces.com/problemset/problem/1238/C) | `Codeforces` | `1600` | `standardFree2play.js` | Key algorithmic application from Day 2026-11-22. |
| [Nastya Studies Informatics](https://codeforces.com/problemset/problem/992/B) | `Codeforces` | `1600` | `nastyaStudiesInformatics.js` | Key algorithmic application from Day 2026-11-22. |
| [Tell Your World](https://codeforces.com/problemset/problem/849/B) | `Codeforces` | `1600` | `tellYourWorld.js` | Key algorithmic application from Day 2026-11-22. |
| [Block Towers](https://codeforces.com/problemset/problem/626/C) | `Codeforces` | `1600` | `blockTowers.js` | Key algorithmic application from Day 2026-11-22. |
| [Sum and Product](https://codeforces.com/problemset/problem/1857/F) | `Codeforces` | `1600` | `sumAndProduct.js` | Key algorithmic application from Day 2026-11-22. |
| [Permutation of Rows and Columns](https://codeforces.com/problemset/problem/1980/E) | `Codeforces` | `1600` | `permutationOfRowsAndColumns.js` | Key algorithmic application from Day 2026-11-22. |
| [Round Table Knights](https://codeforces.com/problemset/problem/71/C) | `Codeforces` | `1600` | `roundTableKnights.js` | Key algorithmic application from Day 2026-11-22. |
| [Maximal Intersection](https://codeforces.com/problemset/problem/1029/C) | `Codeforces` | `1600` | `maximalIntersection.js` | Key algorithmic application from Day 2026-11-22. |
| [Ilya and Sticks](https://codeforces.com/problemset/problem/525/C) | `Codeforces` | `1600` | `ilyaAndSticks.js` | Key algorithmic application from Day 2026-11-22. |
| [Hossam and Trainees](https://codeforces.com/problemset/problem/1771/C) | `Codeforces` | `1600` | `hossamAndTrainees.js` | Key algorithmic application from Day 2026-11-22. |
| [Mafia](https://codeforces.com/problemset/problem/348/A) | `Codeforces` | `1600` | `mafia.js` | Key algorithmic application from Day 2026-11-23. |
| [Black-and-White Cube](https://codeforces.com/problemset/problem/323/A) | `Codeforces` | `1600` | `blackAndWhiteCube.js` | Key algorithmic application from Day 2026-11-23. |
| [Strange Test](https://codeforces.com/problemset/problem/1632/C) | `Codeforces` | `1600` | `strangeTest.js` | Key algorithmic application from Day 2026-11-23. |
| [Rational Resistance](https://codeforces.com/problemset/problem/343/A) | `Codeforces` | `1600` | `rationalResistance.js` | Key algorithmic application from Day 2026-11-23. |
| [Wizards and Trolleybuses](https://codeforces.com/problemset/problem/167/A) | `Codeforces` | `1600` | `wizardsAndTrolleybuses.js` | Key algorithmic application from Day 2026-11-23. |
| [388535 (Easy Version)](https://codeforces.com/problemset/problem/1658/D1) | `Codeforces` | `1600` | `p388535EasyVersion.js` | Key algorithmic application from Day 2026-11-23. |
| [Connect Three](https://codeforces.com/problemset/problem/1085/C) | `Codeforces` | `1600` | `connectThree.js` | Key algorithmic application from Day 2026-11-23. |
| [Polygon for the Angle](https://codeforces.com/problemset/problem/1096/C) | `Codeforces` | `1600` | `polygonForTheAngle.js` | Key algorithmic application from Day 2026-11-23. |
| [Advertising Agency](https://codeforces.com/problemset/problem/1475/E) | `Codeforces` | `1600` | `advertisingAgency.js` | Key algorithmic application from Day 2026-11-23. |
| [Stas and the Queue at the Buffet](https://codeforces.com/problemset/problem/1151/D) | `Codeforces` | `1600` | `stasAndTheQueueAtTheBuffet.js` | Key algorithmic application from Day 2026-11-23. |
| [Help Farmer](https://codeforces.com/problemset/problem/142/A) | `Codeforces` | `1600` | `helpFarmer.js` | Key algorithmic application from Day 2026-11-23. |
| [Plate Game](https://codeforces.com/problemset/problem/197/A) | `Codeforces` | `1600` | `plateGame.js` | Key algorithmic application from Day 2026-11-23. |
| [Cards Partition](https://codeforces.com/problemset/problem/2018/A) | `Codeforces` | `1600` | `cardsPartition.js` | Key algorithmic application from Day 2026-11-23. |
| [How Does the Rook Move?](https://codeforces.com/problemset/problem/1957/C) | `Codeforces` | `1600` | `howDoesTheRookMove.js` | Key algorithmic application from Day 2026-11-23. |
| [Unusual Product](https://codeforces.com/problemset/problem/405/C) | `Codeforces` | `1600` | `unusualProduct.js` | Key algorithmic application from Day 2026-11-24. |
| [Really Big Numbers](https://codeforces.com/problemset/problem/817/C) | `Codeforces` | `1600` | `reallyBigNumbers.js` | Key algorithmic application from Day 2026-11-24. |
| [Menorah](https://codeforces.com/problemset/problem/1615/C) | `Codeforces` | `1600` | `menorah.js` | Key algorithmic application from Day 2026-11-24. |
| [Remove the Bracket](https://codeforces.com/problemset/problem/1787/C) | `Codeforces` | `1600` | `removeTheBracket.js` | Key algorithmic application from Day 2026-11-24. |
| [Tennis Championship](https://codeforces.com/problemset/problem/735/C) | `Codeforces` | `1600` | `tennisChampionship.js` | Key algorithmic application from Day 2026-11-24. |
| [Find Maximum](https://codeforces.com/problemset/problem/353/C) | `Codeforces` | `1600` | `findMaximum.js` | Key algorithmic application from Day 2026-11-24. |
| [Kevin and Puzzle](https://codeforces.com/problemset/problem/2061/C) | `Codeforces` | `1600` | `kevinAndPuzzle.js` | Key algorithmic application from Day 2026-11-24. |
| [Joty and Chocolate](https://codeforces.com/problemset/problem/678/C) | `Codeforces` | `1600` | `jotyAndChocolate.js` | Key algorithmic application from Day 2026-11-24. |
| [Moderate Modular Mode](https://codeforces.com/problemset/problem/1603/B) | `Codeforces` | `1600` | `moderateModularMode.js` | Key algorithmic application from Day 2026-11-24. |
| [Taxes](https://codeforces.com/problemset/problem/735/D) | `Codeforces` | `1600` | `taxes.js` | Key algorithmic application from Day 2026-11-25. |
| [Final Countdown](https://codeforces.com/problemset/problem/1932/E) | `Codeforces` | `1600` | `finalCountdown.js` | Key algorithmic application from Day 2026-11-25. |
| [Basketball Team](https://codeforces.com/problemset/problem/107/B) | `Codeforces` | `1600` | `basketballTeam.js` | Key algorithmic application from Day 2026-11-25. |
| [Umka and a Long Flight](https://codeforces.com/problemset/problem/1811/D) | `Codeforces` | `1600` | `umkaAndALongFlight.js` | Key algorithmic application from Day 2026-11-25. |
| [The Elder Trolls IV: Oblivon](https://codeforces.com/problemset/problem/73/A) | `Codeforces` | `1600` | `theElderTrollsIVOblivon.js` | Key algorithmic application from Day 2026-11-25. |
| [Permutation by Sum](https://codeforces.com/problemset/problem/1512/E) | `Codeforces` | `1600` | `permutationBySum.js` | Key algorithmic application from Day 2026-11-25. |
| [Polycarpus' Dice](https://codeforces.com/problemset/problem/534/C) | `Codeforces` | `1600` | `polycarpusDice.js` | Key algorithmic application from Day 2026-11-25. |
| [Challenge Pennants](https://codeforces.com/problemset/problem/630/G) | `Codeforces` | `1600` | `challengePennants.js` | Key algorithmic application from Day 2026-11-25. |
| [Secret Santa](https://codeforces.com/problemset/problem/1530/D) | `Codeforces` | `1600` | `secretSanta.js` | Key algorithmic application from Day 2026-11-25. |
| [Kuroni and Impossible Calculation](https://codeforces.com/problemset/problem/1305/C) | `Codeforces` | `1600` | `kuroniAndImpossibleCalculation.js` | Key algorithmic application from Day 2026-11-26. |
| [Celex Update](https://codeforces.com/problemset/problem/1358/C) | `Codeforces` | `1600` | `celexUpdate.js` | Key algorithmic application from Day 2026-11-26. |
| [Arcology On Permafrost](https://codeforces.com/problemset/problem/2084/D) | `Codeforces` | `1600` | `arcologyOnPermafrost.js` | Key algorithmic application from Day 2026-11-26. |
| [Decode](https://codeforces.com/problemset/problem/1996/E) | `Codeforces` | `1600` | `decode.js` | Key algorithmic application from Day 2026-11-26. |
| [Meeting on the Line](https://codeforces.com/problemset/problem/1730/B) | `Codeforces` | `1600` | `meetingOnTheLine.js` | Key algorithmic application from Day 2026-11-26. |
| [k-LCM (hard version)](https://codeforces.com/problemset/problem/1497/C2) | `Codeforces` | `1600` | `kLCMHardVersion.js` | Key algorithmic application from Day 2026-11-26. |
| [Another Problem on Strings](https://codeforces.com/problemset/problem/165/C) | `Codeforces` | `1600` | `anotherProblemOnStrings.js` | Key algorithmic application from Day 2026-11-26. |
| [Memory and De-Evolution](https://codeforces.com/problemset/problem/712/C) | `Codeforces` | `1600` | `memoryAndDeEvolution.js` | Key algorithmic application from Day 2026-11-26. |
| [Vupsen, Pupsen and 0](https://codeforces.com/problemset/problem/1582/D) | `Codeforces` | `1600` | `vupsenPupsenAnd0.js` | Key algorithmic application from Day 2026-11-26. |
| [DZY Loves Physics](https://codeforces.com/problemset/problem/444/A) | `Codeforces` | `1600` | `dZYLovesPhysics.js` | Key algorithmic application from Day 2026-11-26. |
| [Multicolored Marbles](https://codeforces.com/problemset/problem/209/A) | `Codeforces` | `1600` | `multicoloredMarbles.js` | Key algorithmic application from Day 2026-11-26. |
| [Interesting Sequence](https://codeforces.com/problemset/problem/1775/C) | `Codeforces` | `1600` | `interestingSequence.js` | Key algorithmic application from Day 2026-11-27. |
| [Alternative Thinking](https://codeforces.com/problemset/problem/603/A) | `Codeforces` | `1600` | `alternativeThinking.js` | Key algorithmic application from Day 2026-11-27. |
| [Divisible by Seven](https://codeforces.com/problemset/problem/375/A) | `Codeforces` | `1600` | `divisibleBySeven.js` | Key algorithmic application from Day 2026-11-27. |
| [Primes or Palindromes?](https://codeforces.com/problemset/problem/568/A) | `Codeforces` | `1600` | `primesOrPalindromes.js` | Key algorithmic application from Day 2026-11-27. |
| [Bear and Blocks](https://codeforces.com/problemset/problem/573/B) | `Codeforces` | `1600` | `bearAndBlocks.js` | Key algorithmic application from Day 2026-11-27. |
| [Good Subarrays](https://codeforces.com/problemset/problem/1398/C) | `Codeforces` | `1600` | `goodSubarrays.js` | Key algorithmic application from Day 2026-11-27. |
| [Making Anti-Palindromes](https://codeforces.com/problemset/problem/1822/E) | `Codeforces` | `1600` | `makingAntiPalindromes.js` | Key algorithmic application from Day 2026-11-27. |
| [Yet Another Counting Problem](https://codeforces.com/problemset/problem/1342/C) | `Codeforces` | `1600` | `yetAnotherCountingProblem.js` | Key algorithmic application from Day 2026-11-27. |
| [Partitioning the Array](https://codeforces.com/problemset/problem/1920/C) | `Codeforces` | `1600` | `partitioningTheArray.js` | Key algorithmic application from Day 2026-11-27. |
| [Hilbert's Hotel](https://codeforces.com/problemset/problem/1344/A) | `Codeforces` | `1600` | `hilbertSHotel.js` | Key algorithmic application from Day 2026-11-27. |
| [Tourist Problem](https://codeforces.com/problemset/problem/340/C) | `Codeforces` | `1600` | `touristProblem.js` | Key algorithmic application from Day 2026-11-27. |
| [p-binary](https://codeforces.com/problemset/problem/1225/C) | `Codeforces` | `1600` | `pBinary.js` | Key algorithmic application from Day 2026-11-28. |
| [Radio Towers](https://codeforces.com/problemset/problem/1452/D) | `Codeforces` | `1600` | `radioTowers.js` | Key algorithmic application from Day 2026-11-28. |
| [Rectangle and Square](https://codeforces.com/problemset/problem/135/B) | `Codeforces` | `1600` | `rectangleAndSquare.js` | Key algorithmic application from Day 2026-11-28. |
| [Equalizing by Division (hard version)](https://codeforces.com/problemset/problem/1213/D2) | `Codeforces` | `1600` | `equalizingByDivisionHardVersion.js` | Key algorithmic application from Day 2026-11-28. |
| [Dreamoon and Sums](https://codeforces.com/problemset/problem/476/C) | `Codeforces` | `1600` | `dreamoonAndSums.js` | Key algorithmic application from Day 2026-11-28. |
| [Banh-mi](https://codeforces.com/problemset/problem/1062/C) | `Codeforces` | `1600` | `banhMi.js` | Key algorithmic application from Day 2026-11-28. |
| [Making Sequences is Fun](https://codeforces.com/problemset/problem/373/B) | `Codeforces` | `1600` | `makingSequencesIsFun.js` | Key algorithmic application from Day 2026-11-28. |
| [Repaintings](https://codeforces.com/problemset/problem/40/B) | `Codeforces` | `1600` | `repaintings.js` | Key algorithmic application from Day 2026-11-28. |
| [Malek Dance Club](https://codeforces.com/problemset/problem/319/A) | `Codeforces` | `1600` | `malekDanceClub.js` | Key algorithmic application from Day 2026-11-28. |
| [Customer Service](https://codeforces.com/problemset/problem/2059/C) | `Codeforces` | `1600` | `customerService.js` | Key algorithmic application from Day 2026-11-28. |
| [Arpa's loud Owf and Mehrdad's evil plan](https://codeforces.com/problemset/problem/741/A) | `Codeforces` | `1600` | `arpaSLoudOwfAndMehrdadSEvilPlan.js` | Key algorithmic application from Day 2026-11-28. |
| [Ciel and Flowers](https://codeforces.com/problemset/problem/322/B) | `Codeforces` | `1600` | `cielAndFlowers.js` | Key algorithmic application from Day 2026-11-28. |
| [Zmei Gorynich](https://codeforces.com/problemset/problem/1217/B) | `Codeforces` | `1600` | `zmeiGorynich.js` | Key algorithmic application from Day 2026-11-28. |
| [Circle Perimeter](https://codeforces.com/problemset/problem/1971/F) | `Codeforces` | `1600` | `circlePerimeter.js` | Key algorithmic application from Day 2026-11-28. |
| [Pasha and Phone](https://codeforces.com/problemset/problem/595/B) | `Codeforces` | `1600` | `pashaAndPhone.js` | Key algorithmic application from Day 2026-11-30. |
| [Two Squares](https://codeforces.com/problemset/problem/993/A) | `Codeforces` | `1600` | `twoSquares.js` | Key algorithmic application from Day 2026-11-30. |
| [Tourist's Notes](https://codeforces.com/problemset/problem/538/C) | `Codeforces` | `1600` | `touristSNotes.js` | Key algorithmic application from Day 2026-11-30. |
| [Guard Duty (easy)](https://codeforces.com/problemset/problem/958/E1) | `Codeforces` | `1600` | `guardDutyEasy.js` | Key algorithmic application from Day 2026-11-30. |
| [Reflection](https://codeforces.com/problemset/problem/86/A) | `Codeforces` | `1600` | `reflection.js` | Key algorithmic application from Day 2026-11-30. |
| [Magic Box](https://codeforces.com/problemset/problem/231/D) | `Codeforces` | `1600` | `magicBox.js` | Key algorithmic application from Day 2026-11-29. |
| [Two Arrays and Sum of Functions](https://codeforces.com/problemset/problem/1165/E) | `Codeforces` | `1600` | `twoArraysAndSumOfFunctions.js` | Key algorithmic application from Day 2026-11-29. |
| [Dima and Two Sequences](https://codeforces.com/problemset/problem/272/D) | `Codeforces` | `1600` | `dimaAndTwoSequences.js` | Key algorithmic application from Day 2026-11-29. |
| [Spreadsheet](https://codeforces.com/problemset/problem/1/B) | `Codeforces` | `1600` | `spreadsheet.js` | Key algorithmic application from Day 2026-11-29. |
| [Colliders](https://codeforces.com/problemset/problem/154/B) | `Codeforces` | `1600` | `colliders.js` | Key algorithmic application from Day 2026-11-29. |
| [MEX maximizing](https://codeforces.com/problemset/problem/1294/D) | `Codeforces` | `1600` | `mEXMaximizing.js` | Key algorithmic application from Day 2026-12-01. |
| [Sequence Master](https://codeforces.com/problemset/problem/1806/C) | `Codeforces` | `1600` | `sequenceMaster.js` | Key algorithmic application from Day 2026-12-01. |
| [Watering an Array](https://codeforces.com/problemset/problem/1917/C) | `Codeforces` | `1600` | `wateringAnArray.js` | Key algorithmic application from Day 2026-11-30. |
| [Arpa’s obvious problem and Mehrdad’s terrible solution](https://codeforces.com/problemset/problem/742/B) | `Codeforces` | `1500` | `arpaSObviousProblemAndMehrdadSTerribleSolution.js` | Key algorithmic application from Day 2026-12-02. |
| [Find the Car](https://codeforces.com/problemset/problem/1971/E) | `Codeforces` | `1500` | `findTheCar.js` | Key algorithmic application from Day 2026-12-02. |
| [Escape](https://codeforces.com/problemset/problem/148/B) | `Codeforces` | `1500` | `escape.js` | Key algorithmic application from Day 2026-12-02. |
| [Restore Modulo](https://codeforces.com/problemset/problem/1482/B) | `Codeforces` | `1500` | `restoreModulo.js` | Key algorithmic application from Day 2026-12-02. |
| [Pythagorean Triples](https://codeforces.com/problemset/problem/707/C) | `Codeforces` | `1500` | `pythagoreanTriples.js` | Key algorithmic application from Day 2026-12-02. |
| [Carrot Chopdown (Hard Version)](https://codeforces.com/problemset/problem/2258/B2) | `Codeforces` | `1600` | `carrotChopdownHardVersion.js` | Key algorithmic application from Day 2026-12-02. |
| [Batch Sort](https://codeforces.com/problemset/problem/724/B) | `Codeforces` | `1500` | `batchSort.js` | Key algorithmic application from Day 2026-12-03. |
| [Polo the Penguin and Houses ](https://codeforces.com/problemset/problem/288/B) | `Codeforces` | `1500` | `poloThePenguinAndHouses.js` | Key algorithmic application from Day 2026-12-03. |
| [Min Max Sort](https://codeforces.com/problemset/problem/1792/C) | `Codeforces` | `1500` | `minMaxSort.js` | Key algorithmic application from Day 2026-12-03. |
| [Cyclic Permutations ](https://codeforces.com/problemset/problem/1391/C) | `Codeforces` | `1500` | `cyclicPermutations.js` | Key algorithmic application from Day 2026-12-03. |
| [Makes And The Product](https://codeforces.com/problemset/problem/817/B) | `Codeforces` | `1500` | `makesAndTheProduct.js` | Key algorithmic application from Day 2026-12-03. |
| [Photo of The Sky](https://codeforces.com/problemset/problem/1012/A) | `Codeforces` | `1500` | `photoOfTheSky.js` | Key algorithmic application from Day 2026-12-03. |
| [Factorial Divisibility](https://codeforces.com/problemset/problem/1753/B) | `Codeforces` | `1600` | `factorialDivisibility.js` | Key algorithmic application from Day 2026-12-03. |
| [Chilly Willy](https://codeforces.com/problemset/problem/248/B) | `Codeforces` | `1400` | `chillyWilly.js` | Key algorithmic application from Day 2026-12-04. |
| [Diverse Matrix](https://codeforces.com/problemset/problem/1266/C) | `Codeforces` | `1400` | `diverseMatrix.js` | Key algorithmic application from Day 2026-12-04. |
| [Pasha and String](https://codeforces.com/problemset/problem/525/B) | `Codeforces` | `1400` | `pashaAndString.js` | Key algorithmic application from Day 2026-12-04. |
| [Toy Blocks](https://codeforces.com/problemset/problem/1452/B) | `Codeforces` | `1400` | `toyBlocks.js` | Key algorithmic application from Day 2026-12-04. |
| [Sakurako, Kosuke, and the Permutation](https://codeforces.com/problemset/problem/2033/E) | `Codeforces` | `1400` | `sakurakoKosukeAndThePermutation.js` | Key algorithmic application from Day 2026-12-04. |
| [Number Game](https://codeforces.com/problemset/problem/1370/C) | `Codeforces` | `1400` | `numberGame.js` | Key algorithmic application from Day 2026-12-04. |
| [Adding Digits](https://codeforces.com/problemset/problem/260/A) | `Codeforces` | `1400` | `addingDigits.js` | Key algorithmic application from Day 2026-12-04. |
| [Dual (Easy Version)](https://codeforces.com/problemset/problem/1854/A1) | `Codeforces` | `1400` | `dualEasyVersion.js` | Key algorithmic application from Day 2026-12-05. |
| [Non-square Equation](https://codeforces.com/problemset/problem/233/B) | `Codeforces` | `1400` | `nonSquareEquation.js` | Key algorithmic application from Day 2026-12-05. |
| [AND Sequences](https://codeforces.com/problemset/problem/1513/B) | `Codeforces` | `1400` | `aNDSequences.js` | Key algorithmic application from Day 2026-12-05. |
| [GCD-sequence](https://codeforces.com/problemset/problem/1980/D) | `Codeforces` | `1400` | `gCDSequence.js` | Key algorithmic application from Day 2026-12-05. |
| [Add, Divide and Floor](https://codeforces.com/problemset/problem/1901/C) | `Codeforces` | `1400` | `addDivideAndFloor.js` | Key algorithmic application from Day 2026-12-05. |
| [The Number of Products](https://codeforces.com/problemset/problem/1215/B) | `Codeforces` | `1400` | `theNumberOfProducts.js` | Key algorithmic application from Day 2026-12-05. |
| [New Year and Ascent Sequence](https://codeforces.com/problemset/problem/1284/B) | `Codeforces` | `1400` | `newYearAndAscentSequence.js` | Key algorithmic application from Day 2026-12-05. |
| [Dima and Sequence](https://codeforces.com/problemset/problem/272/B) | `Codeforces` | `1400` | `dimaAndSequence.js` | Key algorithmic application from Day 2026-12-05. |
| [Garage](https://codeforces.com/problemset/problem/1725/G) | `Codeforces` | `1500` | `garage.js` | Key algorithmic application from Day 2026-12-05. |
| [Random Events](https://codeforces.com/problemset/problem/1461/C) | `Codeforces` | `1500` | `randomEvents.js` | Key algorithmic application from Day 2026-12-05. |
| [Prime Matrix](https://codeforces.com/problemset/problem/271/B) | `Codeforces` | `1300` | `primeMatrix.js` | Key algorithmic application from Day 2026-12-06. |
| [Paprika and Permutation](https://codeforces.com/problemset/problem/1617/C) | `Codeforces` | `1300` | `paprikaAndPermutation.js` | Key algorithmic application from Day 2026-12-06. |
| [The Forbidden Permutation](https://codeforces.com/problemset/problem/1778/B) | `Codeforces` | `1300` | `theForbiddenPermutation.js` | Key algorithmic application from Day 2026-12-06. |
| [Reorder the Array](https://codeforces.com/problemset/problem/1007/A) | `Codeforces` | `1300` | `reorderTheArray.js` | Key algorithmic application from Day 2026-12-06. |
| [Jzzhu and Sequences](https://codeforces.com/problemset/problem/450/B) | `Codeforces` | `1300` | `jzzhuAndSequences.js` | Key algorithmic application from Day 2026-12-06. |
| [Rubik's Cube Coloring (easy version)](https://codeforces.com/problemset/problem/1594/E1) | `Codeforces` | `1300` | `rubikSCubeColoringEasyVersion.js` | Key algorithmic application from Day 2026-12-06. |
| [Shawarma Tent](https://codeforces.com/problemset/problem/1271/C) | `Codeforces` | `1300` | `shawarmaTent.js` | Key algorithmic application from Day 2026-12-06. |
| [Charmed by the Game](https://codeforces.com/problemset/problem/1558/A) | `Codeforces` | `1300` | `charmedByTheGame.js` | Key algorithmic application from Day 2026-12-06. |
| [Olympic Medal](https://codeforces.com/problemset/problem/215/B) | `Codeforces` | `1300` | `olympicMedal.js` | Key algorithmic application from Day 2026-12-06. |
| [Meme Problem](https://codeforces.com/problemset/problem/1076/C) | `Codeforces` | `1300` | `memeProblem.js` | Key algorithmic application from Day 2026-12-07. |
| [Duff in Love](https://codeforces.com/problemset/problem/588/B) | `Codeforces` | `1300` | `duffInLove.js` | Key algorithmic application from Day 2026-12-07. |
| [Permutation Partitions](https://codeforces.com/problemset/problem/1326/C) | `Codeforces` | `1300` | `permutationPartitions.js` | Key algorithmic application from Day 2026-12-07. |
| [Cat, Fox and the Lonely Array](https://codeforces.com/problemset/problem/1973/B) | `Codeforces` | `1300` | `catFoxAndTheLonelyArray.js` | Key algorithmic application from Day 2026-12-07. |
| [A Student's Dream](https://codeforces.com/problemset/problem/62/A) | `Codeforces` | `1300` | `aStudentSDream.js` | Key algorithmic application from Day 2026-12-07. |
| [We Were Both Children](https://codeforces.com/problemset/problem/1850/F) | `Codeforces` | `1300` | `weWereBothChildren.js` | Key algorithmic application from Day 2026-12-07. |
| [Point on Spiral](https://codeforces.com/problemset/problem/279/A) | `Codeforces` | `1400` | `pointOnSpiral.js` | Key algorithmic application from Day 2026-12-07. |
| [Row Major](https://codeforces.com/problemset/problem/1844/D) | `Codeforces` | `1400` | `rowMajor.js` | Key algorithmic application from Day 2026-12-07. |
| [Routine Problem](https://codeforces.com/problemset/problem/337/B) | `Codeforces` | `1400` | `routineProblem.js` | Key algorithmic application from Day 2026-12-07. |
| [Max Substitution](https://codeforces.com/problemset/problem/2285/C) | `Codeforces` | `1400` | `maxSubstitution.js` | Key algorithmic application from Day 2026-12-08. |
| [Disgusting + GCD (Constructive Version)](https://codeforces.com/problemset/problem/2284/C1) | `Codeforces` | `1300` | `disgustingPlusGCDConstructiveVersion.js` | Key algorithmic application from Day 2026-12-08. |
| [Caveman](https://codeforces.com/problemset/problem/2276/D) | `Codeforces` | `1400` | `caveman.js` | Key algorithmic application from Day 2026-12-08. |
| [XOR Problem](https://codeforces.com/problemset/problem/2271/C) | `Codeforces` | `1400` | `xORProblem.js` | Key algorithmic application from Day 2026-12-08. |
| [Madamant's Skating Dynasty](https://codeforces.com/problemset/problem/2264/C) | `Codeforces` | `1400` | `madamantSSkatingDynasty.js` | Key algorithmic application from Day 2026-12-08. |
| [Silhouette](https://codeforces.com/problemset/problem/2254/D) | `Codeforces` | `1300` | `silhouette.js` | Key algorithmic application from Day 2026-12-08. |
| [0mar and Alternating Sums](https://codeforces.com/problemset/problem/2246/C) | `Codeforces` | `1400` | `p0marAndAlternatingSums.js` | Key algorithmic application from Day 2026-12-08. |
| [Masha and the Garland](https://codeforces.com/problemset/problem/2244/E) | `Codeforces` | `1400` | `mashaAndTheGarland.js` | Key algorithmic application from Day 2026-12-08. |
| [Nim Game Is XOR Game](https://codeforces.com/problemset/problem/2239/A) | `Codeforces` | `1300` | `nimGameIsXORGame.js` | Key algorithmic application from Day 2026-12-08. |
| [Grid L](https://codeforces.com/problemset/problem/2219/A) | `Codeforces` | `1400` | `gridL.js` | Key algorithmic application from Day 2026-12-08. |
| [Grid Covering](https://codeforces.com/problemset/problem/2217/C) | `Codeforces` | `1300` | `gridCovering.js` | Key algorithmic application from Day 2026-12-08. |
| [Product Queries](https://codeforces.com/problemset/problem/2193/E) | `Codeforces` | `1300` | `productQueries.js` | Key algorithmic application from Day 2026-12-08. |
| [Sub-RBS (Easy Version)](https://codeforces.com/problemset/problem/2190/B1) | `Codeforces` | `1400` | `subRBSEasyVersion.js` | Key algorithmic application from Day 2026-12-08. |
| [Alphabet City](https://codeforces.com/problemset/problem/2181/A) | `Codeforces` | `1300` | `alphabetCity.js` | Key algorithmic application from Day 2026-12-08. |
| [Slow Solution](https://www.codechef.com/problems/SLOWSOLN) | `CodeChef` | `1003` | `slowSolution.js` | Key algorithmic application from Day 2026-12-08. |
| [Fancy Coins](https://codeforces.com/problemset/problem/1860/B) | `Codeforces` | `1200` | `fancyCoins.js` | Key algorithmic application from Day 2026-12-09. |
| [Cells Not Under Attack](https://codeforces.com/problemset/problem/701/B) | `Codeforces` | `1200` | `cellsNotUnderAttack.js` | Key algorithmic application from Day 2026-12-09. |
| [Numbers on the Chessboard](https://codeforces.com/problemset/problem/1027/B) | `Codeforces` | `1200` | `numbersOnTheChessboard.js` | Key algorithmic application from Day 2026-12-09. |
| [Petya and Square](https://codeforces.com/problemset/problem/112/B) | `Codeforces` | `1200` | `petyaAndSquare.js` | Key algorithmic application from Day 2026-12-09. |
| [Nirvana](https://codeforces.com/problemset/problem/1143/B) | `Codeforces` | `1200` | `nirvana.js` | Key algorithmic application from Day 2026-12-09. |
| [Co-prime Array](https://codeforces.com/problemset/problem/660/A) | `Codeforces` | `1200` | `coPrimeArray.js` | Key algorithmic application from Day 2026-12-09. |
| [Stand-up Comedian](https://codeforces.com/problemset/problem/1792/B) | `Codeforces` | `1200` | `standUpComedian.js` | Key algorithmic application from Day 2026-12-09. |
| [Not Afraid](https://codeforces.com/problemset/problem/787/B) | `Codeforces` | `1300` | `notAfraid.js` | Key algorithmic application from Day 2026-12-09. |
| [Matching Numbers](https://codeforces.com/problemset/problem/1788/C) | `Codeforces` | `1300` | `matchingNumbers.js` | Key algorithmic application from Day 2026-12-09. |
| [Saving the City](https://codeforces.com/problemset/problem/1443/B) | `Codeforces` | `1300` | `savingTheCity.js` | Key algorithmic application from Day 2026-12-09. |
| [Divisiblity of Differences](https://codeforces.com/problemset/problem/876/B) | `Codeforces` | `1300` | `divisiblityOfDifferences.js` | Key algorithmic application from Day 2026-12-09. |
| [Little Girl and Maximum XOR](https://codeforces.com/problemset/problem/276/D) | `Codeforces` | `1700` | `littleGirlAndMaximumXOR.js` | Key algorithmic application from Day 2026-12-10. |
| [Another Problem About Dividing Numbers](https://codeforces.com/problemset/problem/1538/D) | `Codeforces` | `1700` | `anotherProblemAboutDividingNumbers.js` | Key algorithmic application from Day 2026-12-10. |
| [Mixing Water](https://codeforces.com/problemset/problem/1359/C) | `Codeforces` | `1700` | `mixingWater.js` | Key algorithmic application from Day 2026-12-10. |
| [Baby Ehab Partitions Again](https://codeforces.com/problemset/problem/1516/C) | `Codeforces` | `1700` | `babyEhabPartitionsAgain.js` | Key algorithmic application from Day 2026-12-10. |
| [AND, OR and square sum](https://codeforces.com/problemset/problem/1368/D) | `Codeforces` | `1700` | `aNDORAndSquareSum.js` | Key algorithmic application from Day 2026-12-10. |
| [Soldier and Number Game](https://codeforces.com/problemset/problem/546/D) | `Codeforces` | `1700` | `soldierAndNumberGame.js` | Key algorithmic application from Day 2026-12-11. |
| [Deleting Divisors](https://codeforces.com/problemset/problem/1537/D) | `Codeforces` | `1700` | `deletingDivisors.js` | Key algorithmic application from Day 2026-12-11. |
| [Cobb](https://codeforces.com/problemset/problem/1554/B) | `Codeforces` | `1700` | `cobb.js` | Key algorithmic application from Day 2026-12-11. |
| [Quiz Master](https://codeforces.com/problemset/problem/1777/C) | `Codeforces` | `1700` | `quizMaster.js` | Key algorithmic application from Day 2026-12-11. |
| [Chat Screenshots](https://codeforces.com/problemset/problem/1931/F) | `Codeforces` | `1700` | `chatScreenshots.js` | Key algorithmic application from Day 2026-12-11. |
| [Even Subarrays](https://codeforces.com/problemset/problem/1731/C) | `Codeforces` | `1700` | `evenSubarrays.js` | Key algorithmic application from Day 2026-12-11. |
| [Xenia and Colorful Gems](https://codeforces.com/problemset/problem/1336/B) | `Codeforces` | `1700` | `xeniaAndColorfulGems.js` | Key algorithmic application from Day 2026-12-11. |
| [Maximum modulo equality](https://codeforces.com/problemset/problem/2050/F) | `Codeforces` | `1700` | `maximumModuloEquality.js` | Key algorithmic application from Day 2026-12-11. |
| [Pipeline](https://codeforces.com/problemset/problem/287/B) | `Codeforces` | `1700` | `pipeline.js` | Key algorithmic application from Day 2026-12-11. |
| [Monsters And Spells](https://codeforces.com/problemset/problem/1626/C) | `Codeforces` | `1700` | `monstersAndSpells.js` | Key algorithmic application from Day 2026-12-11. |
| [Close Tuples (hard version)](https://codeforces.com/problemset/problem/1462/E2) | `Codeforces` | `1700` | `closeTuplesHardVersion.js` | Key algorithmic application from Day 2026-12-11. |
| [Swap Dilemma](https://codeforces.com/problemset/problem/1983/D) | `Codeforces` | `1700` | `swapDilemma.js` | Key algorithmic application from Day 2026-12-11. |
| [Long Legs](https://codeforces.com/problemset/problem/1814/B) | `Codeforces` | `1700` | `longLegs.js` | Key algorithmic application from Day 2026-12-11. |
| [Don't Blame Me](https://codeforces.com/problemset/problem/1829/H) | `Codeforces` | `1700` | `donTBlameMe.js` | Key algorithmic application from Day 2026-12-12. |
| [RPG Protagonist](https://codeforces.com/problemset/problem/1400/B) | `Codeforces` | `1700` | `rPGProtagonist.js` | Key algorithmic application from Day 2026-12-12. |
| [Sum of XOR Functions](https://codeforces.com/problemset/problem/1879/D) | `Codeforces` | `1700` | `sumOfXORFunctions.js` | Key algorithmic application from Day 2026-12-12. |
| [Floor and Mod](https://codeforces.com/problemset/problem/1485/C) | `Codeforces` | `1700` | `floorAndMod.js` | Key algorithmic application from Day 2026-12-12. |
| [Multiplicity](https://codeforces.com/problemset/problem/1061/C) | `Codeforces` | `1700` | `multiplicity.js` | Key algorithmic application from Day 2026-12-12. |
| [Kavi on Pairing Duty](https://codeforces.com/problemset/problem/1528/B) | `Codeforces` | `1700` | `kaviOnPairingDuty.js` | Key algorithmic application from Day 2026-12-12. |
| [Moamen and XOR](https://codeforces.com/problemset/problem/1557/C) | `Codeforces` | `1700` | `moamenAndXOR.js` | Key algorithmic application from Day 2026-12-12. |
| [Pinkie Pie Eats Patty-cakes](https://codeforces.com/problemset/problem/1393/C) | `Codeforces` | `1700` | `pinkiePieEatsPattyCakes.js` | Key algorithmic application from Day 2026-12-12. |
| [Count the Arrays](https://codeforces.com/problemset/problem/1312/D) | `Codeforces` | `1700` | `countTheArrays.js` | Key algorithmic application from Day 2026-12-12. |
| [Novice's Mistake](https://codeforces.com/problemset/problem/1992/E) | `Codeforces` | `1700` | `noviceSMistake.js` | Key algorithmic application from Day 2026-12-12. |
| [Training Session](https://codeforces.com/problemset/problem/1598/D) | `Codeforces` | `1700` | `trainingSession.js` | Key algorithmic application from Day 2026-12-12. |
| [Ira and Flamenco](https://codeforces.com/problemset/problem/1833/F) | `Codeforces` | `1700` | `iraAndFlamenco.js` | Key algorithmic application from Day 2026-12-12. |
| [Manhattan Subarrays](https://codeforces.com/problemset/problem/1550/C) | `Codeforces` | `1700` | `manhattanSubarrays.js` | Key algorithmic application from Day 2026-12-12. |
| [Water the Trees](https://codeforces.com/problemset/problem/1661/C) | `Codeforces` | `1700` | `waterTheTrees.js` | Key algorithmic application from Day 2026-12-12. |
| [Rorororobot](https://codeforces.com/problemset/problem/1709/D) | `Codeforces` | `1700` | `rorororobot.js` | Key algorithmic application from Day 2026-12-12. |
| [The Third Problem](https://codeforces.com/problemset/problem/1699/C) | `Codeforces` | `1700` | `theThirdProblem.js` | Key algorithmic application from Day 2026-12-12. |
| [Bear and Prime Numbers](https://codeforces.com/problemset/problem/385/C) | `Codeforces` | `1700` | `bearAndPrimeNumbers.js` | Key algorithmic application from Day 2026-12-12. |
| [Monoblock](https://codeforces.com/problemset/problem/1715/C) | `Codeforces` | `1700` | `monoblock.js` | Key algorithmic application from Day 2026-12-12. |
| [Nezzar and Symmetric Array](https://codeforces.com/problemset/problem/1478/C) | `Codeforces` | `1700` | `nezzarAndSymmetricArray.js` | Key algorithmic application from Day 2026-12-12. |
| [About Bacteria](https://codeforces.com/problemset/problem/198/A) | `Codeforces` | `1700` | `aboutBacteria.js` | Key algorithmic application from Day 2026-12-13. |
| [Superhero Battle](https://codeforces.com/problemset/problem/1141/E) | `Codeforces` | `1700` | `superheroBattle.js` | Key algorithmic application from Day 2026-12-13. |
| [Climbing the Tree](https://codeforces.com/problemset/problem/1810/D) | `Codeforces` | `1700` | `climbingTheTree.js` | Key algorithmic application from Day 2026-12-13. |
| [XOR Equation](https://codeforces.com/problemset/problem/627/A) | `Codeforces` | `1700` | `xOREquation.js` | Key algorithmic application from Day 2026-12-13. |
| [Ciel and Robot](https://codeforces.com/problemset/problem/321/A) | `Codeforces` | `1700` | `cielAndRobot.js` | Key algorithmic application from Day 2026-12-13. |
| [Save Energy!](https://codeforces.com/problemset/problem/936/A) | `Codeforces` | `1700` | `saveEnergy.js` | Key algorithmic application from Day 2026-12-13. |
| [Shohag Loves GCD](https://codeforces.com/problemset/problem/2039/D) | `Codeforces` | `1700` | `shohagLovesGCD.js` | Key algorithmic application from Day 2026-12-13. |
| [Iterated Linear Function](https://codeforces.com/problemset/problem/678/D) | `Codeforces` | `1700` | `iteratedLinearFunction.js` | Key algorithmic application from Day 2026-12-13. |
| [k-th equality](https://codeforces.com/problemset/problem/1835/A) | `Codeforces` | `1700` | `kThEquality.js` | Key algorithmic application from Day 2026-12-13. |
| [Hit Ball](https://codeforces.com/problemset/problem/203/D) | `Codeforces` | `1700` | `hitBall.js` | Key algorithmic application from Day 2026-12-13. |
| [Efim and Strange Grade](https://codeforces.com/problemset/problem/718/A) | `Codeforces` | `1700` | `efimAndStrangeGrade.js` | Key algorithmic application from Day 2026-12-13. |
| [Refined Product Optimality](https://codeforces.com/problemset/problem/2053/D) | `Codeforces` | `1700` | `refinedProductOptimality.js` | Key algorithmic application from Day 2026-12-13. |
| [Short Task](https://codeforces.com/problemset/problem/1512/G) | `Codeforces` | `1700` | `shortTask.js` | Key algorithmic application from Day 2026-12-13. |
| [Average Superhero Gang Power ](https://codeforces.com/problemset/problem/1111/B) | `Codeforces` | `1700` | `averageSuperheroGangPower.js` | Key algorithmic application from Day 2026-12-13. |
| [Very Suspicious](https://codeforces.com/problemset/problem/1670/D) | `Codeforces` | `1700` | `verySuspicious.js` | Key algorithmic application from Day 2026-12-13. |
| [Headquarters](https://codeforces.com/problemset/problem/183/A) | `Codeforces` | `1700` | `headquarters.js` | Key algorithmic application from Day 2026-12-13. |
| [Cross Coloring](https://codeforces.com/problemset/problem/1644/D) | `Codeforces` | `1700` | `crossColoring.js` | Key algorithmic application from Day 2026-12-13. |
| [Yet Another Monster Fight](https://codeforces.com/problemset/problem/1901/D) | `Codeforces` | `1700` | `yetAnotherMonsterFight.js` | Key algorithmic application from Day 2026-12-13. |
| [Count Pairs With Equal Digit Sum and Index Gap](https://leetcode.com/problems/count-pairs-with-equal-digit-sum-and-index-gap/) | `LeetCode` | `Medium` | `countPairsWithEqualDigitSumAndIndexGap.js` | Digit sum of values up to 1e9 is at most 81, so bucket by it. Sweep j and admit index j-d into the count table just before querying: this enforces the gap j-i >= d in O(n). Total pairs reach ~5e9, still a safe Number. |
| [Promising String (easy version)](https://codeforces.com/problemset/problem/1660/F1) | `Codeforces` | `1700` | `promisingStringEasyVersion.js` | Key algorithmic application from Day 2026-12-14. |
| [Relatively Prime Graph](https://codeforces.com/problemset/problem/1009/D) | `Codeforces` | `1700` | `relativelyPrimeGraph.js` | Key algorithmic application from Day 2026-12-14. |
| [Tokitsukaze and Meeting](https://codeforces.com/problemset/problem/1677/B) | `Codeforces` | `1700` | `tokitsukazeAndMeeting.js` | Key algorithmic application from Day 2026-12-14. |
| [Meta-set](https://codeforces.com/problemset/problem/1735/D) | `Codeforces` | `1700` | `metaSet.js` | Key algorithmic application from Day 2026-12-14. |
| [Ones and Twos](https://codeforces.com/problemset/problem/1896/D) | `Codeforces` | `1700` | `onesAndTwos.js` | Key algorithmic application from Day 2026-12-14. |
| [Toy Sum](https://codeforces.com/problemset/problem/405/D) | `Codeforces` | `1700` | `toySum.js` | Key algorithmic application from Day 2026-12-14. |
| [Five Dimensional Points](https://codeforces.com/problemset/problem/850/A) | `Codeforces` | `1700` | `fiveDimensionalPoints.js` | Key algorithmic application from Day 2026-12-14. |
| [Balanced Removals (Easier)](https://codeforces.com/problemset/problem/1237/C1) | `Codeforces` | `1700` | `balancedRemovalsEasier.js` | Key algorithmic application from Day 2026-12-14. |
| [Finite or not?](https://codeforces.com/problemset/problem/983/A) | `Codeforces` | `1700` | `finiteOrNot.js` | Key algorithmic application from Day 2026-12-14. |
| [Three Logos](https://codeforces.com/problemset/problem/581/D) | `Codeforces` | `1700` | `threeLogos.js` | Key algorithmic application from Day 2026-12-14. |
| [Masha and geometric depression](https://codeforces.com/problemset/problem/789/B) | `Codeforces` | `1700` | `mashaAndGeometricDepression.js` | Key algorithmic application from Day 2026-12-14. |
| [White Sheet](https://codeforces.com/problemset/problem/1216/C) | `Codeforces` | `1700` | `whiteSheet.js` | Key algorithmic application from Day 2026-12-14. |
| [Platforms](https://codeforces.com/problemset/problem/18/B) | `Codeforces` | `1700` | `platforms.js` | Key algorithmic application from Day 2026-12-14. |
| [Binary Numbers AND Sum](https://codeforces.com/problemset/problem/1066/E) | `Codeforces` | `1700` | `binaryNumbersANDSum.js` | Key algorithmic application from Day 2026-12-15. |
| [Santa's Bot](https://codeforces.com/problemset/problem/1279/D) | `Codeforces` | `1700` | `santaSBot.js` | Key algorithmic application from Day 2026-12-15. |
| [Beauty of the mountains](https://codeforces.com/problemset/problem/1982/D) | `Codeforces` | `1700` | `beautyOfTheMountains.js` | Key algorithmic application from Day 2026-12-15. |
| [Square-Free Division (easy version)](https://codeforces.com/problemset/problem/1497/E1) | `Codeforces` | `1700` | `squareFreeDivisionEasyVersion.js` | Key algorithmic application from Day 2026-12-15. |
| [Array Product](https://codeforces.com/problemset/problem/1042/C) | `Codeforces` | `1700` | `arrayProduct.js` | Key algorithmic application from Day 2026-12-15. |
| [Plus and xor](https://codeforces.com/problemset/problem/76/D) | `Codeforces` | `1700` | `plusAndXor.js` | Key algorithmic application from Day 2026-12-15. |
| [Average Score](https://codeforces.com/problemset/problem/81/C) | `Codeforces` | `1700` | `averageScore.js` | Key algorithmic application from Day 2026-12-15. |
| [Annoying Present](https://codeforces.com/problemset/problem/1009/C) | `Codeforces` | `1700` | `annoyingPresent.js` | Key algorithmic application from Day 2026-12-15. |
| [Domino (easy version)](https://codeforces.com/problemset/problem/1551/D1) | `Codeforces` | `1700` | `dominoEasyVersion.js` | Key algorithmic application from Day 2026-12-15. |
| [Predict Outcome of the Game](https://codeforces.com/problemset/problem/451/C) | `Codeforces` | `1700` | `predictOutcomeOfTheGame.js` | Key algorithmic application from Day 2026-12-15. |
| [Aroma's Search](https://codeforces.com/problemset/problem/1292/B) | `Codeforces` | `1700` | `aromaSSearch.js` | Key algorithmic application from Day 2026-12-16. |
| [Singers' Tour](https://codeforces.com/problemset/problem/1618/E) | `Codeforces` | `1700` | `singersTour.js` | Key algorithmic application from Day 2026-12-16. |
| [Hacking Cypher](https://codeforces.com/problemset/problem/490/C) | `Codeforces` | `1700` | `hackingCypher.js` | Key algorithmic application from Day 2026-12-16. |
| [Candy Store](https://codeforces.com/problemset/problem/1798/C) | `Codeforces` | `1700` | `candyStore.js` | Key algorithmic application from Day 2026-12-16. |
| [Bessie's Birthday Cake (Hard Version)](https://codeforces.com/problemset/problem/1942/C2) | `Codeforces` | `1700` | `bessieSBirthdayCakeHardVersion.js` | Key algorithmic application from Day 2026-12-16. |
| [Four Segments](https://codeforces.com/problemset/problem/14/C) | `Codeforces` | `1700` | `fourSegments.js` | Key algorithmic application from Day 2026-12-16. |
| [Orray](https://codeforces.com/problemset/problem/1742/G) | `Codeforces` | `1500` | `orray.js` | Key algorithmic application from Day 2026-12-16. |
| [Ray Tracing](https://codeforces.com/problemset/problem/724/C) | `Codeforces` | `1800` | `rayTracing.js` | Key algorithmic application from Day 2026-12-16. |
| [Rating System](https://codeforces.com/problemset/problem/1845/D) | `Codeforces` | `1800` | `ratingSystem.js` | Key algorithmic application from Day 2026-12-16. |
| [Ralph And His Magic Field](https://codeforces.com/problemset/problem/894/B) | `Codeforces` | `1800` | `ralphAndHisMagicField.js` | Key algorithmic application from Day 2026-12-16. |
| [Almost Sorted](https://codeforces.com/problemset/problem/1508/B) | `Codeforces` | `1800` | `almostSorted.js` | Key algorithmic application from Day 2026-12-16. |
| [Two Hundred Twenty One (easy version)](https://codeforces.com/problemset/problem/1562/D1) | `Codeforces` | `1700` | `twoHundredTwentyOneEasyVersion.js` | Key algorithmic application from Day 2026-12-17. |
| [1-2-K Game](https://codeforces.com/problemset/problem/1194/D) | `Codeforces` | `1700` | `p12KGame.js` | Key algorithmic application from Day 2026-12-17. |
| [Different Rules](https://codeforces.com/problemset/problem/1313/B) | `Codeforces` | `1700` | `differentRules.js` | Key algorithmic application from Day 2026-12-17. |
| [Matrix Cascade](https://codeforces.com/problemset/problem/1864/D) | `Codeforces` | `1700` | `matrixCascade.js` | Key algorithmic application from Day 2026-12-17. |
| [The Big Race](https://codeforces.com/problemset/problem/592/C) | `Codeforces` | `1800` | `theBigRace.js` | Key algorithmic application from Day 2026-12-17. |
| [Robot Championship](https://codeforces.com/problemset/problem/2273/B) | `Codeforces` | `1900` | `robotChampionship.js` | Key algorithmic application from Day 2026-12-18. |
| [Balanced Subsets](https://codeforces.com/problemset/problem/2279/B) | `Codeforces` | `1700` | `balancedSubsets.js` | Key algorithmic application from Day 2026-12-18. |
| [Disgusting + GCD (Checker Version)](https://codeforces.com/problemset/problem/2284/C2) | `Codeforces` | `1700` | `disgustingGCDCheckerVersion.js` | Key algorithmic application from Day 2026-12-18. |
| [Good Substrings](https://codeforces.com/problemset/problem/2276/E) | `Codeforces` | `1800` | `goodSubstrings.js` | Key algorithmic application from Day 2026-12-18. |
| [Reverse Partition](https://codeforces.com/problemset/problem/2285/D) | `Codeforces` | `1800` | `reversePartition.js` | Key algorithmic application from Day 2026-12-18. |
| [Partition of a Binary String](https://codeforces.com/problemset/problem/2283/E) | `Codeforces` | `1900` | `partitionOfABinaryString.js` | Key algorithmic application from Day 2026-12-18. |
| [Floor of MEX (Hard Version)](https://codeforces.com/problemset/problem/2262/A2) | `Codeforces` | `1800` | `floorOfMEXHardVersion.js` | Key algorithmic application from Day 2026-12-18. |
| [Dr. Agos's Dark Mode](https://codeforces.com/problemset/problem/2264/D) | `Codeforces` | `1900` | `drAgosSDarkMode.js` | Key algorithmic application from Day 2026-12-18. |
| [The Theorem of Two Cans](https://codeforces.com/problemset/problem/2284/D) | `Codeforces` | `2000` | `theTheoremOfTwoCans.js` | Key algorithmic application from Day 2026-12-18. |
| [Anti-Productive](https://codeforces.com/problemset/problem/2279/C) | `Codeforces` | `1800` | `antiProductive.js` | Key algorithmic application from Day 2026-12-18. |
| [Modulo and Counting](https://codeforces.com/problemset/problem/2278/F) | `Codeforces` | `1900` | `moduloAndCounting.js` | Key algorithmic application from Day 2026-12-18. |
| [Elimination of Players](https://codeforces.com/problemset/problem/2276/G) | `Codeforces` | `2100` | `eliminationOfPlayers.js` | Key algorithmic application from Day 2026-12-18. |
| [Copper Squander](https://codeforces.com/problemset/problem/2275/G) | `Codeforces` | `1900` | `copperSquander.js` | Key algorithmic application from Day 2026-12-18. |
| [Tea Blend](https://codeforces.com/problemset/problem/2275/F) | `Codeforces` | `1800` | `teaBlend.js` | Key algorithmic application from Day 2026-12-18. |
| [Matrix Puzzle](https://codeforces.com/problemset/problem/2273/C) | `Codeforces` | `2100` | `matrixPuzzle.js` | Key algorithmic application from Day 2026-12-18. |
| [Clean Substrings](https://codeforces.com/problemset/problem/2267/E) | `Codeforces` | `2000` | `cleanSubstrings.js` | Key algorithmic application from Day 2026-12-18. |
| [Modular Tree](https://codeforces.com/problemset/problem/2266/G) | `Codeforces` | `2200` | `modularTree.js` | Key algorithmic application from Day 2026-12-18. |
| [MEX Replacement](https://codeforces.com/problemset/problem/2266/F) | `Codeforces` | `2000` | `mEXReplacement.js` | Key algorithmic application from Day 2026-12-18. |
| [A Prime Flood (Easy Version)](https://codeforces.com/problemset/problem/2264/E1) | `Codeforces` | `2200` | `aPrimeFloodEasyVersion.js` | Key algorithmic application from Day 2026-12-18. |
| [Cyclic Balance](https://codeforces.com/problemset/problem/2260/E) | `Codeforces` | `2000` | `cyclicBalance.js` | Key algorithmic application from Day 2026-12-18. |
| [Treasure Map Destruction (Counting Version)](https://codeforces.com/problemset/problem/2259/H) | `Codeforces` | `2200` | `treasureMapDestructionCountingVersion.js` | Key algorithmic application from Day 2026-12-18. |
| [Penchick and BBQ Buns](https://codeforces.com/problemset/problem/2031/C) | `Codeforces` | `1300` | `penchickAndBBQBuns.js` | Key algorithmic application from Day 2026-12-18. |
| [Turtle and an Infinite Sequence](https://codeforces.com/problemset/problem/1981/B) | `Codeforces` | `1300` | `turtleAndAnInfiniteSequence.js` | Key algorithmic application from Day 2026-12-18. |
| [Substring Removal](https://codeforces.com/problemset/problem/1096/B) | `Codeforces` | `1300` | `substringRemoval.js` | Key algorithmic application from Day 2026-12-18. |
| [GCD Treasury](https://codeforces.com/problemset/problem/2267/C) | `Codeforces` | `1200` | `gCDTreasury.js` | Key algorithmic application from Day 2026-12-19. |
| [Yaroslav and Productivity](https://codeforces.com/problemset/problem/2244/D) | `Codeforces` | `1200` | `yaroslavAndProductivity.js` | Key algorithmic application from Day 2026-12-19. |
| [Zhily and Mex and Max](https://codeforces.com/problemset/problem/2224/B) | `Codeforces` | `1200` | `zhilyAndMexAndMax.js` | Key algorithmic application from Day 2026-12-19. |
| [The Curse of the Frog](https://codeforces.com/problemset/problem/2189/B) | `Codeforces` | `1200` | `theCurseOfTheFrog.js` | Key algorithmic application from Day 2026-12-19. |
| [Addition on a Segment](https://codeforces.com/problemset/problem/2170/B) | `Codeforces` | `1200` | `additionOnASegment.js` | Key algorithmic application from Day 2026-12-19. |
| [Line Segments](https://codeforces.com/problemset/problem/2119/B) | `Codeforces` | `1200` | `lineSegments.js` | Key algorithmic application from Day 2026-12-19. |
| [Retaliation](https://codeforces.com/problemset/problem/2117/D) | `Codeforces` | `1200` | `retaliation.js` | Key algorithmic application from Day 2026-12-19. |
| [Good Start](https://codeforces.com/problemset/problem/2113/B) | `Codeforces` | `1200` | `goodStart.js` | Key algorithmic application from Day 2026-12-19. |
| [Place of the Olympiad](https://codeforces.com/problemset/problem/2091/D) | `Codeforces` | `1200` | `placeOfTheOlympiad.js` | Key algorithmic application from Day 2026-12-19. |
| [Cirno and Operations](https://codeforces.com/problemset/problem/2062/C) | `Codeforces` | `1200` | `cirnoAndOperations.js` | Key algorithmic application from Day 2026-12-19. |
| [Bowling Frame](https://codeforces.com/problemset/problem/2041/B) | `Codeforces` | `1200` | `bowlingFrame.js` | Key algorithmic application from Day 2026-12-19. |
| [Shohag Loves XOR (Easy Version)](https://codeforces.com/problemset/problem/2039/C1) | `Codeforces` | `1200` | `shohagLovesXOREasyVersion.js` | Key algorithmic application from Day 2026-12-19. |
| [What a SauSaGe! It's All Meat](https://codeforces.com/problemset/problem/2268/B) | `Codeforces` | `1500` | `whatASausageItSAllMeat.js` | Key algorithmic application from Day 2026-12-20. |
| [Bermuda Rectangle](https://codeforces.com/problemset/problem/2257/D) | `Codeforces` | `1600` | `bermudaRectangle.js` | Key algorithmic application from Day 2026-12-20. |
| [A Ribbon for Tomorrow](https://codeforces.com/problemset/problem/2255/B) | `Codeforces` | `1600` | `aRibbonForTomorrow.js` | Key algorithmic application from Day 2026-12-20. |
| [Fair and Square](https://codeforces.com/problemset/problem/2241/E) | `Codeforces` | `1600` | `fairAndSquare.js` | Key algorithmic application from Day 2026-12-20. |
| [Decidophobia](https://codeforces.com/problemset/problem/2239/B) | `Codeforces` | `1600` | `decidophobia.js` | Key algorithmic application from Day 2026-12-20. |
| [Storming Arasaka](https://codeforces.com/problemset/problem/2238/D) | `Codeforces` | `1500` | `stormingArasaka.js` | Key algorithmic application from Day 2026-12-20. |
| [Fullmetal Bitchemist](https://codeforces.com/problemset/problem/2237/D) | `Codeforces` | `1600` | `fullmetalBitchemist.js` | Key algorithmic application from Day 2026-12-20. |
| [XOR, Expression and Two Binary Numbers](https://codeforces.com/problemset/problem/2234/D) | `Codeforces` | `1500` | `xorExpressionAndTwoBinaryNumbers.js` | Key algorithmic application from Day 2026-12-20. |
| [Seating Arrangement (Hard Version)](https://codeforces.com/problemset/problem/2232/C2) | `Codeforces` | `1600` | `seatingArrangementHardVersion.js` | Key algorithmic application from Day 2026-12-20. |
| [Mental Monumental (Easy Version)](https://codeforces.com/problemset/problem/2226/C) | `Codeforces` | `1500` | `mentalMonumentalEasyVersion.js` | Key algorithmic application from Day 2026-12-20. |
| [Exceptional Segments](https://codeforces.com/problemset/problem/2225/D) | `Codeforces` | `1500` | `exceptionalSegments.js` | Key algorithmic application from Day 2026-12-20. |
| [Zhily and Barknights](https://codeforces.com/problemset/problem/2223/B) | `Codeforces` | `1600` | `zhilyAndBarknights.js` | Key algorithmic application from Day 2026-12-20. |
| [Median Partition](https://codeforces.com/problemset/problem/2222/C) | `Codeforces` | `1500` | `medianPartition.js` | Key algorithmic application from Day 2026-12-20. |
| [Where's My Water?](https://codeforces.com/problemset/problem/2207/C) | `Codeforces` | `1600` | `whereSMyWater.js` | Key algorithmic application from Day 2026-12-20. |
| [Test Generator](https://codeforces.com/problemset/problem/2203/C) | `Codeforces` | `1500` | `testGenerator.js` | Key algorithmic application from Day 2026-12-20. |
| [Divisive Battle](https://codeforces.com/problemset/problem/2200/E) | `Codeforces` | `1500` | `divisiveBattle.js` | Key algorithmic application from Day 2026-12-20. |
| [Another Problem about Beautiful Pairs](https://codeforces.com/problemset/problem/2196/B) | `Codeforces` | `1600` | `anotherProblemAboutBeautifulPairs.js` | Key algorithmic application from Day 2026-12-20. |
| [War Strategy](https://codeforces.com/problemset/problem/2183/C) | `Codeforces` | `1500` | `warStrategy.js` | Key algorithmic application from Day 2026-12-21. |
| [Christmas Tree Decoration](https://codeforces.com/problemset/problem/2182/D) | `Codeforces` | `1600` | `christmasTreeDecoration.js` | Key algorithmic application from Day 2026-12-21. |
| [XOR Array](https://codeforces.com/problemset/problem/2175/B) | `Codeforces` | `1300` | `xorArray.js` | Key algorithmic application from Day 2026-12-21. |
| [Cluster Computing System](https://codeforces.com/problemset/problem/2172/F) | `Codeforces` | `1600` | `clusterComputingSystem.js` | Key algorithmic application from Day 2026-12-21. |
| [Removal of a Sequence (Easy Version)](https://codeforces.com/problemset/problem/2169/D1) | `Codeforces` | `1500` | `removalOfASequenceEasyVersion.js` | Key algorithmic application from Day 2026-12-21. |
| [Tree, TREE!!!](https://codeforces.com/problemset/problem/2167/F) | `Codeforces` | `1600` | `treeTree.js` | Key algorithmic application from Day 2026-12-21. |
| [khba Loves to Sleep!](https://codeforces.com/problemset/problem/2167/E) | `Codeforces` | `1600` | `khbaLovesToSleep.js` | Key algorithmic application from Day 2026-12-21. |
| [Monopati](https://codeforces.com/problemset/problem/2163/C) | `Codeforces` | `1500` | `monopati.js` | Key algorithmic application from Day 2026-12-21. |
| [Billion Players Game](https://codeforces.com/problemset/problem/2157/D) | `Codeforces` | `1600` | `billionPlayersGame.js` | Key algorithmic application from Day 2026-12-21. |
| [Meximum Array 2](https://codeforces.com/problemset/problem/2157/C) | `Codeforces` | `1400` | `meximumArray2.js` | Key algorithmic application from Day 2026-12-21. |
| [Maximum GCD on Whiteboard](https://codeforces.com/problemset/problem/2156/C) | `Codeforces` | `1400` | `maximumGcdOnWhiteboard.js` | Key algorithmic application from Day 2026-12-21. |
| [No Cost Too Great (Easy Version)](https://codeforces.com/problemset/problem/2154/C1) | `Codeforces` | `1400` | `noCostTooGreatEasyVersion.js` | Key algorithmic application from Day 2026-12-21. |
| [Symmetrical Polygons](https://codeforces.com/problemset/problem/2153/C) | `Codeforces` | `1500` | `symmetricalPolygons.js` | Key algorithmic application from Day 2026-12-21. |
| [Mexification](https://codeforces.com/problemset/problem/2137/E) | `Codeforces` | `1500` | `mexification.js` | Key algorithmic application from Day 2026-12-22. |
| [From 1 to Infinity](https://codeforces.com/problemset/problem/2132/D) | `Codeforces` | `1600` | `from1ToInfinity.js` | Key algorithmic application from Day 2026-12-22. |
| [Sum of LDS](https://codeforces.com/problemset/problem/2128/D) | `Codeforces` | `1600` | `sumOfLds.js` | Key algorithmic application from Day 2026-12-22. |
| [G-C-D, Unlucky!](https://codeforces.com/problemset/problem/2126/E) | `Codeforces` | `1400` | `gCDUnlucky.js` | Key algorithmic application from Day 2026-12-22. |
| [Segments Covering](https://codeforces.com/problemset/problem/2125/D) | `Codeforces` | `1600` | `segmentsCovering.js` | Key algorithmic application from Day 2026-12-22. |
| [Divine Tree](https://codeforces.com/problemset/problem/2120/C) | `Codeforces` | `1400` | `divineTree.js` | Key algorithmic application from Day 2026-12-22. |
| [Make It Beautiful](https://codeforces.com/problemset/problem/2118/C) | `Codeforces` | `1300` | `makeItBeautiful.js` | Key algorithmic application from Day 2026-12-22. |
| [Gellyfish and Baby's Breath](https://codeforces.com/problemset/problem/2116/B) | `Codeforces` | `1300` | `gellyfishAndBabySBreath.js` | Key algorithmic application from Day 2026-12-22. |
| [Gellyfish and Flaming Peony](https://codeforces.com/problemset/problem/2115/A) | `Codeforces` | `1500` | `gellyfishAndFlamingPeony.js` | Key algorithmic application from Day 2026-12-22. |
| [Come a Little Closer](https://codeforces.com/problemset/problem/2114/D) | `Codeforces` | `1400` | `comeALittleCloser.js` | Key algorithmic application from Day 2026-12-22. |
| [Maximum Subarray Sum](https://codeforces.com/problemset/problem/2107/C) | `Codeforces` | `1500` | `maximumSubarraySum.js` | Key algorithmic application from Day 2026-12-22. |
| [Sasha and the Apartment Purchase](https://codeforces.com/problemset/problem/2098/B) | `Codeforces` | `1400` | `sashaAndTheApartmentPurchase.js` | Key algorithmic application from Day 2026-12-22. |
| [Counting Points](https://codeforces.com/problemset/problem/2074/D) | `Codeforces` | `1400` | `countingPoints.js` | Key algorithmic application from Day 2026-12-22. |
| [Do You Love Your Hero and His Two-Hit Multi-Target Attacks?](https://codeforces.com/problemset/problem/2072/E) | `Codeforces` | `1500` | `doYouLoveYourHeroAndHisTwoHitMultiTargetAttacks.js` | Key algorithmic application from Day 2026-12-22. |
| [Devyatkino](https://codeforces.com/problemset/problem/2067/C) | `Codeforces` | `1500` | `devyatkino.js` | Key algorithmic application from Day 2026-12-22. |
| [Trip to the Olympiad](https://codeforces.com/problemset/problem/2057/C) | `Codeforces` | `1500` | `tripToTheOlympiad.js` | Key algorithmic application from Day 2026-12-22. |
| [Vowel Partition](https://www.codechef.com/problems/VOWUN) | `CodeChef` | `1694 (DSAMONDAY034)` | `vowelPartition.js` | Product of gap lengths `(nextFirstVowel - prevLastVowel)` between consecutive blocks of `K` vowels modulo `10^9 + 7` in $O(N)$ time and $O(1)$ extra space. |
| [Digital string maximization](https://codeforces.com/problemset/problem/2050/D) | `Codeforces` | `1300` | `digitalStringMaximization.js` | Key algorithmic application from Day 2026-12-23. |
| [Kousuke's Assignment](https://codeforces.com/problemset/problem/2033/D) | `Codeforces` | `1300` | `kousukeSAssignment.js` | Key algorithmic application from Day 2026-12-23. |
| [Maximize Mex](https://codeforces.com/problemset/problem/2021/B) | `Codeforces` | `1200` | `maximizeMex.js` | Key algorithmic application from Day 2026-12-23. |
| [Brightness Begins](https://codeforces.com/problemset/problem/2020/B) | `Codeforces` | `1200` | `brightnessBegins.js` | Key algorithmic application from Day 2026-12-23. |
| [Klee's SUPER DUPER LARGE Array!!!](https://codeforces.com/problemset/problem/2009/E) | `Codeforces` | `1400` | `kleeSSuperDuperLargeArray.js` | Key algorithmic application from Day 2026-12-23. |
| [Turtle and a MEX Problem (Easy Version)](https://codeforces.com/problemset/problem/2003/D1) | `Codeforces` | `1500` | `turtleAndAMexProblemEasyVersion.js` | Key algorithmic application from Day 2026-12-23. |
| [Photoshoot for Gorillas](https://codeforces.com/problemset/problem/2000/E) | `Codeforces` | `1400` | `photoshootForGorillas.js` | Key algorithmic application from Day 2026-12-23. |
| [Light Switches](https://codeforces.com/problemset/problem/1993/C) | `Codeforces` | `1400` | `lightSwitches.js` | Key algorithmic application from Day 2026-12-23. |
| [Absolute Zero](https://codeforces.com/problemset/problem/1991/C) | `Codeforces` | `1300` | `absoluteZero.js` | Key algorithmic application from Day 2026-12-23. |
| [Two Movies](https://codeforces.com/problemset/problem/1989/C) | `Codeforces` | `1400` | `twoMovies.js` | Key algorithmic application from Day 2026-12-23. |
| [Mathematical Problem](https://codeforces.com/problemset/problem/1986/D) | `Codeforces` | `1400` | `mathematicalProblem.js` | Key algorithmic application from Day 2026-12-23. |
| [Secret Box](https://codeforces.com/problemset/problem/1985/E) | `Codeforces` | `1200` | `secretBox.js` | Key algorithmic application from Day 2026-12-23. |
| [Corner Twist](https://codeforces.com/problemset/problem/1983/B) | `Codeforces` | `1200` | `cornerTwist.js` | Key algorithmic application from Day 2026-12-23. |
| [Earning on Bets](https://codeforces.com/problemset/problem/1979/C) | `Codeforces` | `1200` | `earningOnBets.js` | Key algorithmic application from Day 2026-12-23. |
| [Inhabitant of the Deep Sea](https://codeforces.com/problemset/problem/1955/C) | `Codeforces` | `1300` | `inhabitantOfTheDeepSea.js` | Key algorithmic application from Day 2026-12-23. |
| [Make It Ugly](https://codeforces.com/problemset/problem/1954/B) | `Codeforces` | `1200` | `makeItUgly.js` | Key algorithmic application from Day 2026-12-23. |
| [Bessie's Birthday Cake (Easy Version)](https://codeforces.com/problemset/problem/1942/C1) | `Codeforces` | `1300` | `bessieSBirthdayCakeEasyVersion.js` | Key algorithmic application from Day 2026-12-23. |
| [Turtle Tenacity: Continual Mods](https://codeforces.com/problemset/problem/1933/D) | `Codeforces` | `1200` | `turtleTenacityContinualMods.js` | Key algorithmic application from Day 2026-12-23. |
| [Sasha and the Casino](https://codeforces.com/problemset/problem/1929/C) | `Codeforces` | `1400` | `sashaAndTheCasino.js` | Key algorithmic application from Day 2026-12-23. |
| [Forming Triangles](https://codeforces.com/problemset/problem/1922/B) | `Codeforces` | `1200` | `formingTriangles.js` | Key algorithmic application from Day 2026-12-24. |
| [Romantic Glasses](https://codeforces.com/problemset/problem/1915/E) | `Codeforces` | `1300` | `romanticGlasses.js` | Key algorithmic application from Day 2026-12-24. |
| [Heavy Intervals](https://codeforces.com/problemset/problem/1909/C) | `Codeforces` | `1400` | `heavyIntervals.js` | Key algorithmic application from Day 2026-12-24. |
| [Make Almost Equal With Mod](https://codeforces.com/problemset/problem/1909/B) | `Codeforces` | `1200` | `makeAlmostEqualWithMod.js` | Key algorithmic application from Day 2026-12-24. |
| [Insert and Equalize](https://codeforces.com/problemset/problem/1902/C) | `Codeforces` | `1300` | `insertAndEqualize.js` | Key algorithmic application from Day 2026-12-24. |
| [Yarik and Musical Notes](https://codeforces.com/problemset/problem/1899/D) | `Codeforces` | `1300` | `yarikAndMusicalNotes.js` | Key algorithmic application from Day 2026-12-24. |
| [Torn Lucky Ticket](https://codeforces.com/problemset/problem/1895/C) | `Codeforces` | `1400` | `tornLuckyTicket.js` | Key algorithmic application from Day 2026-12-24. |
| [Make it Alternating](https://codeforces.com/problemset/problem/1879/C) | `Codeforces` | `1300` | `makeItAlternating.js` | Key algorithmic application from Day 2026-12-24. |
| [Joyboard](https://codeforces.com/problemset/problem/1877/C) | `Codeforces` | `1200` | `joyboard.js` | Key algorithmic application from Day 2026-12-24. |
| [Friendly Arrays](https://codeforces.com/problemset/problem/1870/B) | `Codeforces` | `1200` | `friendlyArrays.js` | Key algorithmic application from Day 2026-12-24. |
| [Ice Cream Balls](https://codeforces.com/problemset/problem/1862/D) | `Codeforces` | `1300` | `iceCreamBalls.js` | Key algorithmic application from Day 2026-12-24. |
| [Fibonaccharsis](https://codeforces.com/problemset/problem/1853/B) | `Codeforces` | `1200` | `fibonaccharsis.js` | Key algorithmic application from Day 2026-12-24. |
| [Rudolf and Snowflakes (simple version)](https://codeforces.com/problemset/problem/1846/E1) | `Codeforces` | `1300` | `rudolfAndSnowflakesSimpleVersion.js` | Key algorithmic application from Day 2026-12-24. |
| [Apple Tree](https://codeforces.com/problemset/problem/1843/D) | `Codeforces` | `1200` | `appleTree.js` | Key algorithmic application from Day 2026-12-24. |
| [Game with Reversing](https://codeforces.com/problemset/problem/1834/C) | `Codeforces` | `1200` | `gameWithReversing.js` | Key algorithmic application from Day 2026-12-24. |
| [Playing in a Casino](https://codeforces.com/problemset/problem/1808/B) | `Codeforces` | `1200` | `playingInACasino.js` | Key algorithmic application from Day 2026-12-24. |
| [Equalize by Divide](https://codeforces.com/problemset/problem/1799/B) | `Codeforces` | `1200` | `equalizeByDivide.js` | Key algorithmic application from Day 2026-12-24. |
| [Scoring Subsequences](https://codeforces.com/problemset/problem/1794/C) | `Codeforces` | `1300` | `scoringSubsequences.js` | Key algorithmic application from Day 2026-12-24. |
| [Diverse String](https://codeforces.com/problemset/problem/2285/B) | `Codeforces` | `1100` | `diverseString.js` | Key algorithmic application from Day 2026-12-25. |
| [Falling Concrete](https://codeforces.com/problemset/problem/2266/D) | `Codeforces` | `1400` | `fallingConcrete2.js` | Key algorithmic application from Day 2026-12-25. |
| [Prime Destruction](https://codeforces.com/problemset/problem/2266/E) | `Codeforces` | `1400` | `primeDestruction2.js` | Key algorithmic application from Day 2026-12-25. |
| [What's the Capital of France?](https://codeforces.com/problemset/problem/2261/B) | `Codeforces` | `1100` | `whatSTheCapitalOfFrance.js` | Key algorithmic application from Day 2026-12-25. |
| [Always Changing](https://codeforces.com/problemset/problem/2252/B) | `Codeforces` | `1100` | `alwaysChanging.js` | Key algorithmic application from Day 2026-12-25. |
| [Inversion of a Subsequence](https://codeforces.com/problemset/problem/2247/C) | `Codeforces` | `1100` | `inversionOfASubsequence.js` | Key algorithmic application from Day 2026-12-25. |
| [MEXOR](https://codeforces.com/problemset/problem/2245/C) | `Codeforces` | `1400` | `mexor2.js` | Key algorithmic application from Day 2026-12-25. |
| [Stepan and Permutation](https://codeforces.com/problemset/problem/2244/C) | `Codeforces` | `1100` | `stepanAndPermutation.js` | Key algorithmic application from Day 2026-12-25. |
| [Good times Good times](https://codeforces.com/problemset/problem/2241/B) | `Codeforces` | `1100` | `goodTimesGoodTimes.js` | Key algorithmic application from Day 2026-12-25. |
| [An Alternative Way](https://codeforces.com/problemset/problem/2241/D) | `Codeforces` | `1100` | `anAlternativeWay.js` | Key algorithmic application from Day 2026-12-25. |
| [AI Finds Nothing Here](https://codeforces.com/problemset/problem/2240/B) | `Codeforces` | `1100` | `aiFindsNothingHere.js` | Key algorithmic application from Day 2026-12-25. |
| [Mickey Mouse Constructive](https://codeforces.com/problemset/problem/2211/B) | `Codeforces` | `1100` | `mickeyMouseConstructive.js` | Key algorithmic application from Day 2026-12-25. |
| [Cyclists](https://codeforces.com/problemset/problem/2208/B) | `Codeforces` | `1100` | `cyclists.js` | Key algorithmic application from Day 2026-12-25. |
| [OutOfMemoryError](https://codeforces.com/problemset/problem/2185/D) | `Codeforces` | `1100` | `outofmemoryerror.js` | Key algorithmic application from Day 2026-12-25. |
| [Hourglass](https://codeforces.com/problemset/problem/2184/B) | `Codeforces` | `1100` | `hourglass2.js` | Key algorithmic application from Day 2026-12-25. |
| [Huge Pile](https://codeforces.com/problemset/problem/2184/C) | `Codeforces` | `1100` | `hugePile2.js` | Key algorithmic application from Day 2026-12-25. |
| [Unfair Game](https://codeforces.com/problemset/problem/2184/D) | `Codeforces` | `1600` | `unfairGame2.js` | Key algorithmic application from Day 2026-12-25. |
| [Blackslex and Number Theory](https://codeforces.com/problemset/problem/2179/C) | `Codeforces` | `1100` | `blackslexAndNumberTheory2.js` | Key algorithmic application from Day 2026-12-25. |
| [Distinct Elements](https://codeforces.com/problemset/problem/2160/B) | `Codeforces` | `1100` | `distinctElements2.js` | Key algorithmic application from Day 2026-12-25. |
| [Permutation Cuts](https://codeforces.com/problemset/problem/2249/B) | `Codeforces` | `1700` | `permutationCuts.js` | Key algorithmic application from Day 2026-12-26. |
| [A Bit Odd](https://codeforces.com/problemset/problem/2241/F) | `Codeforces` | `1700` | `aBitOdd.js` | Key algorithmic application from Day 2026-12-26. |
| [It Just Keeps Going Sideways](https://codeforces.com/problemset/problem/2227/F) | `Codeforces` | `1700` | `itJustKeepsGoingSideways.js` | Key algorithmic application from Day 2026-12-26. |
| [Interval Mod](https://codeforces.com/problemset/problem/2215/A) | `Codeforces` | `1700` | `intervalMod.js` | Key algorithmic application from Day 2026-12-26. |
| [Worldwide Playlist](https://codeforces.com/problemset/problem/2206/J) | `Codeforces` | `1700` | `worldwidePlaylist.js` | Key algorithmic application from Day 2026-12-26. |
| [Xmas or Hysteria](https://codeforces.com/problemset/problem/2178/D) | `Codeforces` | `1700` | `xmasOrHysteria.js` | Key algorithmic application from Day 2026-12-26. |
| [Siga ta Kymata](https://codeforces.com/problemset/problem/2163/B) | `Codeforces` | `1700` | `sigaTaKymata.js` | Key algorithmic application from Day 2026-12-26. |
| [Division Versus Addition](https://codeforces.com/problemset/problem/2152/D) | `Codeforces` | `1700` | `divisionVersusAddition.js` | Key algorithmic application from Day 2026-12-26. |
| [Grid Counting](https://codeforces.com/problemset/problem/2150/B) | `Codeforces` | `1700` | `gridCounting.js` | Key algorithmic application from Day 2026-12-26. |
| [Make it Equal](https://codeforces.com/problemset/problem/2131/C) | `Codeforces` | `1100` | `makeItEqual2.js` | Key algorithmic application from Day 2026-12-26. |
| [Count Good Numbers](https://codeforces.com/problemset/problem/2125/C) | `Codeforces` | `1100` | `countGoodNumbers2.js` | Key algorithmic application from Day 2026-12-27. |
| [Pile Shuffling](https://codeforces.com/problemset/problem/2122/B) | `Codeforces` | `1100` | `pileShuffling.js` | Key algorithmic application from Day 2026-12-27. |
| [Manhattan Pairs](https://codeforces.com/problemset/problem/2122/C) | `Codeforces` | `1700` | `manhattanPairs.js` | Key algorithmic application from Day 2026-12-27. |
| [Fibonacci Cubes](https://codeforces.com/problemset/problem/2111/B) | `Codeforces` | `1100` | `fibonacciCubes.js` | Key algorithmic application from Day 2026-12-27. |
| [Apples in Boxes](https://codeforces.com/problemset/problem/2107/B) | `Codeforces` | `1100` | `applesInBoxes.js` | Key algorithmic application from Day 2026-12-27. |
| [Card Game](https://codeforces.com/problemset/problem/2104/C) | `Codeforces` | `1100` | `cardGame2.js` | Key algorithmic application from Day 2026-12-27. |
| [Binary Typewriter](https://codeforces.com/problemset/problem/2103/B) | `Codeforces` | `1100` | `binaryTypewriter.js` | Key algorithmic application from Day 2026-12-27. |
| [Wonderful Gloves](https://codeforces.com/problemset/problem/2096/B) | `Codeforces` | `1100` | `wonderfulGloves.js` | Key algorithmic application from Day 2026-12-27. |
| [Chimpanzini Bananini](https://codeforces.com/problemset/problem/2094/G) | `Codeforces` | `1700` | `chimpanziniBananini.js` | Key algorithmic application from Day 2026-12-27. |
| [Even String](https://codeforces.com/problemset/problem/2086/D) | `Codeforces` | `1700` | `evenString.js` | Key algorithmic application from Day 2026-12-27. |
| [MIN = GCD](https://codeforces.com/problemset/problem/2084/B) | `Codeforces` | `1100` | `minGcd.js` | Key algorithmic application from Day 2026-12-27. |
| [XOR and Triangle](https://codeforces.com/problemset/problem/2074/C) | `Codeforces` | `1100` | `xorAndTriangle.js` | Key algorithmic application from Day 2026-12-27. |
| [Goodbye, Banker Life](https://codeforces.com/problemset/problem/2072/F) | `Codeforces` | `1700` | `goodbyeBankerLife.js` | Key algorithmic application from Day 2026-12-27. |
| [Perfecto](https://codeforces.com/problemset/problem/2071/B) | `Codeforces` | `1100` | `perfecto.js` | Key algorithmic application from Day 2026-12-27. |
| [Robot Program](https://codeforces.com/problemset/problem/2070/B) | `Codeforces` | `1100` | `robotProgram.js` | Key algorithmic application from Day 2026-12-27. |
| [Skibidus and Capping](https://codeforces.com/problemset/problem/2065/G) | `Codeforces` | `1700` | `skibidusAndCapping.js` | Key algorithmic application from Day 2026-12-27. |
| [Kevin and Geometry](https://codeforces.com/problemset/problem/2061/B) | `Codeforces` | `1100` | `kevinAndGeometry.js` | Key algorithmic application from Day 2026-12-27. |
| [Harder Problem](https://codeforces.com/problemset/problem/2044/D) | `Codeforces` | `1100` | `harderProblem.js` | Key algorithmic application from Day 2026-12-27. |
| [Blush](https://codeforces.com/problemset/problem/2292/E) | `Codeforces` | `1600` | `blush.js` | Key algorithmic application from Day 2026-12-28. |
| [Avalanche](https://codeforces.com/problemset/problem/2290/E) | `Codeforces` | `1300` | `avalanche.js` | Key algorithmic application from Day 2026-12-28. |
| [Value Counters](https://codeforces.com/problemset/problem/2290/F) | `Codeforces` | `1600` | `valueCounters.js` | Key algorithmic application from Day 2026-12-28. |
| [Lakeside Trail (Easy Version)](https://codeforces.com/problemset/problem/2290/G1) | `Codeforces` | `1700` | `lakesideTrailEasyVersion.js` | Key algorithmic application from Day 2026-12-28. |
| [Robin Hood in Town](https://codeforces.com/problemset/problem/2014/C) | `Codeforces` | `1100` | `robinHoodInTown.js` | Key algorithmic application from Day 2026-12-28. |
| [The Legend of Freya the Frog](https://codeforces.com/problemset/problem/2009/C) | `Codeforces` | `1100` | `theLegendOfFreyaTheFrog.js` | Key algorithmic application from Day 2026-12-28. |
| [Firefly's Queries](https://codeforces.com/problemset/problem/2009/F) | `Codeforces` | `1700` | `fireflySQueries.js` | Key algorithmic application from Day 2026-12-28. |
| [Sakurako's Hobby](https://codeforces.com/problemset/problem/2008/D) | `Codeforces` | `1100` | `sakurakoSHobby.js` | Key algorithmic application from Day 2026-12-28. |
| [Bouquet (Hard Version)](https://codeforces.com/problemset/problem/1995/B2) | `Codeforces` | `1700` | `bouquetHardVersion.js` | Key algorithmic application from Day 2026-12-28. |
| [Fun Game](https://codeforces.com/problemset/problem/1994/B) | `Codeforces` | `1100` | `funGame.js` | Key algorithmic application from Day 2026-12-28. |
| [Double Split Experiment](https://codeforces.com/problemset/problem/2294/C) | `Codeforces` | `1200` | `doubleSplitExperiment.js` | Key algorithmic application from Day 2026-12-29. |
| [Suitable Pairs](https://codeforces.com/problemset/problem/2293/C) | `Codeforces` | `1200` | `suitablePairs.js` | Key algorithmic application from Day 2026-12-29. |
| [Weight of All Permutations](https://codeforces.com/problemset/problem/2293/D) | `Codeforces` | `1600` | `weightOfAllPermutations.js` | Key algorithmic application from Day 2026-12-29. |
| [Magnitude (Hard Version)](https://codeforces.com/problemset/problem/1984/C2) | `Codeforces` | `1700` | `magnitudeHardVersion.js` | Key algorithmic application from Day 2026-12-29. |
| [Cat, Fox and Double Maximum](https://codeforces.com/problemset/problem/1973/C) | `Codeforces` | `1700` | `catFoxAndDoubleMaximum.js` | Key algorithmic application from Day 2026-12-29. |
| [Permutation Game](https://codeforces.com/problemset/problem/1968/D) | `Codeforces` | `1300` | `permutationGame2.js` | Key algorithmic application from Day 2026-12-29. |
| [Bessie and MEX](https://codeforces.com/problemset/problem/1942/B) | `Codeforces` | `1100` | `bessieAndMex.js` | Key algorithmic application from Day 2026-12-29. |
| [Turtle Fingers: Count the Values of k](https://codeforces.com/problemset/problem/1933/C) | `Codeforces` | `1100` | `turtleFingersCountTheValuesOfK.js` | Key algorithmic application from Day 2026-12-29. |
| [Divisible Pairs](https://codeforces.com/problemset/problem/1931/D) | `Codeforces` | `1300` | `divisiblePairs2.js` | Key algorithmic application from Day 2026-12-29. |
| [Erase First or Second Letter](https://codeforces.com/problemset/problem/1917/B) | `Codeforces` | `1100` | `eraseFirstOrSecondLetter.js` | Key algorithmic application from Day 2026-12-29. |
| [Triangle Construction](https://codeforces.com/problemset/problem/1906/M) | `Codeforces` | `1700` | `triangleConstruction.js` | Key algorithmic application from Day 2026-12-29. |
| [No Trace](https://codeforces.com/problemset/problem/2305/E) | `Codeforces` | `1400` | `noTrace.js` | Key algorithmic application from Day 2026-12-30. |
| [As for Me, I Like Myself Very Much](https://codeforces.com/problemset/problem/2300/D) | `Codeforces` | `1500` | `asForMeILikeMyselfVeryMuch.js` | Key algorithmic application from Day 2026-12-30. |
| [The Hole Story](https://codeforces.com/problemset/problem/2299/I) | `Codeforces` | `1700` | `theHoleStory.js` | Key algorithmic application from Day 2026-12-30. |
| [Cut by GCD](https://codeforces.com/problemset/problem/2297/B) | `Codeforces` | `1100` | `cutByGcd.js` | Key algorithmic application from Day 2026-12-30. |
| [MEX and XOR](https://codeforces.com/problemset/problem/2297/C) | `Codeforces` | `1200` | `mexAndXor.js` | Key algorithmic application from Day 2026-12-30. |
| [Add and Protect (easy version)](https://codeforces.com/problemset/problem/2297/D1) | `Codeforces` | `1600` | `addAndProtectEasyVersion.js` | Key algorithmic application from Day 2026-12-30. |
| [Final Answer](https://codeforces.com/problemset/problem/2296/F) | `Codeforces` | `1500` | `finalAnswer.js` | Key algorithmic application from Day 2026-12-30. |
| [Deja Vu](https://codeforces.com/problemset/problem/1891/B) | `Codeforces` | `1100` | `dejaVu.js` | Key algorithmic application from Day 2026-12-30. |
| [Doremy's Connecting Plan](https://codeforces.com/problemset/problem/1889/B) | `Codeforces` | `1700` | `doremySConnectingPlan.js` | Key algorithmic application from Day 2026-12-30. |
| [Haunted House](https://codeforces.com/problemset/problem/1884/B) | `Codeforces` | `1100` | `hauntedHouse.js` | Key algorithmic application from Day 2026-12-30. |
| [2D Traveling](https://codeforces.com/problemset/problem/1869/B) | `Codeforces` | `1100` | `p2dTraveling.js` | Key algorithmic application from Day 2026-12-30. |
| [Candy Party (Easy Version)](https://codeforces.com/problemset/problem/1868/B1) | `Codeforces` | `1700` | `candyPartyEasyVersion.js` | Key algorithmic application from Day 2026-12-30. |
| [Split Sort](https://codeforces.com/problemset/problem/1863/B) | `Codeforces` | `1100` | `splitSort.js` | Key algorithmic application from Day 2026-12-30. |
| [MEX Repetition](https://codeforces.com/problemset/problem/1863/C) | `Codeforces` | `1100` | `mexRepetition.js` | Key algorithmic application from Day 2026-12-30. |
| [Cardboard for Pictures](https://codeforces.com/problemset/problem/1850/E) | `Codeforces` | `1100` | `cardboardForPictures.js` | Key algorithmic application from Day 2026-12-31. |
| [Tenzing and Books](https://codeforces.com/problemset/problem/1842/B) | `Codeforces` | `1100` | `tenzingAndBooks.js` | Key algorithmic application from Day 2026-12-31. |
| [Binary Cafe](https://codeforces.com/problemset/problem/1840/B) | `Codeforces` | `1100` | `binaryCafe.js` | Key algorithmic application from Day 2026-12-31. |
| [Minimize Permutation Subarrays](https://codeforces.com/problemset/problem/1838/B) | `Codeforces` | `1100` | `minimizePermutationSubarrays.js` | Key algorithmic application from Day 2026-12-31. |
| [Astrophysicists](https://codeforces.com/problemset/problem/1836/B) | `Codeforces` | `1100` | `astrophysicists.js` | Key algorithmic application from Day 2026-12-31. |
| [Counting Orders](https://codeforces.com/problemset/problem/1827/A) | `Codeforces` | `1100` | `countingOrders.js` | Key algorithmic application from Day 2026-12-31. |
| [Lunatic Never Content](https://codeforces.com/problemset/problem/1826/B) | `Codeforces` | `1100` | `lunaticNeverContent.js` | Key algorithmic application from Day 2026-12-31. |
| [Magic Triples (Easy Version)](https://codeforces.com/problemset/problem/1822/G1) | `Codeforces` | `1700` | `magicTriplesEasyVersion.js` | Key algorithmic application from Day 2026-12-31. |
| [JoJo's Incredible Adventures](https://codeforces.com/problemset/problem/1820/B) | `Codeforces` | `1100` | `jojoSIncredibleAdventures.js` | Key algorithmic application from Day 2026-12-31. |
| [Fedya and Array](https://codeforces.com/problemset/problem/1793/B) | `Codeforces` | `1100` | `fedyaAndArray.js` | Key algorithmic application from Day 2026-12-31. |
| [Fixed Prefix Permutations](https://codeforces.com/problemset/problem/1792/D) | `Codeforces` | `1700` | `fixedPrefixPermutations.js` | Key algorithmic application from Day 2026-12-31. |
| [Sum of Two Numbers](https://codeforces.com/problemset/problem/1788/B) | `Codeforces` | `1100` | `sumOfTwoNumbers.js` | Key algorithmic application from Day 2026-12-31. |
| [Number Factorization](https://codeforces.com/problemset/problem/1787/B) | `Codeforces` | `1100` | `numberFactorization.js` | Key algorithmic application from Day 2026-12-31. |
| [Matrix of Differences](https://codeforces.com/problemset/problem/1783/B) | `Codeforces` | `1100` | `matrixOfDifferences.js` | Key algorithmic application from Day 2026-12-31. |
| [GCD Partition](https://codeforces.com/problemset/problem/1780/B) | `Codeforces` | `1100` | `gcdPartition.js` | Key algorithmic application from Day 2026-12-31. |
| [Koxia and Number Theory](https://codeforces.com/problemset/problem/1770/C) | `Codeforces` | `1700` | `koxiaAndNumberTheory.js` | Key algorithmic application from Day 2026-12-31. |
| [Incinerate](https://codeforces.com/problemset/problem/1763/B) | `Codeforces` | `1200` | `incinerate.js` | Key algorithmic application from Day 2026-12-31. |


## 7. Common Pitfalls & Anti-Patterns
- **Bitwise Truncation on $>2 \cdot 10^9$:** Never use `x | 0` or `~~x` on values larger than $2^{31}-1$.
- **Floating Point Inexactness:** `0.1 + 0.2 !== 0.3`. For geometry or float comparisons, use an epsilon: `Math.abs(a - b) < 1e-9`.
