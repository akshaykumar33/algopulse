# Greedy Algorithms — Algorithmic Patterns & Knowledge Base

## 1. Core Principles & Mental Model
A greedy algorithm makes the locally optimal choice at each step with the hypothesis that these local choices lead to a globally optimal solution. Unlike dynamic programming, greedy decisions are irrevocable: once a choice is made, it is never reconsidered or backtracked.

### The Two Necessary Conditions:
1. **Greedy-Choice Property:** A global optimum can be arrived at by selecting a local optimum without looking ahead at future choices or subproblems.
2. **Optimal Substructure:** An optimal solution to the overall problem contains within it optimal solutions to its subproblems.

### The Exchange Argument (Proof Technique)
To prove correctness in competitive programming:
- Assume an optimal solution $O$ differs from the greedy solution $G$.
- Identify the first point of divergence where $O$ makes choice $x$ and $G$ makes choice $y$.
- Show that exchanging $x$ for $y$ in $O$ preserves feasibility and does not worsen the objective function: $Cost(O') \le Cost(O)$.
- By induction, $O$ can be transformed into $G$ without loss of optimality, proving $G$ is optimal.

---

## 2. Recognition Signals ("When you see X, think Y")
- **"Minimize the maximum / Maximize the minimum"** $\implies$ Greedy with sorting or binary search.
- **"Interval scheduling / Non-overlapping intervals"** $\implies$ Sort by end time $R_i$.
- **"Process items with deadlines / rewards"** $\implies$ Sort by deadline or value, maintain choices with a min-heap.
- **"Rearrange characters or numbers to maximize value"** $\implies$ Greedy sorting or frequency counting.
- **"Combine pairs to minimize total cost"** $\implies$ Pair smallest with largest, or Huffman coding.

---

## 3. Key Mathematical Theorems, Invariants & Formulas
1. **Interval Scheduling:** Sorting $N$ intervals $[L_i, R_i]$ by end time $R_i$ maximizing disjoint intervals:
   $$\text{Pick } i \text{ such that } R_i \text{ is minimal and } L_i \ge R_{\text{prev}}$$
2. **Rearrangement Inequality:** For sorted sequences $x_1 \le x_2 \le \dots \le x_n$ and $y_1 \le y_2 \le \dots \le y_n$, any permutation $\sigma$ satisfies:
   $$\sum_{i=1}^n x_i y_{n-i+1} \le \sum_{i=1}^n x_i y_{\sigma(i)} \le \sum_{i=1}^n x_i y_i$$
   *Takeaway:* To maximize dot product, pair largest with largest; to minimize, pair largest with smallest.

---

## 4. Node.js / JavaScript Implementation Patterns & Traps

### Pattern: Fast In-Place Numeric Sorting
```javascript
// ALWAYS provide numeric comparator: (a, b) => a - b
const arr = [10, 2, 5, 1];
arr.sort((a, b) => a - b); // [1, 2, 5, 10]
```

### Pattern: Greedy Frequency Counter
```javascript
// Count frequencies in O(N) using plain object or Uint32Array
const freq = new Map();
for (const x of arr) {
  freq.set(x, (freq.get(x) || 0) + 1);
}
```

### Critical Traps:
- **Lexicographical Sort Trap:** `arr.sort()` sorts alphabetically in JS! Always pass `(a, b) => a - b`.
- **False Greedy Assumption:** Many problems feel greedy but are actually 0-1 Knapsack (DP). Always check whether choosing the largest element early blocks a superior combination later.

---

## 5. Sub-Patterns & Archetypes
1. **Sort & Scan:** Sort elements by weight, deadline, or ratio, then make a single linear pass.
2. **Two-Pass Greedy:** Left-to-right pass to satisfy prefix conditions, followed by right-to-left pass to satisfy suffix conditions (e.g., Candy problem).
3. **Priority Queue Greedy:** Dynamically maintain available candidates with a heap, picking the best feasible choice per step.

---

## 6. Solved Problems Catalog & Takeaways

| Problem | Platform | Rating | Solution File | Core Insight / Takeaway |
|---|---|---|---|---|
| [Helpful Maths](https://codeforces.com/problemset/problem/339/A) | `Codeforces` | `800` | `helpfulMaths.js` | Extract summands, sort ascending, rejoin with `+`. Simplest sort-and-greedy archetype. |
| [Team](https://codeforces.com/problemset/problem/231/A) | `Codeforces` | `800` | `team.js` | Count independent boolean votes $\ge 2$ per problem. |
| [Domino piling](https://codeforces.com/problemset/problem/50/A) | `Codeforces` | `800` | `dominoPiling.js` | Greedy packing theorem: $\lfloor \frac{M \times N}{2} \rfloor$ dominos always fit. |
| [Two Arrays And Swaps](https://codeforces.com/problemset/problem/1353/B) | `Codeforces` | `800` | `twoArraysAndSwaps.js` | Sort array $A$ ascending, $B$ descending; greedily swap if $B[i] > A[i]$. |
| [Only Pluses](https://codeforces.com/problemset/problem/1992/A) | `Codeforces` | `800` | `onlyPluses.js` | Key algorithmic application from Day 2026-09-27. |
| [Buttons](https://codeforces.com/problemset/problem/1858/A) | `Codeforces` | `800` | `buttons.js` | Key algorithmic application from Day 2026-09-27. |
| [Two Vessels](https://codeforces.com/problemset/problem/1872/A) | `Codeforces` | `800` | `twoVessels.js` | Key algorithmic application from Day 2026-09-27. |
| [Sereja and Dima](https://codeforces.com/problemset/problem/381/A) | `Codeforces` | `800` | `serejaAndDima.js` | Key algorithmic application from Day 2026-09-28. |
| [Beautiful Average](https://codeforces.com/problemset/problem/2162/A) | `Codeforces` | `800` | `beautifulAverage.js` | Key algorithmic application from Day 2026-09-28. |
| [Most Unstable Array](https://codeforces.com/problemset/problem/1353/A) | `Codeforces` | `800` | `mostUnstableArray.js` | Key algorithmic application from Day 2026-09-29. |
| [Fair Division](https://codeforces.com/problemset/problem/1472/B) | `Codeforces` | `800` | `fairDivision.js` | Key algorithmic application from Day 2026-09-29. |
| [Devu, the Singer and Churu, the Joker](https://codeforces.com/problemset/problem/439/A) | `Codeforces` | `900` | `devuTheSingerAndChuruTheJoker.js` | Key algorithmic application from Day 2026-09-29. |
| [New World, New Me, New Array](https://codeforces.com/problemset/problem/2072/A) | `Codeforces` | `800` | `newWorldNewMeNewArray.js` | Key algorithmic application from Day 2026-09-30. |
| [Minimize Inversions](https://codeforces.com/problemset/problem/1918/B) | `Codeforces` | `900` | `minimizeInversions.js` | Key algorithmic application from Day 2026-09-30. |
| [Mark the Dust Sweeper](https://codeforces.com/problemset/problem/1705/B) | `Codeforces` | `900` | `markTheDustSweeper.js` | Key algorithmic application from Day 2026-09-30. |
| [Sandwiches](https://www.codechef.com) | `CodeChef` | `500` | `sandwiches.js` | Bottleneck analysis: sandwiches are bounded by min(floor(B/2), H + C). |
| [Seating](https://www.codechef.com) | `CodeChef` | `500` | `seating.js` | Sequential minimum allocation: greedily scan and assign the lowest unoccupied indices. |
| [Staircase Edits](https://www.codechef.com) | `CodeChef` | `1000` | `staircaseEdits.js` | Maximum invariant preservation: keeping the max frequency cluster of A[i] - i minimizes edits to N - max_freq. |
| [Make it Divisible by 25](https://codeforces.com/problemset/problem/1593/B) | `Codeforces` | `900` | `makeItDivisibleBy25.js` | Key algorithmic application from Day 2026-10-01. |
| [Wizard of Orz](https://codeforces.com/problemset/problem/1467/A) | `Codeforces` | `900` | `wizardOfOrz.js` | Key algorithmic application from Day 2026-10-02. |
| [Digit Game](https://codeforces.com/problemset/problem/1419/A) | `Codeforces` | `900` | `digitGame.js` | Key algorithmic application from Day 2026-10-02. |
| [Dominant Piranha](https://codeforces.com/problemset/problem/1433/C) | `Codeforces` | `900` | `dominantPiranha.js` | Key algorithmic application from Day 2026-10-02. |
| [Array Cloning Technique](https://codeforces.com/problemset/problem/1665/B) | `Codeforces` | `900` | `arrayCloningTechnique.js` | Key algorithmic application from Day 2026-10-03. |
| [NIT Destroys the Universe](https://codeforces.com/problemset/problem/1696/B) | `Codeforces` | `900` | `nITDestroysTheUniverse.js` | Key algorithmic application from Day 2026-10-03. |
| [Alice and Bob](https://codeforces.com/problemset/problem/2169/A) | `Codeforces` | `900` | `aliceAndBob.js` | Key algorithmic application from Day 2026-10-03. |
| [Cormen --- The Best Friend Of a Man](https://codeforces.com/problemset/problem/732/B) | `Codeforces` | `1000` | `cormenTheBestFriendOfAMan.js` | Key algorithmic application from Day 2026-10-03. |
| [Berland Poker](https://codeforces.com/problemset/problem/1359/A) | `Codeforces` | `1000` | `berlandPoker.js` | Key algorithmic application from Day 2026-10-03. |
| [Magic Numbers](https://codeforces.com/problemset/problem/320/A) | `Codeforces` | `900` | `magicNumbers.js` | Key algorithmic application from Day 2026-10-04. |
| [Strange Partition](https://codeforces.com/problemset/problem/1471/A) | `Codeforces` | `900` | `strangePartition.js` | Key algorithmic application from Day 2026-10-04. |
| [Move Brackets](https://codeforces.com/problemset/problem/1374/C) | `Codeforces` | `1000` | `moveBrackets.js` | Key algorithmic application from Day 2026-10-04. |
| [Customising the Track](https://codeforces.com/problemset/problem/1543/B) | `Codeforces` | `900` | `customisingTheTrack.js` | Key algorithmic application from Day 2026-10-05. |
| [Perpendicular Segments](https://codeforces.com/problemset/problem/2026/A) | `Codeforces` | `900` | `perpendicularSegments.js` | Key algorithmic application from Day 2026-10-05. |
| [K-divisible Sum](https://codeforces.com/problemset/problem/1476/A) | `Codeforces` | `1000` | `kDivisibleSum.js` | Key algorithmic application from Day 2026-10-05. |
| [Skip One Day](https://www.codechef.com/problems/SKIPONEDAY) | `CodeChef` | `Easy` | `skipOneDay.js` | Maximizing sum by skipping exactly one element corresponds to subtracting min(A). |
| [Sasha and His Trip](https://codeforces.com/problemset/problem/1113/A) | `Codeforces` | `900` | `sashaAndHisTrip.js` | Key algorithmic application from Day 2026-10-06. |
| [Shooting](https://codeforces.com/problemset/problem/1216/B) | `Codeforces` | `900` | `shooting.js` | Key algorithmic application from Day 2026-10-06. |
| [Rudolf and 121](https://codeforces.com/problemset/problem/1941/B) | `Codeforces` | `1000` | `rudolfAnd121.js` | Key algorithmic application from Day 2026-10-06. |
| [Sakurako and Water](https://codeforces.com/problemset/problem/2033/B) | `Codeforces` | `900` | `sakurakoAndWater.js` | Key algorithmic application from Day 2026-10-07. |
| [Balanced Round](https://codeforces.com/problemset/problem/1850/D) | `Codeforces` | `900` | `balancedRound.js` | Key algorithmic application from Day 2026-10-07. |
| [Rudolf and the Ugly String](https://codeforces.com/problemset/problem/1941/C) | `Codeforces` | `900` | `rudolfAndTheUglyString.js` | Key algorithmic application from Day 2026-10-07. |
| [Absent Remainder](https://codeforces.com/problemset/problem/1613/B) | `Codeforces` | `1000` | `absentRemainder.js` | Key algorithmic application from Day 2026-10-07. |
| [The Strict Teacher (Easy Version)](https://codeforces.com/problemset/problem/2005/B1) | `Codeforces` | `1000` | `theStrictTeacherEasyVersion.js` | Key algorithmic application from Day 2026-10-07. |
| [XOR Sequences](https://codeforces.com/problemset/problem/1979/B) | `Codeforces` | `1000` | `xORSequences.js` | Key algorithmic application from Day 2026-10-07. |
| [Permutation Sort](https://codeforces.com/problemset/problem/1525/B) | `Codeforces` | `900` | `permutationSort.js` | Key algorithmic application from Day 2026-10-08. |
| [Non-Substring Subsequence](https://codeforces.com/problemset/problem/1451/B) | `Codeforces` | `900` | `nonSubstringSubsequence.js` | Key algorithmic application from Day 2026-10-08. |
| [Penchick and Satay Sticks](https://codeforces.com/problemset/problem/2031/B) | `Codeforces` | `900` | `penchickAndSataySticks.js` | Key algorithmic application from Day 2026-10-08. |
| [Lunar New Year and Number Division](https://codeforces.com/problemset/problem/1106/C) | `Codeforces` | `900` | `lunarNewYearAndNumberDivision.js` | Key algorithmic application from Day 2026-10-08. |
| [Game of Mathletes](https://codeforces.com/problemset/problem/2060/C) | `Codeforces` | `900` | `gameOfMathletes.js` | Key algorithmic application from Day 2026-10-08. |
| [Ehab Fails to Be Thanos](https://codeforces.com/problemset/problem/1174/A) | `Codeforces` | `1000` | `ehabFailsToBeThanos.js` | Key algorithmic application from Day 2026-10-09. |
| [Two Binary Strings](https://codeforces.com/problemset/problem/1861/B) | `Codeforces` | `1000` | `twoBinaryStrings.js` | Key algorithmic application from Day 2026-10-09. |
| [Eating Queries](https://codeforces.com/problemset/problem/1676/E) | `Codeforces` | `1100` | `eatingQueries.js` | Key algorithmic application from Day 2026-10-09. |
| [Train and Queries](https://codeforces.com/problemset/problem/1702/C) | `Codeforces` | `1100` | `trainAndQueries.js` | Key algorithmic application from Day 2026-10-09. |
| [Permutation Minimization by Deque](https://codeforces.com/problemset/problem/1579/E1) | `Codeforces` | `1000` | `permutationMinimizationByDeque.js` | Key algorithmic application from Day 2026-10-10. |
| [Chat room](https://codeforces.com/problemset/problem/58/A) | `Codeforces` | `1000` | `chatRoom.js` | Key algorithmic application from Day 2026-10-10. |
| [Offshores](https://codeforces.com/problemset/problem/2194/B) | `Codeforces` | `1000` | `offshores.js` | Key algorithmic application from Day 2026-10-10. |
| [Good Prefixes](https://codeforces.com/problemset/problem/1985/C) | `Codeforces` | `1000` | `goodPrefixes.js` | Key algorithmic application from Day 2026-10-10. |
| [Maximum Rounding](https://codeforces.com/problemset/problem/1857/B) | `Codeforces` | `1100` | `maximumRounding.js` | Key algorithmic application from Day 2026-10-10. |
| [Combination Lock](https://codeforces.com/problemset/problem/2091/C) | `Codeforces` | `1000` | `combinationLock.js` | Key algorithmic application from Day 2026-10-11. |
| [Tiles Comeback](https://codeforces.com/problemset/problem/1851/C) | `Codeforces` | `1000` | `tilesComeback.js` | Key algorithmic application from Day 2026-10-11. |
| [Relatively Prime Pairs](https://codeforces.com/problemset/problem/1051/B) | `Codeforces` | `1000` | `relativelyPrimePairs.js` | Key algorithmic application from Day 2026-10-11. |
| [Teleporters (Easy Version)](https://codeforces.com/problemset/problem/1791/G1) | `Codeforces` | `1100` | `teleportersEasyVersion.js` | Key algorithmic application from Day 2026-10-11. |
| [Kalindrome Array](https://codeforces.com/problemset/problem/1610/B) | `Codeforces` | `1100` | `kalindromeArray.js` | Key algorithmic application from Day 2026-10-11. |
| [X-Sum](https://codeforces.com/problemset/problem/1676/D) | `Codeforces` | `1000` | `xSum.js` | Key algorithmic application from Day 2026-10-12. |
| [Renako Amaori and XOR Game (easy version)](https://codeforces.com/problemset/problem/2171/C1) | `Codeforces` | `1100` | `renakoAmaoriAndXORGameEasyVersion.js` | Key algorithmic application from Day 2026-10-12. |
| [Shrinking Array](https://codeforces.com/problemset/problem/2112/B) | `Codeforces` | `1100` | `shrinkingArray.js` | Key algorithmic application from Day 2026-10-12. |
| [Matrix Game](https://codeforces.com/problemset/problem/1365/A) | `Codeforces` | `1100` | `matrixGame.js` | Key algorithmic application from Day 2026-10-12. |
| [Not a Cheap String](https://codeforces.com/problemset/problem/1702/D) | `Codeforces` | `1000` | `notACheapString.js` | Key algorithmic application from Day 2026-10-13. |
| [Move to the End](https://codeforces.com/problemset/problem/2104/B) | `Codeforces` | `1000` | `moveToTheEnd.js` | Key algorithmic application from Day 2026-10-13. |
| [Deck of Cards](https://codeforces.com/problemset/problem/2145/B) | `Codeforces` | `1000` | `deckOfCards.js` | Key algorithmic application from Day 2026-10-13. |
| [Similar Pairs](https://codeforces.com/problemset/problem/1360/C) | `Codeforces` | `1100` | `similarPairs.js` | Key algorithmic application from Day 2026-10-13. |
| [K-Sort](https://codeforces.com/problemset/problem/1987/B) | `Codeforces` | `1000` | `kSort.js` | Key algorithmic application from Day 2026-10-14. |
| [MEXor Mixup](https://codeforces.com/problemset/problem/1567/B) | `Codeforces` | `1000` | `mEXorMixup.js` | Key algorithmic application from Day 2026-10-14. |
| [Make it Zigzag](https://codeforces.com/problemset/problem/2154/B) | `Codeforces` | `1000` | `makeItZigzag.js` | Key algorithmic application from Day 2026-10-14. |
| [Save the Magazines](https://codeforces.com/problemset/problem/1743/C) | `Codeforces` | `1100` | `saveTheMagazines.js` | Key algorithmic application from Day 2026-10-14. |
| [Crafting](https://codeforces.com/problemset/problem/2055/B) | `Codeforces` | `1000` | `crafting.js` | Key algorithmic application from Day 2026-10-15. |
| [378QAQ and Mocha's Array](https://codeforces.com/problemset/problem/1975/B) | `Codeforces` | `1000` | `p378QAQAndMochaSArray.js` | Key algorithmic application from Day 2026-10-15. |
| [Valerii Against Everyone](https://codeforces.com/problemset/problem/1438/B) | `Codeforces` | `1000` | `valeriiAgainstEveryone.js` | Key algorithmic application from Day 2026-10-15. |
| [Subsequence Addition (Easy Version)](https://codeforces.com/problemset/problem/1807/G1) | `Codeforces` | `1100` | `subsequenceAdditionEasyVersion.js` | Key algorithmic application from Day 2026-10-15. |
| [Division by Two and Permutation](https://codeforces.com/problemset/problem/1624/C) | `Codeforces` | `1100` | `divisionByTwoAndPermutation.js` | Key algorithmic application from Day 2026-10-15. |
| [AND Reconstruction](https://codeforces.com/problemset/problem/1991/B) | `Codeforces` | `1100` | `aNDReconstruction.js` | Key algorithmic application from Day 2026-10-16. |
| [Monsters Attack!](https://codeforces.com/problemset/problem/1923/B) | `Codeforces` | `1100` | `monstersAttack.js` | Key algorithmic application from Day 2026-10-16. |
| [Restore the Array](https://codeforces.com/problemset/problem/1811/C) | `Codeforces` | `1100` | `restoreTheArray.js` | Key algorithmic application from Day 2026-10-16. |
| [Eating Candies](https://codeforces.com/problemset/problem/1669/F) | `Codeforces` | `1100` | `eatingCandies.js` | Key algorithmic application from Day 2026-10-16. |
| [Yet Another Coin Problem](https://codeforces.com/problemset/problem/1934/B) | `Codeforces` | `1200` | `yetAnotherCoinProblem.js` | Key algorithmic application from Day 2026-10-16. |
| [Line](https://codeforces.com/problemset/problem/1722/D) | `Codeforces` | `1100` | `line.js` | Key algorithmic application from Day 2026-10-17. |
| [Subtract Min Sort](https://codeforces.com/problemset/problem/2060/D) | `Codeforces` | `1100` | `subtractMinSort.js` | Key algorithmic application from Day 2026-10-17. |
| [Vicious Labyrinth](https://codeforces.com/problemset/problem/2078/B) | `Codeforces` | `1100` | `viciousLabyrinth.js` | Key algorithmic application from Day 2026-10-17. |
| [Niko's Tactical Cards](https://codeforces.com/problemset/problem/2173/B) | `Codeforces` | `1100` | `nikoSTacticalCards.js` | Key algorithmic application from Day 2026-10-17. |
| [BerSU Ball](https://codeforces.com/problemset/problem/489/B) | `Codeforces` | `1200` | `berSUBall.js` | Key algorithmic application from Day 2026-10-17. |
| [Binary Inversions](https://codeforces.com/problemset/problem/1760/E) | `Codeforces` | `1100` | `binaryInversions.js` | Key algorithmic application from Day 2026-10-18. |
| [The 67th OEIS Problem](https://codeforces.com/problemset/problem/2218/D) | `Codeforces` | `1100` | `the67thOEISProblem.js` | Key algorithmic application from Day 2026-10-18. |
| [Maximum Even Sum](https://codeforces.com/problemset/problem/2137/C) | `Codeforces` | `1100` | `maximumEvenSum.js` | Key algorithmic application from Day 2026-10-18. |
| [Quests](https://codeforces.com/problemset/problem/1914/C) | `Codeforces` | `1100` | `quests.js` | Key algorithmic application from Day 2026-10-18. |
| [Summation Game](https://codeforces.com/problemset/problem/1920/B) | `Codeforces` | `1100` | `summationGame.js` | Key algorithmic application from Day 2026-10-18. |
| [Transfusion](https://codeforces.com/problemset/problem/2050/B) | `Codeforces` | `1100` | `transfusion.js` | Key algorithmic application from Day 2026-10-19. |
| [Cake Assignment](https://codeforces.com/problemset/problem/2138/A) | `Codeforces` | `1100` | `cakeAssignment.js` | Key algorithmic application from Day 2026-10-19. |
| [Li Hua and Pattern](https://codeforces.com/problemset/problem/1797/B) | `Codeforces` | `1100` | `liHuaAndPattern.js` | Key algorithmic application from Day 2026-10-19. |
| [Minimize the Thickness](https://codeforces.com/problemset/problem/1741/C) | `Codeforces` | `1100` | `minimizeTheThickness.js` | Key algorithmic application from Day 2026-10-19. |
| [Shovels and Swords](https://codeforces.com/problemset/problem/1366/A) | `Codeforces` | `1100` | `shovelsAndSwords.js` | Key algorithmic application from Day 2026-10-19. |
| [Skibidus and Sigma](https://codeforces.com/problemset/problem/2065/D) | `Codeforces` | `1200` | `skibidusAndSigma.js` | Key algorithmic application from Day 2026-10-19. |
| [Make It Good](https://codeforces.com/problemset/problem/1385/C) | `Codeforces` | `1200` | `makeItGood.js` | Key algorithmic application from Day 2026-10-19. |
| [Beautiful XOR](https://codeforces.com/problemset/problem/2162/C) | `Codeforces` | `1100` | `beautifulXOR.js` | Key algorithmic application from Day 2026-10-20. |
| [Sort Zero](https://codeforces.com/problemset/problem/1712/C) | `Codeforces` | `1100` | `sortZero.js` | Key algorithmic application from Day 2026-10-20. |
| [Ternary Sequence](https://codeforces.com/problemset/problem/1401/B) | `Codeforces` | `1100` | `ternarySequence.js` | Key algorithmic application from Day 2026-10-20. |
| [Equal Values](https://codeforces.com/problemset/problem/2111/C) | `Codeforces` | `1100` | `equalValues.js` | Key algorithmic application from Day 2026-10-20. |
| [Turtle and Good Pairs](https://codeforces.com/problemset/problem/2003/C) | `Codeforces` | `1200` | `turtleAndGoodPairs.js` | Key algorithmic application from Day 2026-10-20. |
| [Variety is Discouraged](https://codeforces.com/problemset/problem/2064/B) | `Codeforces` | `1100` | `varietyIsDiscouraged.js` | Key algorithmic application from Day 2026-10-21. |
| [Medians](https://codeforces.com/problemset/problem/2032/B) | `Codeforces` | `1100` | `medians.js` | Key algorithmic application from Day 2026-10-21. |
| [Getting Points](https://codeforces.com/problemset/problem/1902/B) | `Codeforces` | `1100` | `gettingPoints.js` | Key algorithmic application from Day 2026-10-21. |
| [Kill Demodogs](https://codeforces.com/problemset/problem/1731/B) | `Codeforces` | `1100` | `killDemodogs.js` | Key algorithmic application from Day 2026-10-21. |
| [Binary Colouring](https://codeforces.com/problemset/problem/1977/B) | `Codeforces` | `1100` | `binaryColouring.js` | Key algorithmic application from Day 2026-10-21. |
| [Yet Another MEX Problem](https://codeforces.com/problemset/problem/2183/B) | `Codeforces` | `1100` | `yetAnotherMEXProblem.js` | Key algorithmic application from Day 2026-10-22. |
| [Long Multiplication](https://codeforces.com/problemset/problem/1954/C) | `Codeforces` | `1200` | `longMultiplication.js` | Key algorithmic application from Day 2026-10-22. |
| [AccurateLee](https://codeforces.com/problemset/problem/1369/B) | `Codeforces` | `1200` | `accurateLee.js` | Key algorithmic application from Day 2026-10-22. |
| [Building Permutation](https://codeforces.com/problemset/problem/285/C) | `Codeforces` | `1200` | `buildingPermutation.js` | Key algorithmic application from Day 2026-10-23. |
| [Binary String Battle](https://codeforces.com/problemset/problem/2123/D) | `Codeforces` | `1200` | `binaryStringBattle.js` | Key algorithmic application from Day 2026-10-23. |
| [Creating Keys for StORages Has Become My Main Skill](https://codeforces.com/problemset/problem/2072/C) | `Codeforces` | `1200` | `creatingKeysForStORagesHasBecomeMyMainSkill.js` | Key algorithmic application from Day 2026-10-23. |
| [Weight of the System of Nested Segments](https://codeforces.com/problemset/problem/1650/C) | `Codeforces` | `1200` | `weightOfTheSystemOfNestedSegments.js` | Key algorithmic application from Day 2026-10-24. |
| [Removal of Unattractive Pairs](https://codeforces.com/problemset/problem/1907/C) | `Codeforces` | `1200` | `removalOfUnattractivePairs.js` | Key algorithmic application from Day 2026-10-24. |
| [Virus](https://codeforces.com/problemset/problem/1704/C) | `Codeforces` | `1200` | `virus.js` | Key algorithmic application from Day 2026-10-24. |
| [Vika and the Bridge](https://codeforces.com/problemset/problem/1848/B) | `Codeforces` | `1200` | `vikaAndTheBridge.js` | Key algorithmic application from Day 2026-10-24. |
| [Kar Salesman](https://codeforces.com/problemset/problem/2022/B) | `Codeforces` | `1300` | `karSalesman.js` | Key algorithmic application from Day 2026-10-24. |
| [Qingshan Loves Strings 2](https://codeforces.com/problemset/problem/1889/A) | `Codeforces` | `1300` | `qingshanLovesStrings2.js` | Key algorithmic application from Day 2026-10-24. |
| [Sanatorium](https://codeforces.com/problemset/problem/732/C) | `Codeforces` | `1200` | `sanatorium.js` | Key algorithmic application from Day 2026-10-24. |
| [Roma and Changing Signs](https://codeforces.com/problemset/problem/262/B) | `Codeforces` | `1200` | `romaAndChangingSigns.js` | Key algorithmic application from Day 2026-10-24. |
| [Floor of MEX (Easy Version)](https://codeforces.com/problemset/problem/2262/A1) | `Codeforces` | `1200` | `floorOfMEXEasyVersion.js` | Key algorithmic application from Day 2026-10-24. |
| [Another Permutation Problem](https://codeforces.com/problemset/problem/1859/C) | `Codeforces` | `1200` | `anotherPermutationProblem.js` | Key algorithmic application from Day 2026-10-24. |
| [Sail](https://codeforces.com/problemset/problem/298/B) | `Codeforces` | `1200` | `sail.js` | Key algorithmic application from Day 2026-10-24. |
| [Appleman and Toastman](https://codeforces.com/problemset/problem/461/A) | `Codeforces` | `1200` | `applemanAndToastman.js` | Key algorithmic application from Day 2026-10-24. |
| [Conan and Agasa play a Card Game](https://codeforces.com/problemset/problem/914/B) | `Codeforces` | `1200` | `conanAndAgasaPlayACardGame.js` | Key algorithmic application from Day 2026-10-24. |
| [Square Filling](https://codeforces.com/problemset/problem/1207/B) | `Codeforces` | `1200` | `squareFilling.js` | Key algorithmic application from Day 2026-10-24. |
| [The Strict Teacher (Hard Version)](https://codeforces.com/problemset/problem/2005/B2) | `Codeforces` | `1200` | `theStrictTeacherHardVersion.js` | Key algorithmic application from Day 2026-10-24. |
| [Corners](https://codeforces.com/problemset/problem/1720/C) | `Codeforces` | `1200` | `corners.js` | Key algorithmic application from Day 2026-10-24. |
| [Corrupted Array](https://codeforces.com/problemset/problem/1512/D) | `Codeforces` | `1200` | `corruptedArray.js` | Key algorithmic application from Day 2026-10-24. |
| [Needle in a Haystack](https://codeforces.com/problemset/problem/2174/A) | `Codeforces` | `1200` | `needleInAHaystack.js` | Key algorithmic application from Day 2026-10-24. |
| [Soldier and Badges](https://codeforces.com/problemset/problem/546/B) | `Codeforces` | `1200` | `soldierAndBadges.js` | Key algorithmic application from Day 2026-10-24. |
| [Set of Strangers](https://codeforces.com/problemset/problem/2069/B) | `Codeforces` | `1200` | `setOfStrangers.js` | Key algorithmic application from Day 2026-10-24. |
| [Common Prefixes](https://codeforces.com/problemset/problem/1384/A) | `Codeforces` | `1200` | `commonPrefixes.js` | Key algorithmic application from Day 2026-10-24. |
| [Kuroni and Simple Strings](https://codeforces.com/problemset/problem/1305/B) | `Codeforces` | `1200` | `kuroniAndSimpleStrings.js` | Key algorithmic application from Day 2026-10-24. |
| [Queue Sort](https://codeforces.com/problemset/problem/1899/E) | `Codeforces` | `1300` | `queueSort.js` | Key algorithmic application from Day 2026-10-24. |
| [Binary Path](https://codeforces.com/problemset/problem/1937/B) | `Codeforces` | `1300` | `binaryPath.js` | Key algorithmic application from Day 2026-10-24. |
| [Magnitude (Easy Version)](https://codeforces.com/problemset/problem/1984/C1) | `Codeforces` | `1300` | `magnitudeEasyVersion.js` | Key algorithmic application from Day 2026-10-24. |
| [Nice Matrix](https://codeforces.com/problemset/problem/1422/B) | `Codeforces` | `1300` | `niceMatrix.js` | Key algorithmic application from Day 2026-10-24. |
| [Minimize Distance](https://codeforces.com/problemset/problem/1585/C) | `Codeforces` | `1300` | `minimizeDistance.js` | Key algorithmic application from Day 2026-10-24. |
| [Minimum Notation](https://codeforces.com/problemset/problem/1730/C) | `Codeforces` | `1200` | `minimumNotation.js` | Key algorithmic application from Day 2026-10-25. |
| [Almost Equal](https://codeforces.com/problemset/problem/1205/A) | `Codeforces` | `1200` | `almostEqual.js` | Key algorithmic application from Day 2026-10-25. |
| [Great Sequence](https://codeforces.com/problemset/problem/1641/A) | `Codeforces` | `1200` | `greatSequence.js` | Key algorithmic application from Day 2026-10-25. |
| [Cool Partition](https://codeforces.com/problemset/problem/2117/C) | `Codeforces` | `1200` | `coolPartition.js` | Key algorithmic application from Day 2026-10-25. |
| [K Is Important](https://codeforces.com/problemset/problem/2268/A) | `Codeforces` | `1200` | `kIsImportant.js` | Key algorithmic application from Day 2026-10-25. |
| [Marenol (hard version)](https://codeforces.com/problemset/problem/2254/C2) | `Codeforces` | `1200` | `marenolHardVersion.js` | Key algorithmic application from Day 2026-10-25. |
| [Princesses and Princes](https://codeforces.com/problemset/problem/1327/B) | `Codeforces` | `1200` | `princessesAndPrinces.js` | Key algorithmic application from Day 2026-10-25. |
| [Hot Potatoes at the Fairy Warehouse](https://codeforces.com/problemset/problem/2255/A) | `Codeforces` | `1200` | `hotPotatoesAtTheFairyWarehouse.js` | Key algorithmic application from Day 2026-10-25. |
| [Rudolf and the Another Competition](https://codeforces.com/problemset/problem/1846/C) | `Codeforces` | `1200` | `rudolfAndTheAnotherCompetition.js` | Key algorithmic application from Day 2026-10-25. |
| [Neighbor Grid](https://codeforces.com/problemset/problem/1375/B) | `Codeforces` | `1200` | `neighborGrid.js` | Key algorithmic application from Day 2026-10-25. |
| [Right Left Wrong](https://codeforces.com/problemset/problem/2000/D) | `Codeforces` | `1200` | `rightLeftWrong.js` | Key algorithmic application from Day 2026-10-25. |
| [Vessels, Heights and Two Versions (Easy Version)](https://codeforces.com/problemset/problem/2234/C) | `Codeforces` | `1200` | `vesselsHeightsAndTwoVersionsEasyVersion.js` | Key algorithmic application from Day 2026-10-25. |
| [Inflation](https://codeforces.com/problemset/problem/1476/B) | `Codeforces` | `1300` | `inflation.js` | Key algorithmic application from Day 2026-10-25. |
| [Longest Strike](https://codeforces.com/problemset/problem/1676/F) | `Codeforces` | `1300` | `longestStrike.js` | Key algorithmic application from Day 2026-10-25. |
| [Find the Different Ones!](https://codeforces.com/problemset/problem/1927/D) | `Codeforces` | `1300` | `findTheDifferentOnes.js` | Key algorithmic application from Day 2026-10-25. |
| [All-in-one Gun](https://codeforces.com/problemset/problem/2192/C) | `Codeforces` | `1300` | `allInOneGun.js` | Key algorithmic application from Day 2026-10-25. |
| [Bit Flipping](https://codeforces.com/problemset/problem/1659/B) | `Codeforces` | `1300` | `bitFlipping.js` | Key algorithmic application from Day 2026-10-25. |
| [A Balanced Problemset?](https://codeforces.com/problemset/problem/1925/B) | `Codeforces` | `1200` | `aBalancedProblemset.js` | Key algorithmic application from Day 2026-10-26. |
| [Loyalty](https://codeforces.com/problemset/problem/2161/C) | `Codeforces` | `1200` | `loyalty.js` | Key algorithmic application from Day 2026-10-26. |
| [Bracket Sequence Deletion](https://codeforces.com/problemset/problem/1657/C) | `Codeforces` | `1200` | `bracketSequenceDeletion.js` | Key algorithmic application from Day 2026-10-26. |
| [Equal Rectangles](https://codeforces.com/problemset/problem/1203/B) | `Codeforces` | `1200` | `equalRectangles.js` | Key algorithmic application from Day 2026-10-26. |
| [Diameter of Graph](https://codeforces.com/problemset/problem/1581/B) | `Codeforces` | `1200` | `diameterOfGraph.js` | Key algorithmic application from Day 2026-10-26. |
| [Slice to Survive](https://codeforces.com/problemset/problem/2109/B) | `Codeforces` | `1200` | `sliceToSurvive.js` | Key algorithmic application from Day 2026-10-26. |
| [Boring Day](https://codeforces.com/problemset/problem/1982/C) | `Codeforces` | `1200` | `boringDay.js` | Key algorithmic application from Day 2026-10-26. |
| [Sereja and Contests](https://codeforces.com/problemset/problem/401/B) | `Codeforces` | `1200` | `serejaAndContests.js` | Key algorithmic application from Day 2026-10-26. |
| [Nastya and Door](https://codeforces.com/problemset/problem/1341/B) | `Codeforces` | `1300` | `nastyaAndDoor.js` | Key algorithmic application from Day 2026-10-26. |
| [Summarize to the Power of Two](https://codeforces.com/problemset/problem/1005/C) | `Codeforces` | `1300` | `summarizeToThePowerOfTwo.js` | Key algorithmic application from Day 2026-10-26. |
| [A Simple GCD Problem (Easy Version)](https://codeforces.com/problemset/problem/2210/C1) | `Codeforces` | `1200` | `aSimpleGCDProblemEasyVersion.js` | Key algorithmic application from Day 2026-10-27. |
| [Lesha and array splitting](https://codeforces.com/problemset/problem/754/A) | `Codeforces` | `1200` | `leshaAndArraySplitting.js` | Key algorithmic application from Day 2026-10-27. |
| [Robot's Task](https://codeforces.com/problemset/problem/583/B) | `Codeforces` | `1200` | `robotSTask.js` | Key algorithmic application from Day 2026-10-27. |
| [Assembly via Minimums](https://codeforces.com/problemset/problem/1857/C) | `Codeforces` | `1200` | `assemblyViaMinimums.js` | Key algorithmic application from Day 2026-10-27. |
| [MEX Multiset](https://codeforces.com/problemset/problem/2259/D) | `Codeforces` | `1200` | `mEXMultiset.js` | Key algorithmic application from Day 2026-10-27. |
| [Divisibility by 2^n](https://codeforces.com/problemset/problem/1744/D) | `Codeforces` | `1200` | `divisibilityBy2N.js` | Key algorithmic application from Day 2026-10-27. |
| [Maximum Number](https://codeforces.com/problemset/problem/774/C) | `Codeforces` | `1200` | `maximumNumber.js` | Key algorithmic application from Day 2026-10-27. |
| [News About Credit](https://codeforces.com/problemset/problem/769/B) | `Codeforces` | `1200` | `newsAboutCredit.js` | Key algorithmic application from Day 2026-10-27. |
| [Two Cakes](https://codeforces.com/problemset/problem/1130/B) | `Codeforces` | `1200` | `twoCakes1130B.js` | Key algorithmic application from Day 2026-10-27. |
| [Remove Two Letters](https://codeforces.com/problemset/problem/1800/D) | `Codeforces` | `1200` | `removeTwoLetters.js` | Key algorithmic application from Day 2026-10-27. |
| [Restricted RPS](https://codeforces.com/problemset/problem/1245/B) | `Codeforces` | `1200` | `restrictedRPS.js` | Key algorithmic application from Day 2026-10-27. |
| [Training Before the Olympiad](https://codeforces.com/problemset/problem/1916/C) | `Codeforces` | `1200` | `trainingBeforeTheOlympiad.js` | Key algorithmic application from Day 2026-10-27. |
| [Polycarp's Practice](https://codeforces.com/problemset/problem/1006/B) | `Codeforces` | `1200` | `polycarpSPractice.js` | Key algorithmic application from Day 2026-10-27. |
| [Stamina and Tasks](https://codeforces.com/problemset/problem/2208/C) | `Codeforces` | `1300` | `staminaAndTasks.js` | Key algorithmic application from Day 2026-10-27. |
| [Not Sitting](https://codeforces.com/problemset/problem/1627/B) | `Codeforces` | `1300` | `notSitting.js` | Key algorithmic application from Day 2026-10-27. |
| [Sets and Union](https://codeforces.com/problemset/problem/1882/B) | `Codeforces` | `1300` | `setsAndUnion.js` | Key algorithmic application from Day 2026-10-27. |
| [Monocarp's String](https://codeforces.com/problemset/problem/2145/C) | `Codeforces` | `1300` | `monocarpSString.js` | Key algorithmic application from Day 2026-10-27. |
| [Closest Cities](https://codeforces.com/problemset/problem/1922/C) | `Codeforces` | `1300` | `closestCities.js` | Key algorithmic application from Day 2026-10-27. |
| [Coloring a Tree](https://codeforces.com/problemset/problem/902/B) | `Codeforces` | `1200` | `coloringATree.js` | Key algorithmic application from Day 2026-10-28. |
| [Before an Exam](https://codeforces.com/problemset/problem/4/B) | `Codeforces` | `1200` | `beforeAnExam.js` | Key algorithmic application from Day 2026-10-28. |
| [Make Them Odd](https://codeforces.com/problemset/problem/1277/B) | `Codeforces` | `1200` | `makeThemOdd.js` | Key algorithmic application from Day 2026-10-28. |
| [Jellyfish and Game](https://codeforces.com/problemset/problem/1874/A) | `Codeforces` | `1200` | `jellyfishAndGame.js` | Key algorithmic application from Day 2026-10-28. |
| [Leftmost Below](https://codeforces.com/problemset/problem/2128/C) | `Codeforces` | `1200` | `leftmostBelow.js` | Key algorithmic application from Day 2026-10-28. |
| [Games](https://codeforces.com/problemset/problem/2141/B) | `Codeforces` | `1200` | `games.js` | Key algorithmic application from Day 2026-10-28. |
| [The Modcrab](https://codeforces.com/problemset/problem/903/B) | `Codeforces` | `1200` | `theModcrab.js` | Key algorithmic application from Day 2026-10-28. |
| [Bracket Subsequence](https://codeforces.com/problemset/problem/1023/C) | `Codeforces` | `1200` | `bracketSubsequence.js` | Key algorithmic application from Day 2026-10-28. |
| [Bets](https://codeforces.com/problemset/problem/69/B) | `Codeforces` | `1200` | `bets.js` | Key algorithmic application from Day 2026-10-28. |
| [Substring and Subsequence](https://codeforces.com/problemset/problem/1989/B) | `Codeforces` | `1200` | `substringAndSubsequence.js` | Key algorithmic application from Day 2026-10-28. |
| [Jatayu's Balanced Bracket Sequence](https://codeforces.com/problemset/problem/1726/C) | `Codeforces` | `1300` | `jatayuSBalancedBracketSequence.js` | Key algorithmic application from Day 2026-10-28. |
| [Good Numbers (easy version)](https://codeforces.com/problemset/problem/1249/C1) | `Codeforces` | `1300` | `goodNumbersEasyVersion.js` | Key algorithmic application from Day 2026-10-28. |
| [Ian and Array Sorting](https://codeforces.com/problemset/problem/1815/A) | `Codeforces` | `1300` | `ianAndArraySorting.js` | Key algorithmic application from Day 2026-10-28. |
| [Skibidus and Fanum Tax (hard version)](https://codeforces.com/problemset/problem/2065/C2) | `Codeforces` | `1300` | `skibidusAndFanumTaxHardVersion.js` | Key algorithmic application from Day 2026-10-28. |
| [What is for dinner?](https://codeforces.com/problemset/problem/33/A) | `Codeforces` | `1200` | `whatIsForDinner.js` | Key algorithmic application from Day 2026-10-29. |
| [Stable Groups](https://codeforces.com/problemset/problem/1539/C) | `Codeforces` | `1200` | `stableGroups.js` | Key algorithmic application from Day 2026-10-29. |
| [Prefix Sum Addicts](https://codeforces.com/problemset/problem/1738/B) | `Codeforces` | `1200` | `prefixSumAddicts.js` | Key algorithmic application from Day 2026-10-29. |
| [Contrast Value](https://codeforces.com/problemset/problem/1832/C) | `Codeforces` | `1200` | `contrastValue.js` | Key algorithmic application from Day 2026-10-29. |
| [Asuna and the Mosquitoes](https://codeforces.com/problemset/problem/2092/C) | `Codeforces` | `1200` | `asunaAndTheMosquitoes.js` | Key algorithmic application from Day 2026-10-29. |
| [Three Activities](https://codeforces.com/problemset/problem/1914/D) | `Codeforces` | `1200` | `threeActivities.js` | Key algorithmic application from Day 2026-10-29. |
| [Black Circles](https://codeforces.com/problemset/problem/2002/C) | `Codeforces` | `1200` | `blackCircles.js` | Key algorithmic application from Day 2026-10-29. |
| [Little Girl and Game](https://codeforces.com/problemset/problem/276/B) | `Codeforces` | `1300` | `littleGirlAndGame.js` | Key algorithmic application from Day 2026-10-29. |
| [Omkar and Last Class of Math](https://codeforces.com/problemset/problem/1372/B) | `Codeforces` | `1300` | `omkarAndLastClassOfMath.js` | Key algorithmic application from Day 2026-10-29. |
| [Concatenation of Arrays](https://codeforces.com/problemset/problem/2023/A) | `Codeforces` | `1300` | `concatenationOfArrays.js` | Key algorithmic application from Day 2026-10-29. |
| [Product of Three Numbers](https://codeforces.com/problemset/problem/1294/C) | `Codeforces` | `1300` | `productOfThreeNumbers.js` | Key algorithmic application from Day 2026-10-29. |
| [Sonya and Exhibition](https://codeforces.com/problemset/problem/1004/B) | `Codeforces` | `1300` | `sonyaAndExhibition.js` | Key algorithmic application from Day 2026-10-30. |
| [Money Trees](https://codeforces.com/problemset/problem/1873/F) | `Codeforces` | `1300` | `moneyTrees.js` | Key algorithmic application from Day 2026-10-30. |
| [Cow and Friend](https://codeforces.com/problemset/problem/1307/B) | `Codeforces` | `1300` | `cowAndFriend.js` | Key algorithmic application from Day 2026-10-30. |
| [Salyg1n and the MEX Game](https://codeforces.com/problemset/problem/1867/C) | `Codeforces` | `1300` | `salyg1nAndTheMEXGame.js` | Key algorithmic application from Day 2026-10-30. |
| [Dreaming of Freedom](https://codeforces.com/problemset/problem/1826/C) | `Codeforces` | `1300` | `dreamingOfFreedom.js` | Key algorithmic application from Day 2026-10-30. |
| [Game of Ball Passing](https://codeforces.com/problemset/problem/1649/B) | `Codeforces` | `1300` | `gameOfBallPassing.js` | Key algorithmic application from Day 2026-10-30. |
| [Particles](https://codeforces.com/problemset/problem/1844/C) | `Codeforces` | `1300` | `particles.js` | Key algorithmic application from Day 2026-10-30. |
| [Insane Problem](https://codeforces.com/problemset/problem/2044/E) | `Codeforces` | `1300` | `insaneProblem.js` | Key algorithmic application from Day 2026-10-30. |
| [Box Fitting](https://codeforces.com/problemset/problem/1498/B) | `Codeforces` | `1300` | `boxFitting.js` | Key algorithmic application from Day 2026-10-30. |
| [Dress'em in Vests!](https://codeforces.com/problemset/problem/161/A) | `Codeforces` | `1300` | `dressEmInVests.js` | Key algorithmic application from Day 2026-10-30. |
| [Madoka and Childish Pranks](https://codeforces.com/problemset/problem/1647/C) | `Codeforces` | `1300` | `madokaAndChildishPranks.js` | Key algorithmic application from Day 2026-10-30. |
| [As Simple as One and Two](https://codeforces.com/problemset/problem/1276/A) | `Codeforces` | `1400` | `asSimpleAsOneAndTwo.js` | Key algorithmic application from Day 2026-10-30. |
| [You Soared Afar With Grace](https://codeforces.com/problemset/problem/2084/C) | `Codeforces` | `1400` | `youSoaredAfarWithGrace.js` | Key algorithmic application from Day 2026-10-30. |
| [Good Pair Queries](https://codeforces.com/problemset/problem/2248/D) | `Codeforces` | `1400` | `goodPairQueries.js` | Key algorithmic application from Day 2026-10-30. |
| [K for the Price of One (Easy Version)](https://codeforces.com/problemset/problem/1282/B1) | `Codeforces` | `1400` | `kForThePriceOfOneEasyVersion.js` | Key algorithmic application from Day 2026-10-30. |
| [Universal Solution](https://codeforces.com/problemset/problem/1380/B) | `Codeforces` | `1400` | `universalSolution.js` | Key algorithmic application from Day 2026-10-30. |
| [Composite Coloring](https://codeforces.com/problemset/problem/1332/B) | `Codeforces` | `1400` | `compositeColoring.js` | Key algorithmic application from Day 2026-10-30. |
| [Find B](https://codeforces.com/problemset/problem/1923/C) | `Codeforces` | `1400` | `findB.js` | Key algorithmic application from Day 2026-10-30. |
| [Subset Multiplication](https://codeforces.com/problemset/problem/2124/C) | `Codeforces` | `1300` | `subsetMultiplication.js` | Key algorithmic application from Day 2026-10-31. |
| [Students in Railway Carriage](https://codeforces.com/problemset/problem/962/B) | `Codeforces` | `1300` | `studentsInRailwayCarriage.js` | Key algorithmic application from Day 2026-10-31. |
| [Garbage Disposal](https://codeforces.com/problemset/problem/1070/D) | `Codeforces` | `1300` | `garbageDisposal.js` | Key algorithmic application from Day 2026-10-31. |
| [Permutation Operations](https://codeforces.com/problemset/problem/1746/C) | `Codeforces` | `1300` | `permutationOperations.js` | Key algorithmic application from Day 2026-10-31. |
| [Reach Median](https://codeforces.com/problemset/problem/1037/B) | `Codeforces` | `1300` | `reachMedian.js` | Key algorithmic application from Day 2026-10-31. |
| [Blue-Red Permutation](https://codeforces.com/problemset/problem/1607/D) | `Codeforces` | `1300` | `blueRedPermutation.js` | Key algorithmic application from Day 2026-10-31. |
| [Increasing Subsequence (easy version)](https://codeforces.com/problemset/problem/1157/C1) | `Codeforces` | `1300` | `increasingSubsequenceEasyVersion.js` | Key algorithmic application from Day 2026-10-31. |
| [Make a Power of Two](https://codeforces.com/problemset/problem/1560/D) | `Codeforces` | `1300` | `makeAPowerOfTwo.js` | Key algorithmic application from Day 2026-10-31. |
| [PIN Codes](https://codeforces.com/problemset/problem/1263/B) | `Codeforces` | `1400` | `pINCodes.js` | Key algorithmic application from Day 2026-10-31. |
| [Array Sharpening](https://codeforces.com/problemset/problem/1291/B) | `Codeforces` | `1300` | `arraySharpening.js` | Key algorithmic application from Day 2026-11-01. |
| [Company Merging](https://codeforces.com/problemset/problem/1090/A) | `Codeforces` | `1300` | `companyMerging.js` | Key algorithmic application from Day 2026-11-01. |
| [Square Earth?](https://codeforces.com/problemset/problem/57/A) | `Codeforces` | `1300` | `squareEarth.js` | Key algorithmic application from Day 2026-11-01. |
| [Precision Alignment](https://codeforces.com/problemset/problem/2275/D) | `Codeforces` | `1300` | `precisionAlignment.js` | Key algorithmic application from Day 2026-11-01. |
| [Labs](https://codeforces.com/problemset/problem/1236/C) | `Codeforces` | `1300` | `labs.js` | Key algorithmic application from Day 2026-11-01. |
| [MEX Game 1](https://codeforces.com/problemset/problem/1943/A) | `Codeforces` | `1300` | `mEXGame1.js` | Key algorithmic application from Day 2026-11-01. |
| [Polo the Penguin and Strings](https://codeforces.com/problemset/problem/288/A) | `Codeforces` | `1300` | `poloThePenguinAndStrings.js` | Key algorithmic application from Day 2026-11-01. |
| [Make It Permutation](https://codeforces.com/problemset/problem/1810/C) | `Codeforces` | `1300` | `makeItPermutation.js` | Key algorithmic application from Day 2026-11-01. |
| [Equalize](https://codeforces.com/problemset/problem/1037/C) | `Codeforces` | `1300` | `equalize.js` | Key algorithmic application from Day 2026-11-01. |
| [Binary Number](https://codeforces.com/problemset/problem/92/B) | `Codeforces` | `1300` | `binaryNumber.js` | Key algorithmic application from Day 2026-11-01. |
| [SUMdamental Decomposition](https://codeforces.com/problemset/problem/2108/B) | `Codeforces` | `1300` | `sUMdamentalDecomposition.js` | Key algorithmic application from Day 2026-11-01. |
| [OR in Matrix](https://codeforces.com/problemset/problem/486/B) | `Codeforces` | `1300` | `oRInMatrix.js` | Key algorithmic application from Day 2026-11-01. |
| [Lose it!](https://codeforces.com/problemset/problem/1176/C) | `Codeforces` | `1300` | `loseIt.js` | Key algorithmic application from Day 2026-11-01. |
| [Remove the Ends](https://codeforces.com/problemset/problem/2064/C) | `Codeforces` | `1300` | `removeTheEnds.js` | Key algorithmic application from Day 2026-11-01. |
| [And It's Non-Zero](https://codeforces.com/problemset/problem/1615/B) | `Codeforces` | `1300` | `andItSNonZero.js` | Key algorithmic application from Day 2026-11-01. |
| [Game with Marbles (Easy Version)](https://codeforces.com/problemset/problem/1914/E1) | `Codeforces` | `1400` | `gameWithMarblesEasyVersion.js` | Key algorithmic application from Day 2026-11-01. |
| [Yuhao and a Parenthesis](https://codeforces.com/problemset/problem/1097/C) | `Codeforces` | `1400` | `yuhaoAndAParenthesis.js` | Key algorithmic application from Day 2026-11-01. |
| [Tape](https://codeforces.com/problemset/problem/1110/B) | `Codeforces` | `1400` | `tape.js` | Key algorithmic application from Day 2026-11-01. |
| [Mocha and Diana (Easy Version)](https://codeforces.com/problemset/problem/1559/D1) | `Codeforces` | `1400` | `mochaAndDianaEasyVersion.js` | Key algorithmic application from Day 2026-11-01. |
| [Binary Palindromes](https://codeforces.com/problemset/problem/1251/B) | `Codeforces` | `1400` | `binaryPalindromes.js` | Key algorithmic application from Day 2026-11-01. |
| [Alternating Subsequence](https://codeforces.com/problemset/problem/1343/C) | `Codeforces` | `1200` | `alternatingSubsequence.js` | Key algorithmic application from Day 2026-11-01. |
| [Array and Operations](https://codeforces.com/problemset/problem/1618/D) | `Codeforces` | `1300` | `arrayAndOperations.js` | Key algorithmic application from Day 2026-11-02. |
| [Seating Arrangement (Easy Version)](https://codeforces.com/problemset/problem/2232/C1) | `Codeforces` | `1300` | `seatingArrangementEasyVersion.js` | Key algorithmic application from Day 2026-11-02. |
| [Accordion](https://codeforces.com/problemset/problem/1101/B) | `Codeforces` | `1300` | `accordion.js` | Key algorithmic application from Day 2026-11-02. |
| [Playing Cubes](https://codeforces.com/problemset/problem/257/B) | `Codeforces` | `1300` | `playingCubes.js` | Key algorithmic application from Day 2026-11-02. |
| [Blackslex and Penguin Civilization](https://codeforces.com/problemset/problem/2179/D) | `Codeforces` | `1300` | `blackslexAndPenguinCivilization.js` | Key algorithmic application from Day 2026-11-02. |
| [Packets](https://codeforces.com/problemset/problem/1037/A) | `Codeforces` | `1300` | `packets.js` | Key algorithmic application from Day 2026-11-02. |
| [Array and GCD](https://codeforces.com/problemset/problem/2104/D) | `Codeforces` | `1400` | `arrayAndGCD.js` | Key algorithmic application from Day 2026-11-02. |
| [Incremental Stay](https://codeforces.com/problemset/problem/2151/C) | `Codeforces` | `1400` | `incrementalStay.js` | Key algorithmic application from Day 2026-11-02. |
| [MEX Count](https://codeforces.com/problemset/problem/2123/E) | `Codeforces` | `1400` | `mEXCount.js` | Key algorithmic application from Day 2026-11-02. |
| [Quasi Binary](https://codeforces.com/problemset/problem/538/B) | `Codeforces` | `1400` | `quasiBinary.js` | Key algorithmic application from Day 2026-11-02. |
| [Bash's Big Day](https://codeforces.com/problemset/problem/757/B) | `Codeforces` | `1400` | `bashSBigDay.js` | Key algorithmic application from Day 2026-11-02. |
| [Bridge Renovation](https://codeforces.com/problemset/problem/2038/L) | `Codeforces` | `1400` | `bridgeRenovation.js` | Key algorithmic application from Day 2026-11-02. |
| [Ciel and Receipt](https://www.codechef.com/problems/CIELRCPT) | `CodeChef` | `936` | `cielAndReceipt.js` | Key algorithmic application from Day 2026-11-02. |
| [Nice Garland](https://codeforces.com/problemset/problem/1108/C) | `Codeforces` | `1300` | `niceGarland.js` | Key algorithmic application from Day 2026-11-03. |
| [Leha and Function](https://codeforces.com/problemset/problem/840/A) | `Codeforces` | `1300` | `lehaAndFunction.js` | Key algorithmic application from Day 2026-11-03. |
| [Make it Increasing](https://codeforces.com/problemset/problem/1667/A) | `Codeforces` | `1300` | `makeItIncreasing.js` | Key algorithmic application from Day 2026-11-03. |
| [Come Be My Friend, Don't Be So Scared (Easy Version)](https://codeforces.com/problemset/problem/2261/D1) | `Codeforces` | `1300` | `comeBeMyFriendDonTBeSoScaredEasyVersion.js` | Key algorithmic application from Day 2026-11-03. |
| [Maximize the Score](https://codeforces.com/problemset/problem/2248/C) | `Codeforces` | `1300` | `maximizeTheScore.js` | Key algorithmic application from Day 2026-11-03. |
| [Sasha and Magnetic Machines](https://codeforces.com/problemset/problem/1113/B) | `Codeforces` | `1300` | `sashaAndMagneticMachines.js` | Key algorithmic application from Day 2026-11-03. |
| [Odd Process](https://codeforces.com/problemset/problem/2176/C) | `Codeforces` | `1300` | `oddProcess.js` | Key algorithmic application from Day 2026-11-03. |
| [Replacement](https://codeforces.com/problemset/problem/135/A) | `Codeforces` | `1300` | `replacement.js` | Key algorithmic application from Day 2026-11-03. |
| [Game on Permutation](https://codeforces.com/problemset/problem/1860/C) | `Codeforces` | `1400` | `gameOnPermutation.js` | Key algorithmic application from Day 2026-11-03. |
| [The Cunning Seller (hard version)](https://codeforces.com/problemset/problem/2132/C2) | `Codeforces` | `1400` | `theCunningSellerHardVersion.js` | Key algorithmic application from Day 2026-11-03. |
| [Jellyfish and Green Apple](https://codeforces.com/problemset/problem/1875/C) | `Codeforces` | `1400` | `jellyfishAndGreenApple.js` | Key algorithmic application from Day 2026-11-03. |
| [Triple Removal](https://codeforces.com/problemset/problem/2152/C) | `Codeforces` | `1400` | `tripleRemoval.js` | Key algorithmic application from Day 2026-11-03. |
| [Manhattan Permutations](https://codeforces.com/problemset/problem/1978/C) | `Codeforces` | `1300` | `manhattanPermutations.js` | Key algorithmic application from Day 2026-11-04. |
| [Strongly Composite](https://codeforces.com/problemset/problem/1823/C) | `Codeforces` | `1300` | `stronglyComposite.js` | Key algorithmic application from Day 2026-11-04. |
| [Complete the Word](https://codeforces.com/problemset/problem/716/B) | `Codeforces` | `1300` | `completeTheWord.js` | Key algorithmic application from Day 2026-11-04. |
| [Madoka and Formal Statement](https://codeforces.com/problemset/problem/1717/C) | `Codeforces` | `1300` | `madokaAndFormalStatement.js` | Key algorithmic application from Day 2026-11-04. |
| [Maximize XOR, Minimize Operations](https://codeforces.com/problemset/problem/2260/C) | `Codeforces` | `1300` | `maximizeXORMinimizeOperations.js` | Key algorithmic application from Day 2026-11-04. |
| [Good String](https://codeforces.com/problemset/problem/1165/C) | `Codeforces` | `1300` | `goodString.js` | Key algorithmic application from Day 2026-11-04. |
| [Brutality](https://codeforces.com/problemset/problem/1107/C) | `Codeforces` | `1300` | `brutality.js` | Key algorithmic application from Day 2026-11-04. |
| [Make Nonzero Sum (easy version)](https://codeforces.com/problemset/problem/1753/A1) | `Codeforces` | `1300` | `makeNonzeroSumEasyVersion.js` | Key algorithmic application from Day 2026-11-04. |
| [Alyona and a Narrow Fridge](https://codeforces.com/problemset/problem/1119/B) | `Codeforces` | `1300` | `alyonaAndANarrowFridge.js` | Key algorithmic application from Day 2026-11-04. |
| [Range Operation](https://codeforces.com/problemset/problem/2169/C) | `Codeforces` | `1300` | `rangeOperation.js` | Key algorithmic application from Day 2026-11-04. |
| [Cost of the Array](https://codeforces.com/problemset/problem/2059/B) | `Codeforces` | `1300` | `costOfTheArray.js` | Key algorithmic application from Day 2026-11-04. |
| [Bear and String Distance](https://codeforces.com/problemset/problem/628/C) | `Codeforces` | `1300` | `bearAndStringDistance.js` | Key algorithmic application from Day 2026-11-04. |
| [Problems for Round](https://codeforces.com/problemset/problem/673/B) | `Codeforces` | `1300` | `problemsForRound.js` | Key algorithmic application from Day 2026-11-04. |
| [Portal](https://codeforces.com/problemset/problem/2200/D) | `Codeforces` | `1300` | `portal.js` | Key algorithmic application from Day 2026-11-04. |
| [Array Recoloring](https://codeforces.com/problemset/problem/2075/B) | `Codeforces` | `1300` | `arrayRecoloring.js` | Key algorithmic application from Day 2026-11-04. |
| [Snow Footprints](https://codeforces.com/problemset/problem/298/A) | `Codeforces` | `1300` | `snowFootprints.js` | Key algorithmic application from Day 2026-11-04. |
| [Create The Teams](https://codeforces.com/problemset/problem/1380/C) | `Codeforces` | `1400` | `createTheTeams.js` | Key algorithmic application from Day 2026-11-04. |
| [Double Matrix](https://codeforces.com/problemset/problem/1162/B) | `Codeforces` | `1400` | `doubleMatrix.js` | Key algorithmic application from Day 2026-11-04. |
| [Painting Pebbles](https://codeforces.com/problemset/problem/509/B) | `Codeforces` | `1300` | `paintingPebbles.js` | Key algorithmic application from Day 2026-11-05. |
| [Equal Multisets (Easy Version)](https://codeforces.com/problemset/problem/2211/C1) | `Codeforces` | `1300` | `equalMultisetsEasyVersion.js` | Key algorithmic application from Day 2026-11-05. |
| [Vlad and Division](https://codeforces.com/problemset/problem/1926/D) | `Codeforces` | `1300` | `vladAndDivision.js` | Key algorithmic application from Day 2026-11-05. |
| [Zhily and Bracket Swapping](https://codeforces.com/problemset/problem/2223/A) | `Codeforces` | `1300` | `zhilyAndBracketSwapping.js` | Key algorithmic application from Day 2026-11-05. |
| [Coloring Game](https://codeforces.com/problemset/problem/2112/C) | `Codeforces` | `1300` | `coloringGame.js` | Key algorithmic application from Day 2026-11-05. |
| [Lucky Tickets](https://codeforces.com/problemset/problem/43/C) | `Codeforces` | `1300` | `luckyTickets.js` | Key algorithmic application from Day 2026-11-05. |
| [Maximal AND](https://codeforces.com/problemset/problem/1669/H) | `Codeforces` | `1300` | `maximalAND.js` | Key algorithmic application from Day 2026-11-05. |
| [Ice and Fire](https://codeforces.com/problemset/problem/1774/C) | `Codeforces` | `1300` | `iceAndFire.js` | Key algorithmic application from Day 2026-11-05. |
| [Company Income Growth](https://codeforces.com/problemset/problem/39/B) | `Codeforces` | `1300` | `companyIncomeGrowth.js` | Key algorithmic application from Day 2026-11-05. |
| [Array Elimination](https://codeforces.com/problemset/problem/1601/A) | `Codeforces` | `1300` | `arrayElimination.js` | Key algorithmic application from Day 2026-11-05. |
| [Arranging The Sheep](https://codeforces.com/problemset/problem/1520/E) | `Codeforces` | `1400` | `arrangingTheSheep.js` | Key algorithmic application from Day 2026-11-05. |
| [Schedule Management](https://codeforces.com/problemset/problem/1701/C) | `Codeforces` | `1400` | `scheduleManagement.js` | Key algorithmic application from Day 2026-11-05. |
| [Exams](https://codeforces.com/problemset/problem/479/C) | `Codeforces` | `1400` | `exams.js` | Key algorithmic application from Day 2026-11-05. |
| [Applejack and Storages](https://codeforces.com/problemset/problem/1393/B) | `Codeforces` | `1400` | `applejackAndStorages.js` | Key algorithmic application from Day 2026-11-05. |
| [Matching Arrays](https://codeforces.com/problemset/problem/1896/C) | `Codeforces` | `1400` | `matchingArrays.js` | Key algorithmic application from Day 2026-11-06. |
| [Game with Marbles (Hard Version)](https://codeforces.com/problemset/problem/1914/E2) | `Codeforces` | `1400` | `gameWithMarblesHardVersion.js` | Key algorithmic application from Day 2026-11-06. |
| [Element Extermination](https://codeforces.com/problemset/problem/1375/C) | `Codeforces` | `1400` | `elementExtermination.js` | Key algorithmic application from Day 2026-11-06. |
| [Theofanis' Nightmare](https://codeforces.com/problemset/problem/1903/C) | `Codeforces` | `1400` | `theofanisNightmare.js` | Key algorithmic application from Day 2026-11-06. |
| [Views Matter](https://codeforces.com/problemset/problem/1061/B) | `Codeforces` | `1400` | `viewsMatter.js` | Key algorithmic application from Day 2026-11-06. |
| [Accidental Victory](https://codeforces.com/problemset/problem/1490/E) | `Codeforces` | `1400` | `accidentalVictory.js` | Key algorithmic application from Day 2026-11-06. |
| [Phoenix and Towers](https://codeforces.com/problemset/problem/1515/C) | `Codeforces` | `1400` | `phoenixAndTowers.js` | Key algorithmic application from Day 2026-11-06. |
| [Jeopardy!](https://codeforces.com/problemset/problem/413/C) | `Codeforces` | `1400` | `jeopardy.js` | Key algorithmic application from Day 2026-11-06. |
| [Adding Powers](https://codeforces.com/problemset/problem/1312/C) | `Codeforces` | `1400` | `addingPowers.js` | Key algorithmic application from Day 2026-11-06. |
| [Bracket Coloring](https://codeforces.com/problemset/problem/1837/D) | `Codeforces` | `1400` | `bracketColoring.js` | Key algorithmic application from Day 2026-11-06. |
| [Sakurako's Field Trip](https://codeforces.com/problemset/problem/2033/C) | `Codeforces` | `1400` | `sakurakoSFieldTrip.js` | Key algorithmic application from Day 2026-11-06. |
| [Minimum number of steps](https://codeforces.com/problemset/problem/804/B) | `Codeforces` | `1400` | `minimumNumberOfSteps.js` | Key algorithmic application from Day 2026-11-06. |
| [Add to Neighbour and Remove](https://codeforces.com/problemset/problem/1462/D) | `Codeforces` | `1400` | `addToNeighbourAndRemove.js` | Key algorithmic application from Day 2026-11-06. |
| [Two Substrings](https://codeforces.com/problemset/problem/550/A) | `Codeforces` | `1500` | `twoSubstrings.js` | Key algorithmic application from Day 2026-11-06. |
| [Treasure](https://codeforces.com/problemset/problem/494/A) | `Codeforces` | `1500` | `treasure.js` | Key algorithmic application from Day 2026-11-06. |
| [The Trail](https://codeforces.com/problemset/problem/2055/C) | `Codeforces` | `1400` | `theTrail.js` | Key algorithmic application from Day 2026-11-06. |
| [Space Formula](https://codeforces.com/problemset/problem/1046/C) | `Codeforces` | `1400` | `spaceFormula.js` | Key algorithmic application from Day 2026-11-06. |
| [Banknotes](https://codeforces.com/problemset/problem/1606/C) | `Codeforces` | `1400` | `banknotes.js` | Key algorithmic application from Day 2026-11-06. |
| [Bricks and Bags](https://codeforces.com/problemset/problem/1740/C) | `Codeforces` | `1400` | `bricksAndBags.js` | Key algorithmic application from Day 2026-11-06. |
| [Almost All Multiples](https://codeforces.com/problemset/problem/1758/C) | `Codeforces` | `1400` | `almostAllMultiples.js` | Key algorithmic application from Day 2026-11-06. |
| [Robert Hood and Mrs Hood](https://codeforces.com/problemset/problem/2014/D) | `Codeforces` | `1400` | `robertHoodAndMrsHood.js` | Key algorithmic application from Day 2026-11-06. |
| [More Cowbell](https://codeforces.com/problemset/problem/604/B) | `Codeforces` | `1400` | `moreCowbell.js` | Key algorithmic application from Day 2026-11-06. |
| [Arena of Greed](https://codeforces.com/problemset/problem/1425/A) | `Codeforces` | `1400` | `arenaOfGreed.js` | Key algorithmic application from Day 2026-11-06. |
| [Increase Subarray Sums](https://codeforces.com/problemset/problem/1644/C) | `Codeforces` | `1400` | `increaseSubarraySums.js` | Key algorithmic application from Day 2026-11-06. |
| [Meximum Array](https://codeforces.com/problemset/problem/1628/A) | `Codeforces` | `1400` | `meximumArray.js` | Key algorithmic application from Day 2026-11-06. |
| [Wonderful Coloring - 2](https://codeforces.com/problemset/problem/1551/B2) | `Codeforces` | `1400` | `wonderfulColoring2.js` | Key algorithmic application from Day 2026-11-06. |
| [LIS or Reverse LIS?](https://codeforces.com/problemset/problem/1682/C) | `Codeforces` | `1400` | `lISOrReverseLIS.js` | Key algorithmic application from Day 2026-11-06. |
| [LuoTianyi and the Show](https://codeforces.com/problemset/problem/1824/A) | `Codeforces` | `1400` | `luoTianyiAndTheShow.js` | Key algorithmic application from Day 2026-11-06. |
| [Equalize Them All](https://codeforces.com/problemset/problem/1144/D) | `Codeforces` | `1400` | `equalizeThemAll.js` | Key algorithmic application from Day 2026-11-06. |
| [Fishingprince Plays With Array](https://codeforces.com/problemset/problem/1696/C) | `Codeforces` | `1400` | `fishingprincePlaysWithArray.js` | Key algorithmic application from Day 2026-11-06. |
| [Unforgivable Curse (hard version)](https://codeforces.com/problemset/problem/1800/E2) | `Codeforces` | `1500` | `unforgivableCurseHardVersion.js` | Key algorithmic application from Day 2026-11-06. |
| [Cut 'em all!](https://codeforces.com/problemset/problem/982/C) | `Codeforces` | `1500` | `cutEmAll.js` | Key algorithmic application from Day 2026-11-06. |
| [Mortal Kombat Tower](https://codeforces.com/problemset/problem/1418/C) | `Codeforces` | `1500` | `mortalKombatTower.js` | Key algorithmic application from Day 2026-11-06. |
| [Two Buttons](https://codeforces.com/problemset/problem/520/B) | `Codeforces` | `1400` | `twoButtons.js` | Key algorithmic application from Day 2026-11-07. |
| [Dances (Easy version)](https://codeforces.com/problemset/problem/1883/G1) | `Codeforces` | `1400` | `dancesEasyVersion.js` | Key algorithmic application from Day 2026-11-07. |
| [Petya and Inequiations](https://codeforces.com/problemset/problem/111/A) | `Codeforces` | `1400` | `petyaAndInequiations.js` | Key algorithmic application from Day 2026-11-07. |
| [Vanya and Exams](https://codeforces.com/problemset/problem/492/C) | `Codeforces` | `1400` | `vanyaAndExams.js` | Key algorithmic application from Day 2026-11-07. |
| [XOR-distance](https://codeforces.com/problemset/problem/1918/C) | `Codeforces` | `1400` | `xORDistance.js` | Key algorithmic application from Day 2026-11-07. |
| [Anna and the Valentine's Day Gift](https://codeforces.com/problemset/problem/1931/E) | `Codeforces` | `1400` | `annaAndTheValentineSDayGift.js` | Key algorithmic application from Day 2026-11-07. |
| [Great Graphs](https://codeforces.com/problemset/problem/1540/A) | `Codeforces` | `1400` | `greatGraphs.js` | Key algorithmic application from Day 2026-11-07. |
| [Everything Nim](https://codeforces.com/problemset/problem/1965/A) | `Codeforces` | `1400` | `everythingNim.js` | Key algorithmic application from Day 2026-11-07. |
| [Ticket Hoarding](https://codeforces.com/problemset/problem/1951/C) | `Codeforces` | `1400` | `ticketHoarding.js` | Key algorithmic application from Day 2026-11-07. |
| [Swap Adjacent Elements](https://codeforces.com/problemset/problem/920/C) | `Codeforces` | `1400` | `swapAdjacentElements.js` | Key algorithmic application from Day 2026-11-07. |
| [Productive Meeting](https://codeforces.com/problemset/problem/1579/D) | `Codeforces` | `1400` | `productiveMeeting.js` | Key algorithmic application from Day 2026-11-07. |
| [Search in Parallel](https://codeforces.com/problemset/problem/1814/C) | `Codeforces` | `1500` | `searchInParallel.js` | Key algorithmic application from Day 2026-11-07. |
| [Minimum Ties](https://codeforces.com/problemset/problem/1487/C) | `Codeforces` | `1500` | `minimumTies.js` | Key algorithmic application from Day 2026-11-07. |
| [Suit and Tie](https://codeforces.com/problemset/problem/995/B) | `Codeforces` | `1400` | `suitAndTie.js` | Key algorithmic application from Day 2026-11-08. |
| [Guess a number!](https://codeforces.com/problemset/problem/416/A) | `Codeforces` | `1400` | `guessANumber.js` | Key algorithmic application from Day 2026-11-08. |
| [Flipper](https://codeforces.com/problemset/problem/1833/D) | `Codeforces` | `1400` | `flipper.js` | Key algorithmic application from Day 2026-11-08. |
| [TCMCF+++](https://codeforces.com/problemset/problem/45/I) | `Codeforces` | `1400` | `tCMCFPlusPlusPlus.js` | Key algorithmic application from Day 2026-11-08. |
| [USB vs. PS/2](https://codeforces.com/problemset/problem/762/B) | `Codeforces` | `1400` | `uSBVsPS2.js` | Key algorithmic application from Day 2026-11-08. |
| [Guilty --- to the kitchen!](https://codeforces.com/problemset/problem/42/A) | `Codeforces` | `1400` | `guiltyToTheKitchen.js` | Key algorithmic application from Day 2026-11-08. |
| [Set Construction](https://codeforces.com/problemset/problem/1761/C) | `Codeforces` | `1400` | `setConstruction.js` | Key algorithmic application from Day 2026-11-08. |
| [Anatoly and Cockroaches](https://codeforces.com/problemset/problem/719/B) | `Codeforces` | `1400` | `anatolyAndCockroaches.js` | Key algorithmic application from Day 2026-11-08. |
| [Okabe and Boxes](https://codeforces.com/problemset/problem/821/C) | `Codeforces` | `1500` | `okabeAndBoxes.js` | Key algorithmic application from Day 2026-11-08. |
| [Nastya and Strange Generator](https://codeforces.com/problemset/problem/1340/A) | `Codeforces` | `1500` | `nastyaAndStrangeGenerator.js` | Key algorithmic application from Day 2026-11-08. |
| [Backspace](https://codeforces.com/problemset/problem/1553/D) | `Codeforces` | `1500` | `backspace.js` | Key algorithmic application from Day 2026-11-08. |
| [Design Tutorial: Make It Nondeterministic](https://codeforces.com/problemset/problem/472/C) | `Codeforces` | `1400` | `designTutorialMakeItNondeterministic.js` | Key algorithmic application from Day 2026-11-09. |
| [Tanya and Postcard](https://codeforces.com/problemset/problem/518/B) | `Codeforces` | `1400` | `tanyaAndPostcard.js` | Key algorithmic application from Day 2026-11-09. |
| [Ingenuity-2](https://codeforces.com/problemset/problem/1974/D) | `Codeforces` | `1400` | `ingenuity2.js` | Key algorithmic application from Day 2026-11-09. |
| [Om Nom and Dark Park](https://codeforces.com/problemset/problem/526/B) | `Codeforces` | `1400` | `omNomAndDarkPark.js` | Key algorithmic application from Day 2026-11-09. |
| [DIY](https://codeforces.com/problemset/problem/2038/C) | `Codeforces` | `1400` | `dIY.js` | Key algorithmic application from Day 2026-11-09. |
| [Qpwoeirut And The City](https://codeforces.com/problemset/problem/1706/C) | `Codeforces` | `1400` | `qpwoeirutAndTheCity.js` | Key algorithmic application from Day 2026-11-09. |
| [The Delivery Dilemma](https://codeforces.com/problemset/problem/1443/C) | `Codeforces` | `1400` | `theDeliveryDilemma.js` | Key algorithmic application from Day 2026-11-09. |
| [Chess Cheater](https://codeforces.com/problemset/problem/1427/B) | `Codeforces` | `1400` | `chessCheater.js` | Key algorithmic application from Day 2026-11-09. |
| [String Equality](https://codeforces.com/problemset/problem/1451/C) | `Codeforces` | `1400` | `stringEquality.js` | Key algorithmic application from Day 2026-11-09. |
| [Xenia and Spies](https://codeforces.com/problemset/problem/342/B) | `Codeforces` | `1500` | `xeniaAndSpies.js` | Key algorithmic application from Day 2026-11-09. |
| [Even-Odd XOR](https://codeforces.com/problemset/problem/1722/G) | `Codeforces` | `1500` | `evenOddXOR.js` | Key algorithmic application from Day 2026-11-09. |
| [Graph Composition](https://codeforces.com/problemset/problem/2060/E) | `Codeforces` | `1500` | `graphComposition.js` | Key algorithmic application from Day 2026-11-09. |
| [Regular Bracket Sequence](https://codeforces.com/problemset/problem/26/B) | `Codeforces` | `1400` | `regularBracketSequence.js` | Key algorithmic application from Day 2026-11-10. |
| [Phoenix and Beauty](https://codeforces.com/problemset/problem/1348/B) | `Codeforces` | `1400` | `phoenixAndBeauty.js` | Key algorithmic application from Day 2026-11-10. |
| [Fox and Box Accumulation](https://codeforces.com/problemset/problem/388/A) | `Codeforces` | `1400` | `foxAndBoxAccumulation.js` | Key algorithmic application from Day 2026-11-10. |
| [Drazil and Factorial](https://codeforces.com/problemset/problem/515/C) | `Codeforces` | `1400` | `drazilAndFactorial.js` | Key algorithmic application from Day 2026-11-10. |
| [Web of Lies](https://codeforces.com/problemset/problem/1548/A) | `Codeforces` | `1400` | `webOfLies.js` | Key algorithmic application from Day 2026-11-10. |
| [Fillomino 2](https://codeforces.com/problemset/problem/1517/C) | `Codeforces` | `1400` | `fillomino2.js` | Key algorithmic application from Day 2026-11-10. |
| [Easy Assembly](https://codeforces.com/problemset/problem/1773/E) | `Codeforces` | `1400` | `easyAssembly.js` | Key algorithmic application from Day 2026-11-10. |
| [Permutation Counting](https://codeforces.com/problemset/problem/1967/A) | `Codeforces` | `1400` | `permutationCounting.js` | Key algorithmic application from Day 2026-11-10. |
| [Breach of Faith](https://codeforces.com/problemset/problem/2077/A) | `Codeforces` | `1500` | `breachOfFaith.js` | Key algorithmic application from Day 2026-11-10. |
| [Workout plan](https://codeforces.com/problemset/problem/1218/F) | `Codeforces` | `1500` | `workoutPlan.js` | Key algorithmic application from Day 2026-11-10. |
| [Ticks](https://codeforces.com/problemset/problem/1579/C) | `Codeforces` | `1500` | `ticks.js` | Key algorithmic application from Day 2026-11-10. |
| [Given Length and Sum of Digits...](https://codeforces.com/problemset/problem/489/C) | `Codeforces` | `1400` | `givenLengthAndSumOfDigits.js` | Key algorithmic application from Day 2026-11-11. |
| [Tea Party](https://codeforces.com/problemset/problem/808/C) | `Codeforces` | `1400` | `teaParty.js` | Key algorithmic application from Day 2026-11-11. |
| [Berland Regional](https://codeforces.com/problemset/problem/1519/C) | `Codeforces` | `1400` | `berlandRegional.js` | Key algorithmic application from Day 2026-11-11. |
| [Johnny and Another Rating Drop](https://codeforces.com/problemset/problem/1362/C) | `Codeforces` | `1400` | `johnnyAndAnotherRatingDrop.js` | Key algorithmic application from Day 2026-11-11. |
| [Valera and Fruits](https://codeforces.com/problemset/problem/441/B) | `Codeforces` | `1400` | `valeraAndFruits.js` | Key algorithmic application from Day 2026-11-11. |
| [Powers Of Two](https://codeforces.com/problemset/problem/1095/C) | `Codeforces` | `1400` | `powersOfTwo.js` | Key algorithmic application from Day 2026-11-11. |
| [Wooden Toy Festival](https://codeforces.com/problemset/problem/1840/D) | `Codeforces` | `1400` | `woodenToyFestival.js` | Key algorithmic application from Day 2026-11-11. |
| [Woodcutters](https://codeforces.com/problemset/problem/545/C) | `Codeforces` | `1500` | `woodcutters.js` | Key algorithmic application from Day 2026-11-11. |
| [Misha and Forest](https://codeforces.com/problemset/problem/501/C) | `Codeforces` | `1500` | `mishaAndForest.js` | Key algorithmic application from Day 2026-11-11. |
| [Binary String Minimizing](https://codeforces.com/problemset/problem/1256/D) | `Codeforces` | `1500` | `binaryStringMinimizing.js` | Key algorithmic application from Day 2026-11-11. |
| [Make Nonzero Sum (hard version)](https://codeforces.com/problemset/problem/1753/A2) | `Codeforces` | `1500` | `makeNonzeroSumHardVersion.js` | Key algorithmic application from Day 2026-11-11. |
| [Little Elephant and Sorting](https://codeforces.com/problemset/problem/205/B) | `Codeforces` | `1400` | `littleElephantAndSorting.js` | Key algorithmic application from Day 2026-11-12. |
| [Iva & Pav](https://codeforces.com/problemset/problem/1878/E) | `Codeforces` | `1400` | `ivaPav.js` | Key algorithmic application from Day 2026-11-12. |
| [Mishap in Club](https://codeforces.com/problemset/problem/245/E) | `Codeforces` | `1400` | `mishapInClub.js` | Key algorithmic application from Day 2026-11-12. |
| [Zero-One (Easy Version)](https://codeforces.com/problemset/problem/1733/D1) | `Codeforces` | `1400` | `zeroOneEasyVersion.js` | Key algorithmic application from Day 2026-11-12. |
| [Epic Transformation](https://codeforces.com/problemset/problem/1506/D) | `Codeforces` | `1400` | `epicTransformation.js` | Key algorithmic application from Day 2026-11-12. |
| [Maximum Median](https://codeforces.com/problemset/problem/1201/C) | `Codeforces` | `1400` | `maximumMedian.js` | Key algorithmic application from Day 2026-11-12. |
| [Unforgivable Curse (easy version)](https://codeforces.com/problemset/problem/1800/E1) | `Codeforces` | `1400` | `unforgivableCurseEasyVersion.js` | Key algorithmic application from Day 2026-11-12. |
| [File List](https://codeforces.com/problemset/problem/174/B) | `Codeforces` | `1400` | `fileList.js` | Key algorithmic application from Day 2026-11-12. |
| [Banana](https://codeforces.com/problemset/problem/335/A) | `Codeforces` | `1400` | `banana.js` | Key algorithmic application from Day 2026-11-12. |
| [Vampiric Powers, anyone?](https://codeforces.com/problemset/problem/1847/C) | `Codeforces` | `1400` | `vampiricPowersAnyone.js` | Key algorithmic application from Day 2026-11-12. |
| [Draw!](https://codeforces.com/problemset/problem/1131/B) | `Codeforces` | `1400` | `draw.js` | Key algorithmic application from Day 2026-11-12. |
| [Two-Colored Dominoes](https://codeforces.com/problemset/problem/1863/D) | `Codeforces` | `1400` | `twoColoredDominoes.js` | Key algorithmic application from Day 2026-11-12. |
| [Sum of Substrings](https://codeforces.com/problemset/problem/1691/C) | `Codeforces` | `1400` | `sumOfSubstrings.js` | Key algorithmic application from Day 2026-11-12. |
| [Gas Pipeline](https://codeforces.com/problemset/problem/1207/C) | `Codeforces` | `1500` | `gasPipeline.js` | Key algorithmic application from Day 2026-11-12. |
| [Two Semiknights Meet](https://codeforces.com/problemset/problem/362/A) | `Codeforces` | `1500` | `twoSemiknightsMeet.js` | Key algorithmic application from Day 2026-11-12. |
| [Price Maximization](https://codeforces.com/problemset/problem/1690/E) | `Codeforces` | `1500` | `priceMaximization.js` | Key algorithmic application from Day 2026-11-12. |
| [Lawnmower](https://codeforces.com/problemset/problem/115/B) | `Codeforces` | `1500` | `lawnmower.js` | Key algorithmic application from Day 2026-11-12. |
| [Killjoy](https://codeforces.com/problemset/problem/1419/C) | `Codeforces` | `1500` | `killjoy.js` | Key algorithmic application from Day 2026-11-13. |
| [The Child and Set](https://codeforces.com/problemset/problem/437/B) | `Codeforces` | `1500` | `theChildAndSet.js` | Key algorithmic application from Day 2026-11-13. |
| [Bishwock](https://codeforces.com/problemset/problem/991/D) | `Codeforces` | `1500` | `bishwock.js` | Key algorithmic application from Day 2026-11-13. |
| [Pull Your Luck](https://codeforces.com/problemset/problem/1804/C) | `Codeforces` | `1500` | `pullYourLuck.js` | Key algorithmic application from Day 2026-11-13. |
| [Ramesses and Corner Inversion](https://codeforces.com/problemset/problem/1119/C) | `Codeforces` | `1500` | `ramessesAndCornerInversion.js` | Key algorithmic application from Day 2026-11-13. |
| [Mad MAD Sum](https://codeforces.com/problemset/problem/1990/C) | `Codeforces` | `1500` | `madMADSum.js` | Key algorithmic application from Day 2026-11-13. |
| [Alternating String](https://codeforces.com/problemset/problem/2008/E) | `Codeforces` | `1500` | `alternatingString.js` | Key algorithmic application from Day 2026-11-13. |
| [Ordered Permutations](https://codeforces.com/problemset/problem/2040/C) | `Codeforces` | `1600` | `orderedPermutations.js` | Key algorithmic application from Day 2026-11-13. |
| [Maximum Sum on Even Positions](https://codeforces.com/problemset/problem/1373/D) | `Codeforces` | `1600` | `maximumSumOnEvenPositions.js` | Key algorithmic application from Day 2026-11-13. |
| [New Year Book Reading](https://codeforces.com/problemset/problem/500/C) | `Codeforces` | `1600` | `newYearBookReading.js` | Key algorithmic application from Day 2026-11-13. |
| [Coins and Queries](https://codeforces.com/problemset/problem/1003/D) | `Codeforces` | `1600` | `coinsAndQueries.js` | Key algorithmic application from Day 2026-11-13. |
| [Zero-Sum Prefixes](https://codeforces.com/problemset/problem/1748/C) | `Codeforces` | `1600` | `zeroSumPrefixes.js` | Key algorithmic application from Day 2026-11-13. |
| [Minimize the error](https://codeforces.com/problemset/problem/960/B) | `Codeforces` | `1500` | `minimizeTheError.js` | Key algorithmic application from Day 2026-11-14. |
| [Vasya and Multisets](https://codeforces.com/problemset/problem/1051/C) | `Codeforces` | `1500` | `vasyaAndMultisets.js` | Key algorithmic application from Day 2026-11-14. |
| [The Walkway](https://codeforces.com/problemset/problem/1858/B) | `Codeforces` | `1500` | `theWalkway.js` | Key algorithmic application from Day 2026-11-14. |
| [Playoff](https://codeforces.com/problemset/problem/1767/D) | `Codeforces` | `1500` | `playoff.js` | Key algorithmic application from Day 2026-11-14. |
| [Walking Robot](https://codeforces.com/problemset/problem/1154/D) | `Codeforces` | `1500` | `walkingRobot.js` | Key algorithmic application from Day 2026-11-14. |
| [Running for Gold](https://codeforces.com/problemset/problem/1552/B) | `Codeforces` | `1500` | `runningForGold.js` | Key algorithmic application from Day 2026-11-14. |
| [Anu Has a Function](https://codeforces.com/problemset/problem/1299/A) | `Codeforces` | `1500` | `anuHasAFunction.js` | Key algorithmic application from Day 2026-11-14. |
| [Vasya and Robot](https://codeforces.com/problemset/problem/354/A) | `Codeforces` | `1500` | `vasyaAndRobot.js` | Key algorithmic application from Day 2026-11-14. |
| [Milena and Admirer](https://codeforces.com/problemset/problem/1898/B) | `Codeforces` | `1500` | `milenaAndAdmirer.js` | Key algorithmic application from Day 2026-11-14. |
| [Andryusha and Colored Balloons](https://codeforces.com/problemset/problem/780/C) | `Codeforces` | `1600` | `andryushaAndColoredBalloons.js` | Key algorithmic application from Day 2026-11-14. |
| [Luba And The Ticket](https://codeforces.com/problemset/problem/845/B) | `Codeforces` | `1600` | `lubaAndTheTicket.js` | Key algorithmic application from Day 2026-11-14. |
| [Palindromic Paths](https://codeforces.com/problemset/problem/1366/C) | `Codeforces` | `1500` | `palindromicPaths.js` | Key algorithmic application from Day 2026-11-14. |
| [Smaller](https://codeforces.com/problemset/problem/1742/F) | `Codeforces` | `1500` | `smaller.js` | Key algorithmic application from Day 2026-11-14. |
| [Split a Number](https://codeforces.com/problemset/problem/1181/B) | `Codeforces` | `1500` | `splitANumber.js` | Key algorithmic application from Day 2026-11-14. |
| [Equalize the Array](https://codeforces.com/problemset/problem/1490/F) | `Codeforces` | `1500` | `equalizeTheArray.js` | Key algorithmic application from Day 2026-11-14. |
| [Codeforces Subsequences](https://codeforces.com/problemset/problem/1368/B) | `Codeforces` | `1500` | `codeforcesSubsequences.js` | Key algorithmic application from Day 2026-11-14. |
| [Beautiful Regional Contest](https://codeforces.com/problemset/problem/1264/A) | `Codeforces` | `1500` | `beautifulRegionalContest.js` | Key algorithmic application from Day 2026-11-14. |
| [Multiples of Length](https://codeforces.com/problemset/problem/1396/A) | `Codeforces` | `1600` | `multiplesOfLength.js` | Key algorithmic application from Day 2026-11-14. |
| [Parsa's Humongous Tree](https://codeforces.com/problemset/problem/1528/A) | `Codeforces` | `1600` | `parsaSHumongousTree.js` | Key algorithmic application from Day 2026-11-14. |
| [Color Stripe](https://codeforces.com/problemset/problem/219/C) | `Codeforces` | `1600` | `colorStripe.js` | Key algorithmic application from Day 2026-11-14. |
| [Zero Array](https://codeforces.com/problemset/problem/1201/B) | `Codeforces` | `1500` | `zeroArray.js` | Key algorithmic application from Day 2026-11-15. |
| [Nick and Array](https://codeforces.com/problemset/problem/1180/B) | `Codeforces` | `1500` | `nickAndArray.js` | Key algorithmic application from Day 2026-11-15. |
| [Motarack's Birthday](https://codeforces.com/problemset/problem/1301/B) | `Codeforces` | `1500` | `motarackSBirthday.js` | Key algorithmic application from Day 2026-11-15. |
| [Planning](https://codeforces.com/problemset/problem/853/A) | `Codeforces` | `1500` | `planning.js` | Key algorithmic application from Day 2026-11-15. |
| [Potions (Easy Version)](https://codeforces.com/problemset/problem/1526/C1) | `Codeforces` | `1500` | `potionsEasyVersion.js` | Key algorithmic application from Day 2026-11-15. |
| [Frodo and pillows](https://codeforces.com/problemset/problem/760/B) | `Codeforces` | `1500` | `frodoAndPillows.js` | Key algorithmic application from Day 2026-11-15. |
| [Skyscrapers (easy version)](https://codeforces.com/problemset/problem/1313/C1) | `Codeforces` | `1500` | `skyscrapersEasyVersion.js` | Key algorithmic application from Day 2026-11-15. |
| [Even Number Addicts](https://codeforces.com/problemset/problem/1738/C) | `Codeforces` | `1500` | `evenNumberAddicts.js` | Key algorithmic application from Day 2026-11-15. |
| [Green and Black Tea](https://codeforces.com/problemset/problem/746/D) | `Codeforces` | `1500` | `greenAndBlackTea.js` | Key algorithmic application from Day 2026-11-15. |
| [Sorting Railway Cars](https://codeforces.com/problemset/problem/605/A) | `Codeforces` | `1600` | `sortingRailwayCars.js` | Key algorithmic application from Day 2026-11-15. |
| [Nene's Magical Matrix](https://codeforces.com/problemset/problem/1956/C) | `Codeforces` | `1600` | `neneSMagicalMatrix.js` | Key algorithmic application from Day 2026-11-15. |
| [Vasya and Arrays](https://codeforces.com/problemset/problem/1036/D) | `Codeforces` | `1600` | `vasyaAndArrays.js` | Key algorithmic application from Day 2026-11-15. |
| [Insert a Progression](https://codeforces.com/problemset/problem/1671/D) | `Codeforces` | `1600` | `insertAProgression.js` | Key algorithmic application from Day 2026-11-15. |
| [Eat the Chip](https://codeforces.com/problemset/problem/1921/E) | `Codeforces` | `1600` | `eatTheChip.js` | Key algorithmic application from Day 2026-11-15. |
| [Pearls in a Row](https://codeforces.com/problemset/problem/620/C) | `Codeforces` | `1500` | `pearlsInARow.js` | Key algorithmic application from Day 2026-11-15. |
| [Bear and Different Names](https://codeforces.com/problemset/problem/771/B) | `Codeforces` | `1500` | `bearAndDifferentNames.js` | Key algorithmic application from Day 2026-11-15. |
| [Sums on Segments](https://codeforces.com/problemset/problem/2043/C) | `Codeforces` | `1600` | `sumsOnSegments.js` | Key algorithmic application from Day 2026-11-15. |
| [Restaurant](https://codeforces.com/problemset/problem/597/B) | `Codeforces` | `1600` | `restaurant.js` | Key algorithmic application from Day 2026-11-15. |
| [Array Walk](https://codeforces.com/problemset/problem/1389/B) | `Codeforces` | `1600` | `arrayWalk.js` | Key algorithmic application from Day 2026-11-15. |
| [Sequence and Swaps](https://codeforces.com/problemset/problem/1455/D) | `Codeforces` | `1600` | `sequenceAndSwaps.js` | Key algorithmic application from Day 2026-11-15. |
| [Powered Addition](https://codeforces.com/problemset/problem/1338/A) | `Codeforces` | `1500` | `poweredAddition.js` | Key algorithmic application from Day 2026-11-16. |
| [Inna and Nine](https://codeforces.com/problemset/problem/374/B) | `Codeforces` | `1500` | `innaAndNine.js` | Key algorithmic application from Day 2026-11-16. |
| [Interesting Story](https://codeforces.com/problemset/problem/1551/C) | `Codeforces` | `1500` | `interestingStory.js` | Key algorithmic application from Day 2026-11-16. |
| [Replace With the Previous, Minimize](https://codeforces.com/problemset/problem/1675/E) | `Codeforces` | `1500` | `replaceWithThePreviousMinimize.js` | Key algorithmic application from Day 2026-11-16. |
| [Boxers](https://codeforces.com/problemset/problem/1203/E) | `Codeforces` | `1500` | `boxers.js` | Key algorithmic application from Day 2026-11-16. |
| [Newspaper Headline](https://codeforces.com/problemset/problem/91/A) | `Codeforces` | `1500` | `newspaperHeadline.js` | Key algorithmic application from Day 2026-11-16. |
| [Integers Shop](https://codeforces.com/problemset/problem/1621/B) | `Codeforces` | `1500` | `integersShop.js` | Key algorithmic application from Day 2026-11-16. |
| [Good Numbers (hard version)](https://codeforces.com/problemset/problem/1249/C2) | `Codeforces` | `1500` | `goodNumbersHardVersion.js` | Key algorithmic application from Day 2026-11-16. |
| [Multitasking](https://codeforces.com/problemset/problem/384/B) | `Codeforces` | `1500` | `multitasking.js` | Key algorithmic application from Day 2026-11-16. |
| [Sum on Subarrays](https://codeforces.com/problemset/problem/1809/C) | `Codeforces` | `1500` | `sumOnSubarrays.js` | Key algorithmic application from Day 2026-11-16. |
| [In Love](https://codeforces.com/problemset/problem/1883/D) | `Codeforces` | `1500` | `inLove.js` | Key algorithmic application from Day 2026-11-16. |
| [K-Complete Word](https://codeforces.com/problemset/problem/1332/C) | `Codeforces` | `1500` | `kCompleteWord.js` | Key algorithmic application from Day 2026-11-16. |
| [Three-level Laser](https://codeforces.com/problemset/problem/924/B) | `Codeforces` | `1600` | `threeLevelLaser.js` | Key algorithmic application from Day 2026-11-16. |
| [Basic Diplomacy](https://codeforces.com/problemset/problem/1482/C) | `Codeforces` | `1600` | `basicDiplomacy.js` | Key algorithmic application from Day 2026-11-16. |
| [The Party and Sweets](https://codeforces.com/problemset/problem/1158/A) | `Codeforces` | `1500` | `thePartyAndSweets.js` | Key algorithmic application from Day 2026-11-17. |
| [Division into Teams](https://codeforces.com/problemset/problem/149/C) | `Codeforces` | `1500` | `divisionIntoTeams.js` | Key algorithmic application from Day 2026-11-17. |
| [Number Reduction](https://codeforces.com/problemset/problem/1765/N) | `Codeforces` | `1500` | `numberReduction.js` | Key algorithmic application from Day 2026-11-17. |
| [ABBC or BACB](https://codeforces.com/problemset/problem/1873/G) | `Codeforces` | `1500` | `aBBCOrBACB.js` | Key algorithmic application from Day 2026-11-17. |
| [Convert to Ones](https://codeforces.com/problemset/problem/997/A) | `Codeforces` | `1500` | `convertToOnes.js` | Key algorithmic application from Day 2026-11-17. |
| [Torus Path](https://codeforces.com/problemset/problem/1765/K) | `Codeforces` | `1500` | `torusPath.js` | Key algorithmic application from Day 2026-11-17. |
| [Job Interview](https://codeforces.com/problemset/problem/1976/C) | `Codeforces` | `1600` | `jobInterview.js` | Key algorithmic application from Day 2026-11-17. |
| [K for the Price of One (Hard Version)](https://codeforces.com/problemset/problem/1282/B2) | `Codeforces` | `1600` | `kForThePriceOfOneHardVersion.js` | Key algorithmic application from Day 2026-11-17. |
| [Seating Arrangements (hard version) ](https://codeforces.com/problemset/problem/1566/D2) | `Codeforces` | `1600` | `seatingArrangementsHardVersion.js` | Key algorithmic application from Day 2026-11-17. |
| [Milking cows](https://codeforces.com/problemset/problem/383/A) | `Codeforces` | `1600` | `milkingCows.js` | Key algorithmic application from Day 2026-11-17. |
| [Lunar New Year and a Wander](https://codeforces.com/problemset/problem/1106/D) | `Codeforces` | `1500` | `lunarNewYearAndAWander.js` | Key algorithmic application from Day 2026-11-18. |
| [Little Girl and Maximum Sum](https://codeforces.com/problemset/problem/276/C) | `Codeforces` | `1500` | `littleGirlAndMaximumSum.js` | Key algorithmic application from Day 2026-11-18. |
| [Binary String To Subsequences](https://codeforces.com/problemset/problem/1399/D) | `Codeforces` | `1500` | `binaryStringToSubsequences.js` | Key algorithmic application from Day 2026-11-18. |
| [Line Empire](https://codeforces.com/problemset/problem/1659/C) | `Codeforces` | `1500` | `lineEmpire.js` | Key algorithmic application from Day 2026-11-18. |
| [Good Key, Bad Key](https://codeforces.com/problemset/problem/1703/G) | `Codeforces` | `1600` | `goodKeyBadKey.js` | Key algorithmic application from Day 2026-11-18. |
| [Fence Painting](https://codeforces.com/problemset/problem/1481/C) | `Codeforces` | `1600` | `fencePainting.js` | Key algorithmic application from Day 2026-11-18. |
| [Minimize The Integer](https://codeforces.com/problemset/problem/1251/C) | `Codeforces` | `1600` | `minimizeTheInteger.js` | Key algorithmic application from Day 2026-11-18. |
| [The Enchanted Forest](https://codeforces.com/problemset/problem/1687/A) | `Codeforces` | `1600` | `theEnchantedForest.js` | Key algorithmic application from Day 2026-11-18. |
| [Air Conditioner](https://codeforces.com/problemset/problem/1304/C) | `Codeforces` | `1500` | `airConditioner.js` | Key algorithmic application from Day 2026-11-19. |
| [Polycarp and Div 3](https://codeforces.com/problemset/problem/1005/D) | `Codeforces` | `1500` | `polycarpAndDiv3.js` | Key algorithmic application from Day 2026-11-19. |
| [MEX Cycle](https://codeforces.com/problemset/problem/2049/C) | `Codeforces` | `1500` | `mEXCycle.js` | Key algorithmic application from Day 2026-11-19. |
| [Sage's Birthday (hard version)](https://codeforces.com/problemset/problem/1419/D2) | `Codeforces` | `1500` | `sageSBirthdayHardVersion.js` | Key algorithmic application from Day 2026-11-19. |
| [24 Game](https://codeforces.com/problemset/problem/468/A) | `Codeforces` | `1500` | `p24Game.js` | Key algorithmic application from Day 2026-11-19. |
| [Phoenix and Socks](https://codeforces.com/problemset/problem/1515/D) | `Codeforces` | `1500` | `phoenixAndSocks.js` | Key algorithmic application from Day 2026-11-19. |
| [Maximum width](https://codeforces.com/problemset/problem/1492/C) | `Codeforces` | `1500` | `maximumWidth.js` | Key algorithmic application from Day 2026-11-19. |
| [Feed with Candy](https://codeforces.com/problemset/problem/436/A) | `Codeforces` | `1500` | `feedWithCandy.js` | Key algorithmic application from Day 2026-11-19. |
| [Bertown Subway](https://codeforces.com/problemset/problem/884/C) | `Codeforces` | `1500` | `bertownSubway.js` | Key algorithmic application from Day 2026-11-19. |
| [Limited Repainting](https://codeforces.com/problemset/problem/2070/C) | `Codeforces` | `1500` | `limitedRepainting.js` | Key algorithmic application from Day 2026-11-19. |
| [Yet Another Array Partitioning Task](https://codeforces.com/problemset/problem/1114/B) | `Codeforces` | `1500` | `yetAnotherArrayPartitioningTask.js` | Key algorithmic application from Day 2026-11-19. |
| [Beautiful Sequence](https://codeforces.com/problemset/problem/2069/C) | `Codeforces` | `1500` | `beautifulSequence.js` | Key algorithmic application from Day 2026-11-19. |
| [Divide The Students](https://codeforces.com/problemset/problem/1250/L) | `Codeforces` | `1500` | `divideTheStudents.js` | Key algorithmic application from Day 2026-11-19. |
| [Cram Time](https://codeforces.com/problemset/problem/1031/C) | `Codeforces` | `1600` | `cramTime.js` | Key algorithmic application from Day 2026-11-19. |
| [Quiz](https://codeforces.com/problemset/problem/337/C) | `Codeforces` | `1600` | `quiz.js` | Key algorithmic application from Day 2026-11-19. |
| [Shocking Arrangement](https://codeforces.com/problemset/problem/1798/D) | `Codeforces` | `1600` | `shockingArrangement.js` | Key algorithmic application from Day 2026-11-20. |
| [Strange Game On Matrix](https://codeforces.com/problemset/problem/873/C) | `Codeforces` | `1600` | `strangeGameOnMatrix.js` | Key algorithmic application from Day 2026-11-20. |
| [Min Cost String](https://codeforces.com/problemset/problem/1511/D) | `Codeforces` | `1600` | `minCostString.js` | Key algorithmic application from Day 2026-11-20. |
| [Erase and Extend (Easy Version)](https://codeforces.com/problemset/problem/1537/E1) | `Codeforces` | `1600` | `eraseAndExtendEasyVersion.js` | Key algorithmic application from Day 2026-11-20. |
| [Love Rescue](https://codeforces.com/problemset/problem/939/D) | `Codeforces` | `1600` | `loveRescue.js` | Key algorithmic application from Day 2026-11-20. |
| [Anton and Making Potions](https://codeforces.com/problemset/problem/734/C) | `Codeforces` | `1600` | `antonAndMakingPotions.js` | Key algorithmic application from Day 2026-11-20. |
| [New Year Permutation](https://codeforces.com/problemset/problem/500/B) | `Codeforces` | `1600` | `newYearPermutation.js` | Key algorithmic application from Day 2026-11-20. |
| [Best Price](https://codeforces.com/problemset/problem/2051/E) | `Codeforces` | `1600` | `bestPrice.js` | Key algorithmic application from Day 2026-11-20. |
| [Polycarp at the Radio](https://codeforces.com/problemset/problem/723/C) | `Codeforces` | `1600` | `polycarpAtTheRadio.js` | Key algorithmic application from Day 2026-11-21. |
| [Balanced Stone Heaps](https://codeforces.com/problemset/problem/1623/C) | `Codeforces` | `1600` | `balancedStoneHeaps.js` | Key algorithmic application from Day 2026-11-21. |
| [Azamon Web Services](https://codeforces.com/problemset/problem/1281/B) | `Codeforces` | `1600` | `azamonWebServices.js` | Key algorithmic application from Day 2026-11-21. |
| [Ehab and Prefix MEXs](https://codeforces.com/problemset/problem/1364/C) | `Codeforces` | `1600` | `ehabAndPrefixMEXs.js` | Key algorithmic application from Day 2026-11-21. |
| [Coffee Break](https://codeforces.com/problemset/problem/1041/C) | `Codeforces` | `1600` | `coffeeBreak.js` | Key algorithmic application from Day 2026-11-21. |
| [Magical Boxes](https://codeforces.com/problemset/problem/269/A) | `Codeforces` | `1600` | `magicalBoxes.js` | Key algorithmic application from Day 2026-11-21. |
| [New Year and Rating](https://codeforces.com/problemset/problem/750/C) | `Codeforces` | `1600` | `newYearAndRating.js` | Key algorithmic application from Day 2026-11-21. |
| [Hometask](https://codeforces.com/problemset/problem/154/A) | `Codeforces` | `1600` | `hometask.js` | Key algorithmic application from Day 2026-11-21. |
| [Heap Operations](https://codeforces.com/problemset/problem/681/C) | `Codeforces` | `1600` | `heapOperations.js` | Key algorithmic application from Day 2026-11-21. |
| [Multi-Subject Competition](https://codeforces.com/problemset/problem/1082/C) | `Codeforces` | `1600` | `multiSubjectCompetition.js` | Key algorithmic application from Day 2026-11-21. |
| [Potions (Hard Version)](https://codeforces.com/problemset/problem/1526/C2) | `Codeforces` | `1600` | `potionsHardVersion.js` | Key algorithmic application from Day 2026-11-22. |
| [Circle of Monsters](https://codeforces.com/problemset/problem/1334/C) | `Codeforces` | `1600` | `circleOfMonsters.js` | Key algorithmic application from Day 2026-11-22. |
| [Linova and Kingdom](https://codeforces.com/problemset/problem/1336/A) | `Codeforces` | `1600` | `linovaAndKingdom.js` | Key algorithmic application from Day 2026-11-22. |
| [Standard Free2play](https://codeforces.com/problemset/problem/1238/C) | `Codeforces` | `1600` | `standardFree2play.js` | Key algorithmic application from Day 2026-11-22. |
| [Serval and The Formula](https://codeforces.com/problemset/problem/2085/C) | `Codeforces` | `1600` | `servalAndTheFormula.js` | Key algorithmic application from Day 2026-11-22. |
| [Floor or Ceil](https://codeforces.com/problemset/problem/2082/B) | `Codeforces` | `1600` | `floorOrCeil.js` | Key algorithmic application from Day 2026-11-22. |
| [Block Towers](https://codeforces.com/problemset/problem/626/C) | `Codeforces` | `1600` | `blockTowers.js` | Key algorithmic application from Day 2026-11-22. |
| [Permutation of Rows and Columns](https://codeforces.com/problemset/problem/1980/E) | `Codeforces` | `1600` | `permutationOfRowsAndColumns.js` | Key algorithmic application from Day 2026-11-22. |
| [PriceFixed](https://codeforces.com/problemset/problem/1539/D) | `Codeforces` | `1600` | `priceFixed.js` | Key algorithmic application from Day 2026-11-22. |
| [Maximal Intersection](https://codeforces.com/problemset/problem/1029/C) | `Codeforces` | `1600` | `maximalIntersection.js` | Key algorithmic application from Day 2026-11-22. |
| [Ilya and Sticks](https://codeforces.com/problemset/problem/525/C) | `Codeforces` | `1600` | `ilyaAndSticks.js` | Key algorithmic application from Day 2026-11-22. |
| [Hossam and Trainees](https://codeforces.com/problemset/problem/1771/C) | `Codeforces` | `1600` | `hossamAndTrainees.js` | Key algorithmic application from Day 2026-11-22. |
| [Doremy's IQ](https://codeforces.com/problemset/problem/1707/A) | `Codeforces` | `1600` | `doremySIQ.js` | Key algorithmic application from Day 2026-11-22. |
| [Door Frames](https://codeforces.com/problemset/problem/910/B) | `Codeforces` | `1600` | `doorFrames.js` | Key algorithmic application from Day 2026-11-23. |
| [Compression and Expansion](https://codeforces.com/problemset/problem/1523/C) | `Codeforces` | `1600` | `compressionAndExpansion.js` | Key algorithmic application from Day 2026-11-23. |
| [Set or Decrease](https://codeforces.com/problemset/problem/1622/C) | `Codeforces` | `1600` | `setOrDecrease.js` | Key algorithmic application from Day 2026-11-23. |
| [Mike and Shortcuts](https://codeforces.com/problemset/problem/689/B) | `Codeforces` | `1600` | `mikeAndShortcuts.js` | Key algorithmic application from Day 2026-11-23. |
| [Save the Nature](https://codeforces.com/problemset/problem/1223/C) | `Codeforces` | `1600` | `saveTheNature.js` | Key algorithmic application from Day 2026-11-23. |
| [Phoenix and Distribution](https://codeforces.com/problemset/problem/1348/C) | `Codeforces` | `1600` | `phoenixAndDistribution.js` | Key algorithmic application from Day 2026-11-23. |
| [Stas and the Queue at the Buffet](https://codeforces.com/problemset/problem/1151/D) | `Codeforces` | `1600` | `stasAndTheQueueAtTheBuffet.js` | Key algorithmic application from Day 2026-11-23. |
| [Minimum Value Rectangle](https://codeforces.com/problemset/problem/1027/C) | `Codeforces` | `1600` | `minimumValueRectangle.js` | Key algorithmic application from Day 2026-11-23. |
| [Cards Partition](https://codeforces.com/problemset/problem/2018/A) | `Codeforces` | `1600` | `cardsPartition.js` | Key algorithmic application from Day 2026-11-23. |
| [Hobbits' Party](https://codeforces.com/problemset/problem/125/C) | `Codeforces` | `1600` | `hobbitsParty.js` | Key algorithmic application from Day 2026-11-24. |
| [Camp Schedule](https://codeforces.com/problemset/problem/1137/B) | `Codeforces` | `1600` | `campSchedule.js` | Key algorithmic application from Day 2026-11-24. |
| [Menorah](https://codeforces.com/problemset/problem/1615/C) | `Codeforces` | `1600` | `menorah.js` | Key algorithmic application from Day 2026-11-24. |
| [Remove the Bracket](https://codeforces.com/problemset/problem/1787/C) | `Codeforces` | `1600` | `removeTheBracket.js` | Key algorithmic application from Day 2026-11-24. |
| [Movie Critics](https://codeforces.com/problemset/problem/250/C) | `Codeforces` | `1600` | `movieCritics.js` | Key algorithmic application from Day 2026-11-24. |
| [Tree Infection](https://codeforces.com/problemset/problem/1665/C) | `Codeforces` | `1600` | `treeInfection.js` | Key algorithmic application from Day 2026-11-24. |
| [Perfect Keyboard](https://codeforces.com/problemset/problem/1303/C) | `Codeforces` | `1600` | `perfectKeyboard.js` | Key algorithmic application from Day 2026-11-24. |
| [Reverse Madness](https://codeforces.com/problemset/problem/1878/D) | `Codeforces` | `1600` | `reverseMadness.js` | Key algorithmic application from Day 2026-11-24. |
| [Counting Kangaroos is Fun](https://codeforces.com/problemset/problem/372/A) | `Codeforces` | `1600` | `countingKangaroosIsFun.js` | Key algorithmic application from Day 2026-11-24. |
| [Tennis Championship](https://codeforces.com/problemset/problem/735/C) | `Codeforces` | `1600` | `tennisChampionship.js` | Key algorithmic application from Day 2026-11-24. |
| [Gardener and Tree](https://codeforces.com/problemset/problem/1593/E) | `Codeforces` | `1600` | `gardenerAndTree.js` | Key algorithmic application from Day 2026-11-24. |
| [Tree Cutting](https://codeforces.com/problemset/problem/1946/C) | `Codeforces` | `1600` | `treeCutting.js` | Key algorithmic application from Day 2026-11-24. |
| [New Reform](https://codeforces.com/problemset/problem/659/E) | `Codeforces` | `1600` | `newReform.js` | Key algorithmic application from Day 2026-11-24. |
| [Kolya and Movie Theatre](https://codeforces.com/problemset/problem/1862/E) | `Codeforces` | `1600` | `kolyaAndMovieTheatre.js` | Key algorithmic application from Day 2026-11-24. |
| [The Phone Number](https://codeforces.com/problemset/problem/1017/C) | `Codeforces` | `1600` | `thePhoneNumber.js` | Key algorithmic application from Day 2026-11-24. |
| [Darius' Wisdom](https://codeforces.com/problemset/problem/2034/D) | `Codeforces` | `1600` | `dariusWisdom.js` | Key algorithmic application from Day 2026-11-24. |
| [Social Network](https://codeforces.com/problemset/problem/1609/D) | `Codeforces` | `1600` | `socialNetwork.js` | Key algorithmic application from Day 2026-11-25. |
| [Colored Portals](https://codeforces.com/problemset/problem/2004/D) | `Codeforces` | `1600` | `coloredPortals.js` | Key algorithmic application from Day 2026-11-25. |
| [Color with Occurrences](https://codeforces.com/problemset/problem/1714/D) | `Codeforces` | `1600` | `colorWithOccurrences.js` | Key algorithmic application from Day 2026-11-25. |
| [The Elder Trolls IV: Oblivon](https://codeforces.com/problemset/problem/73/A) | `Codeforces` | `1600` | `theElderTrollsIVOblivon.js` | Key algorithmic application from Day 2026-11-25. |
| [Permutation by Sum](https://codeforces.com/problemset/problem/1512/E) | `Codeforces` | `1600` | `permutationBySum.js` | Key algorithmic application from Day 2026-11-25. |
| [Electrification](https://codeforces.com/problemset/problem/1175/C) | `Codeforces` | `1600` | `electrification.js` | Key algorithmic application from Day 2026-11-25. |
| [Text Editor](https://codeforces.com/problemset/problem/253/C) | `Codeforces` | `1600` | `textEditor.js` | Key algorithmic application from Day 2026-11-25. |
| [Secret Santa](https://codeforces.com/problemset/problem/1530/D) | `Codeforces` | `1600` | `secretSanta.js` | Key algorithmic application from Day 2026-11-25. |
| [Alyona and Spreadsheet](https://codeforces.com/problemset/problem/777/C) | `Codeforces` | `1600` | `alyonaAndSpreadsheet.js` | Key algorithmic application from Day 2026-11-26. |
| [Decorate Apple Tree](https://codeforces.com/problemset/problem/1056/D) | `Codeforces` | `1600` | `decorateAppleTree.js` | Key algorithmic application from Day 2026-11-26. |
| [Remove Adjacent](https://codeforces.com/problemset/problem/1321/C) | `Codeforces` | `1600` | `removeAdjacent.js` | Key algorithmic application from Day 2026-11-26. |
| [Arcology On Permafrost](https://codeforces.com/problemset/problem/2084/D) | `Codeforces` | `1600` | `arcologyOnPermafrost.js` | Key algorithmic application from Day 2026-11-26. |
| [Geometry Horse](https://codeforces.com/problemset/problem/175/C) | `Codeforces` | `1600` | `geometryHorse.js` | Key algorithmic application from Day 2026-11-26. |
| [Boboniu and Bit Operations](https://codeforces.com/problemset/problem/1395/C) | `Codeforces` | `1600` | `boboniuAndBitOperations.js` | Key algorithmic application from Day 2026-11-26. |
| [Meeting on the Line](https://codeforces.com/problemset/problem/1730/B) | `Codeforces` | `1600` | `meetingOnTheLine.js` | Key algorithmic application from Day 2026-11-26. |
| [Reverse the Rivers](https://codeforces.com/problemset/problem/2036/E) | `Codeforces` | `1600` | `reverseTheRivers.js` | Key algorithmic application from Day 2026-11-26. |
| [Hacker, pack your bags!](https://codeforces.com/problemset/problem/822/C) | `Codeforces` | `1600` | `hackerPackYourBags.js` | Key algorithmic application from Day 2026-11-26. |
| [Sum in the tree](https://codeforces.com/problemset/problem/1098/A) | `Codeforces` | `1600` | `sumInTheTree.js` | Key algorithmic application from Day 2026-11-26. |
| [Walking Between Houses](https://codeforces.com/problemset/problem/1015/D) | `Codeforces` | `1600` | `walkingBetweenHouses.js` | Key algorithmic application from Day 2026-11-26. |
| [Memory and De-Evolution](https://codeforces.com/problemset/problem/712/C) | `Codeforces` | `1600` | `memoryAndDeEvolution.js` | Key algorithmic application from Day 2026-11-26. |
| [DZY Loves Physics](https://codeforces.com/problemset/problem/444/A) | `Codeforces` | `1600` | `dZYLovesPhysics.js` | Key algorithmic application from Day 2026-11-26. |
| [Secrets](https://codeforces.com/problemset/problem/333/A) | `Codeforces` | `1600` | `secrets.js` | Key algorithmic application from Day 2026-11-27. |
| [Least Prefix Sum](https://codeforces.com/problemset/problem/1779/C) | `Codeforces` | `1600` | `leastPrefixSum.js` | Key algorithmic application from Day 2026-11-27. |
| [Matrix and Shifts](https://codeforces.com/problemset/problem/1660/E) | `Codeforces` | `1600` | `matrixAndShifts.js` | Key algorithmic application from Day 2026-11-27. |
| [Alternative Thinking](https://codeforces.com/problemset/problem/603/A) | `Codeforces` | `1600` | `alternativeThinking.js` | Key algorithmic application from Day 2026-11-27. |
| [Minimal Height Tree](https://codeforces.com/problemset/problem/1437/D) | `Codeforces` | `1600` | `minimalHeightTree.js` | Key algorithmic application from Day 2026-11-27. |
| [Load Testing](https://codeforces.com/problemset/problem/847/H) | `Codeforces` | `1600` | `loadTesting.js` | Key algorithmic application from Day 2026-11-27. |
| [Fish Weight](https://codeforces.com/problemset/problem/297/B) | `Codeforces` | `1600` | `fishWeight.js` | Key algorithmic application from Day 2026-11-27. |
| [Lakes in Berland](https://codeforces.com/problemset/problem/723/D) | `Codeforces` | `1600` | `lakesInBerland.js` | Key algorithmic application from Day 2026-11-27. |
| [Beaver's Calculator 1.0](https://codeforces.com/problemset/problem/207/A1) | `Codeforces` | `1600` | `beaverSCalculator10.js` | Key algorithmic application from Day 2026-11-27. |
| [Party Lemonade](https://codeforces.com/problemset/problem/913/C) | `Codeforces` | `1600` | `partyLemonade.js` | Key algorithmic application from Day 2026-11-27. |
| [Making Anti-Palindromes](https://codeforces.com/problemset/problem/1822/E) | `Codeforces` | `1600` | `makingAntiPalindromes.js` | Key algorithmic application from Day 2026-11-27. |
| [Remove the Substring (easy version)](https://codeforces.com/problemset/problem/1203/D1) | `Codeforces` | `1600` | `removeTheSubstringEasyVersion.js` | Key algorithmic application from Day 2026-11-28. |
| [Banh-mi](https://codeforces.com/problemset/problem/1062/C) | `Codeforces` | `1600` | `banhMi.js` | Key algorithmic application from Day 2026-11-28. |
| [Squares and not squares](https://codeforces.com/problemset/problem/898/E) | `Codeforces` | `1600` | `squaresAndNotSquares.js` | Key algorithmic application from Day 2026-11-28. |
| [Alarm Clock](https://codeforces.com/problemset/problem/898/D) | `Codeforces` | `1600` | `alarmClock.js` | Key algorithmic application from Day 2026-11-28. |
| [Optimal Subsequences (Easy Version)](https://codeforces.com/problemset/problem/1227/D1) | `Codeforces` | `1600` | `optimalSubsequencesEasyVersion.js` | Key algorithmic application from Day 2026-11-28. |
| [Keshi Is Throwing a Party](https://codeforces.com/problemset/problem/1610/C) | `Codeforces` | `1600` | `keshiIsThrowingAParty.js` | Key algorithmic application from Day 2026-11-28. |
| [Customer Service](https://codeforces.com/problemset/problem/2059/C) | `Codeforces` | `1600` | `customerService.js` | Key algorithmic application from Day 2026-11-28. |
| [Zmei Gorynich](https://codeforces.com/problemset/problem/1217/B) | `Codeforces` | `1600` | `zmeiGorynich.js` | Key algorithmic application from Day 2026-11-28. |
| [Skibidus and Rizz](https://codeforces.com/problemset/problem/2065/E) | `Codeforces` | `1600` | `skibidusAndRizz.js` | Key algorithmic application from Day 2026-11-30. |
| [Alex's whims](https://codeforces.com/problemset/problem/1899/F) | `Codeforces` | `1600` | `alexSWhims.js` | Key algorithmic application from Day 2026-11-30. |
| [Booking System](https://codeforces.com/problemset/problem/416/C) | `Codeforces` | `1600` | `bookingSystem.js` | Key algorithmic application from Day 2026-11-30. |
| [Reading Books (easy version)](https://codeforces.com/problemset/problem/1374/E1) | `Codeforces` | `1600` | `readingBooksEasyVersion.js` | Key algorithmic application from Day 2026-11-30. |
| [Cycles](https://codeforces.com/problemset/problem/232/A) | `Codeforces` | `1600` | `cycles.js` | Key algorithmic application from Day 2026-11-30. |
| [Balancer](https://codeforces.com/problemset/problem/440/B) | `Codeforces` | `1600` | `balancer.js` | Key algorithmic application from Day 2026-11-30. |
| [Tourist's Notes](https://codeforces.com/problemset/problem/538/C) | `Codeforces` | `1600` | `touristSNotes.js` | Key algorithmic application from Day 2026-11-30. |
| [Beauty Pageant](https://codeforces.com/problemset/problem/246/C) | `Codeforces` | `1600` | `beautyPageant.js` | Key algorithmic application from Day 2026-11-30. |
| [Vova and Trophies](https://codeforces.com/problemset/problem/1082/B) | `Codeforces` | `1600` | `vovaAndTrophies.js` | Key algorithmic application from Day 2026-11-30. |
| [Guard Duty (easy)](https://codeforces.com/problemset/problem/958/E1) | `Codeforces` | `1600` | `guardDutyEasy.js` | Key algorithmic application from Day 2026-11-30. |
| [Set To Max (Easy Version)](https://codeforces.com/problemset/problem/1904/D1) | `Codeforces` | `1600` | `setToMaxEasyVersion.js` | Key algorithmic application from Day 2026-11-30. |
| [Text Messaging](https://codeforces.com/problemset/problem/70/B) | `Codeforces` | `1600` | `textMessaging.js` | Key algorithmic application from Day 2026-11-29. |
| [Zebras](https://codeforces.com/problemset/problem/949/A) | `Codeforces` | `1600` | `zebras.js` | Key algorithmic application from Day 2026-11-29. |
| [Two Arrays and Sum of Functions](https://codeforces.com/problemset/problem/1165/E) | `Codeforces` | `1600` | `twoArraysAndSumOfFunctions.js` | Key algorithmic application from Day 2026-11-29. |
| [Kevin and Competition Memories](https://codeforces.com/problemset/problem/2048/D) | `Codeforces` | `1600` | `kevinAndCompetitionMemories.js` | Key algorithmic application from Day 2026-11-29. |
| [Ivan and Powers of Two](https://codeforces.com/problemset/problem/305/C) | `Codeforces` | `1600` | `ivanAndPowersOfTwo.js` | Key algorithmic application from Day 2026-11-29. |
| [Equal Frequencies](https://codeforces.com/problemset/problem/1781/C) | `Codeforces` | `1600` | `equalFrequencies.js` | Key algorithmic application from Day 2026-11-29. |
| [Multi-judge Solving](https://codeforces.com/problemset/problem/825/C) | `Codeforces` | `1600` | `multiJudgeSolving.js` | Key algorithmic application from Day 2026-11-29. |
| [Grid-00100](https://codeforces.com/problemset/problem/1371/D) | `Codeforces` | `1600` | `grid00100.js` | Key algorithmic application from Day 2026-12-01. |
| [MEX maximizing](https://codeforces.com/problemset/problem/1294/D) | `Codeforces` | `1600` | `mEXMaximizing.js` | Key algorithmic application from Day 2026-12-01. |
| [Alice's Adventures in Cutting Cake](https://codeforces.com/problemset/problem/2028/C) | `Codeforces` | `1600` | `aliceSAdventuresInCuttingCake.js` | Key algorithmic application from Day 2026-12-01. |
| [Product 1 Modulo N](https://codeforces.com/problemset/problem/1514/C) | `Codeforces` | `1600` | `product1ModuloN.js` | Key algorithmic application from Day 2026-12-01. |
| [Longest Simple Cycle](https://codeforces.com/problemset/problem/1476/C) | `Codeforces` | `1600` | `longestSimpleCycle.js` | Key algorithmic application from Day 2026-12-01. |
| [Same Count One](https://codeforces.com/problemset/problem/1774/D) | `Codeforces` | `1600` | `sameCountOne.js` | Key algorithmic application from Day 2026-12-01. |
| [Balance the Bits](https://codeforces.com/problemset/problem/1503/A) | `Codeforces` | `1600` | `balanceTheBits.js` | Key algorithmic application from Day 2026-12-01. |
| [Well-known Numbers](https://codeforces.com/problemset/problem/225/B) | `Codeforces` | `1600` | `wellKnownNumbers.js` | Key algorithmic application from Day 2026-12-01. |
| [Bombs](https://codeforces.com/problemset/problem/350/C) | `Codeforces` | `1600` | `bombs.js` | Key algorithmic application from Day 2026-12-01. |
| [Weakened Common Divisor](https://codeforces.com/problemset/problem/1025/B) | `Codeforces` | `1600` | `weakenedCommonDivisor.js` | Key algorithmic application from Day 2026-12-01. |
| [Watering an Array](https://codeforces.com/problemset/problem/1917/C) | `Codeforces` | `1600` | `wateringAnArray.js` | Key algorithmic application from Day 2026-11-30. |
| [Magic, Wizardry and Wonders](https://codeforces.com/problemset/problem/231/B) | `Codeforces` | `1500` | `magicWizardryAndWonders.js` | Key algorithmic application from Day 2026-12-02. |
| [Sysadmin Bob](https://codeforces.com/problemset/problem/31/B) | `Codeforces` | `1500` | `sysadminBob.js` | Key algorithmic application from Day 2026-12-02. |
| [Count Subrectangles](https://codeforces.com/problemset/problem/1323/B) | `Codeforces` | `1500` | `countSubrectangles.js` | Key algorithmic application from Day 2026-12-02. |
| [Two TVs](https://codeforces.com/problemset/problem/845/C) | `Codeforces` | `1500` | `twoTVs.js` | Key algorithmic application from Day 2026-12-02. |
| [Purification](https://codeforces.com/problemset/problem/329/A) | `Codeforces` | `1500` | `purification.js` | Key algorithmic application from Day 2026-12-02. |
| [Fight with Monsters](https://codeforces.com/problemset/problem/1296/D) | `Codeforces` | `1500` | `fightWithMonsters.js` | Key algorithmic application from Day 2026-12-02. |
| [Non-zero Segments](https://codeforces.com/problemset/problem/1426/D) | `Codeforces` | `1500` | `nonZeroSegments.js` | Key algorithmic application from Day 2026-12-02. |
| [Did you mean...](https://codeforces.com/problemset/problem/858/C) | `Codeforces` | `1500` | `didYouMean.js` | Key algorithmic application from Day 2026-12-02. |
| [AGAGA XOOORRR](https://codeforces.com/problemset/problem/1516/B) | `Codeforces` | `1500` | `aGAGAXOOORRR.js` | Key algorithmic application from Day 2026-12-02. |
| [Move Back at a Cost](https://codeforces.com/problemset/problem/2046/B) | `Codeforces` | `1600` | `moveBackAtACost.js` | Key algorithmic application from Day 2026-12-02. |
| [Carrot Chopdown (Hard Version)](https://codeforces.com/problemset/problem/2258/B2) | `Codeforces` | `1600` | `carrotChopdownHardVersion.js` | Key algorithmic application from Day 2026-12-02. |
| [Batch Sort](https://codeforces.com/problemset/problem/724/B) | `Codeforces` | `1500` | `batchSort.js` | Key algorithmic application from Day 2026-12-03. |
| [Min Max Sort](https://codeforces.com/problemset/problem/1792/C) | `Codeforces` | `1500` | `minMaxSort.js` | Key algorithmic application from Day 2026-12-03. |
| [k-Multiple Free Set](https://codeforces.com/problemset/problem/274/A) | `Codeforces` | `1500` | `kMultipleFreeSet.js` | Key algorithmic application from Day 2026-12-03. |
| [Sheldon and Ice Pieces](https://codeforces.com/problemset/problem/328/B) | `Codeforces` | `1500` | `sheldonAndIcePieces.js` | Key algorithmic application from Day 2026-12-03. |
| [Add Zeros](https://codeforces.com/problemset/problem/2027/C) | `Codeforces` | `1500` | `addZeros.js` | Key algorithmic application from Day 2026-12-03. |
| [Weird Game](https://codeforces.com/problemset/problem/293/A) | `Codeforces` | `1500` | `weirdGame.js` | Key algorithmic application from Day 2026-12-03. |
| [Ehab and Path-etic MEXs](https://codeforces.com/problemset/problem/1325/C) | `Codeforces` | `1500` | `ehabAndPathEticMEXs.js` | Key algorithmic application from Day 2026-12-03. |
| [Anya and Ghosts](https://codeforces.com/problemset/problem/508/C) | `Codeforces` | `1600` | `anyaAndGhosts.js` | Key algorithmic application from Day 2026-12-03. |
| [Diverse Matrix](https://codeforces.com/problemset/problem/1266/C) | `Codeforces` | `1400` | `diverseMatrix.js` | Key algorithmic application from Day 2026-12-04. |
| [Pasha and String](https://codeforces.com/problemset/problem/525/B) | `Codeforces` | `1400` | `pashaAndString.js` | Key algorithmic application from Day 2026-12-04. |
| [Toy Blocks](https://codeforces.com/problemset/problem/1452/B) | `Codeforces` | `1400` | `toyBlocks.js` | Key algorithmic application from Day 2026-12-04. |
| [Bonus Project](https://codeforces.com/problemset/problem/2038/A) | `Codeforces` | `1400` | `bonusProject.js` | Key algorithmic application from Day 2026-12-04. |
| [Diverse Garland](https://codeforces.com/problemset/problem/1108/D) | `Codeforces` | `1400` | `diverseGarland.js` | Key algorithmic application from Day 2026-12-04. |
| [Sakurako, Kosuke, and the Permutation](https://codeforces.com/problemset/problem/2033/E) | `Codeforces` | `1400` | `sakurakoKosukeAndThePermutation.js` | Key algorithmic application from Day 2026-12-04. |
| [The Child and Toy](https://codeforces.com/problemset/problem/437/C) | `Codeforces` | `1400` | `theChildAndToy.js` | Key algorithmic application from Day 2026-12-04. |
| [Doremy's City Construction](https://codeforces.com/problemset/problem/1764/C) | `Codeforces` | `1400` | `doremySCityConstruction.js` | Key algorithmic application from Day 2026-12-04. |
| [Multithreading](https://codeforces.com/problemset/problem/270/B) | `Codeforces` | `1400` | `multithreading.js` | Key algorithmic application from Day 2026-12-04. |
| [awoo's Favorite Problem](https://codeforces.com/problemset/problem/1697/C) | `Codeforces` | `1400` | `awooSFavoriteProblem.js` | Key algorithmic application from Day 2026-12-04. |
| [Charming Meals](https://codeforces.com/problemset/problem/1949/B) | `Codeforces` | `1500` | `charmingMeals.js` | Key algorithmic application from Day 2026-12-04. |
| [Liebig's Barrels](https://codeforces.com/problemset/problem/985/C) | `Codeforces` | `1500` | `liebigSBarrels.js` | Key algorithmic application from Day 2026-12-04. |
| [Candy Box (easy version)](https://codeforces.com/problemset/problem/1183/D) | `Codeforces` | `1400` | `candyBoxEasyVersion.js` | Key algorithmic application from Day 2026-12-05. |
| [GCD-sequence](https://codeforces.com/problemset/problem/1980/D) | `Codeforces` | `1400` | `gCDSequence.js` | Key algorithmic application from Day 2026-12-05. |
| [Add, Divide and Floor](https://codeforces.com/problemset/problem/1901/C) | `Codeforces` | `1400` | `addDivideAndFloor.js` | Key algorithmic application from Day 2026-12-05. |
| [Saraga](https://codeforces.com/problemset/problem/2045/C) | `Codeforces` | `1400` | `saraga.js` | Key algorithmic application from Day 2026-12-05. |
| [Have Your Cake and Eat It Too](https://codeforces.com/problemset/problem/1983/C) | `Codeforces` | `1400` | `haveYourCakeAndEatItToo.js` | Key algorithmic application from Day 2026-12-05. |
| [Min-Max Array Transformation](https://codeforces.com/problemset/problem/1721/C) | `Codeforces` | `1400` | `minMaxArrayTransformation.js` | Key algorithmic application from Day 2026-12-05. |
| [Restoring Table](https://codeforces.com/problemset/problem/245/D) | `Codeforces` | `1500` | `restoringTable.js` | Key algorithmic application from Day 2026-12-05. |
| [Slay the Dragon](https://codeforces.com/problemset/problem/1574/C) | `Codeforces` | `1300` | `slayTheDragon.js` | Key algorithmic application from Day 2026-12-06. |
| [Paprika and Permutation](https://codeforces.com/problemset/problem/1617/C) | `Codeforces` | `1300` | `paprikaAndPermutation.js` | Key algorithmic application from Day 2026-12-06. |
| [The Forbidden Permutation](https://codeforces.com/problemset/problem/1778/B) | `Codeforces` | `1300` | `theForbiddenPermutation.js` | Key algorithmic application from Day 2026-12-06. |
| [Pokémon Army (easy version)](https://codeforces.com/problemset/problem/1420/C1) | `Codeforces` | `1300` | `pokMonArmyEasyVersion.js` | Key algorithmic application from Day 2026-12-06. |
| [Shawarma Tent](https://codeforces.com/problemset/problem/1271/C) | `Codeforces` | `1300` | `shawarmaTent.js` | Key algorithmic application from Day 2026-12-06. |
| [Sofia and the Lost Operations](https://codeforces.com/problemset/problem/1980/C) | `Codeforces` | `1300` | `sofiaAndTheLostOperations.js` | Key algorithmic application from Day 2026-12-06. |
| [Summer sell-off](https://codeforces.com/problemset/problem/810/B) | `Codeforces` | `1300` | `summerSellOff.js` | Key algorithmic application from Day 2026-12-06. |
| [Gambling](https://codeforces.com/problemset/problem/1038/C) | `Codeforces` | `1300` | `gambling.js` | Key algorithmic application from Day 2026-12-06. |
| [Olympic Medal](https://codeforces.com/problemset/problem/215/B) | `Codeforces` | `1300` | `olympicMedal.js` | Key algorithmic application from Day 2026-12-06. |
| [Our Tanya is Crying Out Loud](https://codeforces.com/problemset/problem/940/B) | `Codeforces` | `1400` | `ourTanyaIsCryingOutLoud.js` | Key algorithmic application from Day 2026-12-06. |
| [Find The Array](https://codeforces.com/problemset/problem/1463/B) | `Codeforces` | `1400` | `findTheArray.js` | Key algorithmic application from Day 2026-12-06. |
| [Unstable String](https://codeforces.com/problemset/problem/1535/C) | `Codeforces` | `1400` | `unstableString.js` | Key algorithmic application from Day 2026-12-06. |
| [Getting Zero](https://codeforces.com/problemset/problem/1661/B) | `Codeforces` | `1300` | `gettingZero.js` | Key algorithmic application from Day 2026-12-07. |
| [Permutation Partitions](https://codeforces.com/problemset/problem/1326/C) | `Codeforces` | `1300` | `permutationPartitions.js` | Key algorithmic application from Day 2026-12-07. |
| [Elemental Decompress](https://codeforces.com/problemset/problem/1768/C) | `Codeforces` | `1300` | `elementalDecompress.js` | Key algorithmic application from Day 2026-12-07. |
| [Constructive Problem](https://codeforces.com/problemset/problem/1819/A) | `Codeforces` | `1300` | `constructiveProblem.js` | Key algorithmic application from Day 2026-12-07. |
| [Cat, Fox and the Lonely Array](https://codeforces.com/problemset/problem/1973/B) | `Codeforces` | `1300` | `catFoxAndTheLonelyArray.js` | Key algorithmic application from Day 2026-12-07. |
| [Sharky Surfing](https://codeforces.com/problemset/problem/2037/D) | `Codeforces` | `1300` | `sharkySurfing.js` | Key algorithmic application from Day 2026-12-07. |
| [Yet Another Problem About Pairs Satisfying an Inequality](https://codeforces.com/problemset/problem/1703/F) | `Codeforces` | `1300` | `yetAnotherProblemAboutPairsSatisfyingAnInequality.js` | Key algorithmic application from Day 2026-12-07. |
| [A Student's Dream](https://codeforces.com/problemset/problem/62/A) | `Codeforces` | `1300` | `aStudentSDream.js` | Key algorithmic application from Day 2026-12-07. |
| [For Wizards, the Exam Is Easy, but I Couldn't Handle It](https://codeforces.com/problemset/problem/2072/D) | `Codeforces` | `1300` | `forWizardsTheExamIsEasyButICouldnTHandleIt.js` | Key algorithmic application from Day 2026-12-07. |
| [DZY Loves Chemistry](https://codeforces.com/problemset/problem/445/B) | `Codeforces` | `1400` | `dZYLovesChemistry.js` | Key algorithmic application from Day 2026-12-07. |
| [Mike and Fun](https://codeforces.com/problemset/problem/548/B) | `Codeforces` | `1400` | `mikeAndFun.js` | Key algorithmic application from Day 2026-12-07. |
| [Row Major](https://codeforces.com/problemset/problem/1844/D) | `Codeforces` | `1400` | `rowMajor.js` | Key algorithmic application from Day 2026-12-07. |
| [Routine Problem](https://codeforces.com/problemset/problem/337/B) | `Codeforces` | `1400` | `routineProblem.js` | Key algorithmic application from Day 2026-12-07. |
| [Odd sum](https://codeforces.com/problemset/problem/797/B) | `Codeforces` | `1400` | `oddSum797b.js` | Key algorithmic application from Day 2026-12-05. |
| [Disgusting + GCD (Constructive Version)](https://codeforces.com/problemset/problem/2284/C1) | `Codeforces` | `1300` | `disgustingPlusGCDConstructiveVersion.js` | Key algorithmic application from Day 2026-12-08. |
| [Swap and Negate](https://codeforces.com/problemset/problem/2278/E) | `Codeforces` | `1400` | `swapAndNegate.js` | Key algorithmic application from Day 2026-12-08. |
| [Edge Addeleting](https://codeforces.com/problemset/problem/2277/C) | `Codeforces` | `1300` | `edgeAddeleting.js` | Key algorithmic application from Day 2026-12-08. |
| [Lavencia Oranges](https://codeforces.com/problemset/problem/2273/A) | `Codeforces` | `1300` | `lavenciaOranges.js` | Key algorithmic application from Day 2026-12-08. |
| [Yet Another Black Cell Problem](https://codeforces.com/problemset/problem/2272/C) | `Codeforces` | `1300` | `yetAnotherBlackCellProblem.js` | Key algorithmic application from Day 2026-12-08. |
| [XOR Problem](https://codeforces.com/problemset/problem/2271/C) | `Codeforces` | `1400` | `xORProblem.js` | Key algorithmic application from Day 2026-12-08. |
| [Risky Tower](https://codeforces.com/problemset/problem/2252/C) | `Codeforces` | `1400` | `riskyTower.js` | Key algorithmic application from Day 2026-12-08. |
| [Rank Subsequence](https://codeforces.com/problemset/problem/2249/A) | `Codeforces` | `1300` | `rankSubsequence.js` | Key algorithmic application from Day 2026-12-08. |
| [Masha and the Garland](https://codeforces.com/problemset/problem/2244/E) | `Codeforces` | `1400` | `mashaAndTheGarland.js` | Key algorithmic application from Day 2026-12-08. |
| [Nim Game Is XOR Game](https://codeforces.com/problemset/problem/2239/A) | `Codeforces` | `1300` | `nimGameIsXORGame.js` | Key algorithmic application from Day 2026-12-08. |
| [Cost of a Bracket Sequence](https://codeforces.com/problemset/problem/2233/C) | `Codeforces` | `1400` | `costOfABracketSequence.js` | Key algorithmic application from Day 2026-12-08. |
| [We Be Flipping (Hard Version)](https://codeforces.com/problemset/problem/2229/C2) | `Codeforces` | `1400` | `weBeFlippingHardVersion.js` | Key algorithmic application from Day 2026-12-08. |
| [It All Went Sideways](https://codeforces.com/problemset/problem/2227/E) | `Codeforces` | `1400` | `itAllWentSideways.js` | Key algorithmic application from Day 2026-12-08. |
| [THU Packing Puzzle](https://codeforces.com/problemset/problem/2216/B) | `Codeforces` | `1300` | `tHUPackingPuzzle.js` | Key algorithmic application from Day 2026-12-08. |
| [Sub-RBS (Easy Version)](https://codeforces.com/problemset/problem/2190/B1) | `Codeforces` | `1400` | `subRBSEasyVersion.js` | Key algorithmic application from Day 2026-12-08. |
| [Restricted Sorting](https://codeforces.com/problemset/problem/2187/A) | `Codeforces` | `1300` | `restrictedSorting.js` | Key algorithmic application from Day 2026-12-08. |
| [Battle of Arrays](https://codeforces.com/problemset/problem/2181/B) | `Codeforces` | `1400` | `battleOfArrays.js` | Key algorithmic application from Day 2026-12-08. |
| [Tanya and Toys](https://codeforces.com/problemset/problem/659/C) | `Codeforces` | `1200` | `tanyaAndToys.js` | Key algorithmic application from Day 2026-12-09. |
| [Fancy Coins](https://codeforces.com/problemset/problem/1860/B) | `Codeforces` | `1200` | `fancyCoins.js` | Key algorithmic application from Day 2026-12-09. |
| [Paranoid String](https://codeforces.com/problemset/problem/1694/B) | `Codeforces` | `1200` | `paranoidString.js` | Key algorithmic application from Day 2026-12-09. |
| [Kvass and the Fair Nut](https://codeforces.com/problemset/problem/1084/B) | `Codeforces` | `1200` | `kvassAndTheFairNut.js` | Key algorithmic application from Day 2026-12-09. |
| [Co-prime Array](https://codeforces.com/problemset/problem/660/A) | `Codeforces` | `1200` | `coPrimeArray.js` | Key algorithmic application from Day 2026-12-09. |
| [Stand-up Comedian](https://codeforces.com/problemset/problem/1792/B) | `Codeforces` | `1200` | `standUpComedian.js` | Key algorithmic application from Day 2026-12-09. |
| [Kill `Em All](https://codeforces.com/problemset/problem/1238/B) | `Codeforces` | `1300` | `killEmAll.js` | Key algorithmic application from Day 2026-12-09. |
| [Just Eat It!](https://codeforces.com/problemset/problem/1285/B) | `Codeforces` | `1300` | `justEatIt.js` | Key algorithmic application from Day 2026-12-09. |
| [Not Afraid](https://codeforces.com/problemset/problem/787/B) | `Codeforces` | `1300` | `notAfraid.js` | Key algorithmic application from Day 2026-12-09. |
| [Matching Numbers](https://codeforces.com/problemset/problem/1788/C) | `Codeforces` | `1300` | `matchingNumbers.js` | Key algorithmic application from Day 2026-12-09. |
| [Saving the City](https://codeforces.com/problemset/problem/1443/B) | `Codeforces` | `1300` | `savingTheCity.js` | Key algorithmic application from Day 2026-12-09. |
| [Order Book](https://codeforces.com/problemset/problem/572/B) | `Codeforces` | `1300` | `orderBook.js` | Key algorithmic application from Day 2026-12-09. |
| [Remove Exactly Two](https://codeforces.com/problemset/problem/2063/C) | `Codeforces` | `1600` | `removeExactlyTwo.js` | Key algorithmic application from Day 2026-12-10. |
| [Alternating Current](https://codeforces.com/problemset/problem/343/B) | `Codeforces` | `1600` | `alternatingCurrent.js` | Key algorithmic application from Day 2026-12-10. |
| [Building a Fence](https://codeforces.com/problemset/problem/1469/C) | `Codeforces` | `1600` | `buildingAFence.js` | Key algorithmic application from Day 2026-12-10. |
| [Make It Equal](https://codeforces.com/problemset/problem/1065/C) | `Codeforces` | `1600` | `makeItEqual.js` | Key algorithmic application from Day 2026-12-10. |
| [Ehab the Xorcist](https://codeforces.com/problemset/problem/1325/D) | `Codeforces` | `1700` | `ehabTheXorcist.js` | Key algorithmic application from Day 2026-12-10. |
| [Obtain The String](https://codeforces.com/problemset/problem/1295/C) | `Codeforces` | `1600` | `obtainTheString.js` | Key algorithmic application from Day 2026-12-10. |
| [Solve The Maze](https://codeforces.com/problemset/problem/1365/D) | `Codeforces` | `1700` | `solveTheMaze.js` | Key algorithmic application from Day 2026-12-10. |
| [Little Girl and Maximum XOR](https://codeforces.com/problemset/problem/276/D) | `Codeforces` | `1700` | `littleGirlAndMaximumXOR.js` | Key algorithmic application from Day 2026-12-10. |
| [Running Miles](https://codeforces.com/problemset/problem/1826/D) | `Codeforces` | `1700` | `runningMiles.js` | Key algorithmic application from Day 2026-12-10. |
| [Color the Fence](https://codeforces.com/problemset/problem/349/B) | `Codeforces` | `1700` | `colorTheFence.js` | Key algorithmic application from Day 2026-12-10. |
| [Zero Path](https://codeforces.com/problemset/problem/1695/C) | `Codeforces` | `1700` | `zeroPath.js` | Key algorithmic application from Day 2026-12-10. |
| [Array Destruction](https://codeforces.com/problemset/problem/1474/C) | `Codeforces` | `1700` | `arrayDestruction.js` | Key algorithmic application from Day 2026-12-10. |
| [AND, OR and square sum](https://codeforces.com/problemset/problem/1368/D) | `Codeforces` | `1700` | `aNDORAndSquareSum.js` | Key algorithmic application from Day 2026-12-10. |
| [Array Painting](https://codeforces.com/problemset/problem/1849/D) | `Codeforces` | `1700` | `arrayPainting.js` | Key algorithmic application from Day 2026-12-11. |
| [Cobb](https://codeforces.com/problemset/problem/1554/B) | `Codeforces` | `1700` | `cobb.js` | Key algorithmic application from Day 2026-12-11. |
| [Constant Palindrome Sum](https://codeforces.com/problemset/problem/1343/D) | `Codeforces` | `1700` | `constantPalindromeSum.js` | Key algorithmic application from Day 2026-12-11. |
| [String Game](https://codeforces.com/problemset/problem/778/A) | `Codeforces` | `1700` | `stringGame778a.js` | Key algorithmic application from Day 2026-12-11. |
| [Peculiar Movie Preferences](https://codeforces.com/problemset/problem/1628/B) | `Codeforces` | `1700` | `peculiarMoviePreferences.js` | Key algorithmic application from Day 2026-12-11. |
| [Palindrome Transformation](https://codeforces.com/problemset/problem/486/C) | `Codeforces` | `1700` | `palindromeTransformation.js` | Key algorithmic application from Day 2026-12-11. |
| [Helping the Nature](https://codeforces.com/problemset/problem/1700/C) | `Codeforces` | `1700` | `helpingTheNature.js` | Key algorithmic application from Day 2026-12-11. |
| [Xenia and Colorful Gems](https://codeforces.com/problemset/problem/1336/B) | `Codeforces` | `1700` | `xeniaAndColorfulGems.js` | Key algorithmic application from Day 2026-12-11. |
| [Neutral Tonality](https://codeforces.com/problemset/problem/1893/B) | `Codeforces` | `1700` | `neutralTonality.js` | Key algorithmic application from Day 2026-12-11. |
| [Monsters And Spells](https://codeforces.com/problemset/problem/1626/C) | `Codeforces` | `1700` | `monstersAndSpells.js` | Key algorithmic application from Day 2026-12-11. |
| [Swap Dilemma](https://codeforces.com/problemset/problem/1983/D) | `Codeforces` | `1700` | `swapDilemma.js` | Key algorithmic application from Day 2026-12-11. |
| [RPG Protagonist](https://codeforces.com/problemset/problem/1400/B) | `Codeforces` | `1700` | `rPGProtagonist.js` | Key algorithmic application from Day 2026-12-12. |
| [0, 1, 2, Tree!](https://codeforces.com/problemset/problem/1950/F) | `Codeforces` | `1700` | `p012Tree.js` | Key algorithmic application from Day 2026-12-12. |
| [String Transformation 1](https://codeforces.com/problemset/problem/1383/A) | `Codeforces` | `1700` | `stringTransformation1.js` | Key algorithmic application from Day 2026-12-12. |
| [Beautiful Array](https://codeforces.com/problemset/problem/1986/E) | `Codeforces` | `1700` | `beautifulArray1986e.js` | Key algorithmic application from Day 2026-12-12. |
| [Yet Another Tournament](https://codeforces.com/problemset/problem/1783/C) | `Codeforces` | `1700` | `yetAnotherTournament.js` | Key algorithmic application from Day 2026-12-12. |
| [Pinkie Pie Eats Patty-cakes](https://codeforces.com/problemset/problem/1393/C) | `Codeforces` | `1700` | `pinkiePieEatsPattyCakes.js` | Key algorithmic application from Day 2026-12-12. |
| [Long Inversions](https://codeforces.com/problemset/problem/1955/E) | `Codeforces` | `1700` | `longInversions.js` | Key algorithmic application from Day 2026-12-12. |
| [Manhattan Subarrays](https://codeforces.com/problemset/problem/1550/C) | `Codeforces` | `1700` | `manhattanSubarrays.js` | Key algorithmic application from Day 2026-12-12. |
| [Water the Trees](https://codeforces.com/problemset/problem/1661/C) | `Codeforces` | `1700` | `waterTheTrees.js` | Key algorithmic application from Day 2026-12-12. |
| [Rorororobot](https://codeforces.com/problemset/problem/1709/D) | `Codeforces` | `1700` | `rorororobot.js` | Key algorithmic application from Day 2026-12-12. |
| [Long Beautiful Integer](https://codeforces.com/problemset/problem/1268/A) | `Codeforces` | `1700` | `longBeautifulInteger.js` | Key algorithmic application from Day 2026-12-13. |
| [Mike and gcd problem](https://codeforces.com/problemset/problem/798/C) | `Codeforces` | `1700` | `mikeAndGcdProblem.js` | Key algorithmic application from Day 2026-12-13. |
| [Road to Cinema](https://codeforces.com/problemset/problem/729/C) | `Codeforces` | `1700` | `roadToCinema.js` | Key algorithmic application from Day 2026-12-13. |
| [Shohag Loves GCD](https://codeforces.com/problemset/problem/2039/D) | `Codeforces` | `1700` | `shohagLovesGCD.js` | Key algorithmic application from Day 2026-12-13. |
| [Increasing Subsequence (hard version)](https://codeforces.com/problemset/problem/1157/C2) | `Codeforces` | `1700` | `increasingSubsequenceHardVersion.js` | Key algorithmic application from Day 2026-12-13. |
| [Refined Product Optimality](https://codeforces.com/problemset/problem/2053/D) | `Codeforces` | `1700` | `refinedProductOptimality.js` | Key algorithmic application from Day 2026-12-13. |
| [Serval and Parenthesis Sequence](https://codeforces.com/problemset/problem/1153/C) | `Codeforces` | `1700` | `servalAndParenthesisSequence.js` | Key algorithmic application from Day 2026-12-13. |
| [Very Suspicious](https://codeforces.com/problemset/problem/1670/D) | `Codeforces` | `1700` | `verySuspicious.js` | Key algorithmic application from Day 2026-12-13. |
| [Iris and Game on the Tree](https://codeforces.com/problemset/problem/2006/A) | `Codeforces` | `1700` | `irisAndGameOnTheTree.js` | Key algorithmic application from Day 2026-12-13. |
| [Problem with Random Tests](https://codeforces.com/problemset/problem/1743/D) | `Codeforces` | `1700` | `problemWithRandomTests.js` | Key algorithmic application from Day 2026-12-13. |
| [Yet Another Monster Fight](https://codeforces.com/problemset/problem/1901/D) | `Codeforces` | `1700` | `yetAnotherMonsterFight.js` | Key algorithmic application from Day 2026-12-13. |
| [Game with Coins](https://codeforces.com/problemset/problem/245/C) | `Codeforces` | `1700` | `gameWithCoins.js` | Key algorithmic application from Day 2026-12-14. |
| [Coffee and Coursework (Hard Version)](https://codeforces.com/problemset/problem/1118/D2) | `Codeforces` | `1700` | `coffeeAndCourseworkHardVersion.js` | Key algorithmic application from Day 2026-12-14. |
| [Relatively Prime Graph](https://codeforces.com/problemset/problem/1009/D) | `Codeforces` | `1700` | `relativelyPrimeGraph.js` | Key algorithmic application from Day 2026-12-14. |
| [Yet Another Monster Killing Problem](https://codeforces.com/problemset/problem/1257/D) | `Codeforces` | `1700` | `yetAnotherMonsterKillingProblem.js` | Key algorithmic application from Day 2026-12-14. |
| [Levko and Array Recovery](https://codeforces.com/problemset/problem/360/A) | `Codeforces` | `1700` | `levkoAndArrayRecovery.js` | Key algorithmic application from Day 2026-12-14. |
| [Lexicographically Largest](https://codeforces.com/problemset/problem/1930/C) | `Codeforces` | `1700` | `lexicographicallyLargest.js` | Key algorithmic application from Day 2026-12-14. |
| [Penchick and Desert Rabbit](https://codeforces.com/problemset/problem/2031/D) | `Codeforces` | `1700` | `penchickAndDesertRabbit.js` | Key algorithmic application from Day 2026-12-14. |
| [Omkar and Bed Wars](https://codeforces.com/problemset/problem/1392/D) | `Codeforces` | `1700` | `omkarAndBedWars.js` | Key algorithmic application from Day 2026-12-14. |
| [Animals](https://codeforces.com/problemset/problem/35/D) | `Codeforces` | `1700` | `animals.js` | Key algorithmic application from Day 2026-12-14. |
| [Toy Sum](https://codeforces.com/problemset/problem/405/D) | `Codeforces` | `1700` | `toySum.js` | Key algorithmic application from Day 2026-12-14. |
| [Chopping Carrots (Easy Version)](https://codeforces.com/problemset/problem/1706/D1) | `Codeforces` | `1700` | `choppingCarrotsEasyVersion.js` | Key algorithmic application from Day 2026-12-14. |
| [Riverside Curio](https://codeforces.com/problemset/problem/924/C) | `Codeforces` | `1700` | `riversideCurio.js` | Key algorithmic application from Day 2026-12-14. |
| [Balanced Removals (Easier)](https://codeforces.com/problemset/problem/1237/C1) | `Codeforces` | `1700` | `balancedRemovalsEasier.js` | Key algorithmic application from Day 2026-12-14. |
| [String Deletion](https://codeforces.com/problemset/problem/1430/D) | `Codeforces` | `1700` | `stringDeletion.js` | Key algorithmic application from Day 2026-12-14. |
| [Triangles](https://codeforces.com/problemset/problem/1453/C) | `Codeforces` | `1700` | `triangles.js` | Key algorithmic application from Day 2026-12-14. |
| [Marcin and Training Camp](https://codeforces.com/problemset/problem/1210/B) | `Codeforces` | `1700` | `marcinAndTrainingCamp.js` | Key algorithmic application from Day 2026-12-14. |
| [Feeding Chicken](https://codeforces.com/problemset/problem/1254/A) | `Codeforces` | `1700` | `feedingChicken.js` | Key algorithmic application from Day 2026-12-15. |
| [Trapmigiano Reggiano](https://codeforces.com/problemset/problem/2071/C) | `Codeforces` | `1700` | `trapmigianoReggiano.js` | Key algorithmic application from Day 2026-12-15. |
| [Square-Free Division (easy version)](https://codeforces.com/problemset/problem/1497/E1) | `Codeforces` | `1700` | `squareFreeDivisionEasyVersion.js` | Key algorithmic application from Day 2026-12-15. |
| [Terse princess](https://codeforces.com/problemset/problem/148/C) | `Codeforces` | `1700` | `tersePrincess.js` | Key algorithmic application from Day 2026-12-15. |
| [Array Product](https://codeforces.com/problemset/problem/1042/C) | `Codeforces` | `1700` | `arrayProduct.js` | Key algorithmic application from Day 2026-12-15. |
| [Plus and xor](https://codeforces.com/problemset/problem/76/D) | `Codeforces` | `1700` | `plusAndXor.js` | Key algorithmic application from Day 2026-12-15. |
| [Average Score](https://codeforces.com/problemset/problem/81/C) | `Codeforces` | `1700` | `averageScore.js` | Key algorithmic application from Day 2026-12-15. |
| [Berry Jam](https://codeforces.com/problemset/problem/1278/C) | `Codeforces` | `1700` | `berryJam.js` | Key algorithmic application from Day 2026-12-15. |
| [No to Palindromes!](https://codeforces.com/problemset/problem/464/A) | `Codeforces` | `1700` | `noToPalindromes.js` | Key algorithmic application from Day 2026-12-15. |
| [Boris and His Amazing Haircut](https://codeforces.com/problemset/problem/1779/D) | `Codeforces` | `1700` | `borisAndHisAmazingHaircut.js` | Key algorithmic application from Day 2026-12-15. |
| [Look Back](https://codeforces.com/problemset/problem/1883/E) | `Codeforces` | `1700` | `lookBack.js` | Key algorithmic application from Day 2026-12-15. |
| [Annoying Present](https://codeforces.com/problemset/problem/1009/C) | `Codeforces` | `1700` | `annoyingPresent.js` | Key algorithmic application from Day 2026-12-15. |
| [Aroma's Search](https://codeforces.com/problemset/problem/1292/B) | `Codeforces` | `1700` | `aromaSSearch.js` | Key algorithmic application from Day 2026-12-16. |
| [Array Optimization by Deque](https://codeforces.com/problemset/problem/1579/E2) | `Codeforces` | `1700` | `arrayOptimizationByDeque.js` | Key algorithmic application from Day 2026-12-16. |
| [Tree Pruning](https://codeforces.com/problemset/problem/2018/C) | `Codeforces` | `1700` | `treePruning.js` | Key algorithmic application from Day 2026-12-16. |
| [Paint the Tree](https://codeforces.com/problemset/problem/1975/D) | `Codeforces` | `1700` | `paintTheTree.js` | Key algorithmic application from Day 2026-12-16. |
| [Skibidus and Slay](https://codeforces.com/problemset/problem/2065/F) | `Codeforces` | `1700` | `skibidusAndSlay.js` | Key algorithmic application from Day 2026-12-16. |
| [Candy Store](https://codeforces.com/problemset/problem/1798/C) | `Codeforces` | `1700` | `candyStore.js` | Key algorithmic application from Day 2026-12-16. |
| [Minimal string](https://codeforces.com/problemset/problem/797/C) | `Codeforces` | `1700` | `minimalString.js` | Key algorithmic application from Day 2026-12-16. |
| [Berland Fair](https://codeforces.com/problemset/problem/1073/D) | `Codeforces` | `1700` | `berlandFair.js` | Key algorithmic application from Day 2026-12-16. |
| [Bessie's Birthday Cake (Hard Version)](https://codeforces.com/problemset/problem/1942/C2) | `Codeforces` | `1700` | `bessieSBirthdayCakeHardVersion.js` | Key algorithmic application from Day 2026-12-16. |
| [Toy Train (Simplified)](https://codeforces.com/problemset/problem/1129/A1) | `Codeforces` | `1700` | `toyTrainSimplified.js` | Key algorithmic application from Day 2026-12-16. |
| [Orray](https://codeforces.com/problemset/problem/1742/G) | `Codeforces` | `1500` | `orray.js` | Key algorithmic application from Day 2026-12-16. |
| [Ray Tracing](https://codeforces.com/problemset/problem/724/C) | `Codeforces` | `1800` | `rayTracing.js` | Key algorithmic application from Day 2026-12-16. |
| [Robot Vacuum Cleaner](https://codeforces.com/problemset/problem/922/D) | `Codeforces` | `1800` | `robotVacuumCleaner.js` | Key algorithmic application from Day 2026-12-16. |
| [Rating System](https://codeforces.com/problemset/problem/1845/D) | `Codeforces` | `1800` | `ratingSystem.js` | Key algorithmic application from Day 2026-12-16. |
| [Prime Swaps](https://codeforces.com/problemset/problem/432/C) | `Codeforces` | `1800` | `primeSwaps.js` | Key algorithmic application from Day 2026-12-16. |
| [Nauuo and Cards](https://codeforces.com/problemset/problem/1172/A) | `Codeforces` | `1800` | `nauuoAndCards.js` | Key algorithmic application from Day 2026-12-16. |
| [Minimum Array](https://codeforces.com/problemset/problem/1157/E) | `Codeforces` | `1700` | `minimumArray.js` | Key algorithmic application from Day 2026-12-17. |
| [Marina and Vasya](https://codeforces.com/problemset/problem/584/C) | `Codeforces` | `1700` | `marinaAndVasya.js` | Key algorithmic application from Day 2026-12-17. |
| [Different Rules](https://codeforces.com/problemset/problem/1313/B) | `Codeforces` | `1700` | `differentRules.js` | Key algorithmic application from Day 2026-12-17. |
| [Recommendations](https://codeforces.com/problemset/problem/1310/A) | `Codeforces` | `1700` | `recommendations.js` | Key algorithmic application from Day 2026-12-17. |
| [Manipulating History](https://codeforces.com/problemset/problem/1688/C) | `Codeforces` | `1700` | `manipulatingHistory.js` | Key algorithmic application from Day 2026-12-17. |
| [Matrix Cascade](https://codeforces.com/problemset/problem/1864/D) | `Codeforces` | `1700` | `matrixCascade.js` | Key algorithmic application from Day 2026-12-17. |
| [Shaass and Bookshelf](https://codeforces.com/problemset/problem/294/B) | `Codeforces` | `1700` | `shaassAndBookshelf.js` | Key algorithmic application from Day 2026-12-17. |
| [Balanced Ternary String](https://codeforces.com/problemset/problem/1102/D) | `Codeforces` | `1500` | `balancedTernaryString.js` | Key algorithmic application from Day 2026-12-17. |
| [Duff and Weight Lifting](https://codeforces.com/problemset/problem/587/A) | `Codeforces` | `1500` | `duffAndWeightLifting.js` | Key algorithmic application from Day 2026-12-17. |
| [Action Figures](https://codeforces.com/problemset/problem/2026/C) | `Codeforces` | `1500` | `actionFigures.js` | Key algorithmic application from Day 2026-12-17. |
| [Armchairs](https://codeforces.com/problemset/problem/1525/D) | `Codeforces` | `1800` | `armchairs.js` | Key algorithmic application from Day 2026-12-17. |
| [Cloud of Hashtags](https://codeforces.com/problemset/problem/777/D) | `Codeforces` | `1800` | `cloudOfHashtags.js` | Key algorithmic application from Day 2026-12-17. |
| [High Load](https://codeforces.com/problemset/problem/827/B) | `Codeforces` | `1800` | `highLoad.js` | Key algorithmic application from Day 2026-12-17. |
| [Target Infection](https://codeforces.com/problemset/problem/2271/D) | `Codeforces` | `1700` | `targetInfection.js` | Key algorithmic application from Day 2026-12-18. |
| [Disgusting + GCD (Checker Version)](https://codeforces.com/problemset/problem/2284/C2) | `Codeforces` | `1700` | `disgustingGCDCheckerVersion.js` | Key algorithmic application from Day 2026-12-18. |
| [Good Substrings](https://codeforces.com/problemset/problem/2276/E) | `Codeforces` | `1800` | `goodSubstrings.js` | Key algorithmic application from Day 2026-12-18. |
| [What Does the Cow Say?](https://codeforces.com/problemset/problem/2261/E) | `Codeforces` | `1800` | `whatDoesTheCowSay.js` | Key algorithmic application from Day 2026-12-18. |
| [Anti-Productive](https://codeforces.com/problemset/problem/2279/C) | `Codeforces` | `1800` | `antiProductive.js` | Key algorithmic application from Day 2026-12-18. |
| [Number Operating (Easy Version)](https://codeforces.com/problemset/problem/2277/D1) | `Codeforces` | `1700` | `numberOperatingEasyVersion.js` | Key algorithmic application from Day 2026-12-18. |
| [Copper Squander](https://codeforces.com/problemset/problem/2275/G) | `Codeforces` | `1900` | `copperSquander.js` | Key algorithmic application from Day 2026-12-18. |
| [Memory Cell Interception](https://codeforces.com/problemset/problem/2272/E) | `Codeforces` | `2100` | `memoryCellInterception.js` | Key algorithmic application from Day 2026-12-18. |
| [Array Emptying](https://codeforces.com/problemset/problem/2271/E) | `Codeforces` | `2100` | `arrayEmptying.js` | Key algorithmic application from Day 2026-12-18. |
| [Modular Tree](https://codeforces.com/problemset/problem/2266/G) | `Codeforces` | `2200` | `modularTree.js` | Key algorithmic application from Day 2026-12-18. |
| [MEX Replacement](https://codeforces.com/problemset/problem/2266/F) | `Codeforces` | `2000` | `mEXReplacement.js` | Key algorithmic application from Day 2026-12-18. |
| [Black Cells](https://codeforces.com/problemset/problem/2026/B) | `Codeforces` | `1300` | `blackCells.js` | Key algorithmic application from Day 2026-12-18. |
| [Appleman and Card Game](https://codeforces.com/problemset/problem/462/B) | `Codeforces` | `1300` | `applemanAndCardGame.js` | Key algorithmic application from Day 2026-12-18. |
| [Substring Game in the Lesson](https://codeforces.com/problemset/problem/1220/C) | `Codeforces` | `1300` | `substringGameInTheLesson.js` | Key algorithmic application from Day 2026-12-18. |
| [New Game](https://codeforces.com/problemset/problem/2025/C) | `Codeforces` | `1300` | `newGame.js` | Key algorithmic application from Day 2026-12-18. |
| [Adjust The Presentation (Easy Version)](https://codeforces.com/problemset/problem/2021/C1) | `Codeforces` | `1300` | `adjustThePresentationEasyVersion.js` | Key algorithmic application from Day 2026-12-18. |
| [Homecoming](https://codeforces.com/problemset/problem/1315/B) | `Codeforces` | `1300` | `homecoming.js` | Key algorithmic application from Day 2026-12-18. |
| [Lock and Unlock](https://codeforces.com/problemset/problem/2278/D) | `Codeforces` | `1200` | `lockAndUnlock.js` | Key algorithmic application from Day 2026-12-19. |
| [GCD Treasury](https://codeforces.com/problemset/problem/2267/C) | `Codeforces` | `1200` | `gCDTreasury.js` | Key algorithmic application from Day 2026-12-19. |
| [Yaroslav and Productivity](https://codeforces.com/problemset/problem/2244/D) | `Codeforces` | `1200` | `yaroslavAndProductivity.js` | Key algorithmic application from Day 2026-12-19. |
| [Palindromex](https://codeforces.com/problemset/problem/2227/D) | `Codeforces` | `1200` | `palindromex.js` | Key algorithmic application from Day 2026-12-19. |
| [Zhily and Mex and Max](https://codeforces.com/problemset/problem/2224/B) | `Codeforces` | `1200` | `zhilyAndMexAndMax.js` | Key algorithmic application from Day 2026-12-19. |
| [OIE Excursion](https://codeforces.com/problemset/problem/2220/B) | `Codeforces` | `1200` | `oIEExcursion.js` | Key algorithmic application from Day 2026-12-19. |
| [ABAB Construction](https://codeforces.com/problemset/problem/2202/B) | `Codeforces` | `1200` | `aBABConstruction.js` | Key algorithmic application from Day 2026-12-19. |
| [Sorting Game](https://codeforces.com/problemset/problem/2190/A) | `Codeforces` | `1200` | `sortingGame.js` | Key algorithmic application from Day 2026-12-19. |
| [The Curse of the Frog](https://codeforces.com/problemset/problem/2189/B) | `Codeforces` | `1200` | `theCurseOfTheFrog.js` | Key algorithmic application from Day 2026-12-19. |
| [First or Second](https://codeforces.com/problemset/problem/2178/C) | `Codeforces` | `1200` | `firstOrSecond.js` | Key algorithmic application from Day 2026-12-19. |
| [Addition on a Segment](https://codeforces.com/problemset/problem/2170/B) | `Codeforces` | `1200` | `additionOnASegment.js` | Key algorithmic application from Day 2026-12-19. |
| [Even Larger](https://codeforces.com/problemset/problem/2134/C) | `Codeforces` | `1200` | `evenLarger.js` | Key algorithmic application from Day 2026-12-19. |
| [This Is the Last Time](https://codeforces.com/problemset/problem/2126/D) | `Codeforces` | `1200` | `thisIsTheLastTime.js` | Key algorithmic application from Day 2026-12-19. |
| [Those Who Are With Us](https://codeforces.com/problemset/problem/2121/C) | `Codeforces` | `1200` | `thoseWhoAreWithUs.js` | Key algorithmic application from Day 2026-12-19. |
| [Line Segments](https://codeforces.com/problemset/problem/2119/B) | `Codeforces` | `1200` | `lineSegments.js` | Key algorithmic application from Day 2026-12-19. |
| [Place of the Olympiad](https://codeforces.com/problemset/problem/2091/D) | `Codeforces` | `1200` | `placeOfTheOlympiad.js` | Key algorithmic application from Day 2026-12-19. |
| [Two Large Bags](https://codeforces.com/problemset/problem/2067/B) | `Codeforces` | `1200` | `twoLargeBags.js` | Key algorithmic application from Day 2026-12-19. |
| [Outstanding Impressionist](https://codeforces.com/problemset/problem/2053/B) | `Codeforces` | `1200` | `outstandingImpressionist.js` | Key algorithmic application from Day 2026-12-19. |
| [Kevin and Binary Strings](https://codeforces.com/problemset/problem/2048/C) | `Codeforces` | `1200` | `kevinAndBinaryStrings.js` | Key algorithmic application from Day 2026-12-19. |
| [Swap Columns and Find a Path](https://codeforces.com/problemset/problem/2046/A) | `Codeforces` | `1200` | `swapColumnsAndFindAPath.js` | Key algorithmic application from Day 2026-12-19. |
| [Treasure Map Destruction (Constructive Version)](https://codeforces.com/problemset/problem/2259/E) | `Codeforces` | `1500` | `treasureMapDestructionConstructiveVersion.js` | Key algorithmic application from Day 2026-12-20. |
| [Chronostasis](https://codeforces.com/problemset/problem/2254/E) | `Codeforces` | `1500` | `chronostasis.js` | Key algorithmic application from Day 2026-12-20. |
| [Sum of Distinct Values in a Matrix](https://codeforces.com/problemset/problem/2253/C) | `Codeforces` | `1500` | `sumOfDistinctValuesInAMatrix.js` | Key algorithmic application from Day 2026-12-20. |
| [XOR Sorting (Easy Version)](https://codeforces.com/problemset/problem/2247/D1) | `Codeforces` | `1500` | `xorSortingEasyVersion.js` | Key algorithmic application from Day 2026-12-20. |
| [Decidophobia](https://codeforces.com/problemset/problem/2239/B) | `Codeforces` | `1600` | `decidophobia.js` | Key algorithmic application from Day 2026-12-20. |
| [Storming Arasaka](https://codeforces.com/problemset/problem/2238/D) | `Codeforces` | `1500` | `stormingArasaka.js` | Key algorithmic application from Day 2026-12-20. |
| [Fullmetal Bitchemist](https://codeforces.com/problemset/problem/2237/D) | `Codeforces` | `1600` | `fullmetalBitchemist.js` | Key algorithmic application from Day 2026-12-20. |
| [Seating Arrangement (Hard Version)](https://codeforces.com/problemset/problem/2232/C2) | `Codeforces` | `1600` | `seatingArrangementHardVersion.js` | Key algorithmic application from Day 2026-12-20. |
| [Cirno and Number (Hard Version)](https://codeforces.com/problemset/problem/2228/C2) | `Codeforces` | `1600` | `cirnoAndNumberHardVersion.js` | Key algorithmic application from Day 2026-12-20. |
| [Cirno and Number (Easy Version)](https://codeforces.com/problemset/problem/2228/C1) | `Codeforces` | `1500` | `cirnoAndNumberEasyVersion.js` | Key algorithmic application from Day 2026-12-20. |
| [Mental Monumental (Easy Version)](https://codeforces.com/problemset/problem/2226/C) | `Codeforces` | `1500` | `mentalMonumentalEasyVersion.js` | Key algorithmic application from Day 2026-12-20. |
| [One Night At Freddy's](https://codeforces.com/problemset/problem/2207/B) | `Codeforces` | `1600` | `oneNightAtFreddyS.js` | Key algorithmic application from Day 2026-12-20. |
| [Simons and Posting Blogs](https://codeforces.com/problemset/problem/2205/C) | `Codeforces` | `1500` | `simonsAndPostingBlogs.js` | Key algorithmic application from Day 2026-12-20. |
| [Test Generator](https://codeforces.com/problemset/problem/2203/C) | `Codeforces` | `1500` | `testGenerator.js` | Key algorithmic application from Day 2026-12-20. |
| [Divisive Battle](https://codeforces.com/problemset/problem/2200/E) | `Codeforces` | `1500` | `divisiveBattle.js` | Key algorithmic application from Day 2026-12-20. |
| [Table Cut](https://codeforces.com/problemset/problem/2194/D) | `Codeforces` | `1600` | `tableCut.js` | Key algorithmic application from Day 2026-12-20. |
| [Pizza Delivery](https://codeforces.com/problemset/problem/2193/F) | `Codeforces` | `1600` | `pizzaDelivery.js` | Key algorithmic application from Day 2026-12-20. |
| [The Robotic Rush](https://codeforces.com/problemset/problem/2185/E) | `Codeforces` | `1500` | `theRoboticRush.js` | Key algorithmic application from Day 2026-12-20. |
| [Tree Coloring (Easy Version)](https://codeforces.com/problemset/problem/2183/D1) | `Codeforces` | `1500` | `treeColoringEasyVersion.js` | Key algorithmic application from Day 2026-12-21. |
| [War Strategy](https://codeforces.com/problemset/problem/2183/C) | `Codeforces` | `1500` | `warStrategy.js` | Key algorithmic application from Day 2026-12-21. |
| [Christmas Tree Decoration](https://codeforces.com/problemset/problem/2182/D) | `Codeforces` | `1600` | `christmasTreeDecoration.js` | Key algorithmic application from Day 2026-12-21. |
| [Kanade's Perfect Multiples](https://codeforces.com/problemset/problem/2173/C) | `Codeforces` | `1400` | `kanadeSPerfectMultiples.js` | Key algorithmic application from Day 2026-12-21. |
| [Cluster Computing System](https://codeforces.com/problemset/problem/2172/F) | `Codeforces` | `1600` | `clusterComputingSystem.js` | Key algorithmic application from Day 2026-12-21. |
| [Rae Taylor and Trees (hard version)](https://codeforces.com/problemset/problem/2171/F) | `Codeforces` | `1600` | `raeTaylorAndTreesHardVersion.js` | Key algorithmic application from Day 2026-12-21. |
| [Rae Taylor and Trees (easy version)](https://codeforces.com/problemset/problem/2171/D) | `Codeforces` | `1400` | `raeTaylorAndTreesEasyVersion.js` | Key algorithmic application from Day 2026-12-21. |
| [Renako Amaori and XOR Game (hard version)](https://codeforces.com/problemset/problem/2171/C2) | `Codeforces` | `1400` | `renakoAmaoriAndXorGameHardVersion.js` | Key algorithmic application from Day 2026-12-21. |
| [Quotient and Remainder](https://codeforces.com/problemset/problem/2170/C) | `Codeforces` | `1300` | `quotientAndRemainder.js` | Key algorithmic application from Day 2026-12-21. |
| [khba Loves to Sleep!](https://codeforces.com/problemset/problem/2167/E) | `Codeforces` | `1600` | `khbaLovesToSleep.js` | Key algorithmic application from Day 2026-12-21. |
| [Cyclic Merging](https://codeforces.com/problemset/problem/2165/A) | `Codeforces` | `1300` | `cyclicMerging.js` | Key algorithmic application from Day 2026-12-21. |
| [Dungeon](https://codeforces.com/problemset/problem/2164/C) | `Codeforces` | `1400` | `dungeon.js` | Key algorithmic application from Day 2026-12-21. |
| [Beautiful Palindromes](https://codeforces.com/problemset/problem/2162/E) | `Codeforces` | `1600` | `beautifulPalindromes.js` | Key algorithmic application from Day 2026-12-21. |
| [Annoying Game](https://codeforces.com/problemset/problem/2158/C) | `Codeforces` | `1400` | `annoyingGame.js` | Key algorithmic application from Day 2026-12-21. |
| [Billion Players Game](https://codeforces.com/problemset/problem/2157/D) | `Codeforces` | `1600` | `billionPlayersGame.js` | Key algorithmic application from Day 2026-12-21. |
| [Meximum Array 2](https://codeforces.com/problemset/problem/2157/C) | `Codeforces` | `1400` | `meximumArray2.js` | Key algorithmic application from Day 2026-12-21. |
| [Maximum GCD on Whiteboard](https://codeforces.com/problemset/problem/2156/C) | `Codeforces` | `1400` | `maximumGcdOnWhiteboard.js` | Key algorithmic application from Day 2026-12-21. |
| [The Ancient Wizards' Capes](https://codeforces.com/problemset/problem/2155/C) | `Codeforces` | `1600` | `theAncientWizardsCapes.js` | Key algorithmic application from Day 2026-12-21. |
| [No Cost Too Great (Easy Version)](https://codeforces.com/problemset/problem/2154/C1) | `Codeforces` | `1400` | `noCostTooGreatEasyVersion.js` | Key algorithmic application from Day 2026-12-21. |
| [Symmetrical Polygons](https://codeforces.com/problemset/problem/2153/C) | `Codeforces` | `1500` | `symmetricalPolygons.js` | Key algorithmic application from Day 2026-12-21. |
| [Rabbits](https://codeforces.com/problemset/problem/2147/C) | `Codeforces` | `1500` | `rabbits.js` | Key algorithmic application from Day 2026-12-21. |
| [Max Sum OR (Easy Version)](https://codeforces.com/problemset/problem/2146/D1) | `Codeforces` | `1500` | `maxSumOrEasyVersion.js` | Key algorithmic application from Day 2026-12-21. |
| [Max Tree](https://codeforces.com/problemset/problem/2143/C) | `Codeforces` | `1300` | `maxTree.js` | Key algorithmic application from Day 2026-12-21. |
| [Ultimate Value](https://codeforces.com/problemset/problem/2140/C) | `Codeforces` | `1500` | `ultimateValue.js` | Key algorithmic application from Day 2026-12-22. |
| [Adjacent XOR](https://codeforces.com/problemset/problem/2131/E) | `Codeforces` | `1400` | `adjacentXor.js` | Key algorithmic application from Day 2026-12-22. |
| [Arboris Contractio](https://codeforces.com/problemset/problem/2131/D) | `Codeforces` | `1400` | `arborisContractio.js` | Key algorithmic application from Day 2026-12-22. |
| [Stay or Mirror](https://codeforces.com/problemset/problem/2129/B) | `Codeforces` | `1600` | `stayOrMirror.js` | Key algorithmic application from Day 2026-12-22. |
| [Double Perspective](https://codeforces.com/problemset/problem/2129/A) | `Codeforces` | `1300` | `doublePerspective.js` | Key algorithmic application from Day 2026-12-22. |
| [Sum of LDS](https://codeforces.com/problemset/problem/2128/D) | `Codeforces` | `1600` | `sumOfLds.js` | Key algorithmic application from Day 2026-12-22. |
| [Trip Shopping](https://codeforces.com/problemset/problem/2127/C) | `Codeforces` | `1400` | `tripShopping.js` | Key algorithmic application from Day 2026-12-22. |
| [Hamiiid, Haaamid... Hamid?](https://codeforces.com/problemset/problem/2127/B) | `Codeforces` | `1300` | `hamiiidHaaamidHamid.js` | Key algorithmic application from Day 2026-12-22. |
| [Sponsor of Your Problems](https://codeforces.com/problemset/problem/2121/E) | `Codeforces` | `1500` | `sponsorOfYourProblems.js` | Key algorithmic application from Day 2026-12-22. |
| [Divine Tree](https://codeforces.com/problemset/problem/2120/C) | `Codeforces` | `1400` | `divineTree.js` | Key algorithmic application from Day 2026-12-22. |
| [Make It Beautiful](https://codeforces.com/problemset/problem/2118/C) | `Codeforces` | `1300` | `makeItBeautiful.js` | Key algorithmic application from Day 2026-12-22. |
| [Lost Soul](https://codeforces.com/problemset/problem/2117/E) | `Codeforces` | `1600` | `lostSoul.js` | Key algorithmic application from Day 2026-12-22. |
| [Gellyfish and Baby's Breath](https://codeforces.com/problemset/problem/2116/B) | `Codeforces` | `1300` | `gellyfishAndBabySBreath.js` | Key algorithmic application from Day 2026-12-22. |
| [Kirei Attacks the Estate](https://codeforces.com/problemset/problem/2114/E) | `Codeforces` | `1400` | `kireiAttacksTheEstate.js` | Key algorithmic application from Day 2026-12-22. |
| [Come a Little Closer](https://codeforces.com/problemset/problem/2114/D) | `Codeforces` | `1400` | `comeALittleCloser.js` | Key algorithmic application from Day 2026-12-22. |
| [Creating a Schedule](https://codeforces.com/problemset/problem/2111/D) | `Codeforces` | `1400` | `creatingASchedule.js` | Key algorithmic application from Day 2026-12-22. |
| [Neo's Escape](https://codeforces.com/problemset/problem/2108/C) | `Codeforces` | `1500` | `neoSEscape.js` | Key algorithmic application from Day 2026-12-22. |
| [Flower Boy](https://codeforces.com/problemset/problem/2106/D) | `Codeforces` | `1500` | `flowerBoy.js` | Key algorithmic application from Day 2026-12-22. |
| [Median Splits](https://codeforces.com/problemset/problem/2103/C) | `Codeforces` | `1600` | `medianSplits.js` | Key algorithmic application from Day 2026-12-22. |
| [Min Max MEX](https://codeforces.com/problemset/problem/2093/E) | `Codeforces` | `1500` | `minMaxMex.js` | Key algorithmic application from Day 2026-12-22. |
| [Disappearing Permutation](https://codeforces.com/problemset/problem/2086/C) | `Codeforces` | `1300` | `disappearingPermutation.js` | Key algorithmic application from Day 2026-12-22. |
| [Do You Love Your Hero and His Two-Hit Multi-Target Attacks?](https://codeforces.com/problemset/problem/2072/E) | `Codeforces` | `1500` | `doYouLoveYourHeroAndHisTwoHitMultiTargetAttacks.js` | Key algorithmic application from Day 2026-12-22. |
| [Devyatkino](https://codeforces.com/problemset/problem/2067/C) | `Codeforces` | `1500` | `devyatkino.js` | Key algorithmic application from Day 2026-12-22. |
| [Trip to the Olympiad](https://codeforces.com/problemset/problem/2057/C) | `Codeforces` | `1500` | `tripToTheOlympiad.js` | Key algorithmic application from Day 2026-12-22. |
| [Catch the Bus](https://www.codechef.com/problems/DISRUN) | `CodeChef` | `1500 (DSAMONDAY034)` | `catchTheBus.js` | Bucket trainers by arrival day and sweep days `1..D` with a max-heap ordered by sadness `Si`; each day schedule one lecture from the highest-sadness available trainer, yielding `totalSad - saved` in $O((N+D)\log N)$. |
| [Max Median](https://www.codechef.com/problems/MIDMATCH) | `CodeChef` | `1647 (DSAMONDAY034)` | `maxMedian.js` | To maximize the median of `N` (odd) pair sums `A_i + B_j`, sort both arrays and pair the largest `h+1` of `A` oppositely with the largest `h+1` of `B`: `min_{j=0..h} (A[h+j] + B[N-1-j])`. |
| [Digital string maximization](https://codeforces.com/problemset/problem/2050/D) | `Codeforces` | `1300` | `digitalStringMaximization.js` | Key algorithmic application from Day 2026-12-23. |
| [Kousuke's Assignment](https://codeforces.com/problemset/problem/2033/D) | `Codeforces` | `1300` | `kousukeSAssignment.js` | Key algorithmic application from Day 2026-12-23. |
| [Maximize Mex](https://codeforces.com/problemset/problem/2021/B) | `Codeforces` | `1200` | `maximizeMex.js` | Key algorithmic application from Day 2026-12-23. |
| [Turtle and a MEX Problem (Easy Version)](https://codeforces.com/problemset/problem/2003/D1) | `Codeforces` | `1500` | `turtleAndAMexProblemEasyVersion.js` | Key algorithmic application from Day 2026-12-23. |
| [Photoshoot for Gorillas](https://codeforces.com/problemset/problem/2000/E) | `Codeforces` | `1400` | `photoshootForGorillas.js` | Key algorithmic application from Day 2026-12-23. |
| [Maximize the Root](https://codeforces.com/problemset/problem/1997/D) | `Codeforces` | `1500` | `maximizeTheRoot.js` | Key algorithmic application from Day 2026-12-23. |
| [Test of Love](https://codeforces.com/problemset/problem/1992/D) | `Codeforces` | `1200` | `testOfLove.js` | Key algorithmic application from Day 2026-12-23. |
| [Absolute Zero](https://codeforces.com/problemset/problem/1991/C) | `Codeforces` | `1300` | `absoluteZero.js` | Key algorithmic application from Day 2026-12-23. |
| [Array Craft](https://codeforces.com/problemset/problem/1990/B) | `Codeforces` | `1200` | `arrayCraft.js` | Key algorithmic application from Day 2026-12-23. |
| [Two Movies](https://codeforces.com/problemset/problem/1989/C) | `Codeforces` | `1400` | `twoMovies.js` | Key algorithmic application from Day 2026-12-23. |
| [Increasing Sequence with Fixed OR](https://codeforces.com/problemset/problem/1988/C) | `Codeforces` | `1300` | `increasingSequenceWithFixedOr.js` | Key algorithmic application from Day 2026-12-23. |
| [Basil's Garden](https://codeforces.com/problemset/problem/1987/C) | `Codeforces` | `1200` | `basilSGarden.js` | Key algorithmic application from Day 2026-12-23. |
| [Mathematical Problem](https://codeforces.com/problemset/problem/1986/D) | `Codeforces` | `1400` | `mathematicalProblem.js` | Key algorithmic application from Day 2026-12-23. |
| [Corner Twist](https://codeforces.com/problemset/problem/1983/B) | `Codeforces` | `1200` | `cornerTwist.js` | Key algorithmic application from Day 2026-12-23. |
| [Chamo and Mocha's Array](https://codeforces.com/problemset/problem/1975/C) | `Codeforces` | `1200` | `chamoAndMochaSArray.js` | Key algorithmic application from Day 2026-12-23. |
| [Inhabitant of the Deep Sea](https://codeforces.com/problemset/problem/1955/C) | `Codeforces` | `1300` | `inhabitantOfTheDeepSea.js` | Key algorithmic application from Day 2026-12-23. |
| [Battle Cows](https://codeforces.com/problemset/problem/1951/B) | `Codeforces` | `1200` | `battleCows.js` | Key algorithmic application from Day 2026-12-23. |
| [Seraphim the Owl](https://codeforces.com/problemset/problem/1945/D) | `Codeforces` | `1300` | `seraphimTheOwl.js` | Key algorithmic application from Day 2026-12-23. |
| [Bessie's Birthday Cake (Easy Version)](https://codeforces.com/problemset/problem/1942/C1) | `Codeforces` | `1300` | `bessieSBirthdayCakeEasyVersion.js` | Key algorithmic application from Day 2026-12-23. |
| [Turtle Tenacity: Continual Mods](https://codeforces.com/problemset/problem/1933/D) | `Codeforces` | `1200` | `turtleTenacityContinualMods.js` | Key algorithmic application from Day 2026-12-23. |
| [Sasha and the Casino](https://codeforces.com/problemset/problem/1929/C) | `Codeforces` | `1400` | `sashaAndTheCasino.js` | Key algorithmic application from Day 2026-12-23. |
| [Did We Get Everything Covered?](https://codeforces.com/problemset/problem/1924/A) | `Codeforces` | `1500` | `didWeGetEverythingCovered.js` | Key algorithmic application from Day 2026-12-23. |
| [Grouping Increases](https://codeforces.com/problemset/problem/1919/C) | `Codeforces` | `1400` | `groupingIncreases.js` | Key algorithmic application from Day 2026-12-24. |
| [Romantic Glasses](https://codeforces.com/problemset/problem/1915/E) | `Codeforces` | `1300` | `romanticGlasses.js` | Key algorithmic application from Day 2026-12-24. |
| [Game with Multiset](https://codeforces.com/problemset/problem/1913/C) | `Codeforces` | `1300` | `gameWithMultiset.js` | Key algorithmic application from Day 2026-12-24. |
| [Heavy Intervals](https://codeforces.com/problemset/problem/1909/C) | `Codeforces` | `1400` | `heavyIntervals.js` | Key algorithmic application from Day 2026-12-24. |
| [StORage room](https://codeforces.com/problemset/problem/1903/B) | `Codeforces` | `1200` | `storageRoom.js` | Key algorithmic application from Day 2026-12-24. |
| [Insert and Equalize](https://codeforces.com/problemset/problem/1902/C) | `Codeforces` | `1300` | `insertAndEqualize.js` | Key algorithmic application from Day 2026-12-24. |
| [Smilo and Monsters](https://codeforces.com/problemset/problem/1891/C) | `Codeforces` | `1500` | `smiloAndMonsters.js` | Key algorithmic application from Day 2026-12-24. |
| [Make it Alternating](https://codeforces.com/problemset/problem/1879/C) | `Codeforces` | `1300` | `makeItAlternating.js` | Key algorithmic application from Day 2026-12-24. |
| [Friendly Arrays](https://codeforces.com/problemset/problem/1870/B) | `Codeforces` | `1200` | `friendlyArrays.js` | Key algorithmic application from Day 2026-12-24. |
| [Strong Password](https://codeforces.com/problemset/problem/1845/C) | `Codeforces` | `1400` | `strongPassword.js` | Key algorithmic application from Day 2026-12-24. |
| [Game with Reversing](https://codeforces.com/problemset/problem/1834/C) | `Codeforces` | `1200` | `gameWithReversing.js` | Key algorithmic application from Day 2026-12-24. |
| [Trust Nobody](https://codeforces.com/problemset/problem/1826/A) | `Codeforces` | `1200` | `trustNobody.js` | Key algorithmic application from Day 2026-12-24. |
| [Almost Increasing Subsequence](https://codeforces.com/problemset/problem/1817/A) | `Codeforces` | `1500` | `almostIncreasingSubsequence.js` | Key algorithmic application from Day 2026-12-24. |
| [Equalize by Divide](https://codeforces.com/problemset/problem/1799/B) | `Codeforces` | `1200` | `equalizeByDivide.js` | Key algorithmic application from Day 2026-12-24. |
| [Scoring Subsequences](https://codeforces.com/problemset/problem/1794/C) | `Codeforces` | `1300` | `scoringSubsequences.js` | Key algorithmic application from Day 2026-12-24. |
| [Matryoshkas](https://codeforces.com/problemset/problem/1790/D) | `Codeforces` | `1200` | `matryoshkas.js` | Key algorithmic application from Day 2026-12-24. |
| [Introduction to the Niche Internet](https://codeforces.com/problemset/problem/2284/B) | `Codeforces` | `1100` | `introductionToTheNicheInternet.js` | Key algorithmic application from Day 2026-12-25. |
| [Backrooms Hill](https://codeforces.com/problemset/problem/2267/D) | `Codeforces` | `1400` | `backroomsHill2.js` | Key algorithmic application from Day 2026-12-25. |
| [What's the Capital of France?](https://codeforces.com/problemset/problem/2261/B) | `Codeforces` | `1100` | `whatSTheCapitalOfFrance.js` | Key algorithmic application from Day 2026-12-25. |
| [Always Changing](https://codeforces.com/problemset/problem/2252/B) | `Codeforces` | `1100` | `alwaysChanging.js` | Key algorithmic application from Day 2026-12-25. |
| [Inversion of a Subsequence](https://codeforces.com/problemset/problem/2247/C) | `Codeforces` | `1100` | `inversionOfASubsequence.js` | Key algorithmic application from Day 2026-12-25. |
| [Delete and Concatenate](https://codeforces.com/problemset/problem/2245/B) | `Codeforces` | `1100` | `deleteAndConcatenate.js` | Key algorithmic application from Day 2026-12-25. |
| [Stepan and Permutation](https://codeforces.com/problemset/problem/2244/C) | `Codeforces` | `1100` | `stepanAndPermutation.js` | Key algorithmic application from Day 2026-12-25. |
| [An Alternative Way](https://codeforces.com/problemset/problem/2241/D) | `Codeforces` | `1100` | `anAlternativeWay.js` | Key algorithmic application from Day 2026-12-25. |
| [Red-Black Pairs](https://codeforces.com/problemset/problem/2225/C) | `Codeforces` | `1100` | `redBlackPairs.js` | Key algorithmic application from Day 2026-12-25. |
| [Artistic Balance Tree](https://codeforces.com/problemset/problem/2222/B) | `Codeforces` | `1100` | `artisticBalanceTree.js` | Key algorithmic application from Day 2026-12-25. |
| [Mickey Mouse Constructive](https://codeforces.com/problemset/problem/2211/B) | `Codeforces` | `1100` | `mickeyMouseConstructive.js` | Key algorithmic application from Day 2026-12-25. |
| [Cyclists](https://codeforces.com/problemset/problem/2208/B) | `Codeforces` | `1100` | `cyclists.js` | Key algorithmic application from Day 2026-12-25. |
| [Dice Roll Sequence](https://codeforces.com/problemset/problem/2195/C) | `Codeforces` | `1100` | `diceRollSequence.js` | Key algorithmic application from Day 2026-12-25. |
| [Drifting Away](https://codeforces.com/problemset/problem/2169/B) | `Codeforces` | `1100` | `driftingAway.js` | Key algorithmic application from Day 2026-12-25. |
| [Distinct Elements](https://codeforces.com/problemset/problem/2160/B) | `Codeforces` | `1100` | `distinctElements2.js` | Key algorithmic application from Day 2026-12-25. |
| [Array Replacement](https://codeforces.com/problemset/problem/2252/D) | `Codeforces` | `1700` | `arrayReplacement.js` | Key algorithmic application from Day 2026-12-26. |
| [Anya Loves Trees!](https://codeforces.com/problemset/problem/2244/F) | `Codeforces` | `1700` | `anyaLovesTrees.js` | Key algorithmic application from Day 2026-12-26. |
| [A Bit Odd](https://codeforces.com/problemset/problem/2241/F) | `Codeforces` | `1700` | `aBitOdd.js` | Key algorithmic application from Day 2026-12-26. |
| [Good Schedule](https://codeforces.com/problemset/problem/2230/D) | `Codeforces` | `1700` | `goodSchedule.js` | Key algorithmic application from Day 2026-12-26. |
| [Me When Median Problem](https://codeforces.com/problemset/problem/2229/D) | `Codeforces` | `1700` | `meWhenMedianProblem.js` | Key algorithmic application from Day 2026-12-26. |
| [It Just Keeps Going Sideways](https://codeforces.com/problemset/problem/2227/F) | `Codeforces` | `1700` | `itJustKeepsGoingSideways.js` | Key algorithmic application from Day 2026-12-26. |
| [Interval Mod](https://codeforces.com/problemset/problem/2215/A) | `Codeforces` | `1700` | `intervalMod.js` | Key algorithmic application from Day 2026-12-26. |
| [Simons and Beating Peaks](https://codeforces.com/problemset/problem/2205/D) | `Codeforces` | `1700` | `simonsAndBeatingPeaks.js` | Key algorithmic application from Day 2026-12-26. |
| [Divisibility Game](https://codeforces.com/problemset/problem/2203/D) | `Codeforces` | `1700` | `divisibilityGame.js` | Key algorithmic application from Day 2026-12-26. |
| [Xmas or Hysteria](https://codeforces.com/problemset/problem/2178/D) | `Codeforces` | `1700` | `xmasOrHysteria.js` | Key algorithmic application from Day 2026-12-26. |
| [Siga ta Kymata](https://codeforces.com/problemset/problem/2163/B) | `Codeforces` | `1700` | `sigaTaKymata.js` | Key algorithmic application from Day 2026-12-26. |
| [Division Versus Addition](https://codeforces.com/problemset/problem/2152/D) | `Codeforces` | `1700` | `divisionVersusAddition.js` | Key algorithmic application from Day 2026-12-26. |
| [Game on Array](https://codeforces.com/problemset/problem/2147/D) | `Codeforces` | `1700` | `gameOnArray.js` | Key algorithmic application from Day 2026-12-26. |
| [Merging the Sets](https://codeforces.com/problemset/problem/2146/B) | `Codeforces` | `1100` | `mergingTheSets.js` | Key algorithmic application from Day 2026-12-26. |
| [Arithmetics Competition](https://codeforces.com/problemset/problem/2132/E) | `Codeforces` | `1700` | `arithmeticsCompetition.js` | Key algorithmic application from Day 2026-12-26. |
| [Deque Process](https://codeforces.com/problemset/problem/2128/B) | `Codeforces` | `1100` | `dequeProcess.js` | Key algorithmic application from Day 2026-12-26. |
| [I Will Definitely Make It](https://codeforces.com/problemset/problem/2126/C) | `Codeforces` | `1100` | `iWillDefinitelyMakeIt.js` | Key algorithmic application from Day 2026-12-26. |
| [Make a Palindrome](https://codeforces.com/problemset/problem/2124/D) | `Codeforces` | `1700` | `makeAPalindrome.js` | Key algorithmic application from Day 2026-12-27. |
| [Pile Shuffling](https://codeforces.com/problemset/problem/2122/B) | `Codeforces` | `1100` | `pileShuffling.js` | Key algorithmic application from Day 2026-12-27. |
| [Manhattan Pairs](https://codeforces.com/problemset/problem/2122/C) | `Codeforces` | `1700` | `manhattanPairs.js` | Key algorithmic application from Day 2026-12-27. |
| [Smilo and Minecraft](https://codeforces.com/problemset/problem/2113/C) | `Codeforces` | `1700` | `smiloAndMinecraft.js` | Key algorithmic application from Day 2026-12-27. |
| [Racing](https://codeforces.com/problemset/problem/2110/C) | `Codeforces` | `1400` | `racing2.js` | Key algorithmic application from Day 2026-12-27. |
| [Fewer Batteries](https://codeforces.com/problemset/problem/2110/D) | `Codeforces` | `1700` | `fewerBatteries.js` | Key algorithmic application from Day 2026-12-27. |
| [Apples in Boxes](https://codeforces.com/problemset/problem/2107/B) | `Codeforces` | `1100` | `applesInBoxes.js` | Key algorithmic application from Day 2026-12-27. |
| [Unpleasant Strings](https://codeforces.com/problemset/problem/2104/E) | `Codeforces` | `1700` | `unpleasantStrings.js` | Key algorithmic application from Day 2026-12-27. |
| [Binary Typewriter](https://codeforces.com/problemset/problem/2103/B) | `Codeforces` | `1100` | `binaryTypewriter.js` | Key algorithmic application from Day 2026-12-27. |
| [Wonderful Gloves](https://codeforces.com/problemset/problem/2096/B) | `Codeforces` | `1100` | `wonderfulGloves.js` | Key algorithmic application from Day 2026-12-27. |
| [Tung Tung Sahur](https://codeforces.com/problemset/problem/2094/D) | `Codeforces` | `1100` | `tungTungSahur.js` | Key algorithmic application from Day 2026-12-27. |
| [Dining Hall](https://codeforces.com/problemset/problem/2090/C) | `Codeforces` | `1700` | `diningHall.js` | Key algorithmic application from Day 2026-12-27. |
| [Large Array and Segments](https://codeforces.com/problemset/problem/2086/B) | `Codeforces` | `1100` | `largeArrayAndSegments.js` | Key algorithmic application from Day 2026-12-27. |
| [MIN = GCD](https://codeforces.com/problemset/problem/2084/B) | `Codeforces` | `1100` | `minGcd.js` | Key algorithmic application from Day 2026-12-27. |
| [XOR and Triangle](https://codeforces.com/problemset/problem/2074/C) | `Codeforces` | `1100` | `xorAndTriangle.js` | Key algorithmic application from Day 2026-12-27. |
| [Perfecto](https://codeforces.com/problemset/problem/2071/B) | `Codeforces` | `1100` | `perfecto.js` | Key algorithmic application from Day 2026-12-27. |
| [Skibidus and Fanum Tax (easy version)](https://codeforces.com/problemset/problem/2065/C1) | `Codeforces` | `1100` | `skibidusAndFanumTaxEasyVersion.js` | Key algorithmic application from Day 2026-12-27. |
| [Subsequence Update](https://codeforces.com/problemset/problem/2063/B) | `Codeforces` | `1100` | `subsequenceUpdate.js` | Key algorithmic application from Day 2026-12-27. |
| [Scrambled Scrabble](https://codeforces.com/problemset/problem/2045/A) | `Codeforces` | `1700` | `scrambledScrabble.js` | Key algorithmic application from Day 2026-12-27. |
| [Harder Problem](https://codeforces.com/problemset/problem/2044/D) | `Codeforces` | `1100` | `harderProblem.js` | Key algorithmic application from Day 2026-12-27. |
| [Blush](https://codeforces.com/problemset/problem/2292/E) | `Codeforces` | `1600` | `blush.js` | Key algorithmic application from Day 2026-12-28. |
| [Letters Down](https://codeforces.com/problemset/problem/2290/D) | `Codeforces` | `1100` | `lettersDown.js` | Key algorithmic application from Day 2026-12-28. |
| [Extra Road](https://codeforces.com/problemset/problem/2290/H) | `Codeforces` | `1700` | `extraRoad.js` | Key algorithmic application from Day 2026-12-28. |
| [Problem from Yuzhnouralsk](https://codeforces.com/problemset/problem/2289/D) | `Codeforces` | `1700` | `problemFromYuzhnouralsk.js` | Key algorithmic application from Day 2026-12-28. |
| [Reimu Hakurei and the Youkai](https://codeforces.com/problemset/problem/2288/C) | `Codeforces` | `1200` | `reimuHakureiAndTheYoukai.js` | Key algorithmic application from Day 2026-12-28. |
| [Satori Komeiji and the Metro](https://codeforces.com/problemset/problem/2287/B) | `Codeforces` | `1700` | `satoriKomeijiAndTheMetro.js` | Key algorithmic application from Day 2026-12-28. |
| [A TRUE Battle](https://codeforces.com/problemset/problem/2030/C) | `Codeforces` | `1100` | `aTrueBattle.js` | Key algorithmic application from Day 2026-12-28. |
| [New Rating](https://codeforces.com/problemset/problem/2029/C) | `Codeforces` | `1700` | `newRating.js` | Key algorithmic application from Day 2026-12-28. |
| [Stalin Sort](https://codeforces.com/problemset/problem/2027/B) | `Codeforces` | `1100` | `stalinSort.js` | Key algorithmic application from Day 2026-12-28. |
| [The Endspeaker (Easy Version)](https://codeforces.com/problemset/problem/2027/D1) | `Codeforces` | `1700` | `theEndspeakerEasyVersion.js` | Key algorithmic application from Day 2026-12-28. |
| [Robin Hood in Town](https://codeforces.com/problemset/problem/2014/C) | `Codeforces` | `1100` | `robinHoodInTown.js` | Key algorithmic application from Day 2026-12-28. |
| [Splitting Items](https://codeforces.com/problemset/problem/2004/C) | `Codeforces` | `1100` | `splittingItems.js` | Key algorithmic application from Day 2026-12-28. |
| [Slavic's Exam](https://codeforces.com/problemset/problem/1999/D) | `Codeforces` | `1100` | `slavicSExam.js` | Key algorithmic application from Day 2026-12-28. |
| [Bouquet (Easy Version)](https://codeforces.com/problemset/problem/1995/B1) | `Codeforces` | `1100` | `bouquetEasyVersion.js` | Key algorithmic application from Day 2026-12-28. |
| [Bouquet (Hard Version)](https://codeforces.com/problemset/problem/1995/B2) | `Codeforces` | `1700` | `bouquetHardVersion.js` | Key algorithmic application from Day 2026-12-28. |
| [Fun Game](https://codeforces.com/problemset/problem/1994/B) | `Codeforces` | `1100` | `funGame.js` | Key algorithmic application from Day 2026-12-28. |
| [Parity and Sum](https://codeforces.com/problemset/problem/1993/B) | `Codeforces` | `1100` | `parityAndSum.js` | Key algorithmic application from Day 2026-12-28. |
| [Update Queries](https://codeforces.com/problemset/problem/1986/C) | `Codeforces` | `1100` | `updateQueries.js` | Key algorithmic application from Day 2026-12-28. |
| [Magnitude (Hard Version)](https://codeforces.com/problemset/problem/1984/C2) | `Codeforces` | `1700` | `magnitudeHardVersion.js` | Key algorithmic application from Day 2026-12-29. |
| [Increase/Decrease/Copy](https://codeforces.com/problemset/problem/1976/B) | `Codeforces` | `1100` | `increaseDecreaseCopy.js` | Key algorithmic application from Day 2026-12-29. |
| [Cat, Fox and Double Maximum](https://codeforces.com/problemset/problem/1973/C) | `Codeforces` | `1700` | `catFoxAndDoubleMaximum.js` | Key algorithmic application from Day 2026-12-29. |
| [Binary Cut](https://codeforces.com/problemset/problem/1971/D) | `Codeforces` | `1100` | `binaryCut.js` | Key algorithmic application from Day 2026-12-29. |
| [Permutation Game](https://codeforces.com/problemset/problem/1968/D) | `Codeforces` | `1300` | `permutationGame2.js` | Key algorithmic application from Day 2026-12-29. |
| [A BIT of a Construction](https://codeforces.com/problemset/problem/1957/B) | `Codeforces` | `1100` | `aBitOfAConstruction.js` | Key algorithmic application from Day 2026-12-29. |
| [Array Fix](https://codeforces.com/problemset/problem/1948/B) | `Codeforces` | `1100` | `arrayFix.js` | Key algorithmic application from Day 2026-12-29. |
| [Binary Search](https://codeforces.com/problemset/problem/1945/E) | `Codeforces` | `1700` | `binarySearch2.js` | Key algorithmic application from Day 2026-12-29. |
| [Very Different Array](https://codeforces.com/problemset/problem/1921/D) | `Codeforces` | `1100` | `veryDifferentArray.js` | Key algorithmic application from Day 2026-12-29. |
| [Triangle Construction](https://codeforces.com/problemset/problem/1906/M) | `Codeforces` | `1700` | `triangleConstruction.js` | Key algorithmic application from Day 2026-12-29. |
| [Begginer's Zelda](https://codeforces.com/problemset/problem/1905/B) | `Codeforces` | `1100` | `begginerSZelda.js` | Key algorithmic application from Day 2026-12-29. |
| [Largest Subsequence](https://codeforces.com/problemset/problem/1905/C) | `Codeforces` | `1400` | `largestSubsequence2.js` | Key algorithmic application from Day 2026-12-29. |
| [Collecting Game](https://codeforces.com/problemset/problem/1904/B) | `Codeforces` | `1100` | `collectingGame.js` | Key algorithmic application from Day 2026-12-29. |
| [Maximum And Queries (easy version)](https://codeforces.com/problemset/problem/1903/D1) | `Codeforces` | `1700` | `maximumAndQueriesEasyVersion.js` | Key algorithmic application from Day 2026-12-29. |
| [Yarik and Array](https://codeforces.com/problemset/problem/1899/C) | `Codeforces` | `1100` | `yarikAndArray.js` | Key algorithmic application from Day 2026-12-29. |
| [Separate Lily Pads](https://codeforces.com/problemset/problem/2305/D) | `Codeforces` | `1300` | `separateLilyPads.js` | Key algorithmic application from Day 2026-12-30. |
| [No Trace](https://codeforces.com/problemset/problem/2305/E) | `Codeforces` | `1400` | `noTrace.js` | Key algorithmic application from Day 2026-12-30. |
| [Tour Guides](https://codeforces.com/problemset/problem/2305/F) | `Codeforces` | `1600` | `tourGuides.js` | Key algorithmic application from Day 2026-12-30. |
| [Leaf Fall and a Bird (Easy Version)](https://codeforces.com/problemset/problem/2305/G1) | `Codeforces` | `1700` | `leafFallAndABirdEasyVersion.js` | Key algorithmic application from Day 2026-12-30. |
| [Monkey on Trees (Easy Version)](https://codeforces.com/problemset/problem/2303/D1) | `Codeforces` | `1400` | `monkeyOnTreesEasyVersion.js` | Key algorithmic application from Day 2026-12-30. |
| [Ooowl](https://codeforces.com/problemset/problem/2302/A) | `Codeforces` | `1100` | `ooowl.js` | Key algorithmic application from Day 2026-12-30. |
| [Monkey on Trees (Hard Version)](https://codeforces.com/problemset/problem/2302/B) | `Codeforces` | `1700` | `monkeyOnTreesHardVersion.js` | Key algorithmic application from Day 2026-12-30. |
| [The Hole Story](https://codeforces.com/problemset/problem/2299/I) | `Codeforces` | `1700` | `theHoleStory.js` | Key algorithmic application from Day 2026-12-30. |
| [Packing Hats](https://codeforces.com/problemset/problem/2299/L) | `Codeforces` | `1600` | `packingHats.js` | Key algorithmic application from Day 2026-12-30. |
| [Doremy's Connecting Plan](https://codeforces.com/problemset/problem/1889/B) | `Codeforces` | `1700` | `doremySConnectingPlan.js` | Key algorithmic application from Day 2026-12-30. |
| [Haunted House](https://codeforces.com/problemset/problem/1884/B) | `Codeforces` | `1100` | `hauntedHouse.js` | Key algorithmic application from Day 2026-12-30. |
| [Medium Design](https://codeforces.com/problemset/problem/1884/C) | `Codeforces` | `1700` | `mediumDesign.js` | Key algorithmic application from Day 2026-12-30. |
| [Candy Party (Easy Version)](https://codeforces.com/problemset/problem/1868/B1) | `Codeforces` | `1700` | `candyPartyEasyVersion.js` | Key algorithmic application from Day 2026-12-30. |
| [Swap and Reverse](https://codeforces.com/problemset/problem/1864/B) | `Codeforces` | `1100` | `swapAndReverse.js` | Key algorithmic application from Day 2026-12-30. |
| [Split Sort](https://codeforces.com/problemset/problem/1863/B) | `Codeforces` | `1100` | `splitSort.js` | Key algorithmic application from Day 2026-12-30. |
| [The Third Letter](https://codeforces.com/problemset/problem/1850/H) | `Codeforces` | `1700` | `theThirdLetter.js` | Key algorithmic application from Day 2026-12-31. |
| [Tenzing and Books](https://codeforces.com/problemset/problem/1842/B) | `Codeforces` | `1100` | `tenzingAndBooks.js` | Key algorithmic application from Day 2026-12-31. |
| [Lamps](https://codeforces.com/problemset/problem/1839/B) | `Codeforces` | `1100` | `lamps.js` | Key algorithmic application from Day 2026-12-31. |
| [Astrophysicists](https://codeforces.com/problemset/problem/1836/B) | `Codeforces` | `1100` | `astrophysicists.js` | Key algorithmic application from Day 2026-12-31. |
| [Sort the Subarray](https://codeforces.com/problemset/problem/1821/B) | `Codeforces` | `1100` | `sortTheSubarray.js` | Key algorithmic application from Day 2026-12-31. |
| [Subsequence Addition (Hard Version)](https://codeforces.com/problemset/problem/1807/G2) | `Codeforces` | `1100` | `subsequenceAdditionHardVersion.js` | Key algorithmic application from Day 2026-12-31. |
| [Powering the Hero (hard version)](https://codeforces.com/problemset/problem/1800/C2) | `Codeforces` | `1100` | `poweringTheHeroHardVersion.js` | Key algorithmic application from Day 2026-12-31. |
| [Double Lexicographically Minimum](https://codeforces.com/problemset/problem/1799/C) | `Codeforces` | `1700` | `doubleLexicographicallyMinimum.js` | Key algorithmic application from Day 2026-12-31. |
| [Negatives and Positives](https://codeforces.com/problemset/problem/1791/E) | `Codeforces` | `1100` | `negativesAndPositives.js` | Key algorithmic application from Day 2026-12-31. |
| [Sum of Two Numbers](https://codeforces.com/problemset/problem/1788/B) | `Codeforces` | `1100` | `sumOfTwoNumbers.js` | Key algorithmic application from Day 2026-12-31. |
| [Number Factorization](https://codeforces.com/problemset/problem/1787/B) | `Codeforces` | `1100` | `numberFactorization.js` | Key algorithmic application from Day 2026-12-31. |
| [GCD Partition](https://codeforces.com/problemset/problem/1780/B) | `Codeforces` | `1100` | `gcdPartition.js` | Key algorithmic application from Day 2026-12-31. |
| [Train Splitting](https://codeforces.com/problemset/problem/1776/F) | `Codeforces` | `1700` | `trainSplitting.js` | Key algorithmic application from Day 2026-12-31. |


## 7. Common Pitfalls & Anti-Patterns
- **Coin Change Fallacy:** Standard greedy coin change works for canonical denominations (1, 5, 10, 25), but fails for arbitrary denominations (e.g., coins $[1, 3, 4]$ for sum 6: greedy gives $4+1+1 = 3$, DP gives $3+3 = 2$).
- **Modifying Array while Iterating:** Do not `splice()` inside a loop; use two pointers or a filtered array instead.
