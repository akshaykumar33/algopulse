# Constructive Algorithms — Algorithmic Patterns & Knowledge Base

## 1. Core Principles & Mental Model
In Constructive problems, you are not asked to find the *number* of solutions or the *optimal value*; rather, you must construct a concrete configuration (an array, a matrix, or a sequence of operations) that satisfies given invariants and constraints.

### Golden Rules of Constructive Thinking:
1. **Reduce the Degrees of Freedom:** Instead of seeking the most general configuration, look for the most symmetric, regular, or periodic pattern that trivially satisfies the rules.
2. **Find the Invariant:** What property must hold across all elements or sub-blocks?
3. **Tile by Small Periodic Patterns:** Many 2D grid constructions can be solved by tiling a repeating $2 \times 2$ or $4 \times 4$ kernel across the entire board.
4. **Extreme / Boundary-First Construction:** Place extreme values at boundaries or alternating positions to neutralize conflicting constraints.

---

## 2. Recognition Signals ("When you see X, think Y")
- **"Construct any array / matrix satisfying...":** $\implies$ Constructive problem.
- **"Output any valid sequence of operations":** $\implies$ Constructive step reduction.
- **"Ensure every cell has exactly $K$ equal neighbors":** $\implies 2 \times 2$ block tiling.
- **"Maximize adjacent differences $\sum |a_i - a_{i+1}|$":** $\implies$ Alternate 0s and extreme values (e.g. $[0, M, 0]$).

---

## 3. Key Mathematical Theorems & Construction Kernels
1. **Checkerboard / Parity Tiling:**
   Assigning values based on $(r + c) \pmod 2$ guarantees that any adjacent cell has the opposite parity/value.
2. **$2 \times 2$ Inversion Kernels:**
   In [Almost Ternary Matrix (CF 1699B)](https://codeforces.com/problemset/problem/1699/B), constructing repeating blocks of:
   $$\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} \quad \text{and} \quad \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$$
   guarantees that every internal and boundary cell has exactly 1 same-value neighbor.

---

## 4. Node.js / JavaScript Implementation Patterns & Traps

### Pattern: Periodic 2D Matrix Synthesis
```javascript
// Constructs an N x M matrix from a 2x2 repeating kernel
function constructMatrix(n, m) {
  const grid = [];
  for (let r = 0; r < n; r++) {
    const row = new Int32Array(m);
    for (let c = 0; c < m; c++) {
      // Determine value based on periodic 4x4 or 2x2 block
      const blockRow = Math.floor(r / 2) % 2;
      const blockCol = Math.floor(c / 2) % 2;
      const cellInBlock = (r % 2) ^ (c % 2);
      row[c] = (blockRow ^ blockCol) ? cellInBlock : 1 - cellInBlock;
    }
    grid.push(row.join(' '));
  }
  return grid.join('\n');
}
```

### Critical Traps:
- **Overcomplicating the Pattern:** Resist the temptation to simulate dynamic placement. Formulate the mathematical closed formula $(r, c) \mapsto \text{value}$ directly.
- **Boundary Collisions:** Always test minimum valid dimensions ($N=2, M=2$) and odd/even boundary configurations to ensure the pattern doesn't violate edge constraints.

---

## 5. Sub-Patterns & Archetypes
1. **Periodic Block Tiling:** Repeating a verified $2 \times 2$ or $4 \times 4$ pattern across $N \times M$.
2. **Bipartite / Checkerboard Coloring:** Coloring nodes based on depth parity or $(r + c) \pmod 2$.
3. **Extreme Value Interleaving:** Constructing $[1, N, 2, N-1, 3, N-2, \dots]$ to maximize differences between consecutive elements.

---

## 6. Solved Problems Catalog & Takeaways

| Problem | Platform | Rating | Solution File | Core Insight / Takeaway |
|---|---|---|---|---|
| [Almost Ternary Matrix](https://codeforces.com/problemset/problem/1699/B) | `Codeforces` | `900` | `almostTernaryMatrix.js` | Tile alternating $2 \times 2$ blocks to guarantee every cell has exactly 1 equal neighbor. |
| [Most Unstable Array](https://codeforces.com/problemset/problem/1353/A) | `Codeforces` | `800` | `mostUnstableArray.js` | For $n=1$, ans is 0; for $n=2$, ans is $m$; for $n \ge 3$, place all sum $m$ in middle $[0, m, 0]$ to achieve $2m$. |
| [Only Pluses](https://codeforces.com/problemset/problem/1992/A) | `Codeforces` | `800` | `onlyPluses.js` | Product $a \cdot b \cdot c$ is maximized by greedily incrementing the smallest of the three integers at each of the 5 operations. |
| [Minimize Inversions](https://codeforces.com/problemset/problem/1918/B) | `Codeforces` | `900` | `minimizeInversions.js` | Key algorithmic application from Day 2026-09-30. |
| [Mark the Dust Sweeper](https://codeforces.com/problemset/problem/1705/B) | `Codeforces` | `900` | `markTheDustSweeper.js` | Key algorithmic application from Day 2026-09-30. |
| [Shuffle (Easy)](https://www.codechef.com) | `CodeChef` | `1200` | `shuffleEasy.js` | Window sort preimage combinatorics: reversing consecutive length-K sorts yields K! * K^(N-K) valid starting permutations. |
| [Shuffle (Hard)](https://www.codechef.com) | `CodeChef` | `1700` | `shuffleHard.js` | General window-sort preimage counting: valid iff suffix Q[L..N] is identity; count is K! * K^(prefix_max_count(0..pos(L)) - 1). |
| [Wizard of Orz](https://codeforces.com/problemset/problem/1467/A) | `Codeforces` | `900` | `wizardOfOrz.js` | Key algorithmic application from Day 2026-10-02. |
| [Dominant Piranha](https://codeforces.com/problemset/problem/1433/C) | `Codeforces` | `900` | `dominantPiranha.js` | Key algorithmic application from Day 2026-10-02. |
| [Array Cloning Technique](https://codeforces.com/problemset/problem/1665/B) | `Codeforces` | `900` | `arrayCloningTechnique.js` | Key algorithmic application from Day 2026-10-03. |
| [Mocha and Math](https://codeforces.com/problemset/problem/1559/A) | `Codeforces` | `900` | `mochaAndMath.js` | Key algorithmic application from Day 2026-10-03. |
| [Preparing for the Exam](https://codeforces.com/problemset/problem/2051/C) | `Codeforces` | `1000` | `preparingForTheExam.js` | Key algorithmic application from Day 2026-10-03. |
| [Perpendicular Segments](https://codeforces.com/problemset/problem/2026/A) | `Codeforces` | `900` | `perpendicularSegments.js` | Key algorithmic application from Day 2026-10-05. |
| [K-divisible Sum](https://codeforces.com/problemset/problem/1476/A) | `Codeforces` | `1000` | `kDivisibleSum.js` | Key algorithmic application from Day 2026-10-05. |
| [Construct the String](https://codeforces.com/problemset/problem/1335/B) | `Codeforces` | `900` | `constructTheString.js` | Key algorithmic application from Day 2026-10-06. |
| [Sakurako and Water](https://codeforces.com/problemset/problem/2033/B) | `Codeforces` | `900` | `sakurakoAndWater.js` | Key algorithmic application from Day 2026-10-07. |
| [Number of Apartments](https://codeforces.com/problemset/problem/1430/A) | `Codeforces` | `900` | `numberOfApartments.js` | Key algorithmic application from Day 2026-10-07. |
| [Permutation Sort](https://codeforces.com/problemset/problem/1525/B) | `Codeforces` | `900` | `permutationSort.js` | Key algorithmic application from Day 2026-10-08. |
| [Dinner Time](https://codeforces.com/problemset/problem/2102/A) | `Codeforces` | `900` | `dinnerTime.js` | Key algorithmic application from Day 2026-10-08. |
| [Progressive Square](https://codeforces.com/problemset/problem/1955/B) | `Codeforces` | `1000` | `progressiveSquare.js` | Key algorithmic application from Day 2026-10-08. |
| [Removals Game](https://codeforces.com/problemset/problem/2002/B) | `Codeforces` | `1000` | `removalsGame.js` | Key algorithmic application from Day 2026-10-09. |
| [Ehab Fails to Be Thanos](https://codeforces.com/problemset/problem/1174/A) | `Codeforces` | `1000` | `ehabFailsToBeThanos.js` | Key algorithmic application from Day 2026-10-09. |
| [Minimize Equal Sum Subarrays](https://codeforces.com/problemset/problem/1998/B) | `Codeforces` | `1000` | `minimizeEqualSumSubarrays.js` | Key algorithmic application from Day 2026-10-09. |
| [Two Binary Strings](https://codeforces.com/problemset/problem/1861/B) | `Codeforces` | `1000` | `twoBinaryStrings.js` | Key algorithmic application from Day 2026-10-09. |
| [Permutation Minimization by Deque](https://codeforces.com/problemset/problem/1579/E1) | `Codeforces` | `1000` | `permutationMinimizationByDeque.js` | Key algorithmic application from Day 2026-10-10. |
| [Combination Lock](https://codeforces.com/problemset/problem/2091/C) | `Codeforces` | `1000` | `combinationLock.js` | Key algorithmic application from Day 2026-10-11. |
| [3-palindrome](https://codeforces.com/problemset/problem/805/B) | `Codeforces` | `1000` | `p3Palindrome.js` | Key algorithmic application from Day 2026-10-12. |
| [Mike and palindrome](https://codeforces.com/problemset/problem/798/A) | `Codeforces` | `1000` | `mikeAndPalindrome.js` | Key algorithmic application from Day 2026-10-12. |
| [Chess Tournament](https://codeforces.com/problemset/problem/1569/B) | `Codeforces` | `1000` | `chessTournament.js` | Key algorithmic application from Day 2026-10-13. |
| [Bear and Finding Criminals](https://codeforces.com/problemset/problem/680/B) | `Codeforces` | `1000` | `bearAndFindingCriminals.js` | Key algorithmic application from Day 2026-10-13. |
| [Similar Pairs](https://codeforces.com/problemset/problem/1360/C) | `Codeforces` | `1100` | `similarPairs.js` | Key algorithmic application from Day 2026-10-13. |
| [Make it Zigzag](https://codeforces.com/problemset/problem/2154/B) | `Codeforces` | `1000` | `makeItZigzag.js` | Key algorithmic application from Day 2026-10-14. |
| [Save the Magazines](https://codeforces.com/problemset/problem/1743/C) | `Codeforces` | `1100` | `saveTheMagazines.js` | Key algorithmic application from Day 2026-10-14. |
| [Polycarp Recovers the Permutation](https://codeforces.com/problemset/problem/1611/C) | `Codeforces` | `1000` | `polycarpRecoversThePermutation.js` | Key algorithmic application from Day 2026-10-15. |
| [Crafting](https://codeforces.com/problemset/problem/2055/B) | `Codeforces` | `1000` | `crafting.js` | Key algorithmic application from Day 2026-10-15. |
| [Valerii Against Everyone](https://codeforces.com/problemset/problem/1438/B) | `Codeforces` | `1000` | `valeriiAgainstEveryone.js` | Key algorithmic application from Day 2026-10-15. |
| [Koxia and Permutation](https://codeforces.com/problemset/problem/1770/B) | `Codeforces` | `1000` | `koxiaAndPermutation.js` | Key algorithmic application from Day 2026-10-15. |
| [Array Cancellation](https://codeforces.com/problemset/problem/1405/B) | `Codeforces` | `1000` | `arrayCancellation.js` | Key algorithmic application from Day 2026-10-15. |
| [Difference of GCDs](https://codeforces.com/problemset/problem/1708/B) | `Codeforces` | `1100` | `differenceOfGCDs.js` | Key algorithmic application from Day 2026-10-15. |
| [Division by Two and Permutation](https://codeforces.com/problemset/problem/1624/C) | `Codeforces` | `1100` | `divisionByTwoAndPermutation.js` | Key algorithmic application from Day 2026-10-15. |
| [GCD Length](https://codeforces.com/problemset/problem/1511/B) | `Codeforces` | `1100` | `gCDLength.js` | Key algorithmic application from Day 2026-10-16. |
| [AND Reconstruction](https://codeforces.com/problemset/problem/1991/B) | `Codeforces` | `1100` | `aNDReconstruction.js` | Key algorithmic application from Day 2026-10-16. |
| [Restore the Array](https://codeforces.com/problemset/problem/1811/C) | `Codeforces` | `1100` | `restoreTheArray.js` | Key algorithmic application from Day 2026-10-16. |
| [Palindromic Subsequences](https://codeforces.com/problemset/problem/2056/C) | `Codeforces` | `1200` | `palindromicSubsequences.js` | Key algorithmic application from Day 2026-10-16. |
| [Vicious Labyrinth](https://codeforces.com/problemset/problem/2078/B) | `Codeforces` | `1100` | `viciousLabyrinth.js` | Key algorithmic application from Day 2026-10-17. |
| [The 67th OEIS Problem](https://codeforces.com/problemset/problem/2218/D) | `Codeforces` | `1100` | `the67thOEISProblem.js` | Key algorithmic application from Day 2026-10-18. |
| [Palindrome Game (easy version)](https://codeforces.com/problemset/problem/1527/B1) | `Codeforces` | `1200` | `palindromeGameEasyVersion.js` | Key algorithmic application from Day 2026-10-18. |
| [XOR Palindromes](https://codeforces.com/problemset/problem/1867/B) | `Codeforces` | `1100` | `xORPalindromes.js` | Key algorithmic application from Day 2026-10-19. |
| [Cake Assignment](https://codeforces.com/problemset/problem/2138/A) | `Codeforces` | `1100` | `cakeAssignment.js` | Key algorithmic application from Day 2026-10-19. |
| [Li Hua and Pattern](https://codeforces.com/problemset/problem/1797/B) | `Codeforces` | `1100` | `liHuaAndPattern.js` | Key algorithmic application from Day 2026-10-19. |
| [Beautiful XOR](https://codeforces.com/problemset/problem/2162/C) | `Codeforces` | `1100` | `beautifulXOR.js` | Key algorithmic application from Day 2026-10-20. |
| [Ternary Sequence](https://codeforces.com/problemset/problem/1401/B) | `Codeforces` | `1100` | `ternarySequence.js` | Key algorithmic application from Day 2026-10-20. |
| [Turtle and Good Pairs](https://codeforces.com/problemset/problem/2003/C) | `Codeforces` | `1200` | `turtleAndGoodPairs.js` | Key algorithmic application from Day 2026-10-20. |
| [Variety is Discouraged](https://codeforces.com/problemset/problem/2064/B) | `Codeforces` | `1100` | `varietyIsDiscouraged.js` | Key algorithmic application from Day 2026-10-21. |
| [Medians](https://codeforces.com/problemset/problem/2032/B) | `Codeforces` | `1100` | `medians.js` | Key algorithmic application from Day 2026-10-21. |
| [Binary Colouring](https://codeforces.com/problemset/problem/1977/B) | `Codeforces` | `1100` | `binaryColouring.js` | Key algorithmic application from Day 2026-10-21. |
| [Hemose Shopping](https://codeforces.com/problemset/problem/1592/B) | `Codeforces` | `1200` | `hemoseShopping.js` | Key algorithmic application from Day 2026-10-21. |
| [Sign Flipping](https://codeforces.com/problemset/problem/1375/A) | `Codeforces` | `1100` | `signFlipping.js` | Key algorithmic application from Day 2026-10-22. |
| [Fedor and New Game](https://codeforces.com/problemset/problem/467/B) | `Codeforces` | `1100` | `fedorAndNewGame.js` | Key algorithmic application from Day 2026-10-22. |
| [Yet Another MEX Problem](https://codeforces.com/problemset/problem/2183/B) | `Codeforces` | `1100` | `yetAnotherMEXProblem.js` | Key algorithmic application from Day 2026-10-22. |
| [Boboniu Plays Chess](https://codeforces.com/problemset/problem/1395/B) | `Codeforces` | `1100` | `boboniuPlaysChess.js` | Key algorithmic application from Day 2026-10-22. |
| [Binary String Battle](https://codeforces.com/problemset/problem/2123/D) | `Codeforces` | `1200` | `binaryStringBattle.js` | Key algorithmic application from Day 2026-10-23. |
| [Chloe and the sequence ](https://codeforces.com/problemset/problem/743/B) | `Codeforces` | `1200` | `chloeAndTheSequence.js` | Key algorithmic application from Day 2026-10-23. |
| [Informatics in MAC](https://codeforces.com/problemset/problem/1935/B) | `Codeforces` | `1200` | `informaticsInMAC.js` | Key algorithmic application from Day 2026-10-23. |
| [Creating Keys for StORages Has Become My Main Skill](https://codeforces.com/problemset/problem/2072/C) | `Codeforces` | `1200` | `creatingKeysForStORagesHasBecomeMyMainSkill.js` | Key algorithmic application from Day 2026-10-23. |
| [A Good Problem](https://codeforces.com/problemset/problem/2119/C) | `Codeforces` | `1300` | `aGoodProblem.js` | Key algorithmic application from Day 2026-10-23. |
| [A-B Palindrome](https://codeforces.com/problemset/problem/1512/C) | `Codeforces` | `1200` | `aBPalindrome.js` | Key algorithmic application from Day 2026-10-24. |
| [Removal of Unattractive Pairs](https://codeforces.com/problemset/problem/1907/C) | `Codeforces` | `1200` | `removalOfUnattractivePairs.js` | Key algorithmic application from Day 2026-10-24. |
| [Chat Order](https://codeforces.com/problemset/problem/637/B) | `Codeforces` | `1200` | `chatOrder.js` | Key algorithmic application from Day 2026-10-24. |
| [Qingshan Loves Strings 2](https://codeforces.com/problemset/problem/1889/A) | `Codeforces` | `1300` | `qingshanLovesStrings2.js` | Key algorithmic application from Day 2026-10-24. |
| [Spying on the Beaver](https://codeforces.com/problemset/problem/2257/C) | `Codeforces` | `1200` | `spyingOnTheBeaver.js` | Key algorithmic application from Day 2026-10-24. |
| [Odd Sum Segments](https://codeforces.com/problemset/problem/1196/B) | `Codeforces` | `1200` | `oddSumSegments.js` | Key algorithmic application from Day 2026-10-24. |
| [Sanatorium](https://codeforces.com/problemset/problem/732/C) | `Codeforces` | `1200` | `sanatorium.js` | Key algorithmic application from Day 2026-10-24. |
| [Floor of MEX (Easy Version)](https://codeforces.com/problemset/problem/2262/A1) | `Codeforces` | `1200` | `floorOfMEXEasyVersion.js` | Key algorithmic application from Day 2026-10-24. |
| [Square Filling](https://codeforces.com/problemset/problem/1207/B) | `Codeforces` | `1200` | `squareFilling.js` | Key algorithmic application from Day 2026-10-24. |
| [Corrupted Array](https://codeforces.com/problemset/problem/1512/D) | `Codeforces` | `1200` | `corruptedArray.js` | Key algorithmic application from Day 2026-10-24. |
| [Build Permutation](https://codeforces.com/problemset/problem/1713/C) | `Codeforces` | `1200` | `buildPermutation.js` | Key algorithmic application from Day 2026-10-24. |
| [Replace with Occurrences](https://codeforces.com/problemset/problem/2137/D) | `Codeforces` | `1200` | `replaceWithOccurrences.js` | Key algorithmic application from Day 2026-10-24. |
| [Set of Strangers](https://codeforces.com/problemset/problem/2069/B) | `Codeforces` | `1200` | `setOfStrangers.js` | Key algorithmic application from Day 2026-10-24. |
| [Common Prefixes](https://codeforces.com/problemset/problem/1384/A) | `Codeforces` | `1200` | `commonPrefixes.js` | Key algorithmic application from Day 2026-10-24. |
| [Kuroni and Simple Strings](https://codeforces.com/problemset/problem/1305/B) | `Codeforces` | `1200` | `kuroniAndSimpleStrings.js` | Key algorithmic application from Day 2026-10-24. |
| [Divisor Chain](https://codeforces.com/problemset/problem/1864/C) | `Codeforces` | `1300` | `divisorChain.js` | Key algorithmic application from Day 2026-10-24. |
| [Almost Equal](https://codeforces.com/problemset/problem/1205/A) | `Codeforces` | `1200` | `almostEqual.js` | Key algorithmic application from Day 2026-10-25. |
| [Sorted Adjacent Differences](https://codeforces.com/problemset/problem/1339/B) | `Codeforces` | `1200` | `sortedAdjacentDifferences.js` | Key algorithmic application from Day 2026-10-25. |
| [Mocha and Hiking](https://codeforces.com/problemset/problem/1559/C) | `Codeforces` | `1200` | `mochaAndHiking.js` | Key algorithmic application from Day 2026-10-25. |
| [K Is Important](https://codeforces.com/problemset/problem/2268/A) | `Codeforces` | `1200` | `kIsImportant.js` | Key algorithmic application from Day 2026-10-25. |
| [Super-Permutation](https://codeforces.com/problemset/problem/1822/D) | `Codeforces` | `1200` | `superPermutation.js` | Key algorithmic application from Day 2026-10-25. |
| [A Prosperous Lot](https://codeforces.com/problemset/problem/934/B) | `Codeforces` | `1200` | `aProsperousLot.js` | Key algorithmic application from Day 2026-10-25. |
| [Rudolf and the Another Competition](https://codeforces.com/problemset/problem/1846/C) | `Codeforces` | `1200` | `rudolfAndTheAnotherCompetition.js` | Key algorithmic application from Day 2026-10-25. |
| [Neighbor Grid](https://codeforces.com/problemset/problem/1375/B) | `Codeforces` | `1200` | `neighborGrid.js` | Key algorithmic application from Day 2026-10-25. |
| [Nastia and a Good Array](https://codeforces.com/problemset/problem/1521/B) | `Codeforces` | `1300` | `nastiaAndAGoodArray.js` | Key algorithmic application from Day 2026-10-25. |
| [Bit Flipping](https://codeforces.com/problemset/problem/1659/B) | `Codeforces` | `1300` | `bitFlipping.js` | Key algorithmic application from Day 2026-10-25. |
| [Unnatural Conditions](https://codeforces.com/problemset/problem/1028/B) | `Codeforces` | `1200` | `unnaturalConditions.js` | Key algorithmic application from Day 2026-10-26. |
| [Loyalty](https://codeforces.com/problemset/problem/2161/C) | `Codeforces` | `1200` | `loyalty.js` | Key algorithmic application from Day 2026-10-26. |
| [Diameter of Graph](https://codeforces.com/problemset/problem/1581/B) | `Codeforces` | `1200` | `diameterOfGraph.js` | Key algorithmic application from Day 2026-10-26. |
| [Add 0 or K](https://codeforces.com/problemset/problem/2134/B) | `Codeforces` | `1200` | `add0OrK.js` | Key algorithmic application from Day 2026-10-26. |
| [Distances to Zero](https://codeforces.com/problemset/problem/803/B) | `Codeforces` | `1200` | `distancesToZero.js` | Key algorithmic application from Day 2026-10-26. |
| [World Cup](https://codeforces.com/problemset/problem/931/B) | `Codeforces` | `1200` | `worldCup.js` | Key algorithmic application from Day 2026-10-26. |
| [Binary String Constructing](https://codeforces.com/problemset/problem/1003/B) | `Codeforces` | `1300` | `binaryStringConstructing.js` | Key algorithmic application from Day 2026-10-26. |
| [Lesha and array splitting](https://codeforces.com/problemset/problem/754/A) | `Codeforces` | `1200` | `leshaAndArraySplitting.js` | Key algorithmic application from Day 2026-10-27. |
| [MEX Multiset](https://codeforces.com/problemset/problem/2259/D) | `Codeforces` | `1200` | `mEXMultiset.js` | Key algorithmic application from Day 2026-10-27. |
| [Maximum Number](https://codeforces.com/problemset/problem/774/C) | `Codeforces` | `1200` | `maximumNumber.js` | Key algorithmic application from Day 2026-10-27. |
| [Beautiful Array](https://codeforces.com/problemset/problem/2041/E) | `Codeforces` | `1200` | `beautifulArray.js` | Key algorithmic application from Day 2026-10-27. |
| [Restricted RPS](https://codeforces.com/problemset/problem/1245/B) | `Codeforces` | `1200` | `restrictedRPS.js` | Key algorithmic application from Day 2026-10-27. |
| [Postcard](https://codeforces.com/problemset/problem/1099/C) | `Codeforces` | `1200` | `postcard.js` | Key algorithmic application from Day 2026-10-27. |
| [Training Before the Olympiad](https://codeforces.com/problemset/problem/1916/C) | `Codeforces` | `1200` | `trainingBeforeTheOlympiad.js` | Key algorithmic application from Day 2026-10-27. |
| [Sets and Union](https://codeforces.com/problemset/problem/1882/B) | `Codeforces` | `1300` | `setsAndUnion.js` | Key algorithmic application from Day 2026-10-27. |
| [Rudolph and Christmas Tree](https://codeforces.com/problemset/problem/1846/D) | `Codeforces` | `1200` | `rudolphAndChristmasTree.js` | Key algorithmic application from Day 2026-10-28. |
| [Little Frog](https://codeforces.com/problemset/problem/53/C) | `Codeforces` | `1200` | `littleFrog.js` | Key algorithmic application from Day 2026-10-28. |
| [Before an Exam](https://codeforces.com/problemset/problem/4/B) | `Codeforces` | `1200` | `beforeAnExam.js` | Key algorithmic application from Day 2026-10-28. |
| [Prefix Sum Addicts](https://codeforces.com/problemset/problem/1738/B) | `Codeforces` | `1200` | `prefixSumAddicts.js` | Key algorithmic application from Day 2026-10-29. |
| [Parallelogram is Back](https://codeforces.com/problemset/problem/749/B) | `Codeforces` | `1200` | `parallelogramIsBack.js` | Key algorithmic application from Day 2026-10-29. |
| [Asuna and the Mosquitoes](https://codeforces.com/problemset/problem/2092/C) | `Codeforces` | `1200` | `asunaAndTheMosquitoes.js` | Key algorithmic application from Day 2026-10-29. |
| [Cards with Numbers](https://codeforces.com/problemset/problem/254/A) | `Codeforces` | `1200` | `cardsWithNumbers.js` | Key algorithmic application from Day 2026-10-29. |
| [A Tide of Riverscape](https://codeforces.com/problemset/problem/989/B) | `Codeforces` | `1200` | `aTideOfRiverscape.js` | Key algorithmic application from Day 2026-10-29. |
| [A-B-C Sort](https://codeforces.com/problemset/problem/1674/D) | `Codeforces` | `1200` | `aBCSort.js` | Key algorithmic application from Day 2026-10-29. |
| [Concatenation of Arrays](https://codeforces.com/problemset/problem/2023/A) | `Codeforces` | `1300` | `concatenationOfArrays.js` | Key algorithmic application from Day 2026-10-29. |
| [Vasya and Isolated Vertices](https://codeforces.com/problemset/problem/1065/B) | `Codeforces` | `1300` | `vasyaAndIsolatedVertices.js` | Key algorithmic application from Day 2026-10-29. |
| [Sonya and Exhibition](https://codeforces.com/problemset/problem/1004/B) | `Codeforces` | `1300` | `sonyaAndExhibition.js` | Key algorithmic application from Day 2026-10-30. |
| [Twist the Permutation](https://codeforces.com/problemset/problem/1650/D) | `Codeforces` | `1300` | `twistThePermutation.js` | Key algorithmic application from Day 2026-10-30. |
| [Salyg1n and the MEX Game](https://codeforces.com/problemset/problem/1867/C) | `Codeforces` | `1300` | `salyg1nAndTheMEXGame.js` | Key algorithmic application from Day 2026-10-30. |
| [Di-visible Confusion](https://codeforces.com/problemset/problem/1603/A) | `Codeforces` | `1300` | `diVisibleConfusion.js` | Key algorithmic application from Day 2026-10-30. |
| [XOR Convenience (Easy Version)](https://codeforces.com/problemset/problem/2189/C1) | `Codeforces` | `1300` | `xORConvenienceEasyVersion.js` | Key algorithmic application from Day 2026-10-30. |
| [pspspsps](https://codeforces.com/problemset/problem/2049/B) | `Codeforces` | `1300` | `pspspsps.js` | Key algorithmic application from Day 2026-10-30. |
| [Mex in the Grid](https://codeforces.com/problemset/problem/2101/A) | `Codeforces` | `1300` | `mexInTheGrid.js` | Key algorithmic application from Day 2026-10-30. |
| [Ehab and a Special Coloring Problem](https://codeforces.com/problemset/problem/1174/C) | `Codeforces` | `1300` | `ehabAndASpecialColoringProblem.js` | Key algorithmic application from Day 2026-10-30. |
| [Madoka and Childish Pranks](https://codeforces.com/problemset/problem/1647/C) | `Codeforces` | `1300` | `madokaAndChildishPranks.js` | Key algorithmic application from Day 2026-10-30. |
| [You Soared Afar With Grace](https://codeforces.com/problemset/problem/2084/C) | `Codeforces` | `1400` | `youSoaredAfarWithGrace.js` | Key algorithmic application from Day 2026-10-30. |
| [Good Pair Queries](https://codeforces.com/problemset/problem/2248/D) | `Codeforces` | `1400` | `goodPairQueries.js` | Key algorithmic application from Day 2026-10-30. |
| [Composite Coloring](https://codeforces.com/problemset/problem/1332/B) | `Codeforces` | `1400` | `compositeColoring.js` | Key algorithmic application from Day 2026-10-30. |
| [Find B](https://codeforces.com/problemset/problem/1923/C) | `Codeforces` | `1400` | `findB.js` | Key algorithmic application from Day 2026-10-30. |
| [Subset Multiplication](https://codeforces.com/problemset/problem/2124/C) | `Codeforces` | `1300` | `subsetMultiplication.js` | Key algorithmic application from Day 2026-10-31. |
| [Students in Railway Carriage](https://codeforces.com/problemset/problem/962/B) | `Codeforces` | `1300` | `studentsInRailwayCarriage.js` | Key algorithmic application from Day 2026-10-31. |
| [Qualifying Contest](https://codeforces.com/problemset/problem/659/B) | `Codeforces` | `1300` | `qualifyingContest.js` | Key algorithmic application from Day 2026-10-31. |
| [Permutation Operations](https://codeforces.com/problemset/problem/1746/C) | `Codeforces` | `1300` | `permutationOperations.js` | Key algorithmic application from Day 2026-10-31. |
| [Oh Those Palindromes](https://codeforces.com/problemset/problem/1063/A) | `Codeforces` | `1300` | `ohThosePalindromes.js` | Key algorithmic application from Day 2026-10-31. |
| [Mister B and Angle in Polygon](https://codeforces.com/problemset/problem/820/B) | `Codeforces` | `1300` | `misterBAndAngleInPolygon.js` | Key algorithmic application from Day 2026-10-31. |
| [Absolute Sorting](https://codeforces.com/problemset/problem/1772/D) | `Codeforces` | `1400` | `absoluteSorting.js` | Key algorithmic application from Day 2026-10-31. |
| [Lucky Permutation Triple](https://codeforces.com/problemset/problem/303/A) | `Codeforces` | `1300` | `luckyPermutationTriple.js` | Key algorithmic application from Day 2026-11-01. |
| [Labs](https://codeforces.com/problemset/problem/1236/C) | `Codeforces` | `1300` | `labs.js` | Key algorithmic application from Day 2026-11-01. |
| [SUMdamental Decomposition](https://codeforces.com/problemset/problem/2108/B) | `Codeforces` | `1300` | `sUMdamentalDecomposition.js` | Key algorithmic application from Day 2026-11-01. |
| [Remove the Ends](https://codeforces.com/problemset/problem/2064/C) | `Codeforces` | `1300` | `removeTheEnds.js` | Key algorithmic application from Day 2026-11-01. |
| [Mocha and Diana (Easy Version)](https://codeforces.com/problemset/problem/1559/D1) | `Codeforces` | `1400` | `mochaAndDianaEasyVersion.js` | Key algorithmic application from Day 2026-11-01. |
| [Blackslex and Penguin Civilization](https://codeforces.com/problemset/problem/2179/D) | `Codeforces` | `1300` | `blackslexAndPenguinCivilization.js` | Key algorithmic application from Day 2026-11-02. |
| [Number into Sequence](https://codeforces.com/problemset/problem/1454/D) | `Codeforces` | `1300` | `numberIntoSequence.js` | Key algorithmic application from Day 2026-11-02. |
| [Packets](https://codeforces.com/problemset/problem/1037/A) | `Codeforces` | `1300` | `packets.js` | Key algorithmic application from Day 2026-11-02. |
| [Vika and Squares](https://codeforces.com/problemset/problem/610/B) | `Codeforces` | `1300` | `vikaAndSquares.js` | Key algorithmic application from Day 2026-11-02. |
| [Quasi Binary](https://codeforces.com/problemset/problem/538/B) | `Codeforces` | `1400` | `quasiBinary.js` | Key algorithmic application from Day 2026-11-02. |
| [Find Color](https://codeforces.com/problemset/problem/40/A) | `Codeforces` | `1300` | `findColor.js` | Key algorithmic application from Day 2026-11-03. |
| [Wrong Binary Search](https://codeforces.com/problemset/problem/2146/C) | `Codeforces` | `1300` | `wrongBinarySearch.js` | Key algorithmic application from Day 2026-11-03. |
| [Arrow Path](https://codeforces.com/problemset/problem/1948/C) | `Codeforces` | `1300` | `arrowPath.js` | Key algorithmic application from Day 2026-11-03. |
| [Come Be My Friend, Don't Be So Scared (Easy Version)](https://codeforces.com/problemset/problem/2261/D1) | `Codeforces` | `1300` | `comeBeMyFriendDonTBeSoScaredEasyVersion.js` | Key algorithmic application from Day 2026-11-03. |
| [Dividing the numbers](https://codeforces.com/problemset/problem/899/C) | `Codeforces` | `1300` | `dividingTheNumbers.js` | Key algorithmic application from Day 2026-11-03. |
| [Mere Array](https://codeforces.com/problemset/problem/1401/C) | `Codeforces` | `1300` | `mereArray.js` | Key algorithmic application from Day 2026-11-03. |
| [Domino](https://codeforces.com/problemset/problem/85/A) | `Codeforces` | `1300` | `domino.js` | Key algorithmic application from Day 2026-11-03. |
| [Road Construction](https://codeforces.com/problemset/problem/330/B) | `Codeforces` | `1300` | `roadConstruction.js` | Key algorithmic application from Day 2026-11-03. |
| [Jumping Through Segments](https://codeforces.com/problemset/problem/1907/D) | `Codeforces` | `1400` | `jumpingThroughSegments.js` | Key algorithmic application from Day 2026-11-03. |
| [Manhattan Permutations](https://codeforces.com/problemset/problem/1978/C) | `Codeforces` | `1300` | `manhattanPermutations.js` | Key algorithmic application from Day 2026-11-04. |
| [Arrange the Numbers in a Circle](https://codeforces.com/problemset/problem/2230/C) | `Codeforces` | `1300` | `arrangeTheNumbersInACircle.js` | Key algorithmic application from Day 2026-11-04. |
| [Make Nonzero Sum (easy version)](https://codeforces.com/problemset/problem/1753/A1) | `Codeforces` | `1300` | `makeNonzeroSumEasyVersion.js` | Key algorithmic application from Day 2026-11-04. |
| [Cost of the Array](https://codeforces.com/problemset/problem/2059/B) | `Codeforces` | `1300` | `costOfTheArray.js` | Key algorithmic application from Day 2026-11-04. |
| [Array Recoloring](https://codeforces.com/problemset/problem/2075/B) | `Codeforces` | `1300` | `arrayRecoloring.js` | Key algorithmic application from Day 2026-11-04. |
| [Alternating Path](https://codeforces.com/problemset/problem/2204/D) | `Codeforces` | `1400` | `alternatingPath.js` | Key algorithmic application from Day 2026-11-04. |
| [Painting Pebbles](https://codeforces.com/problemset/problem/509/B) | `Codeforces` | `1300` | `paintingPebbles.js` | Key algorithmic application from Day 2026-11-05. |
| [Zhily and Bracket Swapping](https://codeforces.com/problemset/problem/2223/A) | `Codeforces` | `1300` | `zhilyAndBracketSwapping.js` | Key algorithmic application from Day 2026-11-05. |
| [Brand New Tatar TV Show](https://codeforces.com/problemset/problem/2236/D) | `Codeforces` | `1300` | `brandNewTatarTVShow.js` | Key algorithmic application from Day 2026-11-05. |
| [Ice and Fire](https://codeforces.com/problemset/problem/1774/C) | `Codeforces` | `1300` | `iceAndFire.js` | Key algorithmic application from Day 2026-11-05. |
| [Difference Row](https://codeforces.com/problemset/problem/347/A) | `Codeforces` | `1300` | `differenceRow.js` | Key algorithmic application from Day 2026-11-05. |
| [String Modification](https://codeforces.com/problemset/problem/1316/B) | `Codeforces` | `1400` | `stringModification.js` | Key algorithmic application from Day 2026-11-05. |
| [Applejack and Storages](https://codeforces.com/problemset/problem/1393/B) | `Codeforces` | `1400` | `applejackAndStorages.js` | Key algorithmic application from Day 2026-11-05. |
| [Matching Arrays](https://codeforces.com/problemset/problem/1896/C) | `Codeforces` | `1400` | `matchingArrays.js` | Key algorithmic application from Day 2026-11-06. |
| [Element Extermination](https://codeforces.com/problemset/problem/1375/C) | `Codeforces` | `1400` | `elementExtermination.js` | Key algorithmic application from Day 2026-11-06. |
| [Theofanis' Nightmare](https://codeforces.com/problemset/problem/1903/C) | `Codeforces` | `1400` | `theofanisNightmare.js` | Key algorithmic application from Day 2026-11-06. |
| [Phoenix and Towers](https://codeforces.com/problemset/problem/1515/C) | `Codeforces` | `1400` | `phoenixAndTowers.js` | Key algorithmic application from Day 2026-11-06. |
| [Bracket Coloring](https://codeforces.com/problemset/problem/1837/D) | `Codeforces` | `1400` | `bracketColoring.js` | Key algorithmic application from Day 2026-11-06. |
| [Farewell Party](https://codeforces.com/problemset/problem/1081/B) | `Codeforces` | `1500` | `farewellParty.js` | Key algorithmic application from Day 2026-11-06. |
| [Hossam and Friends](https://codeforces.com/problemset/problem/1771/B) | `Codeforces` | `1400` | `hossamAndFriends.js` | Key algorithmic application from Day 2026-11-06. |
| [The Trail](https://codeforces.com/problemset/problem/2055/C) | `Codeforces` | `1400` | `theTrail.js` | Key algorithmic application from Day 2026-11-06. |
| [Bricks and Bags](https://codeforces.com/problemset/problem/1740/C) | `Codeforces` | `1400` | `bricksAndBags.js` | Key algorithmic application from Day 2026-11-06. |
| [Meximum Array](https://codeforces.com/problemset/problem/1628/A) | `Codeforces` | `1400` | `meximumArray.js` | Key algorithmic application from Day 2026-11-06. |
| [Wonderful Coloring - 2](https://codeforces.com/problemset/problem/1551/B2) | `Codeforces` | `1400` | `wonderfulColoring2.js` | Key algorithmic application from Day 2026-11-06. |
| [LIS or Reverse LIS?](https://codeforces.com/problemset/problem/1682/C) | `Codeforces` | `1400` | `lISOrReverseLIS.js` | Key algorithmic application from Day 2026-11-06. |
| [Equalize Them All](https://codeforces.com/problemset/problem/1144/D) | `Codeforces` | `1400` | `equalizeThemAll.js` | Key algorithmic application from Day 2026-11-06. |
| [Fishingprince Plays With Array](https://codeforces.com/problemset/problem/1696/C) | `Codeforces` | `1400` | `fishingprincePlaysWithArray.js` | Key algorithmic application from Day 2026-11-06. |
| [Unforgivable Curse (hard version)](https://codeforces.com/problemset/problem/1800/E2) | `Codeforces` | `1500` | `unforgivableCurseHardVersion.js` | Key algorithmic application from Day 2026-11-06. |
| [Friends and Gifts](https://codeforces.com/problemset/problem/1283/C) | `Codeforces` | `1500` | `friendsAndGifts.js` | Key algorithmic application from Day 2026-11-06. |
| [Save the problem!](https://codeforces.com/problemset/problem/865/A) | `Codeforces` | `1400` | `saveTheProblem.js` | Key algorithmic application from Day 2026-11-07. |
| [Flag Day](https://codeforces.com/problemset/problem/357/B) | `Codeforces` | `1400` | `flagDay.js` | Key algorithmic application from Day 2026-11-07. |
| [Game With Array](https://codeforces.com/problemset/problem/1355/D) | `Codeforces` | `1400` | `gameWithArray.js` | Key algorithmic application from Day 2026-11-07. |
| [Maximal Binary Matrix](https://codeforces.com/problemset/problem/803/A) | `Codeforces` | `1400` | `maximalBinaryMatrix.js` | Key algorithmic application from Day 2026-11-07. |
| [Great Graphs](https://codeforces.com/problemset/problem/1540/A) | `Codeforces` | `1400` | `greatGraphs.js` | Key algorithmic application from Day 2026-11-07. |
| [Productive Meeting](https://codeforces.com/problemset/problem/1579/D) | `Codeforces` | `1400` | `productiveMeeting.js` | Key algorithmic application from Day 2026-11-07. |
| [Searching for Graph](https://codeforces.com/problemset/problem/402/C) | `Codeforces` | `1500` | `searchingForGraph.js` | Key algorithmic application from Day 2026-11-07. |
| [Search in Parallel](https://codeforces.com/problemset/problem/1814/C) | `Codeforces` | `1500` | `searchInParallel.js` | Key algorithmic application from Day 2026-11-07. |
| [Minimum Ties](https://codeforces.com/problemset/problem/1487/C) | `Codeforces` | `1500` | `minimumTies.js` | Key algorithmic application from Day 2026-11-07. |
| [Flipper](https://codeforces.com/problemset/problem/1833/D) | `Codeforces` | `1400` | `flipper.js` | Key algorithmic application from Day 2026-11-08. |
| [Santa Claus and Robot](https://codeforces.com/problemset/problem/748/C) | `Codeforces` | `1400` | `santaClausAndRobot.js` | Key algorithmic application from Day 2026-11-08. |
| [Set Construction](https://codeforces.com/problemset/problem/1761/C) | `Codeforces` | `1400` | `setConstruction.js` | Key algorithmic application from Day 2026-11-08. |
| [Secret Combination](https://codeforces.com/problemset/problem/496/B) | `Codeforces` | `1500` | `secretCombination.js` | Key algorithmic application from Day 2026-11-08. |
| [Grid game](https://codeforces.com/problemset/problem/1103/A) | `Codeforces` | `1400` | `gridGame.js` | Key algorithmic application from Day 2026-11-09. |
| [Ingenuity-2](https://codeforces.com/problemset/problem/1974/D) | `Codeforces` | `1400` | `ingenuity2.js` | Key algorithmic application from Day 2026-11-09. |
| [No Prime Differences](https://codeforces.com/problemset/problem/1838/C) | `Codeforces` | `1400` | `noPrimeDifferences.js` | Key algorithmic application from Day 2026-11-09. |
| [Alya and Permutation](https://codeforces.com/problemset/problem/2035/C) | `Codeforces` | `1400` | `alyaAndPermutation.js` | Key algorithmic application from Day 2026-11-09. |
| [XOR and OR](https://codeforces.com/problemset/problem/282/C) | `Codeforces` | `1500` | `xORAndOR.js` | Key algorithmic application from Day 2026-11-09. |
| [Even-Odd XOR](https://codeforces.com/problemset/problem/1722/G) | `Codeforces` | `1500` | `evenOddXOR.js` | Key algorithmic application from Day 2026-11-09. |
| [Knowledge Cards](https://codeforces.com/problemset/problem/1740/D) | `Codeforces` | `1500` | `knowledgeCards.js` | Key algorithmic application from Day 2026-11-09. |
| [Rings](https://codeforces.com/problemset/problem/1562/C) | `Codeforces` | `1500` | `rings.js` | Key algorithmic application from Day 2026-11-09. |
| [Phoenix and Beauty](https://codeforces.com/problemset/problem/1348/B) | `Codeforces` | `1400` | `phoenixAndBeauty.js` | Key algorithmic application from Day 2026-11-10. |
| [Factory](https://codeforces.com/problemset/problem/485/A) | `Codeforces` | `1400` | `factory.js` | Key algorithmic application from Day 2026-11-10. |
| [Sea and Islands](https://codeforces.com/problemset/problem/544/B) | `Codeforces` | `1400` | `seaAndIslands.js` | Key algorithmic application from Day 2026-11-10. |
| [Этажи](https://codeforces.com/problemset/problem/649/B) | `Codeforces` | `1400` | `problem.js` | Key algorithmic application from Day 2026-11-10. |
| [Fillomino 2](https://codeforces.com/problemset/problem/1517/C) | `Codeforces` | `1400` | `fillomino2.js` | Key algorithmic application from Day 2026-11-10. |
| [Breach of Faith](https://codeforces.com/problemset/problem/2077/A) | `Codeforces` | `1500` | `breachOfFaith.js` | Key algorithmic application from Day 2026-11-10. |
| [Tea Party](https://codeforces.com/problemset/problem/808/C) | `Codeforces` | `1400` | `teaParty.js` | Key algorithmic application from Day 2026-11-11. |
| [Weird Sum](https://codeforces.com/problemset/problem/1648/A) | `Codeforces` | `1400` | `weirdSum.js` | Key algorithmic application from Day 2026-11-11. |
| [Misha and Forest](https://codeforces.com/problemset/problem/501/C) | `Codeforces` | `1500` | `mishaAndForest.js` | Key algorithmic application from Day 2026-11-11. |
| [Factorials and Powers of Two](https://codeforces.com/problemset/problem/1646/C) | `Codeforces` | `1500` | `factorialsAndPowersOfTwo.js` | Key algorithmic application from Day 2026-11-11. |
| [Make Nonzero Sum (hard version)](https://codeforces.com/problemset/problem/1753/A2) | `Codeforces` | `1500` | `makeNonzeroSumHardVersion.js` | Key algorithmic application from Day 2026-11-11. |
| [Mahmoud and Ehab and the wrong algorithm](https://codeforces.com/problemset/problem/959/C) | `Codeforces` | `1500` | `mahmoudAndEhabAndTheWrongAlgorithm.js` | Key algorithmic application from Day 2026-11-11. |
| [Vlad and a Pair of Numbers](https://codeforces.com/problemset/problem/1790/E) | `Codeforces` | `1400` | `vladAndAPairOfNumbers.js` | Key algorithmic application from Day 2026-11-12. |
| [Zero-One (Easy Version)](https://codeforces.com/problemset/problem/1733/D1) | `Codeforces` | `1400` | `zeroOneEasyVersion.js` | Key algorithmic application from Day 2026-11-12. |
| [Epic Transformation](https://codeforces.com/problemset/problem/1506/D) | `Codeforces` | `1400` | `epicTransformation.js` | Key algorithmic application from Day 2026-11-12. |
| [Klever Permutation](https://codeforces.com/problemset/problem/1927/E) | `Codeforces` | `1400` | `kleverPermutation.js` | Key algorithmic application from Day 2026-11-12. |
| [Unforgivable Curse (easy version)](https://codeforces.com/problemset/problem/1800/E1) | `Codeforces` | `1400` | `unforgivableCurseEasyVersion.js` | Key algorithmic application from Day 2026-11-12. |
| [Sonya and Robots](https://codeforces.com/problemset/problem/1004/C) | `Codeforces` | `1400` | `sonyaAndRobots.js` | Key algorithmic application from Day 2026-11-12. |
| [Banana](https://codeforces.com/problemset/problem/335/A) | `Codeforces` | `1400` | `banana.js` | Key algorithmic application from Day 2026-11-12. |
| [Two-Colored Dominoes](https://codeforces.com/problemset/problem/1863/D) | `Codeforces` | `1400` | `twoColoredDominoes.js` | Key algorithmic application from Day 2026-11-12. |
| [Sum of Substrings](https://codeforces.com/problemset/problem/1691/C) | `Codeforces` | `1400` | `sumOfSubstrings.js` | Key algorithmic application from Day 2026-11-12. |
| [Meaningless Operations](https://codeforces.com/problemset/problem/1110/C) | `Codeforces` | `1500` | `meaninglessOperations.js` | Key algorithmic application from Day 2026-11-12. |
| [Even Picture](https://codeforces.com/problemset/problem/1368/C) | `Codeforces` | `1500` | `evenPicture.js` | Key algorithmic application from Day 2026-11-13. |
| [Tile Painting](https://codeforces.com/problemset/problem/1242/A) | `Codeforces` | `1500` | `tilePainting.js` | Key algorithmic application from Day 2026-11-13. |
| [Ramesses and Corner Inversion](https://codeforces.com/problemset/problem/1119/C) | `Codeforces` | `1500` | `ramessesAndCornerInversion.js` | Key algorithmic application from Day 2026-11-13. |
| [No More Inversions](https://codeforces.com/problemset/problem/1473/C) | `Codeforces` | `1500` | `noMoreInversions.js` | Key algorithmic application from Day 2026-11-13. |
| [Ordered Permutations](https://codeforces.com/problemset/problem/2040/C) | `Codeforces` | `1600` | `orderedPermutations.js` | Key algorithmic application from Day 2026-11-13. |
| [New Year Book Reading](https://codeforces.com/problemset/problem/500/C) | `Codeforces` | `1600` | `newYearBookReading.js` | Key algorithmic application from Day 2026-11-13. |
| [Add One](https://codeforces.com/problemset/problem/1513/C) | `Codeforces` | `1600` | `addOne.js` | Key algorithmic application from Day 2026-11-13. |
| [Playoff](https://codeforces.com/problemset/problem/1767/D) | `Codeforces` | `1500` | `playoff.js` | Key algorithmic application from Day 2026-11-14. |
| [Qualification Rounds](https://codeforces.com/problemset/problem/868/C) | `Codeforces` | `1500` | `qualificationRounds.js` | Key algorithmic application from Day 2026-11-14. |
| [Magic Odd Square](https://codeforces.com/problemset/problem/710/C) | `Codeforces` | `1500` | `magicOddSquare.js` | Key algorithmic application from Day 2026-11-14. |
| [Plus and Multiply](https://codeforces.com/problemset/problem/1542/B) | `Codeforces` | `1500` | `plusAndMultiply.js` | Key algorithmic application from Day 2026-11-14. |
| [Beautiful Sets of Points](https://codeforces.com/problemset/problem/268/C) | `Codeforces` | `1500` | `beautifulSetsOfPoints.js` | Key algorithmic application from Day 2026-11-14. |
| [Ela and Crickets](https://codeforces.com/problemset/problem/1737/C) | `Codeforces` | `1500` | `elaAndCrickets.js` | Key algorithmic application from Day 2026-11-14. |
| [Smaller](https://codeforces.com/problemset/problem/1742/F) | `Codeforces` | `1500` | `smaller.js` | Key algorithmic application from Day 2026-11-14. |
| [Codeforces Subsequences](https://codeforces.com/problemset/problem/1368/B) | `Codeforces` | `1500` | `codeforcesSubsequences.js` | Key algorithmic application from Day 2026-11-14. |
| [Multiples of Length](https://codeforces.com/problemset/problem/1396/A) | `Codeforces` | `1600` | `multiplesOfLength.js` | Key algorithmic application from Day 2026-11-14. |
| [Constructing the Array](https://codeforces.com/problemset/problem/1353/D) | `Codeforces` | `1600` | `constructingTheArray.js` | Key algorithmic application from Day 2026-11-14. |
| [And Matching](https://codeforces.com/problemset/problem/1630/A) | `Codeforces` | `1500` | `andMatching.js` | Key algorithmic application from Day 2026-11-15. |
| [Omkar and Baseball](https://codeforces.com/problemset/problem/1372/C) | `Codeforces` | `1500` | `omkarAndBaseball.js` | Key algorithmic application from Day 2026-11-15. |
| [Green and Black Tea](https://codeforces.com/problemset/problem/746/D) | `Codeforces` | `1500` | `greenAndBlackTea.js` | Key algorithmic application from Day 2026-11-15. |
| [Sorting Railway Cars](https://codeforces.com/problemset/problem/605/A) | `Codeforces` | `1600` | `sortingRailwayCars.js` | Key algorithmic application from Day 2026-11-15. |
| [Nene's Magical Matrix](https://codeforces.com/problemset/problem/1956/C) | `Codeforces` | `1600` | `neneSMagicalMatrix.js` | Key algorithmic application from Day 2026-11-15. |
| [Insert a Progression](https://codeforces.com/problemset/problem/1671/D) | `Codeforces` | `1600` | `insertAProgression.js` | Key algorithmic application from Day 2026-11-15. |
| [Binary String Reconstruction](https://codeforces.com/problemset/problem/1352/F) | `Codeforces` | `1500` | `binaryStringReconstruction.js` | Key algorithmic application from Day 2026-11-15. |
| [Bear and Different Names](https://codeforces.com/problemset/problem/771/B) | `Codeforces` | `1500` | `bearAndDifferentNames.js` | Key algorithmic application from Day 2026-11-15. |
| [Code For 1](https://codeforces.com/problemset/problem/768/B) | `Codeforces` | `1600` | `codeFor1.js` | Key algorithmic application from Day 2026-11-15. |
| [Marlin](https://codeforces.com/problemset/problem/980/B) | `Codeforces` | `1600` | `marlin.js` | Key algorithmic application from Day 2026-11-15. |
| [Restoring the Permutation](https://codeforces.com/problemset/problem/1506/E) | `Codeforces` | `1500` | `restoringThePermutation.js` | Key algorithmic application from Day 2026-11-16. |
| [Valera and Tubes ](https://codeforces.com/problemset/problem/441/C) | `Codeforces` | `1500` | `valeraAndTubes.js` | Key algorithmic application from Day 2026-11-16. |
| [Removing Columns](https://codeforces.com/problemset/problem/496/C) | `Codeforces` | `1500` | `removingColumns.js` | Key algorithmic application from Day 2026-11-16. |
| [Sum on Subarrays](https://codeforces.com/problemset/problem/1809/C) | `Codeforces` | `1500` | `sumOnSubarrays.js` | Key algorithmic application from Day 2026-11-16. |
| [Weights Assignment For Tree Edges](https://codeforces.com/problemset/problem/1611/D) | `Codeforces` | `1500` | `weightsAssignmentForTreeEdges.js` | Key algorithmic application from Day 2026-11-16. |
| [From Y to Y](https://codeforces.com/problemset/problem/848/A) | `Codeforces` | `1600` | `fromYToY.js` | Key algorithmic application from Day 2026-11-16. |
| [Basic Diplomacy](https://codeforces.com/problemset/problem/1482/C) | `Codeforces` | `1600` | `basicDiplomacy.js` | Key algorithmic application from Day 2026-11-16. |
| [The Party and Sweets](https://codeforces.com/problemset/problem/1158/A) | `Codeforces` | `1500` | `thePartyAndSweets.js` | Key algorithmic application from Day 2026-11-17. |
| [ABBC or BACB](https://codeforces.com/problemset/problem/1873/G) | `Codeforces` | `1500` | `aBBCOrBACB.js` | Key algorithmic application from Day 2026-11-17. |
| [Divan and bitwise operations](https://codeforces.com/problemset/problem/1614/C) | `Codeforces` | `1500` | `divanAndBitwiseOperations.js` | Key algorithmic application from Day 2026-11-17. |
| [Binary Table (Easy Version)](https://codeforces.com/problemset/problem/1439/A1) | `Codeforces` | `1500` | `binaryTableEasyVersion.js` | Key algorithmic application from Day 2026-11-18. |
| [Vladik and fractions](https://codeforces.com/problemset/problem/743/C) | `Codeforces` | `1500` | `vladikAndFractions.js` | Key algorithmic application from Day 2026-11-18. |
| [Binary String To Subsequences](https://codeforces.com/problemset/problem/1399/D) | `Codeforces` | `1500` | `binaryStringToSubsequences.js` | Key algorithmic application from Day 2026-11-18. |
| [Fence Painting](https://codeforces.com/problemset/problem/1481/C) | `Codeforces` | `1600` | `fencePainting.js` | Key algorithmic application from Day 2026-11-18. |
| [MEX Cycle](https://codeforces.com/problemset/problem/2049/C) | `Codeforces` | `1500` | `mEXCycle.js` | Key algorithmic application from Day 2026-11-19. |
| [Sage's Birthday (hard version)](https://codeforces.com/problemset/problem/1419/D2) | `Codeforces` | `1500` | `sageSBirthdayHardVersion.js` | Key algorithmic application from Day 2026-11-19. |
| [24 Game](https://codeforces.com/problemset/problem/468/A) | `Codeforces` | `1500` | `p24Game.js` | Key algorithmic application from Day 2026-11-19. |
| [Yet Another Array Partitioning Task](https://codeforces.com/problemset/problem/1114/B) | `Codeforces` | `1500` | `yetAnotherArrayPartitioningTask.js` | Key algorithmic application from Day 2026-11-19. |
| [Quiz](https://codeforces.com/problemset/problem/337/C) | `Codeforces` | `1600` | `quiz.js` | Key algorithmic application from Day 2026-11-19. |
| [Shocking Arrangement](https://codeforces.com/problemset/problem/1798/D) | `Codeforces` | `1600` | `shockingArrangement.js` | Key algorithmic application from Day 2026-11-20. |
| [Bear and Two Paths](https://codeforces.com/problemset/problem/643/B) | `Codeforces` | `1600` | `bearAndTwoPaths.js` | Key algorithmic application from Day 2026-11-20. |
| [Min Cost String](https://codeforces.com/problemset/problem/1511/D) | `Codeforces` | `1600` | `minCostString.js` | Key algorithmic application from Day 2026-11-20. |
| [Plus and Square Root](https://codeforces.com/problemset/problem/715/A) | `Codeforces` | `1600` | `plusAndSquareRoot.js` | Key algorithmic application from Day 2026-11-20. |
| [Strange Addition](https://codeforces.com/problemset/problem/305/A) | `Codeforces` | `1600` | `strangeAddition.js` | Key algorithmic application from Day 2026-11-20. |
| [Ehab and Prefix MEXs](https://codeforces.com/problemset/problem/1364/C) | `Codeforces` | `1600` | `ehabAndPrefixMEXs.js` | Key algorithmic application from Day 2026-11-21. |
| [Suspects](https://codeforces.com/problemset/problem/156/B) | `Codeforces` | `1600` | `suspects.js` | Key algorithmic application from Day 2026-11-21. |
| [Sequence Transformation](https://codeforces.com/problemset/problem/1059/C) | `Codeforces` | `1600` | `sequenceTransformation.js` | Key algorithmic application from Day 2026-11-21. |
| [Heap Operations](https://codeforces.com/problemset/problem/681/C) | `Codeforces` | `1600` | `heapOperations.js` | Key algorithmic application from Day 2026-11-21. |
| [Jamie and Interesting Graph](https://codeforces.com/problemset/problem/916/C) | `Codeforces` | `1600` | `jamieAndInterestingGraph.js` | Key algorithmic application from Day 2026-11-21. |
| [Slava and tanks](https://codeforces.com/problemset/problem/877/C) | `Codeforces` | `1600` | `slavaAndTanks.js` | Key algorithmic application from Day 2026-11-21. |
| [Circle of Monsters](https://codeforces.com/problemset/problem/1334/C) | `Codeforces` | `1600` | `circleOfMonsters.js` | Key algorithmic application from Day 2026-11-22. |
| [Serval and The Formula](https://codeforces.com/problemset/problem/2085/C) | `Codeforces` | `1600` | `servalAndTheFormula.js` | Key algorithmic application from Day 2026-11-22. |
| [Permutation of Rows and Columns](https://codeforces.com/problemset/problem/1980/E) | `Codeforces` | `1600` | `permutationOfRowsAndColumns.js` | Key algorithmic application from Day 2026-11-22. |
| [Set Theory](https://codeforces.com/problemset/problem/856/A) | `Codeforces` | `1600` | `setTheory.js` | Key algorithmic application from Day 2026-11-22. |
| [Doremy's IQ](https://codeforces.com/problemset/problem/1707/A) | `Codeforces` | `1600` | `doremySIQ.js` | Key algorithmic application from Day 2026-11-22. |
| [Black-and-White Cube](https://codeforces.com/problemset/problem/323/A) | `Codeforces` | `1600` | `blackAndWhiteCube.js` | Key algorithmic application from Day 2026-11-23. |
| [Short Program](https://codeforces.com/problemset/problem/878/A) | `Codeforces` | `1600` | `shortProgram.js` | Key algorithmic application from Day 2026-11-23. |
| [Interactive Bulls and Cows (Easy)](https://codeforces.com/problemset/problem/753/B) | `Codeforces` | `1600` | `interactiveBullsAndCowsEasy.js` | Key algorithmic application from Day 2026-11-23. |
| [Phoenix and Distribution](https://codeforces.com/problemset/problem/1348/C) | `Codeforces` | `1600` | `phoenixAndDistribution.js` | Key algorithmic application from Day 2026-11-23. |
| [Plate Game](https://codeforces.com/problemset/problem/197/A) | `Codeforces` | `1600` | `plateGame.js` | Key algorithmic application from Day 2026-11-23. |
| [Cows and Sequence](https://codeforces.com/problemset/problem/283/A) | `Codeforces` | `1600` | `cowsAndSequence.js` | Key algorithmic application from Day 2026-11-23. |
| [Hobbits' Party](https://codeforces.com/problemset/problem/125/C) | `Codeforces` | `1600` | `hobbitsParty.js` | Key algorithmic application from Day 2026-11-24. |
| [Anya and Smartphone](https://codeforces.com/problemset/problem/518/C) | `Codeforces` | `1600` | `anyaAndSmartphone.js` | Key algorithmic application from Day 2026-11-24. |
| [Vitaly and Strings](https://codeforces.com/problemset/problem/518/A) | `Codeforces` | `1600` | `vitalyAndStrings.js` | Key algorithmic application from Day 2026-11-24. |
| [Tennis Championship](https://codeforces.com/problemset/problem/735/C) | `Codeforces` | `1600` | `tennisChampionship.js` | Key algorithmic application from Day 2026-11-24. |
| [Kolya and Movie Theatre](https://codeforces.com/problemset/problem/1862/E) | `Codeforces` | `1600` | `kolyaAndMovieTheatre.js` | Key algorithmic application from Day 2026-11-24. |
| [The Phone Number](https://codeforces.com/problemset/problem/1017/C) | `Codeforces` | `1600` | `thePhoneNumber.js` | Key algorithmic application from Day 2026-11-24. |
| [Moderate Modular Mode](https://codeforces.com/problemset/problem/1603/B) | `Codeforces` | `1600` | `moderateModularMode.js` | Key algorithmic application from Day 2026-11-24. |
| [Darius' Wisdom](https://codeforces.com/problemset/problem/2034/D) | `Codeforces` | `1600` | `dariusWisdom.js` | Key algorithmic application from Day 2026-11-24. |
| [Umka and a Long Flight](https://codeforces.com/problemset/problem/1811/D) | `Codeforces` | `1600` | `umkaAndALongFlight.js` | Key algorithmic application from Day 2026-11-25. |
| [Points and Segments (easy)](https://codeforces.com/problemset/problem/430/A) | `Codeforces` | `1600` | `pointsAndSegmentsEasy.js` | Key algorithmic application from Day 2026-11-25. |
| [Secret Santa](https://codeforces.com/problemset/problem/1530/D) | `Codeforces` | `1600` | `secretSanta.js` | Key algorithmic application from Day 2026-11-25. |
| [Decorate Apple Tree](https://codeforces.com/problemset/problem/1056/D) | `Codeforces` | `1600` | `decorateAppleTree.js` | Key algorithmic application from Day 2026-11-26. |
| [Remove Adjacent](https://codeforces.com/problemset/problem/1321/C) | `Codeforces` | `1600` | `removeAdjacent.js` | Key algorithmic application from Day 2026-11-26. |
| [Arcology On Permafrost](https://codeforces.com/problemset/problem/2084/D) | `Codeforces` | `1600` | `arcologyOnPermafrost.js` | Key algorithmic application from Day 2026-11-26. |
| [k-LCM (hard version)](https://codeforces.com/problemset/problem/1497/C2) | `Codeforces` | `1600` | `kLCMHardVersion.js` | Key algorithmic application from Day 2026-11-26. |
| [Reverse the Rivers](https://codeforces.com/problemset/problem/2036/E) | `Codeforces` | `1600` | `reverseTheRivers.js` | Key algorithmic application from Day 2026-11-26. |
| [Sum in the tree](https://codeforces.com/problemset/problem/1098/A) | `Codeforces` | `1600` | `sumInTheTree.js` | Key algorithmic application from Day 2026-11-26. |
| [Walking Between Houses](https://codeforces.com/problemset/problem/1015/D) | `Codeforces` | `1600` | `walkingBetweenHouses.js` | Key algorithmic application from Day 2026-11-26. |
| [Vupsen, Pupsen and 0](https://codeforces.com/problemset/problem/1582/D) | `Codeforces` | `1600` | `vupsenPupsenAnd0.js` | Key algorithmic application from Day 2026-11-26. |
| [Matrix and Shifts](https://codeforces.com/problemset/problem/1660/E) | `Codeforces` | `1600` | `matrixAndShifts.js` | Key algorithmic application from Day 2026-11-27. |
| [Fish Weight](https://codeforces.com/problemset/problem/297/B) | `Codeforces` | `1600` | `fishWeight.js` | Key algorithmic application from Day 2026-11-27. |
| [Dima and a Bad XOR](https://codeforces.com/problemset/problem/1151/B) | `Codeforces` | `1600` | `dimaAndABadXOR.js` | Key algorithmic application from Day 2026-11-28. |
| [Squares and not squares](https://codeforces.com/problemset/problem/898/E) | `Codeforces` | `1600` | `squaresAndNotSquares.js` | Key algorithmic application from Day 2026-11-28. |
| [Permutation Cycle](https://codeforces.com/problemset/problem/932/C) | `Codeforces` | `1600` | `permutationCycle.js` | Key algorithmic application from Day 2026-11-28. |
| [Customer Service](https://codeforces.com/problemset/problem/2059/C) | `Codeforces` | `1600` | `customerService.js` | Key algorithmic application from Day 2026-11-28. |
| [The Very Beautiful Blanket](https://codeforces.com/problemset/problem/1801/A) | `Codeforces` | `1600` | `theVeryBeautifulBlanket.js` | Key algorithmic application from Day 2026-11-28. |
| [Skibidus and Rizz](https://codeforces.com/problemset/problem/2065/E) | `Codeforces` | `1600` | `skibidusAndRizz.js` | Key algorithmic application from Day 2026-11-30. |
| [Alex's whims](https://codeforces.com/problemset/problem/1899/F) | `Codeforces` | `1600` | `alexSWhims.js` | Key algorithmic application from Day 2026-11-30. |
| [Special Permutation](https://codeforces.com/problemset/problem/1352/G) | `Codeforces` | `1600` | `specialPermutation.js` | Key algorithmic application from Day 2026-11-30. |
| [Cycles](https://codeforces.com/problemset/problem/232/A) | `Codeforces` | `1600` | `cycles.js` | Key algorithmic application from Day 2026-11-30. |
| [Hidden Word](https://codeforces.com/problemset/problem/725/C) | `Codeforces` | `1600` | `hiddenWord.js` | Key algorithmic application from Day 2026-11-30. |
| [Beauty Pageant](https://codeforces.com/problemset/problem/246/C) | `Codeforces` | `1600` | `beautyPageant.js` | Key algorithmic application from Day 2026-11-30. |
| [Set To Max (Easy Version)](https://codeforces.com/problemset/problem/1904/D1) | `Codeforces` | `1600` | `setToMaxEasyVersion.js` | Key algorithmic application from Day 2026-11-30. |
| [Plasticine zebra](https://codeforces.com/problemset/problem/1025/C) | `Codeforces` | `1600` | `plasticineZebra.js` | Key algorithmic application from Day 2026-11-30. |
| [Equal Frequencies](https://codeforces.com/problemset/problem/1781/C) | `Codeforces` | `1600` | `equalFrequencies.js` | Key algorithmic application from Day 2026-11-29. |
| [Grid-00100](https://codeforces.com/problemset/problem/1371/D) | `Codeforces` | `1600` | `grid00100.js` | Key algorithmic application from Day 2026-12-01. |
| [Adrenaline Rush](https://codeforces.com/problemset/problem/2052/A) | `Codeforces` | `1600` | `adrenalineRush.js` | Key algorithmic application from Day 2026-12-01. |
| [Same Count One](https://codeforces.com/problemset/problem/1774/D) | `Codeforces` | `1600` | `sameCountOne.js` | Key algorithmic application from Day 2026-12-01. |
| [Balance the Bits](https://codeforces.com/problemset/problem/1503/A) | `Codeforces` | `1600` | `balanceTheBits.js` | Key algorithmic application from Day 2026-12-01. |
| [Cells Arrangement](https://codeforces.com/problemset/problem/1968/E) | `Codeforces` | `1600` | `cellsArrangement.js` | Key algorithmic application from Day 2026-12-01. |
| [Sequence Master](https://codeforces.com/problemset/problem/1806/C) | `Codeforces` | `1600` | `sequenceMaster.js` | Key algorithmic application from Day 2026-12-01. |
| [Trulimero Trulicina](https://codeforces.com/problemset/problem/2094/F) | `Codeforces` | `1600` | `trulimeroTrulicina.js` | Key algorithmic application from Day 2026-12-01. |
| [Magic, Wizardry and Wonders](https://codeforces.com/problemset/problem/231/B) | `Codeforces` | `1500` | `magicWizardryAndWonders.js` | Key algorithmic application from Day 2026-12-02. |
| [Hashing Trees](https://codeforces.com/problemset/problem/901/A) | `Codeforces` | `1500` | `hashingTrees.js` | Key algorithmic application from Day 2026-12-02. |
| [Purification](https://codeforces.com/problemset/problem/329/A) | `Codeforces` | `1500` | `purification.js` | Key algorithmic application from Day 2026-12-02. |
| [Non-zero Segments](https://codeforces.com/problemset/problem/1426/D) | `Codeforces` | `1500` | `nonZeroSegments.js` | Key algorithmic application from Day 2026-12-02. |
| [Game with Chips](https://codeforces.com/problemset/problem/1327/C) | `Codeforces` | `1600` | `gameWithChips.js` | Key algorithmic application from Day 2026-12-02. |
| [Ehab and Path-etic MEXs](https://codeforces.com/problemset/problem/1325/C) | `Codeforces` | `1500` | `ehabAndPathEticMEXs.js` | Key algorithmic application from Day 2026-12-03. |
| [Anya and Ghosts](https://codeforces.com/problemset/problem/508/C) | `Codeforces` | `1600` | `anyaAndGhosts.js` | Key algorithmic application from Day 2026-12-03. |
| [Say No to Palindromes](https://codeforces.com/problemset/problem/1555/D) | `Codeforces` | `1600` | `sayNoToPalindromes.js` | Key algorithmic application from Day 2026-12-03. |
| [Bear and Forgotten Tree 3](https://codeforces.com/problemset/problem/639/B) | `Codeforces` | `1600` | `bearAndForgottenTree3.js` | Key algorithmic application from Day 2026-12-03. |
| [Diverse Matrix](https://codeforces.com/problemset/problem/1266/C) | `Codeforces` | `1400` | `diverseMatrix.js` | Key algorithmic application from Day 2026-12-04. |
| [Pasha and String](https://codeforces.com/problemset/problem/525/B) | `Codeforces` | `1400` | `pashaAndString.js` | Key algorithmic application from Day 2026-12-04. |
| [Diverse Garland](https://codeforces.com/problemset/problem/1108/D) | `Codeforces` | `1400` | `diverseGarland.js` | Key algorithmic application from Day 2026-12-04. |
| [Suffix Operations](https://codeforces.com/problemset/problem/1453/B) | `Codeforces` | `1400` | `suffixOperations.js` | Key algorithmic application from Day 2026-12-04. |
| [awoo's Favorite Problem](https://codeforces.com/problemset/problem/1697/C) | `Codeforces` | `1400` | `awooSFavoriteProblem.js` | Key algorithmic application from Day 2026-12-04. |
| [Candies Distribution](https://codeforces.com/problemset/problem/1054/C) | `Codeforces` | `1500` | `candiesDistribution.js` | Key algorithmic application from Day 2026-12-04. |
| [Dual (Easy Version)](https://codeforces.com/problemset/problem/1854/A1) | `Codeforces` | `1400` | `dualEasyVersion.js` | Key algorithmic application from Day 2026-12-05. |
| [Palindromifier](https://codeforces.com/problemset/problem/1421/C) | `Codeforces` | `1400` | `palindromifier.js` | Key algorithmic application from Day 2026-12-05. |
| [Trapped in the Witch's Labyrinth](https://codeforces.com/problemset/problem/2034/C) | `Codeforces` | `1400` | `trappedInTheWitchSLabyrinth.js` | Key algorithmic application from Day 2026-12-05. |
| [AND Sequences](https://codeforces.com/problemset/problem/1513/B) | `Codeforces` | `1400` | `aNDSequences.js` | Key algorithmic application from Day 2026-12-05. |
| [Add, Divide and Floor](https://codeforces.com/problemset/problem/1901/C) | `Codeforces` | `1400` | `addDivideAndFloor.js` | Key algorithmic application from Day 2026-12-05. |
| [Alice, Bob, Two Teams](https://codeforces.com/problemset/problem/632/B) | `Codeforces` | `1400` | `aliceBobTwoTeams.js` | Key algorithmic application from Day 2026-12-05. |
| [Mike and Cellphone](https://codeforces.com/problemset/problem/689/A) | `Codeforces` | `1400` | `mikeAndCellphone.js` | Key algorithmic application from Day 2026-12-05. |
| [Not Assigning](https://codeforces.com/problemset/problem/1627/C) | `Codeforces` | `1400` | `notAssigning.js` | Key algorithmic application from Day 2026-12-05. |
| [Nastya Is Transposing Matrices](https://codeforces.com/problemset/problem/1136/C) | `Codeforces` | `1500` | `nastyaIsTransposingMatrices.js` | Key algorithmic application from Day 2026-12-05. |
| [Restoring Table](https://codeforces.com/problemset/problem/245/D) | `Codeforces` | `1500` | `restoringTable.js` | Key algorithmic application from Day 2026-12-05. |
| [Island Puzzle](https://codeforces.com/problemset/problem/634/A) | `Codeforces` | `1300` | `islandPuzzle.js` | Key algorithmic application from Day 2026-12-06. |
| [Gardener and the Array](https://codeforces.com/problemset/problem/1775/B) | `Codeforces` | `1300` | `gardenerAndTheArray.js` | Key algorithmic application from Day 2026-12-06. |
| [Coin Rows](https://codeforces.com/problemset/problem/1555/C) | `Codeforces` | `1300` | `coinRows.js` | Key algorithmic application from Day 2026-12-06. |
| [Pokémon Army (easy version)](https://codeforces.com/problemset/problem/1420/C1) | `Codeforces` | `1300` | `pokMonArmyEasyVersion.js` | Key algorithmic application from Day 2026-12-06. |
| [Sofia and the Lost Operations](https://codeforces.com/problemset/problem/1980/C) | `Codeforces` | `1300` | `sofiaAndTheLostOperations.js` | Key algorithmic application from Day 2026-12-06. |
| [Find The Array](https://codeforces.com/problemset/problem/1463/B) | `Codeforces` | `1400` | `findTheArray.js` | Key algorithmic application from Day 2026-12-06. |
| [Three Garlands](https://codeforces.com/problemset/problem/911/C) | `Codeforces` | `1400` | `threeGarlands.js` | Key algorithmic application from Day 2026-12-06. |
| [Knapsack](https://codeforces.com/problemset/problem/1446/A) | `Codeforces` | `1300` | `knapsack.js` | Key algorithmic application from Day 2026-12-07. |
| [I Love 1543](https://codeforces.com/problemset/problem/2036/D) | `Codeforces` | `1300` | `iLove1543.js` | Key algorithmic application from Day 2026-12-07. |
| [Fill in the Matrix](https://codeforces.com/problemset/problem/1868/A) | `Codeforces` | `1300` | `fillInTheMatrix.js` | Key algorithmic application from Day 2026-12-07. |
| [Elemental Decompress](https://codeforces.com/problemset/problem/1768/C) | `Codeforces` | `1300` | `elementalDecompress.js` | Key algorithmic application from Day 2026-12-07. |
| [New Year's Eve](https://codeforces.com/problemset/problem/912/B) | `Codeforces` | `1300` | `newYearSEve.js` | Key algorithmic application from Day 2026-12-07. |
| [An express train to reveries](https://codeforces.com/problemset/problem/814/B) | `Codeforces` | `1300` | `anExpressTrainToReveries.js` | Key algorithmic application from Day 2026-12-07. |
| [Insert Zero and Invert Prefix](https://codeforces.com/problemset/problem/1839/C) | `Codeforces` | `1300` | `insertZeroAndInvertPrefix.js` | Key algorithmic application from Day 2026-12-07. |
| [Row Major](https://codeforces.com/problemset/problem/1844/D) | `Codeforces` | `1400` | `rowMajor.js` | Key algorithmic application from Day 2026-12-07. |
| [Disgusting + GCD (Constructive Version)](https://codeforces.com/problemset/problem/2284/C1) | `Codeforces` | `1300` | `disgustingPlusGCDConstructiveVersion.js` | Key algorithmic application from Day 2026-12-08. |
| [Big XOR](https://codeforces.com/problemset/problem/2283/C) | `Codeforces` | `1300` | `bigXOR.js` | Key algorithmic application from Day 2026-12-08. |
| [Swap and Negate](https://codeforces.com/problemset/problem/2278/E) | `Codeforces` | `1400` | `swapAndNegate.js` | Key algorithmic application from Day 2026-12-08. |
| [Lavencia Oranges](https://codeforces.com/problemset/problem/2273/A) | `Codeforces` | `1300` | `lavenciaOranges.js` | Key algorithmic application from Day 2026-12-08. |
| [Yet Another Black Cell Problem](https://codeforces.com/problemset/problem/2272/C) | `Codeforces` | `1300` | `yetAnotherBlackCellProblem.js` | Key algorithmic application from Day 2026-12-08. |
| [XOR Problem](https://codeforces.com/problemset/problem/2271/C) | `Codeforces` | `1400` | `xORProblem.js` | Key algorithmic application from Day 2026-12-08. |
| [Silhouette](https://codeforces.com/problemset/problem/2254/D) | `Codeforces` | `1300` | `silhouette.js` | Key algorithmic application from Day 2026-12-08. |
| [Nim Game Is XOR Game](https://codeforces.com/problemset/problem/2239/A) | `Codeforces` | `1300` | `nimGameIsXORGame.js` | Key algorithmic application from Day 2026-12-08. |
| [We Be Flipping (Hard Version)](https://codeforces.com/problemset/problem/2229/C2) | `Codeforces` | `1400` | `weBeFlippingHardVersion.js` | Key algorithmic application from Day 2026-12-08. |
| [Grid L](https://codeforces.com/problemset/problem/2219/A) | `Codeforces` | `1400` | `gridL.js` | Key algorithmic application from Day 2026-12-08. |
| [Sub-RBS (Easy Version)](https://codeforces.com/problemset/problem/2190/B1) | `Codeforces` | `1400` | `subRBSEasyVersion.js` | Key algorithmic application from Day 2026-12-08. |
| [Sherlock and his girlfriend](https://codeforces.com/problemset/problem/776/B) | `Codeforces` | `1200` | `sherlockAndHisGirlfriend.js` | Key algorithmic application from Day 2026-12-09. |
| [Madoka and the Elegant Gift](https://codeforces.com/problemset/problem/1647/B) | `Codeforces` | `1200` | `madokaAndTheElegantGift.js` | Key algorithmic application from Day 2026-12-09. |
| [Paranoid String](https://codeforces.com/problemset/problem/1694/B) | `Codeforces` | `1200` | `paranoidString.js` | Key algorithmic application from Day 2026-12-09. |
| [Matching Numbers](https://codeforces.com/problemset/problem/1788/C) | `Codeforces` | `1300` | `matchingNumbers.js` | Key algorithmic application from Day 2026-12-09. |
| [League of Leesins](https://codeforces.com/problemset/problem/1255/C) | `Codeforces` | `1600` | `leagueOfLeesins.js` | Key algorithmic application from Day 2026-12-10. |
| [Ehab the Xorcist](https://codeforces.com/problemset/problem/1325/D) | `Codeforces` | `1700` | `ehabTheXorcist.js` | Key algorithmic application from Day 2026-12-10. |
| [Practice](https://codeforces.com/problemset/problem/234/G) | `Codeforces` | `1600` | `practice.js` | Key algorithmic application from Day 2026-12-10. |
| [Solve The Maze](https://codeforces.com/problemset/problem/1365/D) | `Codeforces` | `1700` | `solveTheMaze.js` | Key algorithmic application from Day 2026-12-10. |
| [Another Problem About Dividing Numbers](https://codeforces.com/problemset/problem/1538/D) | `Codeforces` | `1700` | `anotherProblemAboutDividingNumbers.js` | Key algorithmic application from Day 2026-12-10. |
| [Baby Ehab Partitions Again](https://codeforces.com/problemset/problem/1516/C) | `Codeforces` | `1700` | `babyEhabPartitionsAgain.js` | Key algorithmic application from Day 2026-12-10. |
| [Array Destruction](https://codeforces.com/problemset/problem/1474/C) | `Codeforces` | `1700` | `arrayDestruction.js` | Key algorithmic application from Day 2026-12-10. |
| [Prefix Flip (Hard Version)](https://codeforces.com/problemset/problem/1381/A2) | `Codeforces` | `1700` | `prefixFlipHardVersion.js` | Key algorithmic application from Day 2026-12-10. |
| [Array Painting](https://codeforces.com/problemset/problem/1849/D) | `Codeforces` | `1700` | `arrayPainting.js` | Key algorithmic application from Day 2026-12-11. |
| [Soldier and Number Game](https://codeforces.com/problemset/problem/546/D) | `Codeforces` | `1700` | `soldierAndNumberGame.js` | Key algorithmic application from Day 2026-12-11. |
| [Spy-string](https://codeforces.com/problemset/problem/1360/F) | `Codeforces` | `1700` | `spyString.js` | Key algorithmic application from Day 2026-12-11. |
| [Helping the Nature](https://codeforces.com/problemset/problem/1700/C) | `Codeforces` | `1700` | `helpingTheNature.js` | Key algorithmic application from Day 2026-12-11. |
| [Link Cut Centroids](https://codeforces.com/problemset/problem/1406/C) | `Codeforces` | `1700` | `linkCutCentroids.js` | Key algorithmic application from Day 2026-12-11. |
| [Neutral Tonality](https://codeforces.com/problemset/problem/1893/B) | `Codeforces` | `1700` | `neutralTonality.js` | Key algorithmic application from Day 2026-12-11. |
| [Swap Dilemma](https://codeforces.com/problemset/problem/1983/D) | `Codeforces` | `1700` | `swapDilemma.js` | Key algorithmic application from Day 2026-12-11. |
| [Moamen and XOR](https://codeforces.com/problemset/problem/1557/C) | `Codeforces` | `1700` | `moamenAndXOR.js` | Key algorithmic application from Day 2026-12-12. |
| [Pinkie Pie Eats Patty-cakes](https://codeforces.com/problemset/problem/1393/C) | `Codeforces` | `1700` | `pinkiePieEatsPattyCakes.js` | Key algorithmic application from Day 2026-12-12. |
| [Novice's Mistake](https://codeforces.com/problemset/problem/1992/E) | `Codeforces` | `1700` | `noviceSMistake.js` | Key algorithmic application from Day 2026-12-12. |
| [Ira and Flamenco](https://codeforces.com/problemset/problem/1833/F) | `Codeforces` | `1700` | `iraAndFlamenco.js` | Key algorithmic application from Day 2026-12-12. |
| [The Third Problem](https://codeforces.com/problemset/problem/1699/C) | `Codeforces` | `1700` | `theThirdProblem.js` | Key algorithmic application from Day 2026-12-12. |
| [Constructing Tests](https://codeforces.com/problemset/problem/938/C) | `Codeforces` | `1700` | `constructingTests.js` | Key algorithmic application from Day 2026-12-13. |
| [Long Beautiful Integer](https://codeforces.com/problemset/problem/1268/A) | `Codeforces` | `1700` | `longBeautifulInteger.js` | Key algorithmic application from Day 2026-12-13. |
| [Shohag Loves GCD](https://codeforces.com/problemset/problem/2039/D) | `Codeforces` | `1700` | `shohagLovesGCD.js` | Key algorithmic application from Day 2026-12-13. |
| [Iris and Game on the Tree](https://codeforces.com/problemset/problem/2006/A) | `Codeforces` | `1700` | `irisAndGameOnTheTree.js` | Key algorithmic application from Day 2026-12-13. |
| [Headquarters](https://codeforces.com/problemset/problem/183/A) | `Codeforces` | `1700` | `headquarters.js` | Key algorithmic application from Day 2026-12-13. |
| [Relatively Prime Graph](https://codeforces.com/problemset/problem/1009/D) | `Codeforces` | `1700` | `relativelyPrimeGraph.js` | Key algorithmic application from Day 2026-12-14. |
| [Parity Game](https://codeforces.com/problemset/problem/297/A) | `Codeforces` | `1700` | `parityGame.js` | Key algorithmic application from Day 2026-12-14. |
| [Colorful Grid](https://codeforces.com/problemset/problem/1898/C) | `Codeforces` | `1700` | `colorfulGrid.js` | Key algorithmic application from Day 2026-12-14. |
| [Lexicographically Largest](https://codeforces.com/problemset/problem/1930/C) | `Codeforces` | `1700` | `lexicographicallyLargest.js` | Key algorithmic application from Day 2026-12-14. |
| [Chopping Carrots (Easy Version)](https://codeforces.com/problemset/problem/1706/D1) | `Codeforces` | `1700` | `choppingCarrotsEasyVersion.js` | Key algorithmic application from Day 2026-12-14. |
| [Pavel and barbecue](https://codeforces.com/problemset/problem/756/A) | `Codeforces` | `1700` | `pavelAndBarbecue.js` | Key algorithmic application from Day 2026-12-14. |
| [Simple Permutation](https://codeforces.com/problemset/problem/2089/A) | `Codeforces` | `1700` | `simplePermutation.js` | Key algorithmic application from Day 2026-12-14. |
| [Balanced Removals (Easier)](https://codeforces.com/problemset/problem/1237/C1) | `Codeforces` | `1700` | `balancedRemovalsEasier.js` | Key algorithmic application from Day 2026-12-14. |
| [Three Logos](https://codeforces.com/problemset/problem/581/D) | `Codeforces` | `1700` | `threeLogos.js` | Key algorithmic application from Day 2026-12-14. |
| [Feeding Chicken](https://codeforces.com/problemset/problem/1254/A) | `Codeforces` | `1700` | `feedingChicken.js` | Key algorithmic application from Day 2026-12-15. |
| [Trapmigiano Reggiano](https://codeforces.com/problemset/problem/2071/C) | `Codeforces` | `1700` | `trapmigianoReggiano.js` | Key algorithmic application from Day 2026-12-15. |
| [Terse princess](https://codeforces.com/problemset/problem/148/C) | `Codeforces` | `1700` | `tersePrincess.js` | Key algorithmic application from Day 2026-12-15. |
| [Array Product](https://codeforces.com/problemset/problem/1042/C) | `Codeforces` | `1700` | `arrayProduct.js` | Key algorithmic application from Day 2026-12-15. |
| [Playing Piano](https://codeforces.com/problemset/problem/1032/C) | `Codeforces` | `1700` | `playingPiano.js` | Key algorithmic application from Day 2026-12-15. |
| [Fix Flooded Floor](https://codeforces.com/problemset/problem/2052/F) | `Codeforces` | `1700` | `fixFloodedFloor.js` | Key algorithmic application from Day 2026-12-15. |
| [Boris and His Amazing Haircut](https://codeforces.com/problemset/problem/1779/D) | `Codeforces` | `1700` | `borisAndHisAmazingHaircut.js` | Key algorithmic application from Day 2026-12-15. |
| [Colored Rooks](https://codeforces.com/problemset/problem/1068/C) | `Codeforces` | `1700` | `coloredRooks.js` | Key algorithmic application from Day 2026-12-15. |
| [Domino (easy version)](https://codeforces.com/problemset/problem/1551/D1) | `Codeforces` | `1700` | `dominoEasyVersion.js` | Key algorithmic application from Day 2026-12-15. |
| [Aroma's Search](https://codeforces.com/problemset/problem/1292/B) | `Codeforces` | `1700` | `aromaSSearch.js` | Key algorithmic application from Day 2026-12-16. |
| [Singers' Tour](https://codeforces.com/problemset/problem/1618/E) | `Codeforces` | `1700` | `singersTour.js` | Key algorithmic application from Day 2026-12-16. |
| [Four Segments](https://codeforces.com/problemset/problem/14/C) | `Codeforces` | `1700` | `fourSegments.js` | Key algorithmic application from Day 2026-12-16. |
| [Palindromic Matrix](https://codeforces.com/problemset/problem/1118/C) | `Codeforces` | `1700` | `palindromicMatrix.js` | Key algorithmic application from Day 2026-12-16. |
| [Ralph And His Magic Field](https://codeforces.com/problemset/problem/894/B) | `Codeforces` | `1800` | `ralphAndHisMagicField.js` | Key algorithmic application from Day 2026-12-16. |
| [Almost Sorted](https://codeforces.com/problemset/problem/1508/B) | `Codeforces` | `1800` | `almostSorted.js` | Key algorithmic application from Day 2026-12-16. |
| [Devu and Partitioning of the Array](https://codeforces.com/problemset/problem/439/C) | `Codeforces` | `1700` | `devuAndPartitioningOfTheArray.js` | Key algorithmic application from Day 2026-12-17. |
| [Marina and Vasya](https://codeforces.com/problemset/problem/584/C) | `Codeforces` | `1700` | `marinaAndVasya.js` | Key algorithmic application from Day 2026-12-17. |
| [Fix a Tree](https://codeforces.com/problemset/problem/698/B) | `Codeforces` | `1700` | `fixATree.js` | Key algorithmic application from Day 2026-12-17. |
| [Bakry and Partitioning](https://codeforces.com/problemset/problem/1592/C) | `Codeforces` | `1700` | `bakryAndPartitioning.js` | Key algorithmic application from Day 2026-12-17. |
| [Different Rules](https://codeforces.com/problemset/problem/1313/B) | `Codeforces` | `1700` | `differentRules.js` | Key algorithmic application from Day 2026-12-17. |
| [Manipulating History](https://codeforces.com/problemset/problem/1688/C) | `Codeforces` | `1700` | `manipulatingHistory.js` | Key algorithmic application from Day 2026-12-17. |
| [Matrix Cascade](https://codeforces.com/problemset/problem/1864/D) | `Codeforces` | `1700` | `matrixCascade.js` | Key algorithmic application from Day 2026-12-17. |
| [Action Figures](https://codeforces.com/problemset/problem/2026/C) | `Codeforces` | `1500` | `actionFigures.js` | Key algorithmic application from Day 2026-12-17. |
| [High Load](https://codeforces.com/problemset/problem/827/B) | `Codeforces` | `1800` | `highLoad.js` | Key algorithmic application from Day 2026-12-17. |
| [Little Elephant and Array](https://codeforces.com/problemset/problem/220/B) | `Codeforces` | `1800` | `littleElephantAndArray.js` | Key algorithmic application from Day 2026-12-17. |
| [Robot Championship](https://codeforces.com/problemset/problem/2273/B) | `Codeforces` | `1900` | `robotChampionship.js` | Key algorithmic application from Day 2026-12-18. |
| [Connecting the Conflicts](https://codeforces.com/problemset/problem/2272/D) | `Codeforces` | `1700` | `connectingTheConflicts.js` | Key algorithmic application from Day 2026-12-18. |
| [Dr. Agos's Dark Mode](https://codeforces.com/problemset/problem/2264/D) | `Codeforces` | `1900` | `drAgosSDarkMode.js` | Key algorithmic application from Day 2026-12-18. |
| [The Theorem of Two Cans](https://codeforces.com/problemset/problem/2284/D) | `Codeforces` | `2000` | `theTheoremOfTwoCans.js` | Key algorithmic application from Day 2026-12-18. |
| [Matrix Puzzle](https://codeforces.com/problemset/problem/2273/C) | `Codeforces` | `2100` | `matrixPuzzle.js` | Key algorithmic application from Day 2026-12-18. |
| [Cyclic Balance](https://codeforces.com/problemset/problem/2260/E) | `Codeforces` | `2000` | `cyclicBalance.js` | Key algorithmic application from Day 2026-12-18. |
| [Signs of Prefix Sums](https://codeforces.com/problemset/problem/2260/D) | `Codeforces` | `1700` | `signsOfPrefixSums.js` | Key algorithmic application from Day 2026-12-18. |
| [Black Cells](https://codeforces.com/problemset/problem/2026/B) | `Codeforces` | `1300` | `blackCells.js` | Key algorithmic application from Day 2026-12-18. |
| [Parity Shuffle Sorting](https://codeforces.com/problemset/problem/1733/C) | `Codeforces` | `1300` | `parityShuffleSorting.js` | Key algorithmic application from Day 2026-12-18. |
| [Penchick and BBQ Buns](https://codeforces.com/problemset/problem/2031/C) | `Codeforces` | `1300` | `penchickAndBBQBuns.js` | Key algorithmic application from Day 2026-12-18. |
| [Adjust The Presentation (Easy Version)](https://codeforces.com/problemset/problem/2021/C1) | `Codeforces` | `1300` | `adjustThePresentationEasyVersion.js` | Key algorithmic application from Day 2026-12-18. |
| [Yaroslav and Productivity](https://codeforces.com/problemset/problem/2244/D) | `Codeforces` | `1200` | `yaroslavAndProductivity.js` | Key algorithmic application from Day 2026-12-19. |
| [Palindromex](https://codeforces.com/problemset/problem/2227/D) | `Codeforces` | `1200` | `palindromex.js` | Key algorithmic application from Day 2026-12-19. |
| [Zhily and Mex and Max](https://codeforces.com/problemset/problem/2224/B) | `Codeforces` | `1200` | `zhilyAndMexAndMax.js` | Key algorithmic application from Day 2026-12-19. |
| [Sorting Game](https://codeforces.com/problemset/problem/2190/A) | `Codeforces` | `1200` | `sortingGame.js` | Key algorithmic application from Day 2026-12-19. |
| [The Curse of the Frog](https://codeforces.com/problemset/problem/2189/B) | `Codeforces` | `1200` | `theCurseOfTheFrog.js` | Key algorithmic application from Day 2026-12-19. |
| [Good Start](https://codeforces.com/problemset/problem/2113/B) | `Codeforces` | `1200` | `goodStart.js` | Key algorithmic application from Day 2026-12-19. |
| [Serval and Final MEX](https://codeforces.com/problemset/problem/2085/B) | `Codeforces` | `1200` | `servalAndFinalMEX.js` | Key algorithmic application from Day 2026-12-19. |
| [Black, Gray and White](https://codeforces.com/problemset/problem/2283/D) | `Codeforces` | `1500` | `blackGrayAndWhite.js` | Key algorithmic application from Day 2026-12-20. |
| [Treasure Map Destruction (Constructive Version)](https://codeforces.com/problemset/problem/2259/E) | `Codeforces` | `1500` | `treasureMapDestructionConstructiveVersion.js` | Key algorithmic application from Day 2026-12-20. |
| [Fullmetal Bitchemist](https://codeforces.com/problemset/problem/2237/D) | `Codeforces` | `1600` | `fullmetalBitchemist.js` | Key algorithmic application from Day 2026-12-20. |
| [The 67th Tree Problem](https://codeforces.com/problemset/problem/2218/F) | `Codeforces` | `1500` | `the67thTreeProblem.js` | Key algorithmic application from Day 2026-12-20. |
| [Table Cut](https://codeforces.com/problemset/problem/2194/D) | `Codeforces` | `1600` | `tableCut.js` | Key algorithmic application from Day 2026-12-20. |
| [Tree Coloring (Easy Version)](https://codeforces.com/problemset/problem/2183/D1) | `Codeforces` | `1500` | `treeColoringEasyVersion.js` | Key algorithmic application from Day 2026-12-21. |
| [XOR Array](https://codeforces.com/problemset/problem/2175/B) | `Codeforces` | `1300` | `xorArray.js` | Key algorithmic application from Day 2026-12-21. |
| [Kanade's Perfect Multiples](https://codeforces.com/problemset/problem/2173/C) | `Codeforces` | `1400` | `kanadeSPerfectMultiples.js` | Key algorithmic application from Day 2026-12-21. |
| [Rae Taylor and Trees (hard version)](https://codeforces.com/problemset/problem/2171/F) | `Codeforces` | `1600` | `raeTaylorAndTreesHardVersion.js` | Key algorithmic application from Day 2026-12-21. |
| [Cyclic Merging](https://codeforces.com/problemset/problem/2165/A) | `Codeforces` | `1300` | `cyclicMerging.js` | Key algorithmic application from Day 2026-12-21. |
| [Beautiful Palindromes](https://codeforces.com/problemset/problem/2162/E) | `Codeforces` | `1600` | `beautifulPalindromes.js` | Key algorithmic application from Day 2026-12-21. |
| [Meximum Array 2](https://codeforces.com/problemset/problem/2157/C) | `Codeforces` | `1400` | `meximumArray2.js` | Key algorithmic application from Day 2026-12-21. |
| [Symmetrical Polygons](https://codeforces.com/problemset/problem/2153/C) | `Codeforces` | `1500` | `symmetricalPolygons.js` | Key algorithmic application from Day 2026-12-21. |
| [Rabbits](https://codeforces.com/problemset/problem/2147/C) | `Codeforces` | `1500` | `rabbits.js` | Key algorithmic application from Day 2026-12-21. |
| [Max Sum OR (Easy Version)](https://codeforces.com/problemset/problem/2146/D1) | `Codeforces` | `1500` | `maxSumOrEasyVersion.js` | Key algorithmic application from Day 2026-12-21. |
| [Max Tree](https://codeforces.com/problemset/problem/2143/C) | `Codeforces` | `1300` | `maxTree.js` | Key algorithmic application from Day 2026-12-21. |
| [Double Perspective](https://codeforces.com/problemset/problem/2129/A) | `Codeforces` | `1300` | `doublePerspective.js` | Key algorithmic application from Day 2026-12-22. |
| [Divine Tree](https://codeforces.com/problemset/problem/2120/C) | `Codeforces` | `1400` | `divineTree.js` | Key algorithmic application from Day 2026-12-22. |
| [Gellyfish and Flaming Peony](https://codeforces.com/problemset/problem/2115/A) | `Codeforces` | `1500` | `gellyfishAndFlamingPeony.js` | Key algorithmic application from Day 2026-12-22. |
| [Creating a Schedule](https://codeforces.com/problemset/problem/2111/D) | `Codeforces` | `1400` | `creatingASchedule.js` | Key algorithmic application from Day 2026-12-22. |
| [Maximum Subarray Sum](https://codeforces.com/problemset/problem/2107/C) | `Codeforces` | `1500` | `maximumSubarraySum.js` | Key algorithmic application from Day 2026-12-22. |
| [Do You Love Your Hero and His Two-Hit Multi-Target Attacks?](https://codeforces.com/problemset/problem/2072/E) | `Codeforces` | `1500` | `doYouLoveYourHeroAndHisTwoHitMultiTargetAttacks.js` | Key algorithmic application from Day 2026-12-22. |
| [Trip to the Olympiad](https://codeforces.com/problemset/problem/2057/C) | `Codeforces` | `1500` | `tripToTheOlympiad.js` | Key algorithmic application from Day 2026-12-22. |
| [Absolute Zero](https://codeforces.com/problemset/problem/1991/C) | `Codeforces` | `1300` | `absoluteZero.js` | Key algorithmic application from Day 2026-12-23. |
| [Array Craft](https://codeforces.com/problemset/problem/1990/B) | `Codeforces` | `1200` | `arrayCraft.js` | Key algorithmic application from Day 2026-12-23. |
| [Increasing Sequence with Fixed OR](https://codeforces.com/problemset/problem/1988/C) | `Codeforces` | `1300` | `increasingSequenceWithFixedOr.js` | Key algorithmic application from Day 2026-12-23. |
| [Corner Twist](https://codeforces.com/problemset/problem/1983/B) | `Codeforces` | `1200` | `cornerTwist.js` | Key algorithmic application from Day 2026-12-23. |
| [Earning on Bets](https://codeforces.com/problemset/problem/1979/C) | `Codeforces` | `1200` | `earningOnBets.js` | Key algorithmic application from Day 2026-12-23. |
| [Turtle Tenacity: Continual Mods](https://codeforces.com/problemset/problem/1933/D) | `Codeforces` | `1200` | `turtleTenacityContinualMods.js` | Key algorithmic application from Day 2026-12-23. |
| [Sasha and the Casino](https://codeforces.com/problemset/problem/1929/C) | `Codeforces` | `1400` | `sashaAndTheCasino.js` | Key algorithmic application from Day 2026-12-23. |
| [Did We Get Everything Covered?](https://codeforces.com/problemset/problem/1924/A) | `Codeforces` | `1500` | `didWeGetEverythingCovered.js` | Key algorithmic application from Day 2026-12-23. |
| [Forming Triangles](https://codeforces.com/problemset/problem/1922/B) | `Codeforces` | `1200` | `formingTriangles.js` | Key algorithmic application from Day 2026-12-24. |
| [Heavy Intervals](https://codeforces.com/problemset/problem/1909/C) | `Codeforces` | `1400` | `heavyIntervals.js` | Key algorithmic application from Day 2026-12-24. |
| [Make Almost Equal With Mod](https://codeforces.com/problemset/problem/1909/B) | `Codeforces` | `1200` | `makeAlmostEqualWithMod.js` | Key algorithmic application from Day 2026-12-24. |
| [StORage room](https://codeforces.com/problemset/problem/1903/B) | `Codeforces` | `1200` | `storageRoom.js` | Key algorithmic application from Day 2026-12-24. |
| [Insert and Equalize](https://codeforces.com/problemset/problem/1902/C) | `Codeforces` | `1300` | `insertAndEqualize.js` | Key algorithmic application from Day 2026-12-24. |
| [Smilo and Monsters](https://codeforces.com/problemset/problem/1891/C) | `Codeforces` | `1500` | `smiloAndMonsters.js` | Key algorithmic application from Day 2026-12-24. |
| [Ice Cream Balls](https://codeforces.com/problemset/problem/1862/D) | `Codeforces` | `1300` | `iceCreamBalls.js` | Key algorithmic application from Day 2026-12-24. |
| [Equalize by Divide](https://codeforces.com/problemset/problem/1799/B) | `Codeforces` | `1200` | `equalizeByDivide.js` | Key algorithmic application from Day 2026-12-24. |
| [Dora and Search](https://codeforces.com/problemset/problem/1793/C) | `Codeforces` | `1200` | `doraAndSearch.js` | Key algorithmic application from Day 2026-12-24. |
| [Introduction to the Niche Internet](https://codeforces.com/problemset/problem/2284/B) | `Codeforces` | `1100` | `introductionToTheNicheInternet.js` | Key algorithmic application from Day 2026-12-25. |
| [Backrooms Hill](https://codeforces.com/problemset/problem/2267/D) | `Codeforces` | `1400` | `backroomsHill2.js` | Key algorithmic application from Day 2026-12-25. |
| [Falling Concrete](https://codeforces.com/problemset/problem/2266/D) | `Codeforces` | `1400` | `fallingConcrete2.js` | Key algorithmic application from Day 2026-12-25. |
| [MEXOR](https://codeforces.com/problemset/problem/2245/C) | `Codeforces` | `1400` | `mexor2.js` | Key algorithmic application from Day 2026-12-25. |
| [Stepan and Permutation](https://codeforces.com/problemset/problem/2244/C) | `Codeforces` | `1100` | `stepanAndPermutation.js` | Key algorithmic application from Day 2026-12-25. |
| [Good times Good times](https://codeforces.com/problemset/problem/2241/B) | `Codeforces` | `1100` | `goodTimesGoodTimes.js` | Key algorithmic application from Day 2026-12-25. |
| [Another Sorting Problem](https://codeforces.com/problemset/problem/2231/B) | `Codeforces` | `1100` | `anotherSortingProblem.js` | Key algorithmic application from Day 2026-12-25. |
| [Mickey Mouse Constructive](https://codeforces.com/problemset/problem/2211/B) | `Codeforces` | `1100` | `mickeyMouseConstructive.js` | Key algorithmic application from Day 2026-12-25. |
| [Interval Mod](https://codeforces.com/problemset/problem/2215/A) | `Codeforces` | `1700` | `intervalMod.js` | Key algorithmic application from Day 2026-12-26. |
| [Recollect Numbers](https://codeforces.com/problemset/problem/2201/B) | `Codeforces` | `1700` | `recollectNumbers.js` | Key algorithmic application from Day 2026-12-26. |
| [Xmas or Hysteria](https://codeforces.com/problemset/problem/2178/D) | `Codeforces` | `1700` | `xmasOrHysteria.js` | Key algorithmic application from Day 2026-12-26. |
| [Siga ta Kymata](https://codeforces.com/problemset/problem/2163/B) | `Codeforces` | `1700` | `sigaTaKymata.js` | Key algorithmic application from Day 2026-12-26. |
| [Abraham's Great Escape](https://codeforces.com/problemset/problem/2155/B) | `Codeforces` | `1100` | `abrahamSGreatEscape.js` | Key algorithmic application from Day 2026-12-26. |
| [Pathless](https://codeforces.com/problemset/problem/2130/B) | `Codeforces` | `1100` | `pathless.js` | Key algorithmic application from Day 2026-12-26. |
| [Deque Process](https://codeforces.com/problemset/problem/2128/B) | `Codeforces` | `1100` | `dequeProcess.js` | Key algorithmic application from Day 2026-12-26. |
| [Minimize Fixed Points](https://codeforces.com/problemset/problem/2123/F) | `Codeforces` | `1700` | `minimizeFixedPoints.js` | Key algorithmic application from Day 2026-12-27. |
| [Manhattan Pairs](https://codeforces.com/problemset/problem/2122/C) | `Codeforces` | `1700` | `manhattanPairs.js` | Key algorithmic application from Day 2026-12-27. |
| [Smilo and Minecraft](https://codeforces.com/problemset/problem/2113/C) | `Codeforces` | `1700` | `smiloAndMinecraft.js` | Key algorithmic application from Day 2026-12-27. |
| [Reachability and Tree](https://codeforces.com/problemset/problem/2112/D) | `Codeforces` | `1700` | `reachabilityAndTree.js` | Key algorithmic application from Day 2026-12-27. |
| [Racing](https://codeforces.com/problemset/problem/2110/C) | `Codeforces` | `1400` | `racing2.js` | Key algorithmic application from Day 2026-12-27. |
| [Card Game](https://codeforces.com/problemset/problem/2104/C) | `Codeforces` | `1100` | `cardGame2.js` | Key algorithmic application from Day 2026-12-27. |
| [Goodbye, Banker Life](https://codeforces.com/problemset/problem/2072/F) | `Codeforces` | `1700` | `goodbyeBankerLife.js` | Key algorithmic application from Day 2026-12-27. |
| [Perfecto](https://codeforces.com/problemset/problem/2071/B) | `Codeforces` | `1100` | `perfecto.js` | Key algorithmic application from Day 2026-12-27. |
| [Subsequence Update](https://codeforces.com/problemset/problem/2063/B) | `Codeforces` | `1100` | `subsequenceUpdate.js` | Key algorithmic application from Day 2026-12-27. |
| [Harder Problem](https://codeforces.com/problemset/problem/2044/D) | `Codeforces` | `1100` | `harderProblem.js` | Key algorithmic application from Day 2026-12-27. |
| [Value Counters](https://codeforces.com/problemset/problem/2290/F) | `Codeforces` | `1600` | `valueCounters.js` | Key algorithmic application from Day 2026-12-28. |
| [Replacement](https://codeforces.com/problemset/problem/2029/B) | `Codeforces` | `1100` | `replacement2.js` | Key algorithmic application from Day 2026-12-28. |
| [Buying Lemonade](https://codeforces.com/problemset/problem/2024/B) | `Codeforces` | `1100` | `buyingLemonade.js` | Key algorithmic application from Day 2026-12-28. |
| [Make Three Regions](https://codeforces.com/problemset/problem/1997/B) | `Codeforces` | `1100` | `makeThreeRegions.js` | Key algorithmic application from Day 2026-12-28. |
| [Even Positions](https://codeforces.com/problemset/problem/1997/C) | `Codeforces` | `1100` | `evenPositions.js` | Key algorithmic application from Day 2026-12-28. |
| [Fun Game](https://codeforces.com/problemset/problem/1994/B) | `Codeforces` | `1100` | `funGame.js` | Key algorithmic application from Day 2026-12-28. |
| [Parity and Sum](https://codeforces.com/problemset/problem/1993/B) | `Codeforces` | `1100` | `parityAndSum.js` | Key algorithmic application from Day 2026-12-28. |
| [Cat, Fox and Double Maximum](https://codeforces.com/problemset/problem/1973/C) | `Codeforces` | `1700` | `catFoxAndDoubleMaximum.js` | Key algorithmic application from Day 2026-12-29. |
| [Rectangle Filling](https://codeforces.com/problemset/problem/1966/B) | `Codeforces` | `1100` | `rectangleFilling.js` | Key algorithmic application from Day 2026-12-29. |
| [A BIT of a Construction](https://codeforces.com/problemset/problem/1957/B) | `Codeforces` | `1100` | `aBitOfAConstruction.js` | Key algorithmic application from Day 2026-12-29. |
| [Equal XOR](https://codeforces.com/problemset/problem/1944/B) | `Codeforces` | `1100` | `equalXor.js` | Key algorithmic application from Day 2026-12-29. |
| [Bessie and MEX](https://codeforces.com/problemset/problem/1942/B) | `Codeforces` | `1100` | `bessieAndMex.js` | Key algorithmic application from Day 2026-12-29. |
| [Mathematical Problem](https://codeforces.com/problemset/problem/1916/D) | `Codeforces` | `1700` | `mathematicalProblem2.js` | Key algorithmic application from Day 2026-12-29. |
| [Big Jumps](https://codeforces.com/problemset/problem/2295/D) | `Codeforces` | `1100` | `bigJumps.js` | Key algorithmic application from Day 2026-12-30. |
| [Doremy's Connecting Plan](https://codeforces.com/problemset/problem/1889/B) | `Codeforces` | `1700` | `doremySConnectingPlan.js` | Key algorithmic application from Day 2026-12-30. |
| [Candy Party (Easy Version)](https://codeforces.com/problemset/problem/1868/B1) | `Codeforces` | `1700` | `candyPartyEasyVersion.js` | Key algorithmic application from Day 2026-12-30. |
| [Swap and Reverse](https://codeforces.com/problemset/problem/1864/B) | `Codeforces` | `1100` | `swapAndReverse.js` | Key algorithmic application from Day 2026-12-30. |
| [Minimize Permutation Subarrays](https://codeforces.com/problemset/problem/1838/B) | `Codeforces` | `1100` | `minimizePermutationSubarrays.js` | Key algorithmic application from Day 2026-12-31. |
| [Fedya and Array](https://codeforces.com/problemset/problem/1793/B) | `Codeforces` | `1100` | `fedyaAndArray.js` | Key algorithmic application from Day 2026-12-31. |
| [Sum of Two Numbers](https://codeforces.com/problemset/problem/1788/B) | `Codeforces` | `1100` | `sumOfTwoNumbers.js` | Key algorithmic application from Day 2026-12-31. |
| [Matrix of Differences](https://codeforces.com/problemset/problem/1783/B) | `Codeforces` | `1100` | `matrixOfDifferences.js` | Key algorithmic application from Day 2026-12-31. |
| [Train Splitting](https://codeforces.com/problemset/problem/1776/F) | `Codeforces` | `1700` | `trainSplitting.js` | Key algorithmic application from Day 2026-12-31. |
| [Watch the Videos](https://codeforces.com/problemset/problem/1765/D) | `Codeforces` | `1700` | `watchTheVideos.js` | Key algorithmic application from Day 2026-12-31. |
| [Make Array Good](https://codeforces.com/problemset/problem/1762/B) | `Codeforces` | `1100` | `makeArrayGood.js` | Key algorithmic application from Day 2026-12-31. |

---

## 7. Common Pitfalls & Anti-Patterns
- **Ignoring Constraints on $N$:** Ensure the construction holds for small $N$ ($N=1, 2$) where boundary effects can collapse the general pattern.
