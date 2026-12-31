# Sorting & Custom Comparators — Algorithmic Patterns & Knowledge Base

## 1. Core Principles & Mental Model
Sorting arranges elements into a monotonic total order. In competitive programming, sorting is often the critical preprocessing step ($O(N \log N)$) that unlocks $O(N)$ two-pointer scans, $O(\log N)$ binary searches, coordinate compression, or greedy choices.

---

## 2. Recognition Signals ("When you see X, think Y")
- **"Sort pairs by first element ascending, then second descending":** $\implies$ Custom multi-key comparator.
- **"Replace large coordinates ($X_i \le 10^9$) with relative ranks ($1 \le rank \le N$)":** $\implies$ Coordinate Compression.
- **"Count number of inversions in an array":** $\implies$ Merge Sort or Fenwick Tree / Segment Tree.
- **"Order tasks by completion deadline or score density":** $\implies$ Greedy sorting with custom comparator.

---

## 3. Key Mathematical Theorems & Invariants
1. **Total Order Requirements:**
   A valid comparator `comp(a, b)` must define a strict weak ordering:
   - *Irreflexivity:* `comp(a, a) === false` (or `0`).
   - *Asymmetry:* If `comp(a, b) < 0`, then `comp(b, a) > 0`.
   - *Transitivity:* If `comp(a, b) < 0` and `comp(b, c) < 0`, then `comp(a, c) < 0`.
   *Violation of these rules in V8 causes erratic sorting or infinite loops!*
2. **Inversion Parity:**
   Any swap of two adjacent elements changes the total number of inversions by exactly $+1$ or $-1$.

---

## 4. Node.js / JavaScript Implementation Patterns & Traps

### Pattern 1: Multi-Key Sorting
```javascript
// Sort points: x ascending; if x equal, y descending
points.sort((a, b) => {
  if (a.x !== b.x) return a.x - b.x;
  return b.y - a.y;
});
```

### Pattern 2: Coordinate Compression ($O(N \log N)$)
```javascript
function compressCoordinates(arr) {
  // 1. Extract unique values and sort
  const sortedUnique = Array.from(new Set(arr)).sort((a, b) => a - b);
  // 2. Map original value to compressed index (0-based rank)
  const rankMap = new Map();
  for (let i = 0; i < sortedUnique.length; i++) {
    rankMap.set(sortedUnique[i], i);
  }
  // 3. Transform array
  return arr.map((x) => rankMap.get(x));
}
```

### Pattern 3: High-Performance TypedArray Sorting
```javascript
// TypedArray sort() defaults to numerical ascending sort in V8!
const uintArr = new Int32Array([10, 2, 5, 1]);
uintArr.sort(); // [1, 2, 5, 10] - unlike regular Array.sort()!
```

### Critical Traps:
- **Default `Array.prototype.sort()` is Lexicographic:**
  ```javascript
  [10, 2, 5].sort(); // Yields [10, 2, 5] because '10' < '2' alphabetically!
  [10, 2, 5].sort((a, b) => a - b); // Yields [2, 5, 10] correctly!
  ```
- **Subtraction Overflow with Extreme Bounds:** If `a = -2e9` and `b = 2e9`, `a - b` is `-4e9`, which exceeds 32-bit signed integers (fine in standard JS `Number` up to $9 \times 10^{15}$, but causes bugs if cast to bitwise).

---

## 5. Sub-Patterns & Archetypes
1. **Parallel Sorting:** Sorting indices `[0, 1, ..., N-1]` by `arr[i]` instead of sorting the array directly.
2. **Bucket / Counting Sort ($O(N + K)$):** When element values are small ($K \le 10^6$), count frequencies in a flat array and reconstruct in linear time.

---

## 6. Solved Problems Catalog & Takeaways

| Problem | Platform | Rating | Solution File | Core Insight / Takeaway |
|---|---|---|---|---|
| [Helpful Maths](https://codeforces.com/problemset/problem/339/A) | `Codeforces` | `800` | `helpfulMaths.js` | Extract single-digit summands, sort in ascending numerical order, join with `+`. |
| [Two Arrays And Swaps](https://codeforces.com/problemset/problem/1353/B) | `Codeforces` | `800` | `twoArraysAndSwaps.js` | Dual sorting: sort $A$ ascending, $B$ descending; greedily swap larger elements. |

---
| [Only Pluses](https://codeforces.com/problemset/problem/1992/A) | `undefined` | `800` | `onlyPluses.js` | Key algorithmic application from Day 2026-09-27. |
| [Medium Number](https://codeforces.com/problemset/problem/1760/A) | `Codeforces` | `800` | `mediumNumber.js` | Key algorithmic application from Day 2026-09-30. |
| [Minimize Inversions](https://codeforces.com/problemset/problem/1918/B) | `Codeforces` | `900` | `minimizeInversions.js` | Key algorithmic application from Day 2026-09-30. |
| [Array Cloning Technique](https://codeforces.com/problemset/problem/1665/B) | `Codeforces` | `900` | `arrayCloningTechnique.js` | Key algorithmic application from Day 2026-10-03. |
| [Shooting](https://codeforces.com/problemset/problem/1216/B) | `Codeforces` | `900` | `shooting.js` | Key algorithmic application from Day 2026-10-06. |
| [Avoiding Zero](https://codeforces.com/problemset/problem/1427/A) | `Codeforces` | `900` | `avoidingZero.js` | Key algorithmic application from Day 2026-10-06. |
| [Currency System in Geraldion](https://codeforces.com/problemset/problem/560/A) | `Codeforces` | `1000` | `currencySystemInGeraldion.js` | Key algorithmic application from Day 2026-10-06. |
| [Balanced Round](https://codeforces.com/problemset/problem/1850/D) | `Codeforces` | `900` | `balancedRound.js` | Key algorithmic application from Day 2026-10-07. |
| [Cubes Sorting](https://codeforces.com/problemset/problem/1420/A) | `Codeforces` | `900` | `cubesSorting.js` | Key algorithmic application from Day 2026-10-07. |
| [Absent Remainder](https://codeforces.com/problemset/problem/1613/B) | `Codeforces` | `1000` | `absentRemainder.js` | Key algorithmic application from Day 2026-10-07. |
| [The Strict Teacher (Easy Version)](https://codeforces.com/problemset/problem/2005/B1) | `Codeforces` | `1000` | `theStrictTeacherEasyVersion.js` | Key algorithmic application from Day 2026-10-07. |
| [Penchick and Satay Sticks](https://codeforces.com/problemset/problem/2031/B) | `Codeforces` | `900` | `penchickAndSataySticks.js` | Key algorithmic application from Day 2026-10-08. |
| [Lunar New Year and Number Division](https://codeforces.com/problemset/problem/1106/C) | `Codeforces` | `900` | `lunarNewYearAndNumberDivision.js` | Key algorithmic application from Day 2026-10-08. |
| [Game of Mathletes](https://codeforces.com/problemset/problem/2060/C) | `Codeforces` | `900` | `gameOfMathletes.js` | Key algorithmic application from Day 2026-10-08. |
| [Progressive Square](https://codeforces.com/problemset/problem/1955/B) | `Codeforces` | `1000` | `progressiveSquare.js` | Key algorithmic application from Day 2026-10-08. |
| [Ehab Fails to Be Thanos](https://codeforces.com/problemset/problem/1174/A) | `Codeforces` | `1000` | `ehabFailsToBeThanos.js` | Key algorithmic application from Day 2026-10-09. |
| [Eating Queries](https://codeforces.com/problemset/problem/1676/E) | `Codeforces` | `1100` | `eatingQueries.js` | Key algorithmic application from Day 2026-10-09. |
| [Consecutive Points Segment](https://codeforces.com/problemset/problem/1671/B) | `Codeforces` | `1000` | `consecutivePointsSegment.js` | Key algorithmic application from Day 2026-10-10. |
| [Laptops](https://codeforces.com/problemset/problem/456/A) | `Codeforces` | `1100` | `laptops.js` | Key algorithmic application from Day 2026-10-10. |
| [Teleporters (Easy Version)](https://codeforces.com/problemset/problem/1791/G1) | `Codeforces` | `1100` | `teleportersEasyVersion.js` | Key algorithmic application from Day 2026-10-11. |
| [Similar Pairs](https://codeforces.com/problemset/problem/1360/C) | `Codeforces` | `1100` | `similarPairs.js` | Key algorithmic application from Day 2026-10-13. |
| [Crafting](https://codeforces.com/problemset/problem/2055/B) | `Codeforces` | `1000` | `crafting.js` | Key algorithmic application from Day 2026-10-15. |
| [378QAQ and Mocha's Array](https://codeforces.com/problemset/problem/1975/B) | `Codeforces` | `1000` | `p378QAQAndMochaSArray.js` | Key algorithmic application from Day 2026-10-15. |
| [Valerii Against Everyone](https://codeforces.com/problemset/problem/1438/B) | `Codeforces` | `1000` | `valeriiAgainstEveryone.js` | Key algorithmic application from Day 2026-10-15. |
| [Subsequence Addition (Easy Version)](https://codeforces.com/problemset/problem/1807/G1) | `Codeforces` | `1100` | `subsequenceAdditionEasyVersion.js` | Key algorithmic application from Day 2026-10-15. |
| [Songs Compression](https://codeforces.com/problemset/problem/1015/C) | `Codeforces` | `1100` | `songsCompression.js` | Key algorithmic application from Day 2026-10-16. |
| [Line](https://codeforces.com/problemset/problem/1722/D) | `Codeforces` | `1100` | `line.js` | Key algorithmic application from Day 2026-10-17. |
| [BerSU Ball](https://codeforces.com/problemset/problem/489/B) | `Codeforces` | `1200` | `berSUBall.js` | Key algorithmic application from Day 2026-10-17. |
| [Summation Game](https://codeforces.com/problemset/problem/1920/B) | `Codeforces` | `1100` | `summationGame.js` | Key algorithmic application from Day 2026-10-18. |
| [Skibidus and Sigma](https://codeforces.com/problemset/problem/2065/D) | `Codeforces` | `1200` | `skibidusAndSigma.js` | Key algorithmic application from Day 2026-10-19. |
| [Sort Zero](https://codeforces.com/problemset/problem/1712/C) | `Codeforces` | `1100` | `sortZero.js` | Key algorithmic application from Day 2026-10-20. |
| [Building an Aquarium](https://codeforces.com/problemset/problem/1873/E) | `Codeforces` | `1100` | `buildingAnAquarium.js` | Key algorithmic application from Day 2026-10-20. |
| [Turtle and Good Pairs](https://codeforces.com/problemset/problem/2003/C) | `Codeforces` | `1200` | `turtleAndGoodPairs.js` | Key algorithmic application from Day 2026-10-20. |
| [Hemose Shopping](https://codeforces.com/problemset/problem/1592/B) | `Codeforces` | `1200` | `hemoseShopping.js` | Key algorithmic application from Day 2026-10-21. |
| [Less or Equal](https://codeforces.com/problemset/problem/977/C) | `Codeforces` | `1200` | `lessOrEqual.js` | Key algorithmic application from Day 2026-10-21. |
| [Rank List](https://codeforces.com/problemset/problem/166/A) | `Codeforces` | `1100` | `rankList.js` | Key algorithmic application from Day 2026-10-22. |
| [Building Permutation](https://codeforces.com/problemset/problem/285/C) | `Codeforces` | `1200` | `buildingPermutation.js` | Key algorithmic application from Day 2026-10-23. |
| [Pashmak and Flowers](https://codeforces.com/problemset/problem/459/B) | `Codeforces` | `1300` | `pashmakAndFlowers.js` | Key algorithmic application from Day 2026-10-23. |
| [Weight of the System of Nested Segments](https://codeforces.com/problemset/problem/1650/C) | `Codeforces` | `1200` | `weightOfTheSystemOfNestedSegments.js` | Key algorithmic application from Day 2026-10-24. |
| [Virus](https://codeforces.com/problemset/problem/1704/C) | `Codeforces` | `1200` | `virus.js` | Key algorithmic application from Day 2026-10-24. |
| [Chat Order](https://codeforces.com/problemset/problem/637/B) | `Codeforces` | `1200` | `chatOrder.js` | Key algorithmic application from Day 2026-10-24. |
| [Vika and the Bridge](https://codeforces.com/problemset/problem/1848/B) | `Codeforces` | `1200` | `vikaAndTheBridge.js` | Key algorithmic application from Day 2026-10-24. |
| [Appleman and Toastman](https://codeforces.com/problemset/problem/461/A) | `Codeforces` | `1200` | `applemanAndToastman.js` | Key algorithmic application from Day 2026-10-24. |
| [The Strict Teacher (Hard Version)](https://codeforces.com/problemset/problem/2005/B2) | `Codeforces` | `1200` | `theStrictTeacherHardVersion.js` | Key algorithmic application from Day 2026-10-24. |
| [Soldier and Badges](https://codeforces.com/problemset/problem/546/B) | `Codeforces` | `1200` | `soldierAndBadges.js` | Key algorithmic application from Day 2026-10-24. |
| [Queue Sort](https://codeforces.com/problemset/problem/1899/E) | `Codeforces` | `1300` | `queueSort.js` | Key algorithmic application from Day 2026-10-24. |
| [Little Elephant and Problem](https://codeforces.com/problemset/problem/220/A) | `Codeforces` | `1300` | `littleElephantAndProblem.js` | Key algorithmic application from Day 2026-10-24. |
| [Minimum Notation](https://codeforces.com/problemset/problem/1730/C) | `Codeforces` | `1200` | `minimumNotation.js` | Key algorithmic application from Day 2026-10-25. |
| [Great Sequence](https://codeforces.com/problemset/problem/1641/A) | `Codeforces` | `1200` | `greatSequence.js` | Key algorithmic application from Day 2026-10-25. |
| [Sorted Adjacent Differences](https://codeforces.com/problemset/problem/1339/B) | `Codeforces` | `1200` | `sortedAdjacentDifferences.js` | Key algorithmic application from Day 2026-10-25. |
| [WeirdSort](https://codeforces.com/problemset/problem/1311/B) | `Codeforces` | `1200` | `weirdSort.js` | Key algorithmic application from Day 2026-10-25. |
| [Marenol (hard version)](https://codeforces.com/problemset/problem/2254/C2) | `Codeforces` | `1200` | `marenolHardVersion.js` | Key algorithmic application from Day 2026-10-25. |
| [Alyona and Mex](https://codeforces.com/problemset/problem/682/B) | `Codeforces` | `1200` | `alyonaAndMex.js` | Key algorithmic application from Day 2026-10-25. |
| [Rudolf and the Another Competition](https://codeforces.com/problemset/problem/1846/C) | `Codeforces` | `1200` | `rudolfAndTheAnotherCompetition.js` | Key algorithmic application from Day 2026-10-25. |
| [Longest Strike](https://codeforces.com/problemset/problem/1676/F) | `Codeforces` | `1300` | `longestStrike.js` | Key algorithmic application from Day 2026-10-25. |
| [Loyalty](https://codeforces.com/problemset/problem/2161/C) | `Codeforces` | `1200` | `loyalty.js` | Key algorithmic application from Day 2026-10-26. |
| [Assembly via Minimums](https://codeforces.com/problemset/problem/1857/C) | `Codeforces` | `1200` | `assemblyViaMinimums.js` | Key algorithmic application from Day 2026-10-27. |
| [Divisibility by 2^n](https://codeforces.com/problemset/problem/1744/D) | `Codeforces` | `1200` | `divisibilityBy2N.js` | Key algorithmic application from Day 2026-10-27. |
| [Polycarp's Practice](https://codeforces.com/problemset/problem/1006/B) | `Codeforces` | `1200` | `polycarpSPractice.js` | Key algorithmic application from Day 2026-10-27. |
| [Jeff and Periods](https://codeforces.com/problemset/problem/352/B) | `Codeforces` | `1300` | `jeffAndPeriods.js` | Key algorithmic application from Day 2026-10-27. |
| [Not Sitting](https://codeforces.com/problemset/problem/1627/B) | `Codeforces` | `1300` | `notSitting.js` | Key algorithmic application from Day 2026-10-27. |
| [Collecting Packages](https://codeforces.com/problemset/problem/1294/B) | `Codeforces` | `1200` | `collectingPackages.js` | Key algorithmic application from Day 2026-10-28. |
| [Stable Groups](https://codeforces.com/problemset/problem/1539/C) | `Codeforces` | `1200` | `stableGroups.js` | Key algorithmic application from Day 2026-10-29. |
| [Prefix Sum Addicts](https://codeforces.com/problemset/problem/1738/B) | `Codeforces` | `1200` | `prefixSumAddicts.js` | Key algorithmic application from Day 2026-10-29. |
| [Balanced Team](https://codeforces.com/problemset/problem/1133/C) | `Codeforces` | `1200` | `balancedTeam.js` | Key algorithmic application from Day 2026-10-29. |
| [Devu, the Dumb Guy](https://codeforces.com/problemset/problem/439/B) | `Codeforces` | `1200` | `devuTheDumbGuy.js` | Key algorithmic application from Day 2026-10-29. |
| [Cards with Numbers](https://codeforces.com/problemset/problem/254/A) | `Codeforces` | `1200` | `cardsWithNumbers.js` | Key algorithmic application from Day 2026-10-29. |
| [Three Activities](https://codeforces.com/problemset/problem/1914/D) | `Codeforces` | `1200` | `threeActivities.js` | Key algorithmic application from Day 2026-10-29. |
| [A-B-C Sort](https://codeforces.com/problemset/problem/1674/D) | `Codeforces` | `1200` | `aBCSort.js` | Key algorithmic application from Day 2026-10-29. |
| [Concatenation of Arrays](https://codeforces.com/problemset/problem/2023/A) | `Codeforces` | `1300` | `concatenationOfArrays.js` | Key algorithmic application from Day 2026-10-29. |
| [K for the Price of One (Easy Version)](https://codeforces.com/problemset/problem/1282/B1) | `Codeforces` | `1400` | `kForThePriceOfOneEasyVersion.js` | Key algorithmic application from Day 2026-10-30. |
| [Qualifying Contest](https://codeforces.com/problemset/problem/659/B) | `Codeforces` | `1300` | `qualifyingContest.js` | Key algorithmic application from Day 2026-10-31. |
| [Find the Permutation](https://codeforces.com/problemset/problem/2056/B) | `Codeforces` | `1300` | `findThePermutation.js` | Key algorithmic application from Day 2026-10-31. |
| [Blue-Red Permutation](https://codeforces.com/problemset/problem/1607/D) | `Codeforces` | `1300` | `blueRedPermutation.js` | Key algorithmic application from Day 2026-10-31. |
| [Queries about less or equal elements](https://codeforces.com/problemset/problem/600/B) | `Codeforces` | `1300` | `queriesAboutLessOrEqualElements.js` | Key algorithmic application from Day 2026-10-31. |
| [Trinity](https://codeforces.com/problemset/problem/2032/C) | `Codeforces` | `1400` | `trinity.js` | Key algorithmic application from Day 2026-10-31. |
| [Polo the Penguin and Matrix](https://codeforces.com/problemset/problem/289/B) | `Codeforces` | `1400` | `poloThePenguinAndMatrix.js` | Key algorithmic application from Day 2026-10-31. |
| [Masha and a Beautiful Tree](https://codeforces.com/problemset/problem/1741/D) | `Codeforces` | `1300` | `mashaAndABeautifulTree.js` | Key algorithmic application from Day 2026-11-01. |
| [Make It Permutation](https://codeforces.com/problemset/problem/1810/C) | `Codeforces` | `1300` | `makeItPermutation.js` | Key algorithmic application from Day 2026-11-01. |
| [Game with Marbles (Easy Version)](https://codeforces.com/problemset/problem/1914/E1) | `Codeforces` | `1400` | `gameWithMarblesEasyVersion.js` | Key algorithmic application from Day 2026-11-01. |
| [Tape](https://codeforces.com/problemset/problem/1110/B) | `Codeforces` | `1400` | `tape.js` | Key algorithmic application from Day 2026-11-01. |
| [Array Game](https://codeforces.com/problemset/problem/1904/C) | `Codeforces` | `1400` | `arrayGame.js` | Key algorithmic application from Day 2026-11-01. |
| [Semifinals](https://codeforces.com/problemset/problem/378/B) | `Codeforces` | `1300` | `semifinals.js` | Key algorithmic application from Day 2026-11-02. |
| [MEX Count](https://codeforces.com/problemset/problem/2123/E) | `Codeforces` | `1400` | `mEXCount.js` | Key algorithmic application from Day 2026-11-02. |
| [Leha and Function](https://codeforces.com/problemset/problem/840/A) | `Codeforces` | `1300` | `lehaAndFunction.js` | Key algorithmic application from Day 2026-11-03. |
| [Odd Process](https://codeforces.com/problemset/problem/2176/C) | `Codeforces` | `1300` | `oddProcess.js` | Key algorithmic application from Day 2026-11-03. |
| [Mere Array](https://codeforces.com/problemset/problem/1401/C) | `Codeforces` | `1300` | `mereArray.js` | Key algorithmic application from Day 2026-11-03. |
| [MUH and Important Things](https://codeforces.com/problemset/problem/471/B) | `Codeforces` | `1300` | `mUHAndImportantThings.js` | Key algorithmic application from Day 2026-11-03. |
| [Replacement](https://codeforces.com/problemset/problem/135/A) | `Codeforces` | `1300` | `replacement.js` | Key algorithmic application from Day 2026-11-03. |
| [Divide by three, multiply by two](https://codeforces.com/problemset/problem/977/D) | `Codeforces` | `1400` | `divideByThreeMultiplyByTwo.js` | Key algorithmic application from Day 2026-11-03. |
| [Pair of Topics](https://codeforces.com/problemset/problem/1324/D) | `Codeforces` | `1400` | `pairOfTopics.js` | Key algorithmic application from Day 2026-11-03. |
| [Brutality](https://codeforces.com/problemset/problem/1107/C) | `Codeforces` | `1300` | `brutality.js` | Key algorithmic application from Day 2026-11-04. |
| [Alyona and a Narrow Fridge](https://codeforces.com/problemset/problem/1119/B) | `Codeforces` | `1300` | `alyonaAndANarrowFridge.js` | Key algorithmic application from Day 2026-11-04. |
| [1709](https://codeforces.com/problemset/problem/2121/D) | `Codeforces` | `1300` | `p1709.js` | Key algorithmic application from Day 2026-11-04. |
| [Portal](https://codeforces.com/problemset/problem/2200/D) | `Codeforces` | `1300` | `portal.js` | Key algorithmic application from Day 2026-11-04. |
| [Create The Teams](https://codeforces.com/problemset/problem/1380/C) | `Codeforces` | `1400` | `createTheTeams.js` | Key algorithmic application from Day 2026-11-04. |
| [2^Sort](https://codeforces.com/problemset/problem/1692/G) | `Codeforces` | `1400` | `p2Sort.js` | Key algorithmic application from Day 2026-11-04. |
| [The Bento Box Adventure](https://codeforces.com/problemset/problem/2041/A) | `Codeforces` | `1300` | `theBentoBoxAdventure.js` | Key algorithmic application from Day 2026-11-05. |
| [Strong Vertices](https://codeforces.com/problemset/problem/1857/D) | `Codeforces` | `1300` | `strongVertices.js` | Key algorithmic application from Day 2026-11-05. |
| [Difference Row](https://codeforces.com/problemset/problem/347/A) | `Codeforces` | `1300` | `differenceRow.js` | Key algorithmic application from Day 2026-11-05. |
| [String Modification](https://codeforces.com/problemset/problem/1316/B) | `Codeforces` | `1400` | `stringModification.js` | Key algorithmic application from Day 2026-11-05. |
| [Exams](https://codeforces.com/problemset/problem/479/C) | `Codeforces` | `1400` | `exams.js` | Key algorithmic application from Day 2026-11-05. |
| [Zero Remainder Array](https://codeforces.com/problemset/problem/1374/D) | `Codeforces` | `1400` | `zeroRemainderArray.js` | Key algorithmic application from Day 2026-11-05. |
| [Matching Arrays](https://codeforces.com/problemset/problem/1896/C) | `Codeforces` | `1400` | `matchingArrays.js` | Key algorithmic application from Day 2026-11-06. |
| [Game with Marbles (Hard Version)](https://codeforces.com/problemset/problem/1914/E2) | `Codeforces` | `1400` | `gameWithMarblesHardVersion.js` | Key algorithmic application from Day 2026-11-06. |
| [Views Matter](https://codeforces.com/problemset/problem/1061/B) | `Codeforces` | `1400` | `viewsMatter.js` | Key algorithmic application from Day 2026-11-06. |
| [Sagheer and Nubian Market](https://codeforces.com/problemset/problem/812/C) | `Codeforces` | `1500` | `sagheerAndNubianMarket.js` | Key algorithmic application from Day 2026-11-06. |
| [Bricks and Bags](https://codeforces.com/problemset/problem/1740/C) | `Codeforces` | `1400` | `bricksAndBags.js` | Key algorithmic application from Day 2026-11-06. |
| [Robert Hood and Mrs Hood](https://codeforces.com/problemset/problem/2014/D) | `Codeforces` | `1400` | `robertHoodAndMrsHood.js` | Key algorithmic application from Day 2026-11-06. |
| [The Doctor Meets Vader (Easy)](https://codeforces.com/problemset/problem/1184/B1) | `Codeforces` | `1400` | `theDoctorMeetsVaderEasy.js` | Key algorithmic application from Day 2026-11-06. |
| [Power Sequence](https://codeforces.com/problemset/problem/1397/B) | `Codeforces` | `1500` | `powerSequence.js` | Key algorithmic application from Day 2026-11-06. |
| [Vanya and Exams](https://codeforces.com/problemset/problem/492/C) | `Codeforces` | `1400` | `vanyaAndExams.js` | Key algorithmic application from Day 2026-11-07. |
| [Anna and the Valentine's Day Gift](https://codeforces.com/problemset/problem/1931/E) | `Codeforces` | `1400` | `annaAndTheValentineSDayGift.js` | Key algorithmic application from Day 2026-11-07. |
| [Great Graphs](https://codeforces.com/problemset/problem/1540/A) | `Codeforces` | `1400` | `greatGraphs.js` | Key algorithmic application from Day 2026-11-07. |
| [Colorful Field](https://codeforces.com/problemset/problem/79/B) | `Codeforces` | `1400` | `colorfulField.js` | Key algorithmic application from Day 2026-11-07. |
| [Everything Nim](https://codeforces.com/problemset/problem/1965/A) | `Codeforces` | `1400` | `everythingNim.js` | Key algorithmic application from Day 2026-11-07. |
| [Ticket Hoarding](https://codeforces.com/problemset/problem/1951/C) | `Codeforces` | `1400` | `ticketHoarding.js` | Key algorithmic application from Day 2026-11-07. |
| [Swap Adjacent Elements](https://codeforces.com/problemset/problem/920/C) | `Codeforces` | `1400` | `swapAdjacentElements.js` | Key algorithmic application from Day 2026-11-07. |
| [AquaMoon and Strange Sort](https://codeforces.com/problemset/problem/1545/A) | `Codeforces` | `1500` | `aquaMoonAndStrangeSort.js` | Key algorithmic application from Day 2026-11-07. |
| [Search in Parallel](https://codeforces.com/problemset/problem/1814/C) | `Codeforces` | `1500` | `searchInParallel.js` | Key algorithmic application from Day 2026-11-07. |
| [Datatypes](https://codeforces.com/problemset/problem/108/B) | `Codeforces` | `1400` | `datatypes.js` | Key algorithmic application from Day 2026-11-08. |
| [USB vs. PS/2](https://codeforces.com/problemset/problem/762/B) | `Codeforces` | `1400` | `uSBVsPS2.js` | Key algorithmic application from Day 2026-11-08. |
| [DIY](https://codeforces.com/problemset/problem/2038/C) | `Codeforces` | `1400` | `dIY.js` | Key algorithmic application from Day 2026-11-09. |
| [The Delivery Dilemma](https://codeforces.com/problemset/problem/1443/C) | `Codeforces` | `1400` | `theDeliveryDilemma.js` | Key algorithmic application from Day 2026-11-09. |
| [Chess Cheater](https://codeforces.com/problemset/problem/1427/B) | `Codeforces` | `1400` | `chessCheater.js` | Key algorithmic application from Day 2026-11-09. |
| [Phoenix and Beauty](https://codeforces.com/problemset/problem/1348/B) | `Codeforces` | `1400` | `phoenixAndBeauty.js` | Key algorithmic application from Day 2026-11-10. |
| [Fox and Box Accumulation](https://codeforces.com/problemset/problem/388/A) | `Codeforces` | `1400` | `foxAndBoxAccumulation.js` | Key algorithmic application from Day 2026-11-10. |
| [Drazil and Factorial](https://codeforces.com/problemset/problem/515/C) | `Codeforces` | `1400` | `drazilAndFactorial.js` | Key algorithmic application from Day 2026-11-10. |
| [Easy Assembly](https://codeforces.com/problemset/problem/1773/E) | `Codeforces` | `1400` | `easyAssembly.js` | Key algorithmic application from Day 2026-11-10. |
| [Permutation Counting](https://codeforces.com/problemset/problem/1967/A) | `Codeforces` | `1400` | `permutationCounting.js` | Key algorithmic application from Day 2026-11-10. |
| [Breach of Faith](https://codeforces.com/problemset/problem/2077/A) | `Codeforces` | `1500` | `breachOfFaith.js` | Key algorithmic application from Day 2026-11-10. |
| [Nastya and Potions](https://codeforces.com/problemset/problem/1851/E) | `Codeforces` | `1500` | `nastyaAndPotions.js` | Key algorithmic application from Day 2026-11-10. |
| [Close Tuples (easy version)](https://codeforces.com/problemset/problem/1462/E1) | `Codeforces` | `1500` | `closeTuplesEasyVersion.js` | Key algorithmic application from Day 2026-11-10. |
| [Tea Party](https://codeforces.com/problemset/problem/808/C) | `Codeforces` | `1400` | `teaParty.js` | Key algorithmic application from Day 2026-11-11. |
| [Berland Regional](https://codeforces.com/problemset/problem/1519/C) | `Codeforces` | `1400` | `berlandRegional.js` | Key algorithmic application from Day 2026-11-11. |
| [Weird Sum](https://codeforces.com/problemset/problem/1648/A) | `Codeforces` | `1400` | `weirdSum.js` | Key algorithmic application from Day 2026-11-11. |
| [Sports Betting](https://codeforces.com/problemset/problem/2097/A) | `Codeforces` | `1400` | `sportsBetting.js` | Key algorithmic application from Day 2026-11-11. |
| [Wooden Toy Festival](https://codeforces.com/problemset/problem/1840/D) | `Codeforces` | `1400` | `woodenToyFestival.js` | Key algorithmic application from Day 2026-11-11. |
| [Misha and Forest](https://codeforces.com/problemset/problem/501/C) | `Codeforces` | `1500` | `mishaAndForest.js` | Key algorithmic application from Day 2026-11-11. |
| [Maximum Median](https://codeforces.com/problemset/problem/1201/C) | `Codeforces` | `1400` | `maximumMedian.js` | Key algorithmic application from Day 2026-11-12. |
| [Air Conditioners](https://codeforces.com/problemset/problem/1547/E) | `Codeforces` | `1500` | `airConditioners.js` | Key algorithmic application from Day 2026-11-12. |
| [Lawnmower](https://codeforces.com/problemset/problem/115/B) | `Codeforces` | `1500` | `lawnmower.js` | Key algorithmic application from Day 2026-11-12. |
| [The Child and Set](https://codeforces.com/problemset/problem/437/B) | `Codeforces` | `1500` | `theChildAndSet.js` | Key algorithmic application from Day 2026-11-13. |
| [Effects of Anti Pimples](https://codeforces.com/problemset/problem/1876/B) | `Codeforces` | `1500` | `effectsOfAntiPimples.js` | Key algorithmic application from Day 2026-11-13. |
| [Power of Points](https://codeforces.com/problemset/problem/1857/E) | `Codeforces` | `1500` | `powerOfPoints.js` | Key algorithmic application from Day 2026-11-13. |
| [The Humanoid](https://codeforces.com/problemset/problem/1759/E) | `Codeforces` | `1500` | `theHumanoid.js` | Key algorithmic application from Day 2026-11-13. |
| [Minimize the error](https://codeforces.com/problemset/problem/960/B) | `Codeforces` | `1500` | `minimizeTheError.js` | Key algorithmic application from Day 2026-11-14. |
| [Running for Gold](https://codeforces.com/problemset/problem/1552/B) | `Codeforces` | `1500` | `runningForGold.js` | Key algorithmic application from Day 2026-11-14. |
| [Oh Sweet Beaverette](https://codeforces.com/problemset/problem/331/A2) | `Codeforces` | `1500` | `ohSweetBeaverette.js` | Key algorithmic application from Day 2026-11-14. |
| [Fox And Names](https://codeforces.com/problemset/problem/510/C) | `Codeforces` | `1600` | `foxAndNames.js` | Key algorithmic application from Day 2026-11-14. |
| [Equalize the Array](https://codeforces.com/problemset/problem/1490/F) | `Codeforces` | `1500` | `equalizeTheArray.js` | Key algorithmic application from Day 2026-11-14. |
| [Division and Union](https://codeforces.com/problemset/problem/1101/C) | `Codeforces` | `1500` | `divisionAndUnion.js` | Key algorithmic application from Day 2026-11-14. |
| [The Morning Star](https://codeforces.com/problemset/problem/1850/G) | `Codeforces` | `1500` | `theMorningStar.js` | Key algorithmic application from Day 2026-11-14. |
| [Constructing the Array](https://codeforces.com/problemset/problem/1353/D) | `Codeforces` | `1600` | `constructingTheArray.js` | Key algorithmic application from Day 2026-11-14. |
| [History](https://codeforces.com/problemset/problem/137/C) | `Codeforces` | `1500` | `history.js` | Key algorithmic application from Day 2026-11-15. |
| [Do you want a date?](https://codeforces.com/problemset/problem/809/A) | `Codeforces` | `1500` | `doYouWantADate.js` | Key algorithmic application from Day 2026-11-15. |
| [Restaurant](https://codeforces.com/problemset/problem/597/B) | `Codeforces` | `1600` | `restaurant.js` | Key algorithmic application from Day 2026-11-15. |
| [Sequence and Swaps](https://codeforces.com/problemset/problem/1455/D) | `Codeforces` | `1600` | `sequenceAndSwaps.js` | Key algorithmic application from Day 2026-11-15. |
| [Interesting Story](https://codeforces.com/problemset/problem/1551/C) | `Codeforces` | `1500` | `interestingStory.js` | Key algorithmic application from Day 2026-11-16. |
| [Boxers](https://codeforces.com/problemset/problem/1203/E) | `Codeforces` | `1500` | `boxers.js` | Key algorithmic application from Day 2026-11-16. |
| [Multitasking](https://codeforces.com/problemset/problem/384/B) | `Codeforces` | `1500` | `multitasking.js` | Key algorithmic application from Day 2026-11-16. |
| [Maximum Submatrix 2](https://codeforces.com/problemset/problem/375/B) | `Codeforces` | `1600` | `maximumSubmatrix2.js` | Key algorithmic application from Day 2026-11-16. |
| [Day at the Beach](https://codeforces.com/problemset/problem/599/C) | `Codeforces` | `1600` | `dayAtTheBeach.js` | Key algorithmic application from Day 2026-11-16. |
| [The Party and Sweets](https://codeforces.com/problemset/problem/1158/A) | `Codeforces` | `1500` | `thePartyAndSweets.js` | Key algorithmic application from Day 2026-11-17. |
| [Division into Teams](https://codeforces.com/problemset/problem/149/C) | `Codeforces` | `1500` | `divisionIntoTeams.js` | Key algorithmic application from Day 2026-11-17. |
| [Kefa and Company](https://codeforces.com/problemset/problem/580/B) | `Codeforces` | `1500` | `kefaAndCompany.js` | Key algorithmic application from Day 2026-11-17. |
| [K for the Price of One (Hard Version)](https://codeforces.com/problemset/problem/1282/B2) | `Codeforces` | `1600` | `kForThePriceOfOneHardVersion.js` | Key algorithmic application from Day 2026-11-17. |
| [Seating Arrangements (hard version) ](https://codeforces.com/problemset/problem/1566/D2) | `Codeforces` | `1600` | `seatingArrangementsHardVersion.js` | Key algorithmic application from Day 2026-11-17. |
| [Polycarp's phone book](https://codeforces.com/problemset/problem/858/D) | `Codeforces` | `1600` | `polycarpSPhoneBook.js` | Key algorithmic application from Day 2026-11-17. |
| [A Tale of Two Lands](https://codeforces.com/problemset/problem/1166/C) | `Codeforces` | `1500` | `aTaleOfTwoLands.js` | Key algorithmic application from Day 2026-11-18. |
| [Little Girl and Maximum Sum](https://codeforces.com/problemset/problem/276/C) | `Codeforces` | `1500` | `littleGirlAndMaximumSum.js` | Key algorithmic application from Day 2026-11-18. |
| [Vasya and Basketball](https://codeforces.com/problemset/problem/493/C) | `Codeforces` | `1600` | `vasyaAndBasketball.js` | Key algorithmic application from Day 2026-11-18. |
| [Sage's Birthday (hard version)](https://codeforces.com/problemset/problem/1419/D2) | `Codeforces` | `1500` | `sageSBirthdayHardVersion.js` | Key algorithmic application from Day 2026-11-19. |
| [Phoenix and Socks](https://codeforces.com/problemset/problem/1515/D) | `Codeforces` | `1500` | `phoenixAndSocks.js` | Key algorithmic application from Day 2026-11-19. |
| [Eastern Exhibition](https://codeforces.com/problemset/problem/1486/B) | `Codeforces` | `1500` | `easternExhibition.js` | Key algorithmic application from Day 2026-11-19. |
| [Modulo Equality](https://codeforces.com/problemset/problem/1269/B) | `Codeforces` | `1500` | `moduloEquality.js` | Key algorithmic application from Day 2026-11-19. |
| [Yet Another Array Partitioning Task](https://codeforces.com/problemset/problem/1114/B) | `Codeforces` | `1500` | `yetAnotherArrayPartitioningTask.js` | Key algorithmic application from Day 2026-11-19. |
| [MP3](https://codeforces.com/problemset/problem/1198/A) | `Codeforces` | `1600` | `mP3.js` | Key algorithmic application from Day 2026-11-20. |
| [New Year Permutation](https://codeforces.com/problemset/problem/500/B) | `Codeforces` | `1600` | `newYearPermutation.js` | Key algorithmic application from Day 2026-11-20. |
| [Anton and Lines](https://codeforces.com/problemset/problem/593/B) | `Codeforces` | `1600` | `antonAndLines.js` | Key algorithmic application from Day 2026-11-20. |
| [Best Price](https://codeforces.com/problemset/problem/2051/E) | `Codeforces` | `1600` | `bestPrice.js` | Key algorithmic application from Day 2026-11-20. |
| [Divide and Summarize](https://codeforces.com/problemset/problem/1461/D) | `Codeforces` | `1600` | `divideAndSummarize.js` | Key algorithmic application from Day 2026-11-21. |
| [Multi-Subject Competition](https://codeforces.com/problemset/problem/1082/C) | `Codeforces` | `1600` | `multiSubjectCompetition.js` | Key algorithmic application from Day 2026-11-21. |
| [To Add or Not to Add](https://codeforces.com/problemset/problem/231/C) | `Codeforces` | `1600` | `toAddOrNotToAdd.js` | Key algorithmic application from Day 2026-11-21. |
| [Linova and Kingdom](https://codeforces.com/problemset/problem/1336/A) | `Codeforces` | `1600` | `linovaAndKingdom.js` | Key algorithmic application from Day 2026-11-22. |
| [Permutation of Rows and Columns](https://codeforces.com/problemset/problem/1980/E) | `Codeforces` | `1600` | `permutationOfRowsAndColumns.js` | Key algorithmic application from Day 2026-11-22. |
| [PriceFixed](https://codeforces.com/problemset/problem/1539/D) | `Codeforces` | `1600` | `priceFixed.js` | Key algorithmic application from Day 2026-11-22. |
| [Maximal Intersection](https://codeforces.com/problemset/problem/1029/C) | `Codeforces` | `1600` | `maximalIntersection.js` | Key algorithmic application from Day 2026-11-22. |
| [Ilya and Sticks](https://codeforces.com/problemset/problem/525/C) | `Codeforces` | `1600` | `ilyaAndSticks.js` | Key algorithmic application from Day 2026-11-22. |
| [Mafia](https://codeforces.com/problemset/problem/348/A) | `Codeforces` | `1600` | `mafia.js` | Key algorithmic application from Day 2026-11-23. |
| [Set or Decrease](https://codeforces.com/problemset/problem/1622/C) | `Codeforces` | `1600` | `setOrDecrease.js` | Key algorithmic application from Day 2026-11-23. |
| [Phoenix and Distribution](https://codeforces.com/problemset/problem/1348/C) | `Codeforces` | `1600` | `phoenixAndDistribution.js` | Key algorithmic application from Day 2026-11-23. |
| [Advertising Agency](https://codeforces.com/problemset/problem/1475/E) | `Codeforces` | `1600` | `advertisingAgency.js` | Key algorithmic application from Day 2026-11-23. |
| [Stas and the Queue at the Buffet](https://codeforces.com/problemset/problem/1151/D) | `Codeforces` | `1600` | `stasAndTheQueueAtTheBuffet.js` | Key algorithmic application from Day 2026-11-23. |
| [Tree Infection](https://codeforces.com/problemset/problem/1665/C) | `Codeforces` | `1600` | `treeInfection.js` | Key algorithmic application from Day 2026-11-24. |
| [Counting Kangaroos is Fun](https://codeforces.com/problemset/problem/372/A) | `Codeforces` | `1600` | `countingKangaroosIsFun.js` | Key algorithmic application from Day 2026-11-24. |
| [Cutting Out](https://codeforces.com/problemset/problem/1077/D) | `Codeforces` | `1600` | `cuttingOut.js` | Key algorithmic application from Day 2026-11-24. |
| [Darius' Wisdom](https://codeforces.com/problemset/problem/2034/D) | `Codeforces` | `1600` | `dariusWisdom.js` | Key algorithmic application from Day 2026-11-24. |
| [Points and Segments (easy)](https://codeforces.com/problemset/problem/430/A) | `Codeforces` | `1600` | `pointsAndSegmentsEasy.js` | Key algorithmic application from Day 2026-11-25. |
| [Decorate Apple Tree](https://codeforces.com/problemset/problem/1056/D) | `Codeforces` | `1600` | `decorateAppleTree.js` | Key algorithmic application from Day 2026-11-26. |
| [Skyscrapers](https://codeforces.com/problemset/problem/1137/A) | `Codeforces` | `1600` | `skyscrapers.js` | Key algorithmic application from Day 2026-11-26. |
| [Geometry Horse](https://codeforces.com/problemset/problem/175/C) | `Codeforces` | `1600` | `geometryHorse.js` | Key algorithmic application from Day 2026-11-26. |
| [Hacker, pack your bags!](https://codeforces.com/problemset/problem/822/C) | `Codeforces` | `1600` | `hackerPackYourBags.js` | Key algorithmic application from Day 2026-11-26. |
| [Hilbert's Hotel](https://codeforces.com/problemset/problem/1344/A) | `Codeforces` | `1600` | `hilbertSHotel.js` | Key algorithmic application from Day 2026-11-27. |
| [Playlist](https://codeforces.com/problemset/problem/1140/C) | `Codeforces` | `1600` | `playlist.js` | Key algorithmic application from Day 2026-11-27. |
| [Equalizing by Division (hard version)](https://codeforces.com/problemset/problem/1213/D2) | `Codeforces` | `1600` | `equalizingByDivisionHardVersion.js` | Key algorithmic application from Day 2026-11-28. |
| [Customer Service](https://codeforces.com/problemset/problem/2059/C) | `Codeforces` | `1600` | `customerService.js` | Key algorithmic application from Day 2026-11-28. |
| [Reading Books (easy version)](https://codeforces.com/problemset/problem/1374/E1) | `Codeforces` | `1600` | `readingBooksEasyVersion.js` | Key algorithmic application from Day 2026-11-30. |
| [Cards Sorting](https://codeforces.com/problemset/problem/830/B) | `Codeforces` | `1600` | `cardsSorting.js` | Key algorithmic application from Day 2026-11-29. |
| [Two Arrays and Sum of Functions](https://codeforces.com/problemset/problem/1165/E) | `Codeforces` | `1600` | `twoArraysAndSumOfFunctions.js` | Key algorithmic application from Day 2026-11-29. |
| [Kevin and Competition Memories](https://codeforces.com/problemset/problem/2048/D) | `Codeforces` | `1600` | `kevinAndCompetitionMemories.js` | Key algorithmic application from Day 2026-11-29. |
| [Dima and Two Sequences](https://codeforces.com/problemset/problem/272/D) | `Codeforces` | `1600` | `dimaAndTwoSequences.js` | Key algorithmic application from Day 2026-11-29. |
| [Equal Frequencies](https://codeforces.com/problemset/problem/1781/C) | `Codeforces` | `1600` | `equalFrequencies.js` | Key algorithmic application from Day 2026-11-29. |
| [Welfare State](https://codeforces.com/problemset/problem/1198/B) | `Codeforces` | `1600` | `welfareState.js` | Key algorithmic application from Day 2026-12-01. |
| [Bombs](https://codeforces.com/problemset/problem/350/C) | `Codeforces` | `1600` | `bombs.js` | Key algorithmic application from Day 2026-12-01. |
| [Two TVs](https://codeforces.com/problemset/problem/845/C) | `Codeforces` | `1500` | `twoTVs.js` | Key algorithmic application from Day 2026-12-02. |
| [Find the Car](https://codeforces.com/problemset/problem/1971/E) | `Codeforces` | `1500` | `findTheCar.js` | Key algorithmic application from Day 2026-12-02. |
| [Fight with Monsters](https://codeforces.com/problemset/problem/1296/D) | `Codeforces` | `1500` | `fightWithMonsters.js` | Key algorithmic application from Day 2026-12-02. |
| [Greetings](https://codeforces.com/problemset/problem/1915/F) | `Codeforces` | `1500` | `greetings.js` | Key algorithmic application from Day 2026-12-02. |
| [Non-zero Segments](https://codeforces.com/problemset/problem/1426/D) | `Codeforces` | `1500` | `nonZeroSegments.js` | Key algorithmic application from Day 2026-12-02. |
| [Move Back at a Cost](https://codeforces.com/problemset/problem/2046/B) | `Codeforces` | `1600` | `moveBackAtACost.js` | Key algorithmic application from Day 2026-12-02. |
| [k-Multiple Free Set](https://codeforces.com/problemset/problem/274/A) | `Codeforces` | `1500` | `kMultipleFreeSet.js` | Key algorithmic application from Day 2026-12-03. |
| [Makes And The Product](https://codeforces.com/problemset/problem/817/B) | `Codeforces` | `1500` | `makesAndTheProduct.js` | Key algorithmic application from Day 2026-12-03. |
| [Photo of The Sky](https://codeforces.com/problemset/problem/1012/A) | `Codeforces` | `1500` | `photoOfTheSky.js` | Key algorithmic application from Day 2026-12-03. |
| [Towers](https://codeforces.com/problemset/problem/479/B) | `Codeforces` | `1400` | `towers.js` | Key algorithmic application from Day 2026-12-04. |
| [Physics Practical](https://codeforces.com/problemset/problem/253/B) | `Codeforces` | `1400` | `physicsPractical.js` | Key algorithmic application from Day 2026-12-04. |
| [Toy Blocks](https://codeforces.com/problemset/problem/1452/B) | `Codeforces` | `1400` | `toyBlocks.js` | Key algorithmic application from Day 2026-12-04. |
| [The Child and Toy](https://codeforces.com/problemset/problem/437/C) | `Codeforces` | `1400` | `theChildAndToy.js` | Key algorithmic application from Day 2026-12-04. |
| [Charming Meals](https://codeforces.com/problemset/problem/1949/B) | `Codeforces` | `1500` | `charmingMeals.js` | Key algorithmic application from Day 2026-12-04. |
| [Young Table](https://codeforces.com/problemset/problem/237/B) | `Codeforces` | `1500` | `youngTable.js` | Key algorithmic application from Day 2026-12-04. |
| [Candy Box (easy version)](https://codeforces.com/problemset/problem/1183/D) | `Codeforces` | `1400` | `candyBoxEasyVersion.js` | Key algorithmic application from Day 2026-12-05. |
| [New Year and Ascent Sequence](https://codeforces.com/problemset/problem/1284/B) | `Codeforces` | `1400` | `newYearAndAscentSequence.js` | Key algorithmic application from Day 2026-12-05. |
| [Maximum Crossings (Hard Version)](https://codeforces.com/problemset/problem/1676/H2) | `Codeforces` | `1500` | `maximumCrossingsHardVersion.js` | Key algorithmic application from Day 2026-12-05. |
| [Nastya Is Transposing Matrices](https://codeforces.com/problemset/problem/1136/C) | `Codeforces` | `1500` | `nastyaIsTransposingMatrices.js` | Key algorithmic application from Day 2026-12-05. |
| [Slay the Dragon](https://codeforces.com/problemset/problem/1574/C) | `Codeforces` | `1300` | `slayTheDragon.js` | Key algorithmic application from Day 2026-12-06. |
| [Paprika and Permutation](https://codeforces.com/problemset/problem/1617/C) | `Codeforces` | `1300` | `paprikaAndPermutation.js` | Key algorithmic application from Day 2026-12-06. |
| [Reorder the Array](https://codeforces.com/problemset/problem/1007/A) | `Codeforces` | `1300` | `reorderTheArray.js` | Key algorithmic application from Day 2026-12-06. |
| [Summer sell-off](https://codeforces.com/problemset/problem/810/B) | `Codeforces` | `1300` | `summerSellOff.js` | Key algorithmic application from Day 2026-12-06. |
| [Gambling](https://codeforces.com/problemset/problem/1038/C) | `Codeforces` | `1300` | `gambling.js` | Key algorithmic application from Day 2026-12-06. |
| [Knapsack](https://codeforces.com/problemset/problem/1446/A) | `Codeforces` | `1300` | `knapsack.js` | Key algorithmic application from Day 2026-12-07. |
| [Elemental Decompress](https://codeforces.com/problemset/problem/1768/C) | `Codeforces` | `1300` | `elementalDecompress.js` | Key algorithmic application from Day 2026-12-07. |
| [Yet Another Problem About Pairs Satisfying an Inequality](https://codeforces.com/problemset/problem/1703/F) | `Codeforces` | `1300` | `yetAnotherProblemAboutPairsSatisfyingAnInequality.js` | Key algorithmic application from Day 2026-12-07. |
| [Years](https://codeforces.com/problemset/problem/1424/G) | `Codeforces` | `1300` | `years.js` | Key algorithmic application from Day 2026-12-07. |
| [Max Substitution](https://codeforces.com/problemset/problem/2285/C) | `Codeforces` | `1400` | `maxSubstitution.js` | Key algorithmic application from Day 2026-12-08. |
| [Madamant's Skating Dynasty](https://codeforces.com/problemset/problem/2264/C) | `Codeforces` | `1400` | `madamantSSkatingDynasty.js` | Key algorithmic application from Day 2026-12-08. |
| [Silhouette](https://codeforces.com/problemset/problem/2254/D) | `Codeforces` | `1300` | `silhouette.js` | Key algorithmic application from Day 2026-12-08. |
| [Risky Tower](https://codeforces.com/problemset/problem/2252/C) | `Codeforces` | `1400` | `riskyTower.js` | Key algorithmic application from Day 2026-12-08. |
| [Unstable Elements](https://codeforces.com/problemset/problem/2242/C) | `Codeforces` | `1300` | `unstableElements.js` | Key algorithmic application from Day 2026-12-08. |
| [Chipmunk Theo and Equality](https://codeforces.com/problemset/problem/2231/C) | `Codeforces` | `1400` | `chipmunkTheoAndEquality.js` | Key algorithmic application from Day 2026-12-08. |
| [Restricted Sorting](https://codeforces.com/problemset/problem/2187/A) | `Codeforces` | `1300` | `restrictedSorting.js` | Key algorithmic application from Day 2026-12-08. |
| [Filya and Homework](https://codeforces.com/problemset/problem/714/B) | `Codeforces` | `1200` | `filyaAndHomework.js` | Key algorithmic application from Day 2026-12-09. |
| [Kuriyama Mirai's Stones](https://codeforces.com/problemset/problem/433/B) | `Codeforces` | `1200` | `kuriyamaMiraiSStones.js` | Key algorithmic application from Day 2026-12-09. |
| [Kill `Em All](https://codeforces.com/problemset/problem/1238/B) | `Codeforces` | `1300` | `killEmAll.js` | Key algorithmic application from Day 2026-12-09. |
| [Saving the City](https://codeforces.com/problemset/problem/1443/B) | `Codeforces` | `1300` | `savingTheCity.js` | Key algorithmic application from Day 2026-12-09. |
| [Order Book](https://codeforces.com/problemset/problem/572/B) | `Codeforces` | `1300` | `orderBook.js` | Key algorithmic application from Day 2026-12-09. |
| [Remove Exactly Two](https://codeforces.com/problemset/problem/2063/C) | `Codeforces` | `1600` | `removeExactlyTwo.js` | Key algorithmic application from Day 2026-12-10. |
| [Array Destruction](https://codeforces.com/problemset/problem/1474/C) | `Codeforces` | `1700` | `arrayDestruction.js` | Key algorithmic application from Day 2026-12-10. |
| [Quiz Master](https://codeforces.com/problemset/problem/1777/C) | `Codeforces` | `1700` | `quizMaster.js` | Key algorithmic application from Day 2026-12-11. |
| [Xenia and Colorful Gems](https://codeforces.com/problemset/problem/1336/B) | `Codeforces` | `1700` | `xeniaAndColorfulGems.js` | Key algorithmic application from Day 2026-12-11. |
| [Neutral Tonality](https://codeforces.com/problemset/problem/1893/B) | `Codeforces` | `1700` | `neutralTonality.js` | Key algorithmic application from Day 2026-12-11. |
| [XOUR](https://codeforces.com/problemset/problem/1971/G) | `Codeforces` | `1700` | `xOUR.js` | Key algorithmic application from Day 2026-12-11. |
| [Close Tuples (hard version)](https://codeforces.com/problemset/problem/1462/E2) | `Codeforces` | `1700` | `closeTuplesHardVersion.js` | Key algorithmic application from Day 2026-12-11. |
| [Equivalent Strings](https://codeforces.com/problemset/problem/559/B) | `Codeforces` | `1700` | `equivalentStrings.js` | Key algorithmic application from Day 2026-12-11. |
| [Swap Dilemma](https://codeforces.com/problemset/problem/1983/D) | `Codeforces` | `1700` | `swapDilemma.js` | Key algorithmic application from Day 2026-12-11. |
| [String Transformation 1](https://codeforces.com/problemset/problem/1383/A) | `Codeforces` | `1700` | `stringTransformation1.js` | Key algorithmic application from Day 2026-12-12. |
| [The Smallest String Concatenation](https://codeforces.com/problemset/problem/632/C) | `Codeforces` | `1700` | `theSmallestStringConcatenation.js` | Key algorithmic application from Day 2026-12-12. |
| [Beautiful Array](https://codeforces.com/problemset/problem/1986/E) | `Codeforces` | `1700` | `beautifulArray1986e.js` | Key algorithmic application from Day 2026-12-12. |
| [Yet Another Tournament](https://codeforces.com/problemset/problem/1783/C) | `Codeforces` | `1700` | `yetAnotherTournament.js` | Key algorithmic application from Day 2026-12-12. |
| [Pinkie Pie Eats Patty-cakes](https://codeforces.com/problemset/problem/1393/C) | `Codeforces` | `1700` | `pinkiePieEatsPattyCakes.js` | Key algorithmic application from Day 2026-12-12. |
| [Long Inversions](https://codeforces.com/problemset/problem/1955/E) | `Codeforces` | `1700` | `longInversions.js` | Key algorithmic application from Day 2026-12-12. |
| [Ira and Flamenco](https://codeforces.com/problemset/problem/1833/F) | `Codeforces` | `1700` | `iraAndFlamenco.js` | Key algorithmic application from Day 2026-12-12. |
| [Nezzar and Symmetric Array](https://codeforces.com/problemset/problem/1478/C) | `Codeforces` | `1700` | `nezzarAndSymmetricArray.js` | Key algorithmic application from Day 2026-12-12. |
| [Road to Cinema](https://codeforces.com/problemset/problem/729/C) | `Codeforces` | `1700` | `roadToCinema.js` | Key algorithmic application from Day 2026-12-13. |
| [Refined Product Optimality](https://codeforces.com/problemset/problem/2053/D) | `Codeforces` | `1700` | `refinedProductOptimality.js` | Key algorithmic application from Day 2026-12-13. |
| [Yet Another Monster Killing Problem](https://codeforces.com/problemset/problem/1257/D) | `Codeforces` | `1700` | `yetAnotherMonsterKillingProblem.js` | Key algorithmic application from Day 2026-12-14. |
| [Lexicographically Largest](https://codeforces.com/problemset/problem/1930/C) | `Codeforces` | `1700` | `lexicographicallyLargest.js` | Key algorithmic application from Day 2026-12-14. |
| [Trapmigiano Reggiano](https://codeforces.com/problemset/problem/2071/C) | `Codeforces` | `1700` | `trapmigianoReggiano.js` | Key algorithmic application from Day 2026-12-15. |
| [Average Score](https://codeforces.com/problemset/problem/81/C) | `Codeforces` | `1700` | `averageScore.js` | Key algorithmic application from Day 2026-12-15. |
| [Boris and His Amazing Haircut](https://codeforces.com/problemset/problem/1779/D) | `Codeforces` | `1700` | `borisAndHisAmazingHaircut.js` | Key algorithmic application from Day 2026-12-15. |
| [Covered Points Count](https://codeforces.com/problemset/problem/1000/C) | `Codeforces` | `1700` | `coveredPointsCount.js` | Key algorithmic application from Day 2026-12-15. |
| [Devu and his Brother](https://codeforces.com/problemset/problem/439/D) | `Codeforces` | `1700` | `devuAndHisBrother.js` | Key algorithmic application from Day 2026-12-15. |
| [Tree Pruning](https://codeforces.com/problemset/problem/2018/C) | `Codeforces` | `1700` | `treePruning.js` | Key algorithmic application from Day 2026-12-16. |
| [Orray](https://codeforces.com/problemset/problem/1742/G) | `Codeforces` | `1500` | `orray.js` | Key algorithmic application from Day 2026-12-16. |
| [Ray Tracing](https://codeforces.com/problemset/problem/724/C) | `Codeforces` | `1800` | `rayTracing.js` | Key algorithmic application from Day 2026-12-16. |
| [Restore Graph](https://codeforces.com/problemset/problem/404/C) | `Codeforces` | `1800` | `restoreGraph.js` | Key algorithmic application from Day 2026-12-16. |
| [Robot Vacuum Cleaner](https://codeforces.com/problemset/problem/922/D) | `Codeforces` | `1800` | `robotVacuumCleaner.js` | Key algorithmic application from Day 2026-12-16. |
| [Prime Swaps](https://codeforces.com/problemset/problem/432/C) | `Codeforces` | `1800` | `primeSwaps.js` | Key algorithmic application from Day 2026-12-16. |
| [Recommendations](https://codeforces.com/problemset/problem/1310/A) | `Codeforces` | `1700` | `recommendations.js` | Key algorithmic application from Day 2026-12-17. |
| [Two Teams](https://codeforces.com/problemset/problem/1154/E) | `Codeforces` | `1800` | `twoTeams.js` | Key algorithmic application from Day 2026-12-17. |
| [Anti-Productive](https://codeforces.com/problemset/problem/2279/C) | `Codeforces` | `1800` | `antiProductive.js` | Key algorithmic application from Day 2026-12-18. |
| [Copper Squander](https://codeforces.com/problemset/problem/2275/G) | `Codeforces` | `1900` | `copperSquander.js` | Key algorithmic application from Day 2026-12-18. |
| [XOR Transformations (Easy Version)](https://codeforces.com/problemset/problem/2267/F1) | `Codeforces` | `1700` | `xORTransformationsEasyVersion.js` | Key algorithmic application from Day 2026-12-18. |
| [MEX Replacement](https://codeforces.com/problemset/problem/2266/F) | `Codeforces` | `2000` | `mEXReplacement.js` | Key algorithmic application from Day 2026-12-18. |
| [Parity Shuffle Sorting](https://codeforces.com/problemset/problem/1733/C) | `Codeforces` | `1300` | `parityShuffleSorting.js` | Key algorithmic application from Day 2026-12-18. |
| [Finding Team Member](https://codeforces.com/problemset/problem/579/B) | `Codeforces` | `1300` | `findingTeamMember.js` | Key algorithmic application from Day 2026-12-18. |
| [New Game](https://codeforces.com/problemset/problem/2025/C) | `Codeforces` | `1300` | `newGame.js` | Key algorithmic application from Day 2026-12-18. |
| [Zhily and Mex and Max](https://codeforces.com/problemset/problem/2224/B) | `Codeforces` | `1200` | `zhilyAndMexAndMax.js` | Key algorithmic application from Day 2026-12-19. |
| [This Is the Last Time](https://codeforces.com/problemset/problem/2126/D) | `Codeforces` | `1200` | `thisIsTheLastTime.js` | Key algorithmic application from Day 2026-12-19. |
| [Two Large Bags](https://codeforces.com/problemset/problem/2067/B) | `Codeforces` | `1200` | `twoLargeBags.js` | Key algorithmic application from Day 2026-12-19. |
| [Counting Pairs](https://codeforces.com/problemset/problem/2051/D) | `Codeforces` | `1200` | `countingPairs.js` | Key algorithmic application from Day 2026-12-19. |
| [Swap Columns and Find a Path](https://codeforces.com/problemset/problem/2046/A) | `Codeforces` | `1200` | `swapColumnsAndFindAPath.js` | Key algorithmic application from Day 2026-12-19. |
| [Sum of Distinct Values in a Matrix](https://codeforces.com/problemset/problem/2253/C) | `Codeforces` | `1500` | `sumOfDistinctValuesInAMatrix.js` | Key algorithmic application from Day 2026-12-20. |
| [Decidophobia](https://codeforces.com/problemset/problem/2239/B) | `Codeforces` | `1600` | `decidophobia.js` | Key algorithmic application from Day 2026-12-20. |
| [Zhily and Barknights](https://codeforces.com/problemset/problem/2223/B) | `Codeforces` | `1600` | `zhilyAndBarknights.js` | Key algorithmic application from Day 2026-12-20. |
| [One Night At Freddy's](https://codeforces.com/problemset/problem/2207/B) | `Codeforces` | `1600` | `oneNightAtFreddyS.js` | Key algorithmic application from Day 2026-12-20. |
| [Simons and Posting Blogs](https://codeforces.com/problemset/problem/2205/C) | `Codeforces` | `1500` | `simonsAndPostingBlogs.js` | Key algorithmic application from Day 2026-12-20. |
| [Dungeon](https://codeforces.com/problemset/problem/2164/C) | `Codeforces` | `1400` | `dungeon.js` | Key algorithmic application from Day 2026-12-21. |
| [Billion Players Game](https://codeforces.com/problemset/problem/2157/D) | `Codeforces` | `1600` | `billionPlayersGame.js` | Key algorithmic application from Day 2026-12-21. |
| [Symmetrical Polygons](https://codeforces.com/problemset/problem/2153/C) | `Codeforces` | `1500` | `symmetricalPolygons.js` | Key algorithmic application from Day 2026-12-21. |
| [Stay or Mirror](https://codeforces.com/problemset/problem/2129/B) | `Codeforces` | `1600` | `stayOrMirror.js` | Key algorithmic application from Day 2026-12-22. |
| [Double Perspective](https://codeforces.com/problemset/problem/2129/A) | `Codeforces` | `1300` | `doublePerspective.js` | Key algorithmic application from Day 2026-12-22. |
| [Trip Shopping](https://codeforces.com/problemset/problem/2127/C) | `Codeforces` | `1400` | `tripShopping.js` | Key algorithmic application from Day 2026-12-22. |
| [Divine Tree](https://codeforces.com/problemset/problem/2120/C) | `Codeforces` | `1400` | `divineTree.js` | Key algorithmic application from Day 2026-12-22. |
| [Gellyfish and Baby's Breath](https://codeforces.com/problemset/problem/2116/B) | `Codeforces` | `1300` | `gellyfishAndBabySBreath.js` | Key algorithmic application from Day 2026-12-22. |
| [Creating a Schedule](https://codeforces.com/problemset/problem/2111/D) | `Codeforces` | `1400` | `creatingASchedule.js` | Key algorithmic application from Day 2026-12-22. |
| [Median Splits](https://codeforces.com/problemset/problem/2103/C) | `Codeforces` | `1600` | `medianSplits.js` | Key algorithmic application from Day 2026-12-22. |
| [Sasha and the Apartment Purchase](https://codeforces.com/problemset/problem/2098/B) | `Codeforces` | `1400` | `sashaAndTheApartmentPurchase.js` | Key algorithmic application from Day 2026-12-22. |
| [Turtle Tenacity: Continual Mods](https://codeforces.com/problemset/problem/1933/D) | `Codeforces` | `1200` | `turtleTenacityContinualMods.js` | Key algorithmic application from Day 2026-12-23. |
| [Forming Triangles](https://codeforces.com/problemset/problem/1922/B) | `Codeforces` | `1200` | `formingTriangles.js` | Key algorithmic application from Day 2026-12-24. |
| [Heavy Intervals](https://codeforces.com/problemset/problem/1909/C) | `Codeforces` | `1400` | `heavyIntervals.js` | Key algorithmic application from Day 2026-12-24. |
| [Smilo and Monsters](https://codeforces.com/problemset/problem/1891/C) | `Codeforces` | `1500` | `smiloAndMonsters.js` | Key algorithmic application from Day 2026-12-24. |
| [Trust Nobody](https://codeforces.com/problemset/problem/1826/A) | `Codeforces` | `1200` | `trustNobody.js` | Key algorithmic application from Day 2026-12-24. |
| [Playing in a Casino](https://codeforces.com/problemset/problem/1808/B) | `Codeforces` | `1200` | `playingInACasino.js` | Key algorithmic application from Day 2026-12-24. |
| [Matryoshkas](https://codeforces.com/problemset/problem/1790/D) | `Codeforces` | `1200` | `matryoshkas.js` | Key algorithmic application from Day 2026-12-24. |
| [Introduction to the Niche Internet](https://codeforces.com/problemset/problem/2284/B) | `Codeforces` | `1100` | `introductionToTheNicheInternet.js` | Key algorithmic application from Day 2026-12-25. |
| [Backrooms Hill](https://codeforces.com/problemset/problem/2267/D) | `Codeforces` | `1400` | `backroomsHill2.js` | Key algorithmic application from Day 2026-12-25. |
| [Falling Concrete](https://codeforces.com/problemset/problem/2266/D) | `Codeforces` | `1400` | `fallingConcrete2.js` | Key algorithmic application from Day 2026-12-25. |
| [Stepan and Permutation](https://codeforces.com/problemset/problem/2244/C) | `Codeforces` | `1100` | `stepanAndPermutation.js` | Key algorithmic application from Day 2026-12-25. |
| [Artistic Balance Tree](https://codeforces.com/problemset/problem/2222/B) | `Codeforces` | `1100` | `artisticBalanceTree.js` | Key algorithmic application from Day 2026-12-25. |
| [Cyclists](https://codeforces.com/problemset/problem/2208/B) | `Codeforces` | `1100` | `cyclists.js` | Key algorithmic application from Day 2026-12-25. |
| [Array and Permutation](https://codeforces.com/problemset/problem/2197/B) | `Codeforces` | `1100` | `arrayAndPermutation.js` | Key algorithmic application from Day 2026-12-25. |
| [Monster Game](https://codeforces.com/problemset/problem/2193/D) | `Codeforces` | `1100` | `monsterGame.js` | Key algorithmic application from Day 2026-12-25. |
| [Blackslex and Number Theory](https://codeforces.com/problemset/problem/2179/C) | `Codeforces` | `1100` | `blackslexAndNumberTheory2.js` | Key algorithmic application from Day 2026-12-25. |
| [Array Replacement](https://codeforces.com/problemset/problem/2252/D) | `Codeforces` | `1700` | `arrayReplacement.js` | Key algorithmic application from Day 2026-12-26. |
| [Construct an Array (Easy Version)](https://codeforces.com/problemset/problem/2245/D1) | `Codeforces` | `1700` | `constructAnArrayEasyVersion.js` | Key algorithmic application from Day 2026-12-26. |
| [Arithmetics Competition](https://codeforces.com/problemset/problem/2132/E) | `Codeforces` | `1700` | `arithmeticsCompetition.js` | Key algorithmic application from Day 2026-12-26. |
| [Deque Process](https://codeforces.com/problemset/problem/2128/B) | `Codeforces` | `1100` | `dequeProcess.js` | Key algorithmic application from Day 2026-12-26. |
| [I Will Definitely Make It](https://codeforces.com/problemset/problem/2126/C) | `Codeforces` | `1100` | `iWillDefinitelyMakeIt.js` | Key algorithmic application from Day 2026-12-26. |
| [Make a Palindrome](https://codeforces.com/problemset/problem/2124/D) | `Codeforces` | `1700` | `makeAPalindrome.js` | Key algorithmic application from Day 2026-12-27. |
| [Manhattan Pairs](https://codeforces.com/problemset/problem/2122/C) | `Codeforces` | `1700` | `manhattanPairs.js` | Key algorithmic application from Day 2026-12-27. |
| [Wonderful Gloves](https://codeforces.com/problemset/problem/2096/B) | `Codeforces` | `1100` | `wonderfulGloves.js` | Key algorithmic application from Day 2026-12-27. |
| [Dining Hall](https://codeforces.com/problemset/problem/2090/C) | `Codeforces` | `1700` | `diningHall.js` | Key algorithmic application from Day 2026-12-27. |
| [Subsequence Update](https://codeforces.com/problemset/problem/2063/B) | `Codeforces` | `1100` | `subsequenceUpdate.js` | Key algorithmic application from Day 2026-12-27. |
| [Problem from Yuzhnouralsk](https://codeforces.com/problemset/problem/2289/D) | `Codeforces` | `1700` | `problemFromYuzhnouralsk.js` | Key algorithmic application from Day 2026-12-28. |
| [Reimu Hakurei and the Youkai](https://codeforces.com/problemset/problem/2288/C) | `Codeforces` | `1200` | `reimuHakureiAndTheYoukai.js` | Key algorithmic application from Day 2026-12-28. |
| [QED's Favorite Permutation](https://codeforces.com/problemset/problem/2030/D) | `Codeforces` | `1700` | `qedSFavoritePermutation.js` | Key algorithmic application from Day 2026-12-28. |
| [Buying Lemonade](https://codeforces.com/problemset/problem/2024/B) | `Codeforces` | `1100` | `buyingLemonade.js` | Key algorithmic application from Day 2026-12-28. |
| [Splitting Items](https://codeforces.com/problemset/problem/2004/C) | `Codeforces` | `1100` | `splittingItems.js` | Key algorithmic application from Day 2026-12-28. |
| [Bouquet (Easy Version)](https://codeforces.com/problemset/problem/1995/B1) | `Codeforces` | `1100` | `bouquetEasyVersion.js` | Key algorithmic application from Day 2026-12-28. |
| [Bouquet (Hard Version)](https://codeforces.com/problemset/problem/1995/B2) | `Codeforces` | `1700` | `bouquetHardVersion.js` | Key algorithmic application from Day 2026-12-28. |
| [Update Queries](https://codeforces.com/problemset/problem/1986/C) | `Codeforces` | `1100` | `updateQueries.js` | Key algorithmic application from Day 2026-12-28. |
| [Cat, Fox and Double Maximum](https://codeforces.com/problemset/problem/1973/C) | `Codeforces` | `1700` | `catFoxAndDoubleMaximum.js` | Key algorithmic application from Day 2026-12-29. |
| [Binary Cut](https://codeforces.com/problemset/problem/1971/D) | `Codeforces` | `1100` | `binaryCut.js` | Key algorithmic application from Day 2026-12-29. |
| [Very Different Array](https://codeforces.com/problemset/problem/1921/D) | `Codeforces` | `1100` | `veryDifferentArray.js` | Key algorithmic application from Day 2026-12-29. |
| [Collecting Game](https://codeforces.com/problemset/problem/1904/B) | `Codeforces` | `1100` | `collectingGame.js` | Key algorithmic application from Day 2026-12-29. |
| [No Trace](https://codeforces.com/problemset/problem/2305/E) | `Codeforces` | `1400` | `noTrace.js` | Key algorithmic application from Day 2026-12-30. |
| [As for Me, I Like Myself Very Much](https://codeforces.com/problemset/problem/2300/D) | `Codeforces` | `1500` | `asForMeILikeMyselfVeryMuch.js` | Key algorithmic application from Day 2026-12-30. |
| [Ranking LLMs](https://codeforces.com/problemset/problem/2299/J) | `Codeforces` | `1500` | `rankingLlms.js` | Key algorithmic application from Day 2026-12-30. |
| [Flower City Fence](https://codeforces.com/problemset/problem/1862/C) | `Codeforces` | `1100` | `flowerCityFence.js` | Key algorithmic application from Day 2026-12-30. |
| [Deja Vu](https://codeforces.com/problemset/problem/1891/B) | `Codeforces` | `1100` | `dejaVu.js` | Key algorithmic application from Day 2026-12-30. |
| [Doremy's Connecting Plan](https://codeforces.com/problemset/problem/1889/B) | `Codeforces` | `1700` | `doremySConnectingPlan.js` | Key algorithmic application from Day 2026-12-30. |
| [Medium Design](https://codeforces.com/problemset/problem/1884/C) | `Codeforces` | `1700` | `mediumDesign.js` | Key algorithmic application from Day 2026-12-30. |
| [2D Traveling](https://codeforces.com/problemset/problem/1869/B) | `Codeforces` | `1100` | `p2dTraveling.js` | Key algorithmic application from Day 2026-12-30. |
| [Swap and Reverse](https://codeforces.com/problemset/problem/1864/B) | `Codeforces` | `1100` | `swapAndReverse.js` | Key algorithmic application from Day 2026-12-30. |
| [Split Sort](https://codeforces.com/problemset/problem/1863/B) | `Codeforces` | `1100` | `splitSort.js` | Key algorithmic application from Day 2026-12-30. |
| [Lamps](https://codeforces.com/problemset/problem/1839/B) | `Codeforces` | `1100` | `lamps.js` | Key algorithmic application from Day 2026-12-31. |
| [Counting Orders](https://codeforces.com/problemset/problem/1827/A) | `Codeforces` | `1100` | `countingOrders.js` | Key algorithmic application from Day 2026-12-31. |
| [Subsequence Addition (Hard Version)](https://codeforces.com/problemset/problem/1807/G2) | `Codeforces` | `1100` | `subsequenceAdditionHardVersion.js` | Key algorithmic application from Day 2026-12-31. |
| [Fixed Prefix Permutations](https://codeforces.com/problemset/problem/1792/D) | `Codeforces` | `1700` | `fixedPrefixPermutations.js` | Key algorithmic application from Day 2026-12-31. |
| [Negatives and Positives](https://codeforces.com/problemset/problem/1791/E) | `Codeforces` | `1100` | `negativesAndPositives.js` | Key algorithmic application from Day 2026-12-31. |
| [Cake Assembly Line](https://codeforces.com/problemset/problem/1786/B) | `Codeforces` | `1300` | `cakeAssemblyLine.js` | Key algorithmic application from Day 2026-12-31. |
| [Incinerate](https://codeforces.com/problemset/problem/1763/B) | `Codeforces` | `1200` | `incinerate.js` | Key algorithmic application from Day 2026-12-31. |
| [Make Array Good](https://codeforces.com/problemset/problem/1762/B) | `Codeforces` | `1100` | `makeArrayGood.js` | Key algorithmic application from Day 2026-12-31. |


## 7. Common Pitfalls & Anti-Patterns
- **Non-Deterministic Sort in Older Engines:** In modern Node.js (V8 $\ge$ 7.0), `Array.prototype.sort` is guaranteed to be stable (TimSort), but never rely on undefined comparator return values (returning `true`/`false` instead of negative/zero/positive integers).
