# Brute Force & Search Pruning — Algorithmic Patterns & Knowledge Base

## 1. Core Principles & Mental Model
Brute Force systematically evaluates every candidate in the problem's search space to find an optimal or valid configuration. In competitive programming, brute force is valid when constraints are sufficiently small, or when paired with aggressive branch-and-bound pruning.

### Time Complexity Feasibility Matrix:
- $N \le 10 \implies O(N!) \approx 3.6 \times 10^6$ ops (Permutations).
- $N \le 20 \implies O(2^N) \approx 1.05 \times 10^6$ ops (Subsets).
- $N \le 500 \implies O(N^3) \approx 1.25 \times 10^8$ ops (Triple nested loops).
- $N \le 5000 \implies O(N^2) \approx 2.5 \times 10^7$ ops (Double nested loops).

---

## 2. Recognition Signals ("When you see X, think Y")
- **Constraints: $N \le 8$ or $N \le 10$:** $\implies$ Full permutation enumeration (`next_permutation`).
- **Constraints: $N \le 20$:** $\implies$ Recursion with pruning or bitmask iteration.
- **Constraints: $N \le 40$:** $\implies$ Meet-in-the-middle ($2^{20} + 2^{20} \approx 2 \times 10^6$ ops).
- **"Find if any combination of 5 increments achieves max product":** $\implies$ Brute force all distributions of 5 operations ($O(3^5) = 243$ states).

---

## 3. Key Mathematical Theorems & Search Reductions
1. **Branch-and-Bound Principle:**
   If current accumulated cost already exceeds known minimum answer, terminate branch immediately:
   $$\text{if } (\text{currentCost} \ge \text{bestAnswer}) \quad \text{return;}$$
2. **Meet-in-the-Middle:**
   Split array of size $N$ into two halves of size $N/2$. Compute all $2^{N/2}$ subset sums for each half, sort the second half, and use binary search to match targets in $O(2^{N/2} \cdot N/2)$ time.

---

## 4. Node.js / JavaScript Implementation Patterns & Traps

### Pattern 1: Nested Small Constrained Loops
```javascript
// Example: Only Pluses (Codeforces 1992A)
// Distribute 5 increments among 3 variables a, b, c
let maxProduct = 0;
for (let i = 0; i <= 5; i++) {
  for (let j = 0; j <= 5 - i; j++) {
    const k = 5 - i - j;
    const prod = (a + i) * (b + j) * (c + k);
    if (prod > maxProduct) maxProduct = prod;
  }
}
```

### Pattern 2: Recursive Backtracking with Pruning
```javascript
function backtrack(index, currentSum, target, arr) {
  if (currentSum === target) return true;
  if (currentSum > target || index >= arr.length) return false;

  // Pruning: early exit if remaining maximum possible sum is insufficient
  // Branch 1: include element
  if (backtrack(index + 1, currentSum + arr[index], target, arr)) return true;
  // Branch 2: exclude element
  if (backtrack(index + 1, currentSum, target, arr)) return true;

  return false;
}
```

### Critical Traps:
- **Excessive Object / Array Allocations in Recursion:** Avoid doing `backtrack([...currentList, x])` because copying arrays at every step creates $O(2^N \cdot N)$ memory overhead. Use a mutable array with push and pop:
  ```javascript
  path.push(x);
  backtrack(...);
  path.pop();
  ```

---

## 5. Sub-Patterns & Archetypes
1. **Iterative Enumeration:** Exhaustively testing all coordinates $(x, y)$ or bounded integer choices.
2. **Backtracking:** Depth-first construction with undo operations upon reaching dead ends.
3. **Meet-in-the-Middle:** Splitting exponential search spaces into halves.

---

## 6. Solved Problems Catalog & Takeaways

| Problem | Platform | Rating | Solution File | Core Insight / Takeaway |
|---|---|---|---|---|
| [Only Pluses](https://codeforces.com/problemset/problem/1992/A) | `Codeforces` | `800` | `onlyPluses.js` | With only 5 operations across 3 variables, the total search space is $\binom{5+3-1}{3-1} = 21$ combinations; trivial brute force. |
| [Watermelon](https://codeforces.com/problemset/problem/4/A) | `Codeforces` | `800` | `watermelon.js` | Feasibility check across split pairs $(2, w-2)$. |

---
| [Team](https://codeforces.com/problemset/problem/231/A) | `undefined` | `800` | `team.js` | Key algorithmic application from Day 2026-09-25. |
| [Minimize!](https://codeforces.com/problemset/problem/2009/A) | `undefined` | `800` | `minimize.js` | Key algorithmic application from Day 2026-09-26. |
| [Maximum in Table](https://codeforces.com/problemset/problem/509/A) | `undefined` | `800` | `maximumInTable.js` | Key algorithmic application from Day 2026-09-27. |
| [Beautiful Year](https://codeforces.com/problemset/problem/271/A) | `undefined` | `800` | `beautifulYear.js` | Key algorithmic application from Day 2026-09-27. |
| [Two Vessels](https://codeforces.com/problemset/problem/1872/A) | `undefined` | `800` | `twoVessels.js` | Key algorithmic application from Day 2026-09-27. |
| [I_love_\%username\%](https://codeforces.com/problemset/problem/155/A) | `undefined` | `800` | `iLoveUsername.js` | Key algorithmic application from Day 2026-09-27. |
| [One and Two](https://codeforces.com/problemset/problem/1788/A) | `Codeforces` | `800` | `oneAndTwo.js` | Key algorithmic application from Day 2026-09-28. |
| [Beautiful Average](https://codeforces.com/problemset/problem/2162/A) | `Codeforces` | `800` | `beautifulAverage.js` | Key algorithmic application from Day 2026-09-28. |
| [Fibonacciness](https://codeforces.com/problemset/problem/2060/A) | `Codeforces` | `800` | `fibonacciness.js` | Key algorithmic application from Day 2026-09-28. |
| [Ordinary Numbers](https://codeforces.com/problemset/problem/1520/B) | `Codeforces` | `800` | `ordinaryNumbers.js` | Key algorithmic application from Day 2026-09-30. |
| [Chess For Three](https://codeforces.com/problemset/problem/1973/A) | `Codeforces` | `900` | `chessForThree.js` | Key algorithmic application from Day 2026-09-30. |
| [Do Not Be Distracted!](https://codeforces.com/problemset/problem/1520/A) | `Codeforces` | `800` | `doNotBeDistracted.js` | Key algorithmic application from Day 2026-10-01. |
| [PizzaForces](https://codeforces.com/problemset/problem/1555/A) | `Codeforces` | `900` | `pizzaForces.js` | Key algorithmic application from Day 2026-10-02. |
| [Delete from the Left](https://codeforces.com/problemset/problem/1005/B) | `Codeforces` | `900` | `deleteFromTheLeft.js` | Key algorithmic application from Day 2026-10-02. |
| [Little Elephant and Rozdil](https://codeforces.com/problemset/problem/205/A) | `Codeforces` | `900` | `littleElephantAndRozdil.js` | Key algorithmic application from Day 2026-10-02. |
| [Gold Rush](https://codeforces.com/problemset/problem/1829/D) | `Codeforces` | `1000` | `goldRush.js` | Key algorithmic application from Day 2026-10-02. |
| [ABC String](https://codeforces.com/problemset/problem/1494/A) | `Codeforces` | `900` | `aBCString.js` | Key algorithmic application from Day 2026-10-03. |
| [Berland Poker](https://codeforces.com/problemset/problem/1359/A) | `Codeforces` | `1000` | `berlandPoker.js` | Key algorithmic application from Day 2026-10-03. |
| [Magic Numbers](https://codeforces.com/problemset/problem/320/A) | `Codeforces` | `900` | `magicNumbers.js` | Key algorithmic application from Day 2026-10-04. |
| [Kefa and First Steps](https://codeforces.com/problemset/problem/580/A) | `Codeforces` | `900` | `kefaAndFirstSteps.js` | Key algorithmic application from Day 2026-10-06. |
| [Rudolf and 121](https://codeforces.com/problemset/problem/1941/B) | `Codeforces` | `1000` | `rudolfAnd121.js` | Key algorithmic application from Day 2026-10-06. |
| [Sakurako and Water](https://codeforces.com/problemset/problem/2033/B) | `Codeforces` | `900` | `sakurakoAndWater.js` | Key algorithmic application from Day 2026-10-07. |
| [Number of Apartments](https://codeforces.com/problemset/problem/1430/A) | `Codeforces` | `900` | `numberOfApartments.js` | Key algorithmic application from Day 2026-10-07. |
| [Balanced Round](https://codeforces.com/problemset/problem/1850/D) | `Codeforces` | `900` | `balancedRound.js` | Key algorithmic application from Day 2026-10-07. |
| [Penchick and Satay Sticks](https://codeforces.com/problemset/problem/2031/B) | `Codeforces` | `900` | `penchickAndSataySticks.js` | Key algorithmic application from Day 2026-10-08. |
| [Filling Diamonds](https://codeforces.com/problemset/problem/1339/A) | `Codeforces` | `900` | `fillingDiamonds.js` | Key algorithmic application from Day 2026-10-08. |
| [Fair Numbers](https://codeforces.com/problemset/problem/1411/B) | `Codeforces` | `1000` | `fairNumbers.js` | Key algorithmic application from Day 2026-10-09. |
| [Parallelepiped](https://codeforces.com/problemset/problem/224/A) | `Codeforces` | `1100` | `parallelepiped.js` | Key algorithmic application from Day 2026-10-09. |
| [Consecutive Points Segment](https://codeforces.com/problemset/problem/1671/B) | `Codeforces` | `1000` | `consecutivePointsSegment.js` | Key algorithmic application from Day 2026-10-10. |
| [Lucky Sum of Digits](https://codeforces.com/problemset/problem/109/A) | `Codeforces` | `1000` | `luckySumOfDigits.js` | Key algorithmic application from Day 2026-10-11. |
| [X-Sum](https://codeforces.com/problemset/problem/1676/D) | `Codeforces` | `1000` | `xSum.js` | Key algorithmic application from Day 2026-10-12. |
| [Mike and palindrome](https://codeforces.com/problemset/problem/798/A) | `Codeforces` | `1000` | `mikeAndPalindrome.js` | Key algorithmic application from Day 2026-10-12. |
| [Rooms and Staircases](https://codeforces.com/problemset/problem/1244/B) | `Codeforces` | `1000` | `roomsAndStaircases.js` | Key algorithmic application from Day 2026-10-12. |
| [Shrinking Array](https://codeforces.com/problemset/problem/2112/B) | `Codeforces` | `1100` | `shrinkingArray.js` | Key algorithmic application from Day 2026-10-12. |
| [Move to the End](https://codeforces.com/problemset/problem/2104/B) | `Codeforces` | `1000` | `moveToTheEnd.js` | Key algorithmic application from Day 2026-10-13. |
| [Tavas and SaDDas](https://codeforces.com/problemset/problem/535/B) | `Codeforces` | `1100` | `tavasAndSaDDas.js` | Key algorithmic application from Day 2026-10-13. |
| [Double Strings](https://codeforces.com/problemset/problem/1703/D) | `Codeforces` | `1100` | `doubleStrings.js` | Key algorithmic application from Day 2026-10-13. |
| [Shuffle Hashing](https://codeforces.com/problemset/problem/1278/A) | `Codeforces` | `1000` | `shuffleHashing.js` | Key algorithmic application from Day 2026-10-14. |
| [Double-ended Strings](https://codeforces.com/problemset/problem/1506/C) | `Codeforces` | `1000` | `doubleEndedStrings.js` | Key algorithmic application from Day 2026-10-14. |
| [378QAQ and Mocha's Array](https://codeforces.com/problemset/problem/1975/B) | `Codeforces` | `1000` | `p378QAQAndMochaSArray.js` | Key algorithmic application from Day 2026-10-15. |
| [Boboniu Likes to Color Balls](https://codeforces.com/problemset/problem/1395/A) | `Codeforces` | `1000` | `boboniuLikesToColorBalls.js` | Key algorithmic application from Day 2026-10-15. |
| [Subsequence Addition (Easy Version)](https://codeforces.com/problemset/problem/1807/G1) | `Codeforces` | `1100` | `subsequenceAdditionEasyVersion.js` | Key algorithmic application from Day 2026-10-15. |
| [Uninteresting Number](https://codeforces.com/problemset/problem/2050/C) | `Codeforces` | `1200` | `uninterestingNumber.js` | Key algorithmic application from Day 2026-10-16. |
| [Yet Another Coin Problem](https://codeforces.com/problemset/problem/1934/B) | `Codeforces` | `1200` | `yetAnotherCoinProblem.js` | Key algorithmic application from Day 2026-10-16. |
| [Palindromic Subsequences](https://codeforces.com/problemset/problem/2056/C) | `Codeforces` | `1200` | `palindromicSubsequences.js` | Key algorithmic application from Day 2026-10-16. |
| [The Clock](https://codeforces.com/problemset/problem/1692/D) | `Codeforces` | `1100` | `theClock.js` | Key algorithmic application from Day 2026-10-17. |
| [Maximum Even Sum](https://codeforces.com/problemset/problem/2137/C) | `Codeforces` | `1100` | `maximumEvenSum.js` | Key algorithmic application from Day 2026-10-18. |
| [Kill the Monster](https://codeforces.com/problemset/problem/1633/C) | `Codeforces` | `1100` | `killTheMonster.js` | Key algorithmic application from Day 2026-10-18. |
| [Transfusion](https://codeforces.com/problemset/problem/2050/B) | `Codeforces` | `1100` | `transfusion.js` | Key algorithmic application from Day 2026-10-19. |
| [Minimize the Thickness](https://codeforces.com/problemset/problem/1741/C) | `Codeforces` | `1100` | `minimizeTheThickness.js` | Key algorithmic application from Day 2026-10-19. |
| [Carrot Cakes](https://codeforces.com/problemset/problem/799/A) | `Codeforces` | `1100` | `carrotCakes.js` | Key algorithmic application from Day 2026-10-20. |
| [Equal Values](https://codeforces.com/problemset/problem/2111/C) | `Codeforces` | `1100` | `equalValues.js` | Key algorithmic application from Day 2026-10-20. |
| [Getting Points](https://codeforces.com/problemset/problem/1902/B) | `Codeforces` | `1100` | `gettingPoints.js` | Key algorithmic application from Day 2026-10-21. |
| [Petr and a Combination Lock](https://codeforces.com/problemset/problem/1097/B) | `Codeforces` | `1200` | `petrAndACombinationLock.js` | Key algorithmic application from Day 2026-10-21. |
| [Fedor and New Game](https://codeforces.com/problemset/problem/467/B) | `Codeforces` | `1100` | `fedorAndNewGame.js` | Key algorithmic application from Day 2026-10-22. |
| [Yet Another Card Deck](https://codeforces.com/problemset/problem/1511/C) | `Codeforces` | `1100` | `yetAnotherCardDeck.js` | Key algorithmic application from Day 2026-10-22. |
| [Odd Selection](https://codeforces.com/problemset/problem/1363/A) | `Codeforces` | `1200` | `oddSelection.js` | Key algorithmic application from Day 2026-10-24. |
| [Another Permutation Problem](https://codeforces.com/problemset/problem/1859/C) | `Codeforces` | `1200` | `anotherPermutationProblem.js` | Key algorithmic application from Day 2026-10-24. |
| [Sail](https://codeforces.com/problemset/problem/298/B) | `Codeforces` | `1200` | `sail.js` | Key algorithmic application from Day 2026-10-24. |
| [Soldier and Badges](https://codeforces.com/problemset/problem/546/B) | `Codeforces` | `1200` | `soldierAndBadges.js` | Key algorithmic application from Day 2026-10-24. |
| [Flipping Game](https://codeforces.com/problemset/problem/327/A) | `Codeforces` | `1200` | `flippingGame.js` | Key algorithmic application from Day 2026-10-24. |
| [Great Sequence](https://codeforces.com/problemset/problem/1641/A) | `Codeforces` | `1200` | `greatSequence.js` | Key algorithmic application from Day 2026-10-25. |
| [Princesses and Princes](https://codeforces.com/problemset/problem/1327/B) | `Codeforces` | `1200` | `princessesAndPrinces.js` | Key algorithmic application from Day 2026-10-25. |
| [Classroom Watch](https://codeforces.com/problemset/problem/875/A) | `Codeforces` | `1200` | `classroomWatch.js` | Key algorithmic application from Day 2026-10-25. |
| [The Monster](https://codeforces.com/problemset/problem/787/A) | `Codeforces` | `1200` | `theMonster.js` | Key algorithmic application from Day 2026-10-25. |
| [Inflation](https://codeforces.com/problemset/problem/1476/B) | `Codeforces` | `1300` | `inflation.js` | Key algorithmic application from Day 2026-10-25. |
| [Find the Different Ones!](https://codeforces.com/problemset/problem/1927/D) | `Codeforces` | `1300` | `findTheDifferentOnes.js` | Key algorithmic application from Day 2026-10-25. |
| [Honey Cake](https://codeforces.com/problemset/problem/2181/H) | `Codeforces` | `1200` | `honeyCake.js` | Key algorithmic application from Day 2026-10-26. |
| [A Balanced Problemset?](https://codeforces.com/problemset/problem/1925/B) | `Codeforces` | `1200` | `aBalancedProblemset.js` | Key algorithmic application from Day 2026-10-26. |
| [Yet Another Array Restoration](https://codeforces.com/problemset/problem/1409/C) | `Codeforces` | `1200` | `yetAnotherArrayRestoration.js` | Key algorithmic application from Day 2026-10-26. |
| [Summarize to the Power of Two](https://codeforces.com/problemset/problem/1005/C) | `Codeforces` | `1300` | `summarizeToThePowerOfTwo.js` | Key algorithmic application from Day 2026-10-26. |
| [Inna and New Matrix of Candies](https://codeforces.com/problemset/problem/400/B) | `Codeforces` | `1200` | `innaAndNewMatrixOfCandies.js` | Key algorithmic application from Day 2026-10-27. |
| [Two Cakes](https://codeforces.com/problemset/problem/911/B) | `Codeforces` | `1200` | `twoCakes.js` | Key algorithmic application from Day 2026-10-27. |
| [Two Problems](https://codeforces.com/problemset/problem/203/A) | `Codeforces` | `1200` | `twoProblems.js` | Key algorithmic application from Day 2026-10-27. |
| [3SUM](https://codeforces.com/problemset/problem/1692/F) | `Codeforces` | `1300` | `threeSum1692F.js` | Key algorithmic application from Day 2026-10-27. |
| [Sets and Union](https://codeforces.com/problemset/problem/1882/B) | `Codeforces` | `1300` | `setsAndUnion.js` | Key algorithmic application from Day 2026-10-27. |
| [Single Wildcard Pattern Matching](https://codeforces.com/problemset/problem/1023/A) | `Codeforces` | `1200` | `singleWildcardPatternMatching.js` | Key algorithmic application from Day 2026-10-28. |
| [Production of Snowmen](https://codeforces.com/problemset/problem/2182/C) | `Codeforces` | `1200` | `productionOfSnowmen.js` | Key algorithmic application from Day 2026-10-28. |
| [Jellyfish and Game](https://codeforces.com/problemset/problem/1874/A) | `Codeforces` | `1200` | `jellyfishAndGame.js` | Key algorithmic application from Day 2026-10-28. |
| [Encrypting Messages](https://codeforces.com/problemset/problem/177/D1) | `Codeforces` | `1200` | `encryptingMessages.js` | Key algorithmic application from Day 2026-10-28. |
| [Substring and Subsequence](https://codeforces.com/problemset/problem/1989/B) | `Codeforces` | `1200` | `substringAndSubsequence.js` | Key algorithmic application from Day 2026-10-28. |
| [Alyona and copybooks](https://codeforces.com/problemset/problem/740/A) | `Codeforces` | `1300` | `alyonaAndCopybooks.js` | Key algorithmic application from Day 2026-10-28. |
| [Good Numbers (easy version)](https://codeforces.com/problemset/problem/1249/C1) | `Codeforces` | `1300` | `goodNumbersEasyVersion.js` | Key algorithmic application from Day 2026-10-28. |
| [Heidi Learns Hashing (Easy)](https://codeforces.com/problemset/problem/1184/A1) | `Codeforces` | `1200` | `heidiLearnsHashingEasy.js` | Key algorithmic application from Day 2026-10-29. |
| [King's Task](https://codeforces.com/problemset/problem/1510/K) | `Codeforces` | `1200` | `kingSTask.js` | Key algorithmic application from Day 2026-10-29. |
| [Parallelogram is Back](https://codeforces.com/problemset/problem/749/B) | `Codeforces` | `1200` | `parallelogramIsBack.js` | Key algorithmic application from Day 2026-10-29. |
| [Three Activities](https://codeforces.com/problemset/problem/1914/D) | `Codeforces` | `1200` | `threeActivities.js` | Key algorithmic application from Day 2026-10-29. |
| [Collatz Conjecture](https://codeforces.com/problemset/problem/1982/B) | `Codeforces` | `1200` | `collatzConjecture.js` | Key algorithmic application from Day 2026-10-29. |
| [Planning The Expedition](https://codeforces.com/problemset/problem/1011/B) | `Codeforces` | `1200` | `planningTheExpedition.js` | Key algorithmic application from Day 2026-10-29. |
| [Black Circles](https://codeforces.com/problemset/problem/2002/C) | `Codeforces` | `1200` | `blackCircles.js` | Key algorithmic application from Day 2026-10-29. |
| [Twist the Permutation](https://codeforces.com/problemset/problem/1650/D) | `Codeforces` | `1300` | `twistThePermutation.js` | Key algorithmic application from Day 2026-10-30. |
| [pspspsps](https://codeforces.com/problemset/problem/2049/B) | `Codeforces` | `1300` | `pspspsps.js` | Key algorithmic application from Day 2026-10-30. |
| [Dress'em in Vests!](https://codeforces.com/problemset/problem/161/A) | `Codeforces` | `1300` | `dressEmInVests.js` | Key algorithmic application from Day 2026-10-30. |
| [Mike and strings](https://codeforces.com/problemset/problem/798/B) | `Codeforces` | `1300` | `mikeAndStrings.js` | Key algorithmic application from Day 2026-10-30. |
| [Composite Coloring](https://codeforces.com/problemset/problem/1332/B) | `Codeforces` | `1400` | `compositeColoring.js` | Key algorithmic application from Day 2026-10-30. |
| [Funky Numbers](https://codeforces.com/problemset/problem/192/A) | `Codeforces` | `1300` | `funkyNumbers.js` | Key algorithmic application from Day 2026-10-31. |
| [Ice Sculptures](https://codeforces.com/problemset/problem/158/D) | `Codeforces` | `1300` | `iceSculptures.js` | Key algorithmic application from Day 2026-10-31. |
| [Find the Permutation](https://codeforces.com/problemset/problem/2056/B) | `Codeforces` | `1300` | `findThePermutation.js` | Key algorithmic application from Day 2026-10-31. |
| [Dasha and friends](https://codeforces.com/problemset/problem/761/B) | `Codeforces` | `1300` | `dashaAndFriends.js` | Key algorithmic application from Day 2026-10-31. |
| [Polo the Penguin and Matrix](https://codeforces.com/problemset/problem/289/B) | `Codeforces` | `1400` | `poloThePenguinAndMatrix.js` | Key algorithmic application from Day 2026-10-31. |
| [Soldier and Cards](https://codeforces.com/problemset/problem/546/C) | `Codeforces` | `1400` | `soldierAndCards.js` | Key algorithmic application from Day 2026-10-31. |
| [Segment Occurrences](https://codeforces.com/problemset/problem/1016/B) | `Codeforces` | `1300` | `segmentOccurrences.js` | Key algorithmic application from Day 2026-11-01. |
| [Precision Alignment](https://codeforces.com/problemset/problem/2275/D) | `Codeforces` | `1300` | `precisionAlignment.js` | Key algorithmic application from Day 2026-11-01. |
| [IQ test](https://codeforces.com/problemset/problem/25/A) | `Codeforces` | `1300` | `iQTest.js` | Key algorithmic application from Day 2026-11-01. |
| [Make It Permutation](https://codeforces.com/problemset/problem/1810/C) | `Codeforces` | `1300` | `makeItPermutation.js` | Key algorithmic application from Day 2026-11-01. |
| [Calendar](https://codeforces.com/problemset/problem/304/B) | `Codeforces` | `1300` | `calendar.js` | Key algorithmic application from Day 2026-11-01. |
| [Remove the Ends](https://codeforces.com/problemset/problem/2064/C) | `Codeforces` | `1300` | `removeTheEnds.js` | Key algorithmic application from Day 2026-11-01. |
| [Game with Marbles (Easy Version)](https://codeforces.com/problemset/problem/1914/E1) | `Codeforces` | `1400` | `gameWithMarblesEasyVersion.js` | Key algorithmic application from Day 2026-11-01. |
| [Array Game](https://codeforces.com/problemset/problem/1904/C) | `Codeforces` | `1400` | `arrayGame.js` | Key algorithmic application from Day 2026-11-01. |
| [Mocha and Diana (Easy Version)](https://codeforces.com/problemset/problem/1559/D1) | `Codeforces` | `1400` | `mochaAndDianaEasyVersion.js` | Key algorithmic application from Day 2026-11-01. |
| [Secret message](https://codeforces.com/problemset/problem/2194/C) | `Codeforces` | `1300` | `secretMessage.js` | Key algorithmic application from Day 2026-11-02. |
| [Cubes for Masha](https://codeforces.com/problemset/problem/887/B) | `Codeforces` | `1300` | `cubesForMasha.js` | Key algorithmic application from Day 2026-11-02. |
| [T-Shirt Hunt](https://codeforces.com/problemset/problem/807/B) | `Codeforces` | `1300` | `tShirtHunt.js` | Key algorithmic application from Day 2026-11-02. |
| [Counting Rhombi](https://codeforces.com/problemset/problem/189/B) | `Codeforces` | `1300` | `countingRhombi.js` | Key algorithmic application from Day 2026-11-02. |
| [Tear It Apart](https://codeforces.com/problemset/problem/1821/C) | `Codeforces` | `1300` | `tearItApart.js` | Key algorithmic application from Day 2026-11-02. |
| [Reverse String](https://codeforces.com/problemset/problem/1553/B) | `Codeforces` | `1300` | `reverseString.js` | Key algorithmic application from Day 2026-11-02. |
| [Intense Heat](https://codeforces.com/problemset/problem/1003/C) | `Codeforces` | `1300` | `intenseHeat.js` | Key algorithmic application from Day 2026-11-02. |
| [Add Modulo 10](https://codeforces.com/problemset/problem/1714/E) | `Codeforces` | `1400` | `addModulo10.js` | Key algorithmic application from Day 2026-11-02. |
| [Common Divisors](https://codeforces.com/problemset/problem/182/D) | `Codeforces` | `1400` | `commonDivisors.js` | Key algorithmic application from Day 2026-11-02. |
| [Bridge Renovation](https://codeforces.com/problemset/problem/2038/L) | `Codeforces` | `1400` | `bridgeRenovation.js` | Key algorithmic application from Day 2026-11-02. |
| [Nice Garland](https://codeforces.com/problemset/problem/1108/C) | `Codeforces` | `1300` | `niceGarland.js` | Key algorithmic application from Day 2026-11-03. |
| [Arrow Path](https://codeforces.com/problemset/problem/1948/C) | `Codeforces` | `1300` | `arrowPath.js` | Key algorithmic application from Day 2026-11-03. |
| [3SUM Closure](https://codeforces.com/problemset/problem/1698/C) | `Codeforces` | `1300` | `p3SUMClosure.js` | Key algorithmic application from Day 2026-11-03. |
| [Make it Increasing](https://codeforces.com/problemset/problem/1667/A) | `Codeforces` | `1300` | `makeItIncreasing.js` | Key algorithmic application from Day 2026-11-03. |
| [Broken Clock](https://codeforces.com/problemset/problem/722/A) | `Codeforces` | `1300` | `brokenClock.js` | Key algorithmic application from Day 2026-11-03. |
| [Art Union](https://codeforces.com/problemset/problem/416/B) | `Codeforces` | `1300` | `artUnion.js` | Key algorithmic application from Day 2026-11-03. |
| [Cutting Banner](https://codeforces.com/problemset/problem/538/A) | `Codeforces` | `1400` | `cuttingBanner.js` | Key algorithmic application from Day 2026-11-03. |
| [Cost of the Array](https://codeforces.com/problemset/problem/2059/B) | `Codeforces` | `1300` | `costOfTheArray.js` | Key algorithmic application from Day 2026-11-04. |
| [Seat Arrangements](https://codeforces.com/problemset/problem/919/C) | `Codeforces` | `1300` | `seatArrangements.js` | Key algorithmic application from Day 2026-11-04. |
| [K-th Beautiful String](https://codeforces.com/problemset/problem/1328/B) | `Codeforces` | `1300` | `kThBeautifulString.js` | Key algorithmic application from Day 2026-11-04. |
| [Create The Teams](https://codeforces.com/problemset/problem/1380/C) | `Codeforces` | `1400` | `createTheTeams.js` | Key algorithmic application from Day 2026-11-04. |
| [Double Matrix](https://codeforces.com/problemset/problem/1162/B) | `Codeforces` | `1400` | `doubleMatrix.js` | Key algorithmic application from Day 2026-11-04. |
| [Equal Multisets (Easy Version)](https://codeforces.com/problemset/problem/2211/C1) | `Codeforces` | `1300` | `equalMultisetsEasyVersion.js` | Key algorithmic application from Day 2026-11-05. |
| [Interesting Ratio](https://codeforces.com/problemset/problem/2091/E) | `Codeforces` | `1300` | `interestingRatio.js` | Key algorithmic application from Day 2026-11-05. |
| [Cut Ribbon](https://codeforces.com/problemset/problem/189/A) | `Codeforces` | `1300` | `cutRibbon.js` | Key algorithmic application from Day 2026-11-05. |
| [Broken checker](https://codeforces.com/problemset/problem/171/D) | `Codeforces` | `1300` | `brokenChecker.js` | Key algorithmic application from Day 2026-11-05. |
| [Coloring Game](https://codeforces.com/problemset/problem/2112/C) | `Codeforces` | `1300` | `coloringGame.js` | Key algorithmic application from Day 2026-11-05. |
| [Okabe and Banana Trees](https://codeforces.com/problemset/problem/821/B) | `Codeforces` | `1300` | `okabeAndBananaTrees.js` | Key algorithmic application from Day 2026-11-05. |
| [Economy Game](https://codeforces.com/problemset/problem/681/B) | `Codeforces` | `1300` | `economyGame.js` | Key algorithmic application from Day 2026-11-05. |
| [String Modification](https://codeforces.com/problemset/problem/1316/B) | `Codeforces` | `1400` | `stringModification.js` | Key algorithmic application from Day 2026-11-05. |
| [Bouncing Ball](https://codeforces.com/problemset/problem/1415/C) | `Codeforces` | `1400` | `bouncingBall.js` | Key algorithmic application from Day 2026-11-05. |
| [Reverse Card (Easy Version)](https://codeforces.com/problemset/problem/1967/B1) | `Codeforces` | `1400` | `reverseCardEasyVersion.js` | Key algorithmic application from Day 2026-11-06. |
| [Anonymous Informant](https://codeforces.com/problemset/problem/1893/A) | `Codeforces` | `1400` | `anonymousInformant.js` | Key algorithmic application from Day 2026-11-06. |
| [Two Substrings](https://codeforces.com/problemset/problem/550/A) | `Codeforces` | `1500` | `twoSubstrings.js` | Key algorithmic application from Day 2026-11-06. |
| [The Trail](https://codeforces.com/problemset/problem/2055/C) | `Codeforces` | `1400` | `theTrail.js` | Key algorithmic application from Day 2026-11-06. |
| [Robert Hood and Mrs Hood](https://codeforces.com/problemset/problem/2014/D) | `Codeforces` | `1400` | `robertHoodAndMrsHood.js` | Key algorithmic application from Day 2026-11-06. |
| [Three Sons](https://codeforces.com/problemset/problem/120/D) | `Codeforces` | `1400` | `threeSons.js` | Key algorithmic application from Day 2026-11-06. |
| [Optimal Currency Exchange](https://codeforces.com/problemset/problem/1214/A) | `Codeforces` | `1400` | `optimalCurrencyExchange.js` | Key algorithmic application from Day 2026-11-06. |
| [Maximum Crossings (Easy Version)](https://codeforces.com/problemset/problem/1676/H1) | `Codeforces` | `1400` | `maximumCrossingsEasyVersion.js` | Key algorithmic application from Day 2026-11-06. |
| [Increase Subarray Sums](https://codeforces.com/problemset/problem/1644/C) | `Codeforces` | `1400` | `increaseSubarraySums.js` | Key algorithmic application from Day 2026-11-06. |
| [Unforgivable Curse (hard version)](https://codeforces.com/problemset/problem/1800/E2) | `Codeforces` | `1500` | `unforgivableCurseHardVersion.js` | Key algorithmic application from Day 2026-11-06. |
| [Power Sequence](https://codeforces.com/problemset/problem/1397/B) | `Codeforces` | `1500` | `powerSequence.js` | Key algorithmic application from Day 2026-11-06. |
| [Chessboard](https://codeforces.com/problemset/problem/961/C) | `Codeforces` | `1400` | `chessboard.js` | Key algorithmic application from Day 2026-11-07. |
| [Strongly Connected City](https://codeforces.com/problemset/problem/475/B) | `Codeforces` | `1400` | `stronglyConnectedCity.js` | Key algorithmic application from Day 2026-11-07. |
| [Jeopardy of Dropped Balls](https://codeforces.com/problemset/problem/1575/J) | `Codeforces` | `1500` | `jeopardyOfDroppedBalls.js` | Key algorithmic application from Day 2026-11-07. |
| [Searching for Graph](https://codeforces.com/problemset/problem/402/C) | `Codeforces` | `1500` | `searchingForGraph.js` | Key algorithmic application from Day 2026-11-07. |
| [Kolya and Tandem Repeat](https://codeforces.com/problemset/problem/443/B) | `Codeforces` | `1500` | `kolyaAndTandemRepeat.js` | Key algorithmic application from Day 2026-11-07. |
| [Dubious Cyrpto](https://codeforces.com/problemset/problem/1379/B) | `Codeforces` | `1500` | `dubiousCyrpto.js` | Key algorithmic application from Day 2026-11-07. |
| [Minimum Ties](https://codeforces.com/problemset/problem/1487/C) | `Codeforces` | `1500` | `minimumTies.js` | Key algorithmic application from Day 2026-11-07. |
| [Flipper](https://codeforces.com/problemset/problem/1833/D) | `Codeforces` | `1400` | `flipper.js` | Key algorithmic application from Day 2026-11-08. |
| [Martian Dollar](https://codeforces.com/problemset/problem/41/B) | `Codeforces` | `1400` | `martianDollar.js` | Key algorithmic application from Day 2026-11-08. |
| [Preparing Olympiad](https://codeforces.com/problemset/problem/550/B) | `Codeforces` | `1400` | `preparingOlympiad.js` | Key algorithmic application from Day 2026-11-08. |
| [Range Update Point Query](https://codeforces.com/problemset/problem/1791/F) | `Codeforces` | `1500` | `rangeUpdatePointQuery.js` | Key algorithmic application from Day 2026-11-08. |
| [Secret Combination](https://codeforces.com/problemset/problem/496/B) | `Codeforces` | `1500` | `secretCombination.js` | Key algorithmic application from Day 2026-11-08. |
| [Nastya and Strange Generator](https://codeforces.com/problemset/problem/1340/A) | `Codeforces` | `1500` | `nastyaAndStrangeGenerator.js` | Key algorithmic application from Day 2026-11-08. |
| [Accounting](https://codeforces.com/problemset/problem/30/A) | `Codeforces` | `1400` | `accounting.js` | Key algorithmic application from Day 2026-11-09. |
| [Han Solo and Lazer Gun](https://codeforces.com/problemset/problem/514/B) | `Codeforces` | `1400` | `hanSoloAndLazerGun.js` | Key algorithmic application from Day 2026-11-09. |
| [LR-remainders](https://codeforces.com/problemset/problem/1932/C) | `Codeforces` | `1400` | `lRRemainders.js` | Key algorithmic application from Day 2026-11-09. |
| [Xenia and Spies](https://codeforces.com/problemset/problem/342/B) | `Codeforces` | `1500` | `xeniaAndSpies.js` | Key algorithmic application from Day 2026-11-09. |
| [Lorenzo Von Matterhorn](https://codeforces.com/problemset/problem/696/A) | `Codeforces` | `1500` | `lorenzoVonMatterhorn.js` | Key algorithmic application from Day 2026-11-09. |
| [Binary Blocks](https://codeforces.com/problemset/problem/838/A) | `Codeforces` | `1400` | `binaryBlocks.js` | Key algorithmic application from Day 2026-11-10. |
| [Two Tables](https://codeforces.com/problemset/problem/228/B) | `Codeforces` | `1400` | `twoTables.js` | Key algorithmic application from Day 2026-11-10. |
| [Web of Lies](https://codeforces.com/problemset/problem/1548/A) | `Codeforces` | `1400` | `webOfLies.js` | Key algorithmic application from Day 2026-11-10. |
| [Balls Game](https://codeforces.com/problemset/problem/430/B) | `Codeforces` | `1400` | `ballsGame.js` | Key algorithmic application from Day 2026-11-10. |
| [Remove One Element](https://codeforces.com/problemset/problem/1272/D) | `Codeforces` | `1500` | `removeOneElement.js` | Key algorithmic application from Day 2026-11-10. |
| [Berland Regional](https://codeforces.com/problemset/problem/1519/C) | `Codeforces` | `1400` | `berlandRegional.js` | Key algorithmic application from Day 2026-11-11. |
| [Sports Betting](https://codeforces.com/problemset/problem/2097/A) | `Codeforces` | `1400` | `sportsBetting.js` | Key algorithmic application from Day 2026-11-11. |
| [Fadi and LCM](https://codeforces.com/problemset/problem/1285/C) | `Codeforces` | `1400` | `fadiAndLCM.js` | Key algorithmic application from Day 2026-11-11. |
| [Factorials and Powers of Two](https://codeforces.com/problemset/problem/1646/C) | `Codeforces` | `1500` | `factorialsAndPowersOfTwo.js` | Key algorithmic application from Day 2026-11-11. |
| [a-Good String](https://codeforces.com/problemset/problem/1385/D) | `Codeforces` | `1500` | `aGoodString.js` | Key algorithmic application from Day 2026-11-11. |
| [Make It Round](https://codeforces.com/problemset/problem/1759/D) | `Codeforces` | `1400` | `makeItRound.js` | Key algorithmic application from Day 2026-11-12. |
| [Little Elephant and Sorting](https://codeforces.com/problemset/problem/205/B) | `Codeforces` | `1400` | `littleElephantAndSorting.js` | Key algorithmic application from Day 2026-11-12. |
| [A Compatible Pair](https://codeforces.com/problemset/problem/934/A) | `Codeforces` | `1400` | `aCompatiblePair.js` | Key algorithmic application from Day 2026-11-12. |
| [Unforgivable Curse (easy version)](https://codeforces.com/problemset/problem/1800/E1) | `Codeforces` | `1400` | `unforgivableCurseEasyVersion.js` | Key algorithmic application from Day 2026-11-12. |
| [Blinds](https://codeforces.com/problemset/problem/38/C) | `Codeforces` | `1400` | `blinds.js` | Key algorithmic application from Day 2026-11-12. |
| [Vampiric Powers, anyone?](https://codeforces.com/problemset/problem/1847/C) | `Codeforces` | `1400` | `vampiricPowersAnyone.js` | Key algorithmic application from Day 2026-11-12. |
| [Sum of Substrings](https://codeforces.com/problemset/problem/1691/C) | `Codeforces` | `1400` | `sumOfSubstrings.js` | Key algorithmic application from Day 2026-11-12. |
| [Hyperset](https://codeforces.com/problemset/problem/1287/B) | `Codeforces` | `1500` | `hyperset.js` | Key algorithmic application from Day 2026-11-12. |
| [Pull Your Luck](https://codeforces.com/problemset/problem/1804/C) | `Codeforces` | `1500` | `pullYourLuck.js` | Key algorithmic application from Day 2026-11-13. |
| [Jury Size](https://codeforces.com/problemset/problem/254/B) | `Codeforces` | `1500` | `jurySize.js` | Key algorithmic application from Day 2026-11-13. |
| [Bear and Three Musketeers](https://codeforces.com/problemset/problem/574/B) | `Codeforces` | `1500` | `bearAndThreeMusketeers.js` | Key algorithmic application from Day 2026-11-13. |
| [Mad MAD Sum](https://codeforces.com/problemset/problem/1990/C) | `Codeforces` | `1500` | `madMADSum.js` | Key algorithmic application from Day 2026-11-13. |
| [Division](https://codeforces.com/problemset/problem/1444/A) | `Codeforces` | `1500` | `division.js` | Key algorithmic application from Day 2026-11-13. |
| [Alternating String](https://codeforces.com/problemset/problem/2008/E) | `Codeforces` | `1500` | `alternatingString.js` | Key algorithmic application from Day 2026-11-13. |
| [The Humanoid](https://codeforces.com/problemset/problem/1759/E) | `Codeforces` | `1500` | `theHumanoid.js` | Key algorithmic application from Day 2026-11-13. |
| [Bargaining Table](https://codeforces.com/problemset/problem/22/B) | `Codeforces` | `1500` | `bargainingTable.js` | Key algorithmic application from Day 2026-11-13. |
| [Zero-Sum Prefixes](https://codeforces.com/problemset/problem/1748/C) | `Codeforces` | `1600` | `zeroSumPrefixes.js` | Key algorithmic application from Day 2026-11-13. |
| [Vasya and Multisets](https://codeforces.com/problemset/problem/1051/C) | `Codeforces` | `1500` | `vasyaAndMultisets.js` | Key algorithmic application from Day 2026-11-14. |
| [The Walkway](https://codeforces.com/problemset/problem/1858/B) | `Codeforces` | `1500` | `theWalkway.js` | Key algorithmic application from Day 2026-11-14. |
| [Qualification Rounds](https://codeforces.com/problemset/problem/868/C) | `Codeforces` | `1500` | `qualificationRounds.js` | Key algorithmic application from Day 2026-11-14. |
| [Anu Has a Function](https://codeforces.com/problemset/problem/1299/A) | `Codeforces` | `1500` | `anuHasAFunction.js` | Key algorithmic application from Day 2026-11-14. |
| [Vasya and Robot](https://codeforces.com/problemset/problem/354/A) | `Codeforces` | `1500` | `vasyaAndRobot.js` | Key algorithmic application from Day 2026-11-14. |
| [Good Triples](https://codeforces.com/problemset/problem/1907/E) | `Codeforces` | `1600` | `goodTriples.js` | Key algorithmic application from Day 2026-11-14. |
| [Luba And The Ticket](https://codeforces.com/problemset/problem/845/B) | `Codeforces` | `1600` | `lubaAndTheTicket.js` | Key algorithmic application from Day 2026-11-14. |
| [Cow and Message](https://codeforces.com/problemset/problem/1307/C) | `Codeforces` | `1500` | `cowAndMessage.js` | Key algorithmic application from Day 2026-11-14. |
| [Curriculum Vitae](https://codeforces.com/problemset/problem/846/A) | `Codeforces` | `1500` | `curriculumVitae.js` | Key algorithmic application from Day 2026-11-14. |
| [Codeforces Subsequences](https://codeforces.com/problemset/problem/1368/B) | `Codeforces` | `1500` | `codeforcesSubsequences.js` | Key algorithmic application from Day 2026-11-14. |
| [Color Stripe](https://codeforces.com/problemset/problem/219/C) | `Codeforces` | `1600` | `colorStripe.js` | Key algorithmic application from Day 2026-11-14. |
| [Potions (Easy Version)](https://codeforces.com/problemset/problem/1526/C1) | `Codeforces` | `1500` | `potionsEasyVersion.js` | Key algorithmic application from Day 2026-11-15. |
| [Fault-tolerant Network](https://codeforces.com/problemset/problem/1651/C) | `Codeforces` | `1500` | `faultTolerantNetwork.js` | Key algorithmic application from Day 2026-11-15. |
| [Skyscrapers (easy version)](https://codeforces.com/problemset/problem/1313/C1) | `Codeforces` | `1500` | `skyscrapersEasyVersion.js` | Key algorithmic application from Day 2026-11-15. |
| [Coach](https://codeforces.com/problemset/problem/300/B) | `Codeforces` | `1500` | `coach.js` | Key algorithmic application from Day 2026-11-15. |
| [Maximum Product Strikes Back](https://codeforces.com/problemset/problem/1660/D) | `Codeforces` | `1600` | `maximumProductStrikesBack.js` | Key algorithmic application from Day 2026-11-15. |
| [Maximum Sum of Products](https://codeforces.com/problemset/problem/1519/D) | `Codeforces` | `1600` | `maximumSumOfProducts.js` | Key algorithmic application from Day 2026-11-15. |
| [Insert a Progression](https://codeforces.com/problemset/problem/1671/D) | `Codeforces` | `1600` | `insertAProgression.js` | Key algorithmic application from Day 2026-11-15. |
| [Eat the Chip](https://codeforces.com/problemset/problem/1921/E) | `Codeforces` | `1600` | `eatTheChip.js` | Key algorithmic application from Day 2026-11-15. |
| [Fire Again](https://codeforces.com/problemset/problem/35/C) | `Codeforces` | `1500` | `fireAgain.js` | Key algorithmic application from Day 2026-11-15. |
| [Representative Edges](https://codeforces.com/problemset/problem/1616/C) | `Codeforces` | `1500` | `representativeEdges.js` | Key algorithmic application from Day 2026-11-15. |
| [BerOS File Suggestion](https://codeforces.com/problemset/problem/1070/H) | `Codeforces` | `1500` | `berOSFileSuggestion.js` | Key algorithmic application from Day 2026-11-15. |
| [Dasha and Password](https://codeforces.com/problemset/problem/761/C) | `Codeforces` | `1500` | `dashaAndPassword.js` | Key algorithmic application from Day 2026-11-15. |
| [Marvolo Gaunt's Ring](https://codeforces.com/problemset/problem/855/B) | `Codeforces` | `1500` | `marvoloGauntSRing.js` | Key algorithmic application from Day 2026-11-15. |
| [Dima and Text Messages](https://codeforces.com/problemset/problem/358/B) | `Codeforces` | `1500` | `dimaAndTextMessages.js` | Key algorithmic application from Day 2026-11-15. |
| [Sums on Segments](https://codeforces.com/problemset/problem/2043/C) | `Codeforces` | `1600` | `sumsOnSegments.js` | Key algorithmic application from Day 2026-11-15. |
| [Array Walk](https://codeforces.com/problemset/problem/1389/B) | `Codeforces` | `1600` | `arrayWalk.js` | Key algorithmic application from Day 2026-11-15. |
| [Removing Columns](https://codeforces.com/problemset/problem/496/C) | `Codeforces` | `1500` | `removingColumns.js` | Key algorithmic application from Day 2026-11-16. |
| [Basic Diplomacy](https://codeforces.com/problemset/problem/1482/C) | `Codeforces` | `1600` | `basicDiplomacy.js` | Key algorithmic application from Day 2026-11-16. |
| [Acacius and String](https://codeforces.com/problemset/problem/1379/A) | `Codeforces` | `1500` | `acaciusAndString.js` | Key algorithmic application from Day 2026-11-17. |
| [Solution for Cube](https://codeforces.com/problemset/problem/887/C) | `Codeforces` | `1500` | `solutionForCube.js` | Key algorithmic application from Day 2026-11-17. |
| [New Problem](https://codeforces.com/problemset/problem/278/B) | `Codeforces` | `1500` | `newProblem.js` | Key algorithmic application from Day 2026-11-17. |
| [Divisibility by Eight](https://codeforces.com/problemset/problem/550/C) | `Codeforces` | `1500` | `divisibilityByEight.js` | Key algorithmic application from Day 2026-11-17. |
| [Convert to Ones](https://codeforces.com/problemset/problem/997/A) | `Codeforces` | `1500` | `convertToOnes.js` | Key algorithmic application from Day 2026-11-17. |
| [Easy Tape Programming](https://codeforces.com/problemset/problem/239/B) | `Codeforces` | `1500` | `easyTapeProgramming.js` | Key algorithmic application from Day 2026-11-17. |
| [The Robot](https://codeforces.com/problemset/problem/1468/K) | `Codeforces` | `1600` | `theRobot.js` | Key algorithmic application from Day 2026-11-17. |
| [Vladik and fractions](https://codeforces.com/problemset/problem/743/C) | `Codeforces` | `1500` | `vladikAndFractions.js` | Key algorithmic application from Day 2026-11-18. |
| [Line Empire](https://codeforces.com/problemset/problem/1659/C) | `Codeforces` | `1500` | `lineEmpire.js` | Key algorithmic application from Day 2026-11-18. |
| [Good Key, Bad Key](https://codeforces.com/problemset/problem/1703/G) | `Codeforces` | `1600` | `goodKeyBadKey.js` | Key algorithmic application from Day 2026-11-18. |
| [Fence Painting](https://codeforces.com/problemset/problem/1481/C) | `Codeforces` | `1600` | `fencePainting.js` | Key algorithmic application from Day 2026-11-18. |
| [Vasya and Basketball](https://codeforces.com/problemset/problem/493/C) | `Codeforces` | `1600` | `vasyaAndBasketball.js` | Key algorithmic application from Day 2026-11-18. |
| [The Enchanted Forest](https://codeforces.com/problemset/problem/1687/A) | `Codeforces` | `1600` | `theEnchantedForest.js` | Key algorithmic application from Day 2026-11-18. |
| [Uniqueness](https://codeforces.com/problemset/problem/1208/B) | `Codeforces` | `1500` | `uniqueness.js` | Key algorithmic application from Day 2026-11-19. |
| [MEX Cycle](https://codeforces.com/problemset/problem/2049/C) | `Codeforces` | `1500` | `mEXCycle.js` | Key algorithmic application from Day 2026-11-19. |
| [Sage's Birthday (hard version)](https://codeforces.com/problemset/problem/1419/D2) | `Codeforces` | `1500` | `sageSBirthdayHardVersion.js` | Key algorithmic application from Day 2026-11-19. |
| [Special Elements](https://codeforces.com/problemset/problem/1352/E) | `Codeforces` | `1500` | `specialElements.js` | Key algorithmic application from Day 2026-11-19. |
| [New Year and Curling](https://codeforces.com/problemset/problem/908/C) | `Codeforces` | `1500` | `newYearAndCurling.js` | Key algorithmic application from Day 2026-11-19. |
| [Modulo Equality](https://codeforces.com/problemset/problem/1269/B) | `Codeforces` | `1500` | `moduloEquality.js` | Key algorithmic application from Day 2026-11-19. |
| [Tracking Segments](https://codeforces.com/problemset/problem/1843/E) | `Codeforces` | `1600` | `trackingSegments.js` | Key algorithmic application from Day 2026-11-19. |
| [Five-In-a-Row](https://codeforces.com/problemset/problem/825/B) | `Codeforces` | `1600` | `fiveInARow.js` | Key algorithmic application from Day 2026-11-19. |
| [Physical Education Lesson](https://codeforces.com/problemset/problem/1928/C) | `Codeforces` | `1600` | `physicalEducationLesson.js` | Key algorithmic application from Day 2026-11-19. |
| [Gerald's Hexagon](https://codeforces.com/problemset/problem/559/A) | `Codeforces` | `1600` | `geraldSHexagon.js` | Key algorithmic application from Day 2026-11-19. |
| [Born This Way](https://codeforces.com/problemset/problem/1148/B) | `Codeforces` | `1600` | `bornThisWay.js` | Key algorithmic application from Day 2026-11-20. |
| [Ancient Prophesy](https://codeforces.com/problemset/problem/260/B) | `Codeforces` | `1600` | `ancientProphesy.js` | Key algorithmic application from Day 2026-11-20. |
| [Min Cost String](https://codeforces.com/problemset/problem/1511/D) | `Codeforces` | `1600` | `minCostString.js` | Key algorithmic application from Day 2026-11-20. |
| [Erase and Extend (Easy Version)](https://codeforces.com/problemset/problem/1537/E1) | `Codeforces` | `1600` | `eraseAndExtendEasyVersion.js` | Key algorithmic application from Day 2026-11-20. |
| [Planar Reflections](https://codeforces.com/problemset/problem/1498/C) | `Codeforces` | `1600` | `planarReflections.js` | Key algorithmic application from Day 2026-11-20. |
| [Strange Addition](https://codeforces.com/problemset/problem/305/A) | `Codeforces` | `1600` | `strangeAddition.js` | Key algorithmic application from Day 2026-11-20. |
| [Flag of Berland](https://codeforces.com/problemset/problem/837/B) | `Codeforces` | `1600` | `flagOfBerland.js` | Key algorithmic application from Day 2026-11-20. |
| [Best Price](https://codeforces.com/problemset/problem/2051/E) | `Codeforces` | `1600` | `bestPrice.js` | Key algorithmic application from Day 2026-11-20. |
| [Ehab and Prefix MEXs](https://codeforces.com/problemset/problem/1364/C) | `Codeforces` | `1600` | `ehabAndPrefixMEXs.js` | Key algorithmic application from Day 2026-11-21. |
| [Divide and Summarize](https://codeforces.com/problemset/problem/1461/D) | `Codeforces` | `1600` | `divideAndSummarize.js` | Key algorithmic application from Day 2026-11-21. |
| [Cave Painting](https://codeforces.com/problemset/problem/922/C) | `Codeforces` | `1600` | `cavePainting.js` | Key algorithmic application from Day 2026-11-21. |
| [Hamburgers](https://codeforces.com/problemset/problem/371/C) | `Codeforces` | `1600` | `hamburgers.js` | Key algorithmic application from Day 2026-11-21. |
| [Circle of Monsters](https://codeforces.com/problemset/problem/1334/C) | `Codeforces` | `1600` | `circleOfMonsters.js` | Key algorithmic application from Day 2026-11-22. |
| [Tell Your World](https://codeforces.com/problemset/problem/849/B) | `Codeforces` | `1600` | `tellYourWorld.js` | Key algorithmic application from Day 2026-11-22. |
| [Floor or Ceil](https://codeforces.com/problemset/problem/2082/B) | `Codeforces` | `1600` | `floorOrCeil.js` | Key algorithmic application from Day 2026-11-22. |
| [Block Towers](https://codeforces.com/problemset/problem/626/C) | `Codeforces` | `1600` | `blockTowers.js` | Key algorithmic application from Day 2026-11-22. |
| [Set Theory](https://codeforces.com/problemset/problem/856/A) | `Codeforces` | `1600` | `setTheory.js` | Key algorithmic application from Day 2026-11-22. |
| [Compression and Expansion](https://codeforces.com/problemset/problem/1523/C) | `Codeforces` | `1600` | `compressionAndExpansion.js` | Key algorithmic application from Day 2026-11-23. |
| [Set or Decrease](https://codeforces.com/problemset/problem/1622/C) | `Codeforces` | `1600` | `setOrDecrease.js` | Key algorithmic application from Day 2026-11-23. |
| [Strange Test](https://codeforces.com/problemset/problem/1632/C) | `Codeforces` | `1600` | `strangeTest.js` | Key algorithmic application from Day 2026-11-23. |
| [Interactive Bulls and Cows (Easy)](https://codeforces.com/problemset/problem/753/B) | `Codeforces` | `1600` | `interactiveBullsAndCowsEasy.js` | Key algorithmic application from Day 2026-11-23. |
| [Polygon for the Angle](https://codeforces.com/problemset/problem/1096/C) | `Codeforces` | `1600` | `polygonForTheAngle.js` | Key algorithmic application from Day 2026-11-23. |
| [Help Farmer](https://codeforces.com/problemset/problem/142/A) | `Codeforces` | `1600` | `helpFarmer.js` | Key algorithmic application from Day 2026-11-23. |
| [Cards Partition](https://codeforces.com/problemset/problem/2018/A) | `Codeforces` | `1600` | `cardsPartition.js` | Key algorithmic application from Day 2026-11-23. |
| [Really Big Numbers](https://codeforces.com/problemset/problem/817/C) | `Codeforces` | `1600` | `reallyBigNumbers.js` | Key algorithmic application from Day 2026-11-24. |
| [Menorah](https://codeforces.com/problemset/problem/1615/C) | `Codeforces` | `1600` | `menorah.js` | Key algorithmic application from Day 2026-11-24. |
| [Gardener and Tree](https://codeforces.com/problemset/problem/1593/E) | `Codeforces` | `1600` | `gardenerAndTree.js` | Key algorithmic application from Day 2026-11-24. |
| [Perfect Pair](https://codeforces.com/problemset/problem/317/A) | `Codeforces` | `1600` | `perfectPair.js` | Key algorithmic application from Day 2026-11-24. |
| [Colored Portals](https://codeforces.com/problemset/problem/2004/D) | `Codeforces` | `1600` | `coloredPortals.js` | Key algorithmic application from Day 2026-11-25. |
| [Smallest number](https://codeforces.com/problemset/problem/55/B) | `Codeforces` | `1600` | `smallestNumber.js` | Key algorithmic application from Day 2026-11-25. |
| [Color with Occurrences](https://codeforces.com/problemset/problem/1714/D) | `Codeforces` | `1600` | `colorWithOccurrences.js` | Key algorithmic application from Day 2026-11-25. |
| [Permutation by Sum](https://codeforces.com/problemset/problem/1512/E) | `Codeforces` | `1600` | `permutationBySum.js` | Key algorithmic application from Day 2026-11-25. |
| [Electrification](https://codeforces.com/problemset/problem/1175/C) | `Codeforces` | `1600` | `electrification.js` | Key algorithmic application from Day 2026-11-25. |
| [Kuroni and Impossible Calculation](https://codeforces.com/problemset/problem/1305/C) | `Codeforces` | `1600` | `kuroniAndImpossibleCalculation.js` | Key algorithmic application from Day 2026-11-26. |
| [Remove Adjacent](https://codeforces.com/problemset/problem/1321/C) | `Codeforces` | `1600` | `removeAdjacent.js` | Key algorithmic application from Day 2026-11-26. |
| [Binary String Copying](https://codeforces.com/problemset/problem/1849/C) | `Codeforces` | `1600` | `binaryStringCopying.js` | Key algorithmic application from Day 2026-11-26. |
| [Arcology On Permafrost](https://codeforces.com/problemset/problem/2084/D) | `Codeforces` | `1600` | `arcologyOnPermafrost.js` | Key algorithmic application from Day 2026-11-26. |
| [An impassioned circulation of affection](https://codeforces.com/problemset/problem/814/C) | `Codeforces` | `1600` | `anImpassionedCirculationOfAffection.js` | Key algorithmic application from Day 2026-11-26. |
| [Boboniu and Bit Operations](https://codeforces.com/problemset/problem/1395/C) | `Codeforces` | `1600` | `boboniuAndBitOperations.js` | Key algorithmic application from Day 2026-11-26. |
| [Sagheer, the Hausmeister](https://codeforces.com/problemset/problem/812/B) | `Codeforces` | `1600` | `sagheerTheHausmeister.js` | Key algorithmic application from Day 2026-11-26. |
| [Another Problem on Strings](https://codeforces.com/problemset/problem/165/C) | `Codeforces` | `1600` | `anotherProblemOnStrings.js` | Key algorithmic application from Day 2026-11-26. |
| [Thor](https://codeforces.com/problemset/problem/704/A) | `Codeforces` | `1600` | `thor.js` | Key algorithmic application from Day 2026-11-26. |
| [Matrix and Shifts](https://codeforces.com/problemset/problem/1660/E) | `Codeforces` | `1600` | `matrixAndShifts.js` | Key algorithmic application from Day 2026-11-27. |
| [Primes or Palindromes?](https://codeforces.com/problemset/problem/568/A) | `Codeforces` | `1600` | `primesOrPalindromes.js` | Key algorithmic application from Day 2026-11-27. |
| [Partitioning the Array](https://codeforces.com/problemset/problem/1920/C) | `Codeforces` | `1600` | `partitioningTheArray.js` | Key algorithmic application from Day 2026-11-27. |
| [Tokitsukaze and Strange Inequality](https://codeforces.com/problemset/problem/1677/A) | `Codeforces` | `1600` | `tokitsukazeAndStrangeInequality.js` | Key algorithmic application from Day 2026-11-27. |
| [Playlist](https://codeforces.com/problemset/problem/1140/C) | `Codeforces` | `1600` | `playlist.js` | Key algorithmic application from Day 2026-11-27. |
| [Flexible String](https://codeforces.com/problemset/problem/1778/C) | `Codeforces` | `1600` | `flexibleString.js` | Key algorithmic application from Day 2026-11-28. |
| [p-binary](https://codeforces.com/problemset/problem/1225/C) | `Codeforces` | `1600` | `pBinary.js` | Key algorithmic application from Day 2026-11-28. |
| [Rectangle and Square](https://codeforces.com/problemset/problem/135/B) | `Codeforces` | `1600` | `rectangleAndSquare.js` | Key algorithmic application from Day 2026-11-28. |
| [Equalizing by Division (hard version)](https://codeforces.com/problemset/problem/1213/D2) | `Codeforces` | `1600` | `equalizingByDivisionHardVersion.js` | Key algorithmic application from Day 2026-11-28. |
| [Dima and a Bad XOR](https://codeforces.com/problemset/problem/1151/B) | `Codeforces` | `1600` | `dimaAndABadXOR.js` | Key algorithmic application from Day 2026-11-28. |
| [Permutation Cycle](https://codeforces.com/problemset/problem/932/C) | `Codeforces` | `1600` | `permutationCycle.js` | Key algorithmic application from Day 2026-11-28. |
| [To Become Max](https://codeforces.com/problemset/problem/1856/C) | `Codeforces` | `1600` | `toBecomeMax.js` | Key algorithmic application from Day 2026-11-28. |
| [Customer Service](https://codeforces.com/problemset/problem/2059/C) | `Codeforces` | `1600` | `customerService.js` | Key algorithmic application from Day 2026-11-28. |
| [Circle Perimeter](https://codeforces.com/problemset/problem/1971/F) | `Codeforces` | `1600` | `circlePerimeter.js` | Key algorithmic application from Day 2026-11-28. |
| [Hidden Word](https://codeforces.com/problemset/problem/725/C) | `Codeforces` | `1600` | `hiddenWord.js` | Key algorithmic application from Day 2026-11-30. |
| [Tourist's Notes](https://codeforces.com/problemset/problem/538/C) | `Codeforces` | `1600` | `touristSNotes.js` | Key algorithmic application from Day 2026-11-30. |
| [Beauty Pageant](https://codeforces.com/problemset/problem/246/C) | `Codeforces` | `1600` | `beautyPageant.js` | Key algorithmic application from Day 2026-11-30. |
| [Guard Duty (easy)](https://codeforces.com/problemset/problem/958/E1) | `Codeforces` | `1600` | `guardDutyEasy.js` | Key algorithmic application from Day 2026-11-30. |
| [Set To Max (Easy Version)](https://codeforces.com/problemset/problem/1904/D1) | `Codeforces` | `1600` | `setToMaxEasyVersion.js` | Key algorithmic application from Day 2026-11-30. |
| [Magic Box](https://codeforces.com/problemset/problem/231/D) | `Codeforces` | `1600` | `magicBox.js` | Key algorithmic application from Day 2026-11-29. |
| [Sereja and Prefixes](https://codeforces.com/problemset/problem/380/A) | `Codeforces` | `1600` | `serejaAndPrefixes.js` | Key algorithmic application from Day 2026-11-29. |
| [Kevin and Competition Memories](https://codeforces.com/problemset/problem/2048/D) | `Codeforces` | `1600` | `kevinAndCompetitionMemories.js` | Key algorithmic application from Day 2026-11-29. |
| [Equal Frequencies](https://codeforces.com/problemset/problem/1781/C) | `Codeforces` | `1600` | `equalFrequencies.js` | Key algorithmic application from Day 2026-11-29. |
| [Colorful Graph](https://codeforces.com/problemset/problem/246/D) | `Codeforces` | `1600` | `colorfulGraph.js` | Key algorithmic application from Day 2026-11-29. |
| [Mind Control](https://codeforces.com/problemset/problem/1290/A) | `Codeforces` | `1600` | `mindControl.js` | Key algorithmic application from Day 2026-12-01. |
| [Welfare State](https://codeforces.com/problemset/problem/1198/B) | `Codeforces` | `1600` | `welfareState.js` | Key algorithmic application from Day 2026-12-01. |
| [Same Count One](https://codeforces.com/problemset/problem/1774/D) | `Codeforces` | `1600` | `sameCountOne.js` | Key algorithmic application from Day 2026-12-01. |
| [Weakened Common Divisor](https://codeforces.com/problemset/problem/1025/B) | `Codeforces` | `1600` | `weakenedCommonDivisor.js` | Key algorithmic application from Day 2026-12-01. |
| [Sequence Master](https://codeforces.com/problemset/problem/1806/C) | `Codeforces` | `1600` | `sequenceMaster.js` | Key algorithmic application from Day 2026-12-01. |
| [Counting Rectangles](https://codeforces.com/problemset/problem/1722/E) | `Codeforces` | `1600` | `countingRectangles.js` | Key algorithmic application from Day 2026-11-28. |
| [Watering an Array](https://codeforces.com/problemset/problem/1917/C) | `Codeforces` | `1600` | `wateringAnArray.js` | Key algorithmic application from Day 2026-11-30. |
| [Arpa’s obvious problem and Mehrdad’s terrible solution](https://codeforces.com/problemset/problem/742/B) | `Codeforces` | `1500` | `arpaSObviousProblemAndMehrdadSTerribleSolution.js` | Key algorithmic application from Day 2026-12-02. |
| [Balance (Easy version)](https://codeforces.com/problemset/problem/1732/D1) | `Codeforces` | `1500` | `balanceEasyVersion.js` | Key algorithmic application from Day 2026-12-02. |
| [AGAGA XOOORRR](https://codeforces.com/problemset/problem/1516/B) | `Codeforces` | `1500` | `aGAGAXOOORRR.js` | Key algorithmic application from Day 2026-12-02. |
| [Carrot Chopdown (Hard Version)](https://codeforces.com/problemset/problem/2258/B2) | `Codeforces` | `1600` | `carrotChopdownHardVersion.js` | Key algorithmic application from Day 2026-12-02. |
| [Batch Sort](https://codeforces.com/problemset/problem/724/B) | `Codeforces` | `1500` | `batchSort.js` | Key algorithmic application from Day 2026-12-03. |
| [PFAST Inc.](https://codeforces.com/problemset/problem/114/B) | `Codeforces` | `1500` | `pFASTInc.js` | Key algorithmic application from Day 2026-12-03. |
| [Min Max Sort](https://codeforces.com/problemset/problem/1792/C) | `Codeforces` | `1500` | `minMaxSort.js` | Key algorithmic application from Day 2026-12-03. |
| [Equalizing by Division (easy version)](https://codeforces.com/problemset/problem/1213/D1) | `Codeforces` | `1500` | `equalizingByDivisionEasyVersion.js` | Key algorithmic application from Day 2026-12-03. |
| [Add Zeros](https://codeforces.com/problemset/problem/2027/C) | `Codeforces` | `1500` | `addZeros.js` | Key algorithmic application from Day 2026-12-03. |
| [Photo of The Sky](https://codeforces.com/problemset/problem/1012/A) | `Codeforces` | `1500` | `photoOfTheSky.js` | Key algorithmic application from Day 2026-12-03. |
| [Undoubtedly Lucky Numbers](https://codeforces.com/problemset/problem/244/B) | `Codeforces` | `1600` | `undoubtedlyLuckyNumbers.js` | Key algorithmic application from Day 2026-12-03. |
| [Say No to Palindromes](https://codeforces.com/problemset/problem/1555/D) | `Codeforces` | `1600` | `sayNoToPalindromes.js` | Key algorithmic application from Day 2026-12-03. |
| [Fly, freebies, fly!](https://codeforces.com/problemset/problem/386/B) | `Codeforces` | `1400` | `flyFreebiesFly.js` | Key algorithmic application from Day 2026-12-04. |
| [Sakurako, Kosuke, and the Permutation](https://codeforces.com/problemset/problem/2033/E) | `Codeforces` | `1400` | `sakurakoKosukeAndThePermutation.js` | Key algorithmic application from Day 2026-12-04. |
| [Message Transmission Error (easy version)](https://codeforces.com/problemset/problem/2010/C1) | `Codeforces` | `1400` | `messageTransmissionErrorEasyVersion.js` | Key algorithmic application from Day 2026-12-04. |
| [Charming Meals](https://codeforces.com/problemset/problem/1949/B) | `Codeforces` | `1500` | `charmingMeals.js` | Key algorithmic application from Day 2026-12-04. |
| [Non-square Equation](https://codeforces.com/problemset/problem/233/B) | `Codeforces` | `1400` | `nonSquareEquation.js` | Key algorithmic application from Day 2026-12-05. |
| [Alice, Bob, Two Teams](https://codeforces.com/problemset/problem/632/B) | `Codeforces` | `1400` | `aliceBobTwoTeams.js` | Key algorithmic application from Day 2026-12-05. |
| [Mike and Cellphone](https://codeforces.com/problemset/problem/689/A) | `Codeforces` | `1400` | `mikeAndCellphone.js` | Key algorithmic application from Day 2026-12-05. |
| [Heroes](https://codeforces.com/problemset/problem/77/A) | `Codeforces` | `1400` | `heroes.js` | Key algorithmic application from Day 2026-12-05. |
| [Books](https://codeforces.com/problemset/problem/279/B) | `Codeforces` | `1400` | `books.js` | Key algorithmic application from Day 2026-12-05. |
| [Have Your Cake and Eat It Too](https://codeforces.com/problemset/problem/1983/C) | `Codeforces` | `1400` | `haveYourCakeAndEatItToo.js` | Key algorithmic application from Day 2026-12-05. |
| [Masha and Bears](https://codeforces.com/problemset/problem/907/A) | `Codeforces` | `1300` | `mashaAndBears.js` | Key algorithmic application from Day 2026-12-06. |
| [Prime Matrix](https://codeforces.com/problemset/problem/271/B) | `Codeforces` | `1300` | `primeMatrix.js` | Key algorithmic application from Day 2026-12-06. |
| [Coin Rows](https://codeforces.com/problemset/problem/1555/C) | `Codeforces` | `1300` | `coinRows.js` | Key algorithmic application from Day 2026-12-06. |
| [Shawarma Tent](https://codeforces.com/problemset/problem/1271/C) | `Codeforces` | `1300` | `shawarmaTent.js` | Key algorithmic application from Day 2026-12-06. |
| [Charmed by the Game](https://codeforces.com/problemset/problem/1558/A) | `Codeforces` | `1300` | `charmedByTheGame.js` | Key algorithmic application from Day 2026-12-06. |
| [Three Garlands](https://codeforces.com/problemset/problem/911/C) | `Codeforces` | `1400` | `threeGarlands.js` | Key algorithmic application from Day 2026-12-06. |
| [Three displays](https://codeforces.com/problemset/problem/987/C) | `Codeforces` | `1400` | `threeDisplays.js` | Key algorithmic application from Day 2026-12-06. |
| [Getting Zero](https://codeforces.com/problemset/problem/1661/B) | `Codeforces` | `1300` | `gettingZero.js` | Key algorithmic application from Day 2026-12-07. |
| [I Love 1543](https://codeforces.com/problemset/problem/2036/D) | `Codeforces` | `1300` | `iLove1543.js` | Key algorithmic application from Day 2026-12-07. |
| [Constructive Problem](https://codeforces.com/problemset/problem/1819/A) | `Codeforces` | `1300` | `constructiveProblem.js` | Key algorithmic application from Day 2026-12-07. |
| [We Were Both Children](https://codeforces.com/problemset/problem/1850/F) | `Codeforces` | `1300` | `weWereBothChildren.js` | Key algorithmic application from Day 2026-12-07. |
| [For Wizards, the Exam Is Easy, but I Couldn't Handle It](https://codeforces.com/problemset/problem/2072/D) | `Codeforces` | `1300` | `forWizardsTheExamIsEasyButICouldnTHandleIt.js` | Key algorithmic application from Day 2026-12-07. |
| [Mike and Fun](https://codeforces.com/problemset/problem/548/B) | `Codeforces` | `1400` | `mikeAndFun.js` | Key algorithmic application from Day 2026-12-07. |
| [Point on Spiral](https://codeforces.com/problemset/problem/279/A) | `Codeforces` | `1400` | `pointOnSpiral.js` | Key algorithmic application from Day 2026-12-07. |
| [Trees in a Row](https://codeforces.com/problemset/problem/402/B) | `Codeforces` | `1400` | `treesInARow.js` | Key algorithmic application from Day 2026-12-07. |
| [Pythagorean Triples](https://codeforces.com/problemset/problem/1487/D) | `Codeforces` | `1500` | `pythagoreanTriples1487d.js` | Key algorithmic application from Day 2026-12-03. |
| [Reverse and Double](https://codeforces.com/problemset/problem/2279/A) | `Codeforces` | `1400` | `reverseAndDouble.js` | Key algorithmic application from Day 2026-12-08. |
| [Risky Tower](https://codeforces.com/problemset/problem/2252/C) | `Codeforces` | `1400` | `riskyTower.js` | Key algorithmic application from Day 2026-12-08. |
| [Rank Subsequence](https://codeforces.com/problemset/problem/2249/A) | `Codeforces` | `1300` | `rankSubsequence.js` | Key algorithmic application from Day 2026-12-08. |
| [Unstable Elements](https://codeforces.com/problemset/problem/2242/C) | `Codeforces` | `1300` | `unstableElements.js` | Key algorithmic application from Day 2026-12-08. |
| [Cost of a Bracket Sequence](https://codeforces.com/problemset/problem/2233/C) | `Codeforces` | `1400` | `costOfABracketSequence.js` | Key algorithmic application from Day 2026-12-08. |
| [Grid L](https://codeforces.com/problemset/problem/2219/A) | `Codeforces` | `1400` | `gridL.js` | Key algorithmic application from Day 2026-12-08. |
| [Left and Right Houses](https://codeforces.com/problemset/problem/1945/C) | `Codeforces` | `1200` | `leftAndRightHouses.js` | Key algorithmic application from Day 2026-12-09. |
| [Madoka and the Elegant Gift](https://codeforces.com/problemset/problem/1647/B) | `Codeforces` | `1200` | `madokaAndTheElegantGift.js` | Key algorithmic application from Day 2026-12-09. |
| [Fancy Coins](https://codeforces.com/problemset/problem/1860/B) | `Codeforces` | `1200` | `fancyCoins.js` | Key algorithmic application from Day 2026-12-09. |
| [Nirvana](https://codeforces.com/problemset/problem/1143/B) | `Codeforces` | `1200` | `nirvana.js` | Key algorithmic application from Day 2026-12-09. |
| [Clothes](https://codeforces.com/problemset/problem/102/A) | `Codeforces` | `1200` | `clothes.js` | Key algorithmic application from Day 2026-12-09. |
| [The Text Splitting](https://codeforces.com/problemset/problem/612/A) | `Codeforces` | `1300` | `theTextSplitting.js` | Key algorithmic application from Day 2026-12-09. |
| [Remove Exactly Two](https://codeforces.com/problemset/problem/2063/C) | `Codeforces` | `1600` | `removeExactlyTwo.js` | Key algorithmic application from Day 2026-12-10. |
| [Number of Ways](https://codeforces.com/problemset/problem/466/C) | `Codeforces` | `1700` | `numberOfWays.js` | Key algorithmic application from Day 2026-12-10. |
| [Running Miles](https://codeforces.com/problemset/problem/1826/D) | `Codeforces` | `1700` | `runningMiles.js` | Key algorithmic application from Day 2026-12-10. |
| [Zero Path](https://codeforces.com/problemset/problem/1695/C) | `Codeforces` | `1700` | `zeroPath.js` | Key algorithmic application from Day 2026-12-10. |
| [Array Destruction](https://codeforces.com/problemset/problem/1474/C) | `Codeforces` | `1700` | `arrayDestruction.js` | Key algorithmic application from Day 2026-12-10. |
| [Cobb](https://codeforces.com/problemset/problem/1554/B) | `Codeforces` | `1700` | `cobb.js` | Key algorithmic application from Day 2026-12-11. |
| [Spy-string](https://codeforces.com/problemset/problem/1360/F) | `Codeforces` | `1700` | `spyString.js` | Key algorithmic application from Day 2026-12-11. |
| [Constant Palindrome Sum](https://codeforces.com/problemset/problem/1343/D) | `Codeforces` | `1700` | `constantPalindromeSum.js` | Key algorithmic application from Day 2026-12-11. |
| [Tandem Repeats?](https://codeforces.com/problemset/problem/1948/D) | `Codeforces` | `1700` | `tandemRepeats.js` | Key algorithmic application from Day 2026-12-11. |
| [Even Subarrays](https://codeforces.com/problemset/problem/1731/C) | `Codeforces` | `1700` | `evenSubarrays.js` | Key algorithmic application from Day 2026-12-11. |
| [Palindrome Transformation](https://codeforces.com/problemset/problem/486/C) | `Codeforces` | `1700` | `palindromeTransformation.js` | Key algorithmic application from Day 2026-12-11. |
| [Long Legs](https://codeforces.com/problemset/problem/1814/B) | `Codeforces` | `1700` | `longLegs.js` | Key algorithmic application from Day 2026-12-11. |
| [Three Blocks Palindrome (easy version)](https://codeforces.com/problemset/problem/1335/E1) | `Codeforces` | `1700` | `threeBlocksPalindromeEasyVersion.js` | Key algorithmic application from Day 2026-12-12. |
| [RPG Protagonist](https://codeforces.com/problemset/problem/1400/B) | `Codeforces` | `1700` | `rPGProtagonist.js` | Key algorithmic application from Day 2026-12-12. |
| [0, 1, 2, Tree!](https://codeforces.com/problemset/problem/1950/F) | `Codeforces` | `1700` | `p012Tree.js` | Key algorithmic application from Day 2026-12-12. |
| [Hills And Valleys](https://codeforces.com/problemset/problem/1467/B) | `Codeforces` | `1700` | `hillsAndValleys.js` | Key algorithmic application from Day 2026-12-12. |
| [Floor and Mod](https://codeforces.com/problemset/problem/1485/C) | `Codeforces` | `1700` | `floorAndMod.js` | Key algorithmic application from Day 2026-12-12. |
| [Long Inversions](https://codeforces.com/problemset/problem/1955/E) | `Codeforces` | `1700` | `longInversions.js` | Key algorithmic application from Day 2026-12-12. |
| [Novice's Mistake](https://codeforces.com/problemset/problem/1992/E) | `Codeforces` | `1700` | `noviceSMistake.js` | Key algorithmic application from Day 2026-12-12. |
| [Manhattan Subarrays](https://codeforces.com/problemset/problem/1550/C) | `Codeforces` | `1700` | `manhattanSubarrays.js` | Key algorithmic application from Day 2026-12-12. |
| [Required Length](https://codeforces.com/problemset/problem/1681/D) | `Codeforces` | `1700` | `requiredLength.js` | Key algorithmic application from Day 2026-12-12. |
| [Bear and Prime Numbers](https://codeforces.com/problemset/problem/385/C) | `Codeforces` | `1700` | `bearAndPrimeNumbers.js` | Key algorithmic application from Day 2026-12-12. |
| [Constructing Tests](https://codeforces.com/problemset/problem/938/C) | `Codeforces` | `1700` | `constructingTests.js` | Key algorithmic application from Day 2026-12-13. |
| [k-th equality](https://codeforces.com/problemset/problem/1835/A) | `Codeforces` | `1700` | `kThEquality.js` | Key algorithmic application from Day 2026-12-13. |
| [Anadi and Domino](https://codeforces.com/problemset/problem/1210/A) | `Codeforces` | `1700` | `anadiAndDomino.js` | Key algorithmic application from Day 2026-12-13. |
| [Short Task](https://codeforces.com/problemset/problem/1512/G) | `Codeforces` | `1700` | `shortTask.js` | Key algorithmic application from Day 2026-12-13. |
| [Average Superhero Gang Power ](https://codeforces.com/problemset/problem/1111/B) | `Codeforces` | `1700` | `averageSuperheroGangPower.js` | Key algorithmic application from Day 2026-12-13. |
| [Very Suspicious](https://codeforces.com/problemset/problem/1670/D) | `Codeforces` | `1700` | `verySuspicious.js` | Key algorithmic application from Day 2026-12-13. |
| [Problem with Random Tests](https://codeforces.com/problemset/problem/1743/D) | `Codeforces` | `1700` | `problemWithRandomTests.js` | Key algorithmic application from Day 2026-12-13. |
| [Promising String (easy version)](https://codeforces.com/problemset/problem/1660/F1) | `Codeforces` | `1700` | `promisingStringEasyVersion.js` | Key algorithmic application from Day 2026-12-14. |
| [Relatively Prime Graph](https://codeforces.com/problemset/problem/1009/D) | `Codeforces` | `1700` | `relativelyPrimeGraph.js` | Key algorithmic application from Day 2026-12-14. |
| [Meta-set](https://codeforces.com/problemset/problem/1735/D) | `Codeforces` | `1700` | `metaSet.js` | Key algorithmic application from Day 2026-12-14. |
| [Chopping Carrots (Easy Version)](https://codeforces.com/problemset/problem/1706/D1) | `Codeforces` | `1700` | `choppingCarrotsEasyVersion.js` | Key algorithmic application from Day 2026-12-14. |
| [Five Dimensional Points](https://codeforces.com/problemset/problem/850/A) | `Codeforces` | `1700` | `fiveDimensionalPoints.js` | Key algorithmic application from Day 2026-12-14. |
| [Gardening Friends](https://codeforces.com/problemset/problem/1822/F) | `Codeforces` | `1700` | `gardeningFriends.js` | Key algorithmic application from Day 2026-12-14. |
| [Three Logos](https://codeforces.com/problemset/problem/581/D) | `Codeforces` | `1700` | `threeLogos.js` | Key algorithmic application from Day 2026-12-14. |
| [Masha and geometric depression](https://codeforces.com/problemset/problem/789/B) | `Codeforces` | `1700` | `mashaAndGeometricDepression.js` | Key algorithmic application from Day 2026-12-14. |
| [Marcin and Training Camp](https://codeforces.com/problemset/problem/1210/B) | `Codeforces` | `1700` | `marcinAndTrainingCamp.js` | Key algorithmic application from Day 2026-12-14. |
| [Platforms](https://codeforces.com/problemset/problem/18/B) | `Codeforces` | `1700` | `platforms.js` | Key algorithmic application from Day 2026-12-14. |
| [Beauty of the mountains](https://codeforces.com/problemset/problem/1982/D) | `Codeforces` | `1700` | `beautyOfTheMountains.js` | Key algorithmic application from Day 2026-12-15. |
| [Help Victoria the Wise](https://codeforces.com/problemset/problem/98/A) | `Codeforces` | `1700` | `helpVictoriaTheWise.js` | Key algorithmic application from Day 2026-12-15. |
| [You Are Given a Decimal String...](https://codeforces.com/problemset/problem/1202/B) | `Codeforces` | `1700` | `youAreGivenADecimalString.js` | Key algorithmic application from Day 2026-12-15. |
| [Predict Outcome of the Game](https://codeforces.com/problemset/problem/451/C) | `Codeforces` | `1700` | `predictOutcomeOfTheGame.js` | Key algorithmic application from Day 2026-12-15. |
| [Aroma's Search](https://codeforces.com/problemset/problem/1292/B) | `Codeforces` | `1700` | `aromaSSearch.js` | Key algorithmic application from Day 2026-12-16. |
| [Drunken Maze](https://codeforces.com/problemset/problem/2041/D) | `Codeforces` | `1700` | `drunkenMaze.js` | Key algorithmic application from Day 2026-12-16. |
| [Hacking Cypher](https://codeforces.com/problemset/problem/490/C) | `Codeforces` | `1700` | `hackingCypher.js` | Key algorithmic application from Day 2026-12-16. |
| [Tree Pruning](https://codeforces.com/problemset/problem/2018/C) | `Codeforces` | `1700` | `treePruning.js` | Key algorithmic application from Day 2026-12-16. |
| [Paint the Tree](https://codeforces.com/problemset/problem/1975/D) | `Codeforces` | `1700` | `paintTheTree.js` | Key algorithmic application from Day 2026-12-16. |
| [Berland Fair](https://codeforces.com/problemset/problem/1073/D) | `Codeforces` | `1700` | `berlandFair.js` | Key algorithmic application from Day 2026-12-16. |
| [Toy Train (Simplified)](https://codeforces.com/problemset/problem/1129/A1) | `Codeforces` | `1700` | `toyTrainSimplified.js` | Key algorithmic application from Day 2026-12-16. |
| [Four Segments](https://codeforces.com/problemset/problem/14/C) | `Codeforces` | `1700` | `fourSegments.js` | Key algorithmic application from Day 2026-12-16. |
| [Orray](https://codeforces.com/problemset/problem/1742/G) | `Codeforces` | `1500` | `orray.js` | Key algorithmic application from Day 2026-12-16. |
| [Rating System](https://codeforces.com/problemset/problem/1845/D) | `Codeforces` | `1800` | `ratingSystem.js` | Key algorithmic application from Day 2026-12-16. |
| [Devu and Partitioning of the Array](https://codeforces.com/problemset/problem/439/C) | `Codeforces` | `1700` | `devuAndPartitioningOfTheArray.js` | Key algorithmic application from Day 2026-12-17. |
| [Matrix Cascade](https://codeforces.com/problemset/problem/1864/D) | `Codeforces` | `1700` | `matrixCascade.js` | Key algorithmic application from Day 2026-12-17. |
| [The Number Of Good Substrings](https://codeforces.com/problemset/problem/1217/C) | `Codeforces` | `1700` | `theNumberOfGoodSubstrings.js` | Key algorithmic application from Day 2026-12-17. |
| [Action Figures](https://codeforces.com/problemset/problem/2026/C) | `Codeforces` | `1500` | `actionFigures.js` | Key algorithmic application from Day 2026-12-17. |
| [Target Infection](https://codeforces.com/problemset/problem/2271/D) | `Codeforces` | `1700` | `targetInfection.js` | Key algorithmic application from Day 2026-12-18. |
| [Disgusting + GCD (Checker Version)](https://codeforces.com/problemset/problem/2284/C2) | `Codeforces` | `1700` | `disgustingGCDCheckerVersion.js` | Key algorithmic application from Day 2026-12-18. |
| [Connecting the Conflicts](https://codeforces.com/problemset/problem/2272/D) | `Codeforces` | `1700` | `connectingTheConflicts.js` | Key algorithmic application from Day 2026-12-18. |
| [Dr. Agos's Dark Mode](https://codeforces.com/problemset/problem/2264/D) | `Codeforces` | `1900` | `drAgosSDarkMode.js` | Key algorithmic application from Day 2026-12-18. |
| [Anti-Productive](https://codeforces.com/problemset/problem/2279/C) | `Codeforces` | `1800` | `antiProductive.js` | Key algorithmic application from Day 2026-12-18. |
| [Number Operating (Easy Version)](https://codeforces.com/problemset/problem/2277/D1) | `Codeforces` | `1700` | `numberOperatingEasyVersion.js` | Key algorithmic application from Day 2026-12-18. |
| [Matrix Puzzle](https://codeforces.com/problemset/problem/2273/C) | `Codeforces` | `2100` | `matrixPuzzle.js` | Key algorithmic application from Day 2026-12-18. |
| [XOR Transformations (Easy Version)](https://codeforces.com/problemset/problem/2267/F1) | `Codeforces` | `1700` | `xORTransformationsEasyVersion.js` | Key algorithmic application from Day 2026-12-18. |
| [MEX Replacement](https://codeforces.com/problemset/problem/2266/F) | `Codeforces` | `2000` | `mEXReplacement.js` | Key algorithmic application from Day 2026-12-18. |
| [Signs of Prefix Sums](https://codeforces.com/problemset/problem/2260/D) | `Codeforces` | `1700` | `signsOfPrefixSums.js` | Key algorithmic application from Day 2026-12-18. |
| [Black Cells](https://codeforces.com/problemset/problem/2026/B) | `Codeforces` | `1300` | `blackCells.js` | Key algorithmic application from Day 2026-12-18. |
| [Finding Team Member](https://codeforces.com/problemset/problem/579/B) | `Codeforces` | `1300` | `findingTeamMember.js` | Key algorithmic application from Day 2026-12-18. |
| [Palindromex](https://codeforces.com/problemset/problem/2227/D) | `Codeforces` | `1200` | `palindromex.js` | Key algorithmic application from Day 2026-12-19. |
| [The 67th XOR Problem](https://codeforces.com/problemset/problem/2218/E) | `Codeforces` | `1200` | `the67thXORProblem.js` | Key algorithmic application from Day 2026-12-19. |
| [Even Larger](https://codeforces.com/problemset/problem/2134/C) | `Codeforces` | `1200` | `evenLarger.js` | Key algorithmic application from Day 2026-12-19. |
| [Two Large Bags](https://codeforces.com/problemset/problem/2067/B) | `Codeforces` | `1200` | `twoLargeBags.js` | Key algorithmic application from Day 2026-12-19. |
| [Cirno and Operations](https://codeforces.com/problemset/problem/2062/C) | `Codeforces` | `1200` | `cirnoAndOperations.js` | Key algorithmic application from Day 2026-12-19. |
| [Outstanding Impressionist](https://codeforces.com/problemset/problem/2053/B) | `Codeforces` | `1200` | `outstandingImpressionist.js` | Key algorithmic application from Day 2026-12-19. |
| [Kevin and Binary Strings](https://codeforces.com/problemset/problem/2048/C) | `Codeforces` | `1200` | `kevinAndBinaryStrings.js` | Key algorithmic application from Day 2026-12-19. |
| [Bowling Frame](https://codeforces.com/problemset/problem/2041/B) | `Codeforces` | `1200` | `bowlingFrame.js` | Key algorithmic application from Day 2026-12-19. |
| [Shohag Loves XOR (Easy Version)](https://codeforces.com/problemset/problem/2039/C1) | `Codeforces` | `1200` | `shohagLovesXOREasyVersion.js` | Key algorithmic application from Day 2026-12-19. |
| [Sum of Subarray Extremum Ratios I](https://leetcode.com/contest/biweekly-contest-198/) | `LeetCode` | `Easy (BW198 Q1)` | `sumOfSubarrayExtremumRatiosI.js` | $n \le 100$ allows direct $O(n^2)$ subarray scan maintaining running `mn` and `mx` to accumulate `mx / mn` (exact floating-point). |
| [Black, Gray and White](https://codeforces.com/problemset/problem/2283/D) | `Codeforces` | `1500` | `blackGrayAndWhite.js` | Key algorithmic application from Day 2026-12-20. |
| [What a SauSaGe! It's All Meat](https://codeforces.com/problemset/problem/2268/B) | `Codeforces` | `1500` | `whatASausageItSAllMeat.js` | Key algorithmic application from Day 2026-12-20. |
| [Cirno and Number (Easy Version)](https://codeforces.com/problemset/problem/2228/C1) | `Codeforces` | `1500` | `cirnoAndNumberEasyVersion.js` | Key algorithmic application from Day 2026-12-20. |
| [Exceptional Segments](https://codeforces.com/problemset/problem/2225/D) | `Codeforces` | `1500` | `exceptionalSegments.js` | Key algorithmic application from Day 2026-12-20. |
| [Another Problem about Beautiful Pairs](https://codeforces.com/problemset/problem/2196/B) | `Codeforces` | `1600` | `anotherProblemAboutBeautifulPairs.js` | Key algorithmic application from Day 2026-12-20. |
| [Kanade's Perfect Multiples](https://codeforces.com/problemset/problem/2173/C) | `Codeforces` | `1400` | `kanadeSPerfectMultiples.js` | Key algorithmic application from Day 2026-12-21. |
| [Dungeon](https://codeforces.com/problemset/problem/2164/C) | `Codeforces` | `1400` | `dungeon.js` | Key algorithmic application from Day 2026-12-21. |
| [Monopati](https://codeforces.com/problemset/problem/2163/C) | `Codeforces` | `1500` | `monopati.js` | Key algorithmic application from Day 2026-12-21. |
| [The Ancient Wizards' Capes](https://codeforces.com/problemset/problem/2155/C) | `Codeforces` | `1600` | `theAncientWizardsCapes.js` | Key algorithmic application from Day 2026-12-21. |
| [Mexification](https://codeforces.com/problemset/problem/2137/E) | `Codeforces` | `1500` | `mexification.js` | Key algorithmic application from Day 2026-12-22. |
| [Adjacent XOR](https://codeforces.com/problemset/problem/2131/E) | `Codeforces` | `1400` | `adjacentXor.js` | Key algorithmic application from Day 2026-12-22. |
| [Stay or Mirror](https://codeforces.com/problemset/problem/2129/B) | `Codeforces` | `1600` | `stayOrMirror.js` | Key algorithmic application from Day 2026-12-22. |
| [Sum of LDS](https://codeforces.com/problemset/problem/2128/D) | `Codeforces` | `1600` | `sumOfLds.js` | Key algorithmic application from Day 2026-12-22. |
| [Lost Soul](https://codeforces.com/problemset/problem/2117/E) | `Codeforces` | `1600` | `lostSoul.js` | Key algorithmic application from Day 2026-12-22. |
| [Come a Little Closer](https://codeforces.com/problemset/problem/2114/D) | `Codeforces` | `1400` | `comeALittleCloser.js` | Key algorithmic application from Day 2026-12-22. |
| [Neo's Escape](https://codeforces.com/problemset/problem/2108/C) | `Codeforces` | `1500` | `neoSEscape.js` | Key algorithmic application from Day 2026-12-22. |
| [Min Max MEX](https://codeforces.com/problemset/problem/2093/E) | `Codeforces` | `1500` | `minMaxMex.js` | Key algorithmic application from Day 2026-12-22. |
| [Counting Points](https://codeforces.com/problemset/problem/2074/D) | `Codeforces` | `1400` | `countingPoints.js` | Key algorithmic application from Day 2026-12-22. |
| [Do You Love Your Hero and His Two-Hit Multi-Target Attacks?](https://codeforces.com/problemset/problem/2072/E) | `Codeforces` | `1500` | `doYouLoveYourHeroAndHisTwoHitMultiTargetAttacks.js` | Key algorithmic application from Day 2026-12-22. |
| [Devyatkino](https://codeforces.com/problemset/problem/2067/C) | `Codeforces` | `1500` | `devyatkino.js` | Key algorithmic application from Day 2026-12-22. |
| [Digital string maximization](https://codeforces.com/problemset/problem/2050/D) | `Codeforces` | `1300` | `digitalStringMaximization.js` | Key algorithmic application from Day 2026-12-23. |
| [Maximize Mex](https://codeforces.com/problemset/problem/2021/B) | `Codeforces` | `1200` | `maximizeMex.js` | Key algorithmic application from Day 2026-12-23. |
| [Mathematical Problem](https://codeforces.com/problemset/problem/1986/D) | `Codeforces` | `1400` | `mathematicalProblem.js` | Key algorithmic application from Day 2026-12-23. |
| [Secret Box](https://codeforces.com/problemset/problem/1985/E) | `Codeforces` | `1200` | `secretBox.js` | Key algorithmic application from Day 2026-12-23. |
| [Chamo and Mocha's Array](https://codeforces.com/problemset/problem/1975/C) | `Codeforces` | `1200` | `chamoAndMochaSArray.js` | Key algorithmic application from Day 2026-12-23. |
| [Nearly Shortest Repeating Substring](https://codeforces.com/problemset/problem/1950/E) | `Codeforces` | `1500` | `nearlyShortestRepeatingSubstring.js` | Key algorithmic application from Day 2026-12-23. |
| [Sasha and the Casino](https://codeforces.com/problemset/problem/1929/C) | `Codeforces` | `1400` | `sashaAndTheCasino.js` | Key algorithmic application from Day 2026-12-23. |
| [Game with Multiset](https://codeforces.com/problemset/problem/1913/C) | `Codeforces` | `1300` | `gameWithMultiset.js` | Key algorithmic application from Day 2026-12-24. |
| [StORage room](https://codeforces.com/problemset/problem/1903/B) | `Codeforces` | `1200` | `storageRoom.js` | Key algorithmic application from Day 2026-12-24. |
| [Insert and Equalize](https://codeforces.com/problemset/problem/1902/C) | `Codeforces` | `1300` | `insertAndEqualize.js` | Key algorithmic application from Day 2026-12-24. |
| [Torn Lucky Ticket](https://codeforces.com/problemset/problem/1895/C) | `Codeforces` | `1400` | `tornLuckyTicket.js` | Key algorithmic application from Day 2026-12-24. |
| [Perfect Square](https://codeforces.com/problemset/problem/1881/C) | `Codeforces` | `1200` | `perfectSquare.js` | Key algorithmic application from Day 2026-12-24. |
| [Fibonaccharsis](https://codeforces.com/problemset/problem/1853/B) | `Codeforces` | `1200` | `fibonaccharsis.js` | Key algorithmic application from Day 2026-12-24. |
| [Rudolf and Snowflakes (simple version)](https://codeforces.com/problemset/problem/1846/E1) | `Codeforces` | `1300` | `rudolfAndSnowflakesSimpleVersion.js` | Key algorithmic application from Day 2026-12-24. |
| [Trust Nobody](https://codeforces.com/problemset/problem/1826/A) | `Codeforces` | `1200` | `trustNobody.js` | Key algorithmic application from Day 2026-12-24. |
| [Equalize by Divide](https://codeforces.com/problemset/problem/1799/B) | `Codeforces` | `1200` | `equalizeByDivide.js` | Key algorithmic application from Day 2026-12-24. |
| [Prime Destruction](https://codeforces.com/problemset/problem/2266/E) | `Codeforces` | `1400` | `primeDestruction2.js` | Key algorithmic application from Day 2026-12-25. |
| [Hypercarp and the Control Panel](https://codeforces.com/problemset/problem/2253/B) | `Codeforces` | `1100` | `hypercarpAndTheControlPanel.js` | Key algorithmic application from Day 2026-12-25. |
| [Cyclists](https://codeforces.com/problemset/problem/2208/B) | `Codeforces` | `1100` | `cyclists.js` | Key algorithmic application from Day 2026-12-25. |
| [Friendly Gifts](https://codeforces.com/problemset/problem/2236/E) | `Codeforces` | `1700` | `friendlyGifts.js` | Key algorithmic application from Day 2026-12-26. |
| [Divisibility Game](https://codeforces.com/problemset/problem/2203/D) | `Codeforces` | `1700` | `divisibilityGame.js` | Key algorithmic application from Day 2026-12-26. |
| [Make Connected](https://codeforces.com/problemset/problem/2161/B) | `Codeforces` | `1700` | `makeConnected.js` | Key algorithmic application from Day 2026-12-26. |
| [Red Light, Green Light (Easy version)](https://codeforces.com/problemset/problem/2118/D1) | `Codeforces` | `1700` | `redLightGreenLightEasyVersion.js` | Key algorithmic application from Day 2026-12-27. |
| [Smilo and Minecraft](https://codeforces.com/problemset/problem/2113/C) | `Codeforces` | `1700` | `smiloAndMinecraft.js` | Key algorithmic application from Day 2026-12-27. |
| [Fibonacci Cubes](https://codeforces.com/problemset/problem/2111/B) | `Codeforces` | `1100` | `fibonacciCubes.js` | Key algorithmic application from Day 2026-12-27. |
| [Card Game](https://codeforces.com/problemset/problem/2104/C) | `Codeforces` | `1100` | `cardGame2.js` | Key algorithmic application from Day 2026-12-27. |
| [Large Array and Segments](https://codeforces.com/problemset/problem/2086/B) | `Codeforces` | `1100` | `largeArrayAndSegments.js` | Key algorithmic application from Day 2026-12-27. |
| [Even String](https://codeforces.com/problemset/problem/2086/D) | `Codeforces` | `1700` | `evenString.js` | Key algorithmic application from Day 2026-12-27. |
| [XOR and Triangle](https://codeforces.com/problemset/problem/2074/C) | `Codeforces` | `1100` | `xorAndTriangle.js` | Key algorithmic application from Day 2026-12-27. |
| [Perfecto](https://codeforces.com/problemset/problem/2071/B) | `Codeforces` | `1100` | `perfecto.js` | Key algorithmic application from Day 2026-12-27. |
| [Robot Program](https://codeforces.com/problemset/problem/2070/B) | `Codeforces` | `1100` | `robotProgram.js` | Key algorithmic application from Day 2026-12-27. |
| [Scrambled Scrabble](https://codeforces.com/problemset/problem/2045/A) | `Codeforces` | `1700` | `scrambledScrabble.js` | Key algorithmic application from Day 2026-12-27. |
| [Lakeside Trail (Easy Version)](https://codeforces.com/problemset/problem/2290/G1) | `Codeforces` | `1700` | `lakesideTrailEasyVersion.js` | Key algorithmic application from Day 2026-12-28. |
| [Anya and 1100](https://codeforces.com/problemset/problem/2036/C) | `Codeforces` | `1100` | `anyaAnd1100.js` | Key algorithmic application from Day 2026-12-28. |
| [A TRUE Battle](https://codeforces.com/problemset/problem/2030/C) | `Codeforces` | `1100` | `aTrueBattle.js` | Key algorithmic application from Day 2026-12-28. |
| [Stalin Sort](https://codeforces.com/problemset/problem/2027/B) | `Codeforces` | `1100` | `stalinSort.js` | Key algorithmic application from Day 2026-12-28. |
| [Bouquet (Easy Version)](https://codeforces.com/problemset/problem/1995/B1) | `Codeforces` | `1100` | `bouquetEasyVersion.js` | Key algorithmic application from Day 2026-12-28. |
| [Double Split Experiment](https://codeforces.com/problemset/problem/2294/C) | `Codeforces` | `1200` | `doubleSplitExperiment.js` | Key algorithmic application from Day 2026-12-29. |
| [Drama](https://codeforces.com/problemset/problem/2294/D) | `Codeforces` | `1700` | `drama.js` | Key algorithmic application from Day 2026-12-29. |
| [Maximize the Largest Component (Easy Version)](https://codeforces.com/problemset/problem/1985/H1) | `Codeforces` | `1700` | `maximizeTheLargestComponentEasyVersion.js` | Key algorithmic application from Day 2026-12-29. |
| [Permutation Game](https://codeforces.com/problemset/problem/1968/D) | `Codeforces` | `1300` | `permutationGame2.js` | Key algorithmic application from Day 2026-12-29. |
| [Product of Binary Decimals](https://codeforces.com/problemset/problem/1950/D) | `Codeforces` | `1100` | `productOfBinaryDecimals.js` | Key algorithmic application from Day 2026-12-29. |
| [Array Fix](https://codeforces.com/problemset/problem/1948/B) | `Codeforces` | `1100` | `arrayFix.js` | Key algorithmic application from Day 2026-12-29. |
| [Turtle Fingers: Count the Values of k](https://codeforces.com/problemset/problem/1933/C) | `Codeforces` | `1100` | `turtleFingersCountTheValuesOfK.js` | Key algorithmic application from Day 2026-12-29. |
| [Erase First or Second Letter](https://codeforces.com/problemset/problem/1917/B) | `Codeforces` | `1100` | `eraseFirstOrSecondLetter.js` | Key algorithmic application from Day 2026-12-29. |
| [Maximum And Queries (easy version)](https://codeforces.com/problemset/problem/1903/D1) | `Codeforces` | `1700` | `maximumAndQueriesEasyVersion.js` | Key algorithmic application from Day 2026-12-29. |
| [250 Thousand Tons of TNT](https://codeforces.com/problemset/problem/1899/B) | `Codeforces` | `1100` | `p250ThousandTonsOfTnt.js` | Key algorithmic application from Day 2026-12-29. |
| [Ranking LLMs](https://codeforces.com/problemset/problem/2299/J) | `Codeforces` | `1500` | `rankingLlms.js` | Key algorithmic application from Day 2026-12-30. |
| [Deja Vu](https://codeforces.com/problemset/problem/1891/B) | `Codeforces` | `1100` | `dejaVu.js` | Key algorithmic application from Day 2026-12-30. |
| [Medium Design](https://codeforces.com/problemset/problem/1884/C) | `Codeforces` | `1700` | `mediumDesign.js` | Key algorithmic application from Day 2026-12-30. |
| [Magic Triples (Easy Version)](https://codeforces.com/problemset/problem/1822/G1) | `Codeforces` | `1700` | `magicTriplesEasyVersion.js` | Key algorithmic application from Day 2026-12-31. |
| [Sort the Subarray](https://codeforces.com/problemset/problem/1821/B) | `Codeforces` | `1100` | `sortTheSubarray.js` | Key algorithmic application from Day 2026-12-31. |
| [Bouncy Ball](https://codeforces.com/problemset/problem/1807/F) | `Codeforces` | `1700` | `bouncyBall.js` | Key algorithmic application from Day 2026-12-31. |
| [Cake Assembly Line](https://codeforces.com/problemset/problem/1786/B) | `Codeforces` | `1300` | `cakeAssemblyLine.js` | Key algorithmic application from Day 2026-12-31. |
| [GCD Partition](https://codeforces.com/problemset/problem/1780/B) | `Codeforces` | `1100` | `gcdPartition.js` | Key algorithmic application from Day 2026-12-31. |
| [Koxia and Number Theory](https://codeforces.com/problemset/problem/1770/C) | `Codeforces` | `1700` | `koxiaAndNumberTheory.js` | Key algorithmic application from Day 2026-12-31. |
| [Incinerate](https://codeforces.com/problemset/problem/1763/B) | `Codeforces` | `1200` | `incinerate.js` | Key algorithmic application from Day 2026-12-31. |


## 7. Common Pitfalls & Anti-Patterns
- **Failing to Estimate States:** Always multiply loop bounds before coding: if the loop runs $10^9$ times, it **will** TLE. Node.js executes roughly $10^8$ operations per second.
