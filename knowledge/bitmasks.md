# Bitwise Operations & Bitmasks — Algorithmic Patterns & Knowledge Base

## 1. Core Principles & Mental Model
Computers represent integers as binary bit strings. Bitwise operations (`&`, `|`, `^`, `~`, `<<`, `>>`) execute in a single CPU cycle. In competitive programming, bit manipulation is used for:
1. Compact representation of sets of elements (Bitmask where the $i$-th bit represents presence of element $i$).
2. XOR conservation invariants ($x \oplus x = 0$, $x \oplus 0 = x$).
3. Fast state compression in Dynamic Programming ($N \le 20 \implies 2^N \le 10^6$).

---

## 2. Recognition Signals ("When you see X, think Y")
- **"Find element that appears once while all others appear twice":** $\implies$ XOR accumulator ($A \oplus A = 0$).
- **"Check if a number is a power of two":** $\implies (n > 0) \land ((n \ \& \ (n - 1)) == 0)$.
- **"Find missing number in range $[0, n]$":** $\implies$ XOR all indices with all values.
- **Constraints: $N \le 20$ elements with subset selection":** $\implies$ Bitmask iteration from $0$ to $(1 \ll N) - 1$.
- **"Bitwise operations on independent bit positions":** $\implies$ Solve problem bit-by-bit from bit 0 to bit 30 independently.

---

## 3. Key Mathematical Theorems & Bit Identities
1. **XOR Cancellation & Commutativity:**
   $$x \oplus y = y \oplus x, \quad x \oplus (y \oplus z) = (x \oplus y) \oplus z$$
   $$x \oplus x = 0, \quad x \oplus 0 = x$$
2. **Lowest Set Bit Isolation:**
   $$\text{LSB}(x) = x \ \& \ (-x)$$
3. **Clearing Lowest Set Bit:**
   $$x \ \& \ (x - 1) \quad \text{(removes lowest 1-bit)}$$
4. **Iterating All Submasks of Mask $M$:**
   ```javascript
   for (let sub = m; sub > 0; sub = (sub - 1) & m) {
     // processes every submask in O(3^N) total across all masks
   }
   ```

---

## 4. Node.js / JavaScript Implementation Patterns & Traps

### Pattern 1: Bitmask Subset Operations
```javascript
// Test if i-th bit is set
const isSet = (mask, i) => (mask & (1 << i)) !== 0;

// Set i-th bit
const setBit = (mask, i) => mask | (1 << i);

// Clear i-th bit
const clearBit = (mask, i) => mask & ~(1 << i);

// Toggle i-th bit
const toggleBit = (mask, i) => mask ^ (1 << i);

// Count set bits (popcount)
function popcount(n) {
  let count = 0;
  while (n > 0) {
    n &= (n - 1);
    count++;
  }
  return count;
}
```

### Pattern 2: Missing Number via XOR Invariant
```javascript
// Example: LeetCode 268 (Missing Number)
function missingNumber(nums) {
  let xor = nums.length;
  for (let i = 0; i < nums.length; i++) {
    xor ^= i ^ nums[i];
  }
  return xor;
}
```

### Critical Traps:
- **32-Bit Bitwise Truncation:** In JavaScript, bitwise operators (`&`, `|`, `^`, `<<`, `>>`) coerce numbers into **32-bit signed integers** ($[-2^{31}, 2^{31}-1]$).
  - `(1 << 31)` becomes `-2147483648`.
  - `(1 << 32)` becomes `1` (wraps around mod 32!).
  - If you need bit manipulation on 64-bit numbers ($> 2^{31}-1$), **you MUST use `BigInt`** (`1n << 40n`).
- **Operator Precedence:** Bitwise operators have **lower precedence** than comparison and arithmetic operators!
  - `if (mask & 1 === 0)` evaluates as `mask & (1 === 0)` $\implies$ `mask & false` $\implies 0$!
  - **Always wrap in parentheses:** `if ((mask & 1) === 0)`.

---

## 5. Sub-Patterns & Archetypes
1. **Bitwise Independence:** Analyzing each bit column (0 through 30) independently.
2. **Subset Iteration:** Outer loop from `0` to `(1 << N) - 1`.
3. **XOR Prefix Sums:** $\text{XOR}(L, R) = \text{pref}[R] \oplus \text{pref}[L - 1]$.

---

## 6. Solved Problems Catalog & Takeaways

| Problem | Platform | Rating | Solution File | Core Insight / Takeaway |
|---|---|---|---|---|
| [Missing Number](https://leetcode.com/problems/missing-number/) | `LeetCode` | `Easy` | `missingNumber.js` | XOR invariant cancels all duplicate values, leaving only the missing integer. $O(N)$ time, $O(1)$ space. |
| [Bit++](https://codeforces.com/problemset/problem/282/A) | `Codeforces` | `800` | `bitPlusPlus.js` | Increment / decrement simulation depending on `+` character presence. |

---
| [Almost Ternary Matrix](https://codeforces.com/problemset/problem/1699/B) | `Codeforces` | `900` | `almostTernaryMatrix.js` | Key algorithmic application from Day 2026-09-29. |
| [Sum in Binary Tree](https://codeforces.com/problemset/problem/1843/C) | `Codeforces` | `800` | `sumInBinaryTree.js` | Key algorithmic application from Day 2026-10-01. |
| [ABC String](https://codeforces.com/problemset/problem/1494/A) | `Codeforces` | `900` | `aBCString.js` | Key algorithmic application from Day 2026-10-03. |
| [Mocha and Math](https://codeforces.com/problemset/problem/1559/A) | `Codeforces` | `900` | `mochaAndMath.js` | Key algorithmic application from Day 2026-10-03. |
| [XOR Sequences](https://codeforces.com/problemset/problem/1979/B) | `Codeforces` | `1000` | `xORSequences.js` | Key algorithmic application from Day 2026-10-07. |
| [Raising Bacteria](https://codeforces.com/problemset/problem/579/A) | `Codeforces` | `1000` | `raisingBacteria.js` | Key algorithmic application from Day 2026-10-09. |
| [Renako Amaori and XOR Game (easy version)](https://codeforces.com/problemset/problem/2171/C1) | `Codeforces` | `1100` | `renakoAmaoriAndXORGameEasyVersion.js` | Key algorithmic application from Day 2026-10-12. |
| [Tavas and SaDDas](https://codeforces.com/problemset/problem/535/B) | `Codeforces` | `1100` | `tavasAndSaDDas.js` | Key algorithmic application from Day 2026-10-13. |
| [MEXor Mixup](https://codeforces.com/problemset/problem/1567/B) | `Codeforces` | `1000` | `mEXorMixup.js` | Key algorithmic application from Day 2026-10-14. |
| [Special Numbers](https://codeforces.com/problemset/problem/1594/B) | `Codeforces` | `1100` | `specialNumbers.js` | Key algorithmic application from Day 2026-10-14. |
| [AND Reconstruction](https://codeforces.com/problemset/problem/1991/B) | `Codeforces` | `1100` | `aNDReconstruction.js` | Key algorithmic application from Day 2026-10-16. |
| [XOR Palindromes](https://codeforces.com/problemset/problem/1867/B) | `Codeforces` | `1100` | `xORPalindromes.js` | Key algorithmic application from Day 2026-10-19. |
| [Cake Assignment](https://codeforces.com/problemset/problem/2138/A) | `Codeforces` | `1100` | `cakeAssignment.js` | Key algorithmic application from Day 2026-10-19. |
| [Beautiful XOR](https://codeforces.com/problemset/problem/2162/C) | `Codeforces` | `1100` | `beautifulXOR.js` | Key algorithmic application from Day 2026-10-20. |
| [Binary Colouring](https://codeforces.com/problemset/problem/1977/B) | `Codeforces` | `1100` | `binaryColouring.js` | Key algorithmic application from Day 2026-10-21. |
| [Petr and a Combination Lock](https://codeforces.com/problemset/problem/1097/B) | `Codeforces` | `1200` | `petrAndACombinationLock.js` | Key algorithmic application from Day 2026-10-21. |
| [Fedor and New Game](https://codeforces.com/problemset/problem/467/B) | `Codeforces` | `1100` | `fedorAndNewGame.js` | Key algorithmic application from Day 2026-10-22. |
| [Chloe and the sequence ](https://codeforces.com/problemset/problem/743/B) | `Codeforces` | `1200` | `chloeAndTheSequence.js` | Key algorithmic application from Day 2026-10-23. |
| [Creating Keys for StORages Has Become My Main Skill](https://codeforces.com/problemset/problem/2072/C) | `Codeforces` | `1200` | `creatingKeysForStORagesHasBecomeMyMainSkill.js` | Key algorithmic application from Day 2026-10-23. |
| [A Good Problem](https://codeforces.com/problemset/problem/2119/C) | `Codeforces` | `1300` | `aGoodProblem.js` | Key algorithmic application from Day 2026-10-23. |
| [Count Magical Substring Pairs I](https://leetcode.com/problems/count-magical-substring-pairs-i/) | `LeetCode` | `Medium` | `countMagicalSubstringPairs.js` | Adjacent substring boundary decomposition: precompute distinct character counts via 26-bit bitmasks, matching left and right distinct frequencies across split points. |
| [Count Magical Substring Pairs II](https://leetcode.com/problems/count-magical-substring-pairs-ii/) | `LeetCode` | `Hard` | `countMagicalSubstringPairsII.js` | Full linear-scale O(26N) adjacent distinct counting: maintain sorted last/first occurrence arrays of size <= 26 via insertion sort to compute interval lengths in O(1) per distinct level. |
| [Divisor Chain](https://codeforces.com/problemset/problem/1864/C) | `Codeforces` | `1300` | `divisorChain.js` | Key algorithmic application from Day 2026-10-24. |
| [Bit Flipping](https://codeforces.com/problemset/problem/1659/B) | `Codeforces` | `1300` | `bitFlipping.js` | Key algorithmic application from Day 2026-10-25. |
| [Slice to Survive](https://codeforces.com/problemset/problem/2109/B) | `Codeforces` | `1200` | `sliceToSurvive.js` | Key algorithmic application from Day 2026-10-26. |
| [Sets and Union](https://codeforces.com/problemset/problem/1882/B) | `Codeforces` | `1300` | `setsAndUnion.js` | Key algorithmic application from Day 2026-10-27. |
| [XOR Convenience (Easy Version)](https://codeforces.com/problemset/problem/2189/C1) | `Codeforces` | `1300` | `xORConvenienceEasyVersion.js` | Key algorithmic application from Day 2026-10-30. |
| [Box Fitting](https://codeforces.com/problemset/problem/1498/B) | `Codeforces` | `1300` | `boxFitting.js` | Key algorithmic application from Day 2026-10-30. |
| [SUMdamental Decomposition](https://codeforces.com/problemset/problem/2108/B) | `Codeforces` | `1300` | `sUMdamentalDecomposition.js` | Key algorithmic application from Day 2026-11-01. |
| [And It's Non-Zero](https://codeforces.com/problemset/problem/1615/B) | `Codeforces` | `1300` | `andItSNonZero.js` | Key algorithmic application from Day 2026-11-01. |
| [Secret message](https://codeforces.com/problemset/problem/2194/C) | `Codeforces` | `1300` | `secretMessage.js` | Key algorithmic application from Day 2026-11-02. |
| [Blackslex and Penguin Civilization](https://codeforces.com/problemset/problem/2179/D) | `Codeforces` | `1300` | `blackslexAndPenguinCivilization.js` | Key algorithmic application from Day 2026-11-02. |
| [Ciel and Receipt](https://www.codechef.com/problems/CIELRCPT) | `CodeChef` | `936` | `cielAndReceipt.js` | Key algorithmic application from Day 2026-11-02. |
| [Jellyfish and Green Apple](https://codeforces.com/problemset/problem/1875/C) | `Codeforces` | `1400` | `jellyfishAndGreenApple.js` | Key algorithmic application from Day 2026-11-03. |
| [Maximize XOR, Minimize Operations](https://codeforces.com/problemset/problem/2260/C) | `Codeforces` | `1300` | `maximizeXORMinimizeOperations.js` | Key algorithmic application from Day 2026-11-04. |
| [Vlad and Division](https://codeforces.com/problemset/problem/1926/D) | `Codeforces` | `1300` | `vladAndDivision.js` | Key algorithmic application from Day 2026-11-05. |
| [Maximal AND](https://codeforces.com/problemset/problem/1669/H) | `Codeforces` | `1300` | `maximalAND.js` | Key algorithmic application from Day 2026-11-05. |
| [Array Elimination](https://codeforces.com/problemset/problem/1601/A) | `Codeforces` | `1300` | `arrayElimination.js` | Key algorithmic application from Day 2026-11-05. |
| [Adding Powers](https://codeforces.com/problemset/problem/1312/C) | `Codeforces` | `1400` | `addingPowers.js` | Key algorithmic application from Day 2026-11-06. |
| [Bewitching Stargazer](https://codeforces.com/problemset/problem/2053/C) | `Codeforces` | `1500` | `bewitchingStargazer.js` | Key algorithmic application from Day 2026-11-06. |
| [Chessboard](https://codeforces.com/problemset/problem/961/C) | `Codeforces` | `1400` | `chessboard.js` | Key algorithmic application from Day 2026-11-07. |
| [XOR-distance](https://codeforces.com/problemset/problem/1918/C) | `Codeforces` | `1400` | `xORDistance.js` | Key algorithmic application from Day 2026-11-07. |
| [Bitwise Balancing](https://codeforces.com/problemset/problem/2020/C) | `Codeforces` | `1400` | `bitwiseBalancing.js` | Key algorithmic application from Day 2026-11-08. |
| [Preparing Olympiad](https://codeforces.com/problemset/problem/550/B) | `Codeforces` | `1400` | `preparingOlympiad.js` | Key algorithmic application from Day 2026-11-08. |
| [Alya and Permutation](https://codeforces.com/problemset/problem/2035/C) | `Codeforces` | `1400` | `alyaAndPermutation.js` | Key algorithmic application from Day 2026-11-09. |
| [Even-Odd XOR](https://codeforces.com/problemset/problem/1722/G) | `Codeforces` | `1500` | `evenOddXOR.js` | Key algorithmic application from Day 2026-11-09. |
| [Vlad and an Odd Ordering](https://codeforces.com/problemset/problem/1926/E) | `Codeforces` | `1500` | `vladAndAnOddOrdering.js` | Key algorithmic application from Day 2026-11-10. |
| [Robot Factory](https://codeforces.com/problemset/problem/1600/J) | `Codeforces` | `1400` | `robotFactory.js` | Key algorithmic application from Day 2026-11-11. |
| [Johnny and Another Rating Drop](https://codeforces.com/problemset/problem/1362/C) | `Codeforces` | `1400` | `johnnyAndAnotherRatingDrop.js` | Key algorithmic application from Day 2026-11-11. |
| [Powers Of Two](https://codeforces.com/problemset/problem/1095/C) | `Codeforces` | `1400` | `powersOfTwo.js` | Key algorithmic application from Day 2026-11-11. |
| [Factorials and Powers of Two](https://codeforces.com/problemset/problem/1646/C) | `Codeforces` | `1500` | `factorialsAndPowersOfTwo.js` | Key algorithmic application from Day 2026-11-11. |
| [a-Good String](https://codeforces.com/problemset/problem/1385/D) | `Codeforces` | `1500` | `aGoodString.js` | Key algorithmic application from Day 2026-11-11. |
| [Vlad and a Pair of Numbers](https://codeforces.com/problemset/problem/1790/E) | `Codeforces` | `1400` | `vladAndAPairOfNumbers.js` | Key algorithmic application from Day 2026-11-12. |
| [Iva & Pav](https://codeforces.com/problemset/problem/1878/E) | `Codeforces` | `1400` | `ivaPav.js` | Key algorithmic application from Day 2026-11-12. |
| [Vampiric Powers, anyone?](https://codeforces.com/problemset/problem/1847/C) | `Codeforces` | `1400` | `vampiricPowersAnyone.js` | Key algorithmic application from Day 2026-11-12. |
| [The Child and Set](https://codeforces.com/problemset/problem/437/B) | `Codeforces` | `1500` | `theChildAndSet.js` | Key algorithmic application from Day 2026-11-13. |
| [Ordered Permutations](https://codeforces.com/problemset/problem/2040/C) | `Codeforces` | `1600` | `orderedPermutations.js` | Key algorithmic application from Day 2026-11-13. |
| [Qualification Rounds](https://codeforces.com/problemset/problem/868/C) | `Codeforces` | `1500` | `qualificationRounds.js` | Key algorithmic application from Day 2026-11-14. |
| [And Matching](https://codeforces.com/problemset/problem/1630/A) | `Codeforces` | `1500` | `andMatching.js` | Key algorithmic application from Day 2026-11-15. |
| [Divan and bitwise operations](https://codeforces.com/problemset/problem/1614/C) | `Codeforces` | `1500` | `divanAndBitwiseOperations.js` | Key algorithmic application from Day 2026-11-17. |
| [The Brand New Function](https://codeforces.com/problemset/problem/243/A) | `Codeforces` | `1600` | `theBrandNewFunction.js` | Key algorithmic application from Day 2026-11-17. |
| [Vanya and Label](https://codeforces.com/problemset/problem/677/C) | `Codeforces` | `1500` | `vanyaAndLabel.js` | Key algorithmic application from Day 2026-11-18. |
| [Good Key, Bad Key](https://codeforces.com/problemset/problem/1703/G) | `Codeforces` | `1600` | `goodKeyBadKey.js` | Key algorithmic application from Day 2026-11-18. |
| [Carrying Conundrum](https://codeforces.com/problemset/problem/1567/C) | `Codeforces` | `1600` | `carryingConundrum.js` | Key algorithmic application from Day 2026-11-22. |
| [Serval and The Formula](https://codeforces.com/problemset/problem/2085/C) | `Codeforces` | `1600` | `servalAndTheFormula.js` | Key algorithmic application from Day 2026-11-22. |
| [Strange Test](https://codeforces.com/problemset/problem/1632/C) | `Codeforces` | `1600` | `strangeTest.js` | Key algorithmic application from Day 2026-11-23. |
| [Short Program](https://codeforces.com/problemset/problem/878/A) | `Codeforces` | `1600` | `shortProgram.js` | Key algorithmic application from Day 2026-11-23. |
| [388535 (Easy Version)](https://codeforces.com/problemset/problem/1658/D1) | `Codeforces` | `1600` | `p388535EasyVersion.js` | Key algorithmic application from Day 2026-11-23. |
| [Boboniu and Bit Operations](https://codeforces.com/problemset/problem/1395/C) | `Codeforces` | `1600` | `boboniuAndBitOperations.js` | Key algorithmic application from Day 2026-11-26. |
| [Sagheer, the Hausmeister](https://codeforces.com/problemset/problem/812/B) | `Codeforces` | `1600` | `sagheerTheHausmeister.js` | Key algorithmic application from Day 2026-11-26. |
| [Interesting Sequence](https://codeforces.com/problemset/problem/1775/C) | `Codeforces` | `1600` | `interestingSequence.js` | Key algorithmic application from Day 2026-11-27. |
| [Party Lemonade](https://codeforces.com/problemset/problem/913/C) | `Codeforces` | `1600` | `partyLemonade.js` | Key algorithmic application from Day 2026-11-27. |
| [Flexible String](https://codeforces.com/problemset/problem/1778/C) | `Codeforces` | `1600` | `flexibleString.js` | Key algorithmic application from Day 2026-11-28. |
| [p-binary](https://codeforces.com/problemset/problem/1225/C) | `Codeforces` | `1600` | `pBinary.js` | Key algorithmic application from Day 2026-11-28. |
| [Dima and a Bad XOR](https://codeforces.com/problemset/problem/1151/B) | `Codeforces` | `1600` | `dimaAndABadXOR.js` | Key algorithmic application from Day 2026-11-28. |
| [The Very Beautiful Blanket](https://codeforces.com/problemset/problem/1801/A) | `Codeforces` | `1600` | `theVeryBeautifulBlanket.js` | Key algorithmic application from Day 2026-11-28. |
| [Kevin and Numbers](https://codeforces.com/problemset/problem/2061/D) | `Codeforces` | `1600` | `kevinAndNumbers.js` | Key algorithmic application from Day 2026-11-29. |
| [Data Structures Fan](https://codeforces.com/problemset/problem/1872/E) | `Codeforces` | `1500` | `dataStructuresFan.js` | Key algorithmic application from Day 2026-12-02. |
| [AGAGA XOOORRR](https://codeforces.com/problemset/problem/1516/B) | `Codeforces` | `1500` | `aGAGAXOOORRR.js` | Key algorithmic application from Day 2026-12-02. |
| [PFAST Inc.](https://codeforces.com/problemset/problem/114/B) | `Codeforces` | `1500` | `pFASTInc.js` | Key algorithmic application from Day 2026-12-03. |
| [Undoubtedly Lucky Numbers](https://codeforces.com/problemset/problem/244/B) | `Codeforces` | `1600` | `undoubtedlyLuckyNumbers.js` | Key algorithmic application from Day 2026-12-03. |
| [AND Sequences](https://codeforces.com/problemset/problem/1513/B) | `Codeforces` | `1400` | `aNDSequences.js` | Key algorithmic application from Day 2026-12-05. |
| [Gardener and the Array](https://codeforces.com/problemset/problem/1775/B) | `Codeforces` | `1300` | `gardenerAndTheArray.js` | Key algorithmic application from Day 2026-12-06. |
| [Find The Array](https://codeforces.com/problemset/problem/1463/B) | `Codeforces` | `1400` | `findTheArray.js` | Key algorithmic application from Day 2026-12-06. |
| [Skibidi Table](https://codeforces.com/problemset/problem/2093/D) | `Codeforces` | `1400` | `skibidiTable.js` | Key algorithmic application from Day 2026-12-06. |
| [Getting Zero](https://codeforces.com/problemset/problem/1661/B) | `Codeforces` | `1300` | `gettingZero.js` | Key algorithmic application from Day 2026-12-07. |
| [Cat, Fox and the Lonely Array](https://codeforces.com/problemset/problem/1973/B) | `Codeforces` | `1300` | `catFoxAndTheLonelyArray.js` | Key algorithmic application from Day 2026-12-07. |
| [New Year's Eve](https://codeforces.com/problemset/problem/912/B) | `Codeforces` | `1300` | `newYearSEve.js` | Key algorithmic application from Day 2026-12-07. |
| [Big XOR](https://codeforces.com/problemset/problem/2283/C) | `Codeforces` | `1300` | `bigXOR.js` | Key algorithmic application from Day 2026-12-08. |
| [XOR Problem](https://codeforces.com/problemset/problem/2271/C) | `Codeforces` | `1400` | `xORProblem.js` | Key algorithmic application from Day 2026-12-08. |
| [Ehab the Xorcist](https://codeforces.com/problemset/problem/1325/D) | `Codeforces` | `1700` | `ehabTheXorcist.js` | Key algorithmic application from Day 2026-12-10. |
| [Little Girl and Maximum XOR](https://codeforces.com/problemset/problem/276/D) | `Codeforces` | `1700` | `littleGirlAndMaximumXOR.js` | Key algorithmic application from Day 2026-12-10. |
| [Baby Ehab Partitions Again](https://codeforces.com/problemset/problem/1516/C) | `Codeforces` | `1700` | `babyEhabPartitionsAgain.js` | Key algorithmic application from Day 2026-12-10. |
| [AND, OR and square sum](https://codeforces.com/problemset/problem/1368/D) | `Codeforces` | `1700` | `aNDORAndSquareSum.js` | Key algorithmic application from Day 2026-12-10. |
| [Cobb](https://codeforces.com/problemset/problem/1554/B) | `Codeforces` | `1700` | `cobb.js` | Key algorithmic application from Day 2026-12-11. |
| [Bits](https://codeforces.com/problemset/problem/484/A) | `Codeforces` | `1700` | `bits.js` | Key algorithmic application from Day 2026-12-11. |
| [Spy-string](https://codeforces.com/problemset/problem/1360/F) | `Codeforces` | `1700` | `spyString.js` | Key algorithmic application from Day 2026-12-11. |
| [Even Subarrays](https://codeforces.com/problemset/problem/1731/C) | `Codeforces` | `1700` | `evenSubarrays.js` | Key algorithmic application from Day 2026-12-11. |
| [Don't Blame Me](https://codeforces.com/problemset/problem/1829/H) | `Codeforces` | `1700` | `donTBlameMe.js` | Key algorithmic application from Day 2026-12-12. |
| [Sum of XOR Functions](https://codeforces.com/problemset/problem/1879/D) | `Codeforces` | `1700` | `sumOfXORFunctions.js` | Key algorithmic application from Day 2026-12-12. |
| [0, 1, 2, Tree!](https://codeforces.com/problemset/problem/1950/F) | `Codeforces` | `1700` | `p012Tree.js` | Key algorithmic application from Day 2026-12-12. |
| [SlavicG's Favorite Problem](https://codeforces.com/problemset/problem/1760/G) | `Codeforces` | `1700` | `slavicGSFavoriteProblem.js` | Key algorithmic application from Day 2026-12-12. |
| [Moamen and XOR](https://codeforces.com/problemset/problem/1557/C) | `Codeforces` | `1700` | `moamenAndXOR.js` | Key algorithmic application from Day 2026-12-12. |
| [Bicolorings](https://codeforces.com/problemset/problem/1051/D) | `Codeforces` | `1700` | `bicolorings.js` | Key algorithmic application from Day 2026-12-13. |
| [Mike and Stamps](https://www.codechef.com/problems/MIKE3) | `CodeChef` | `1903` | `mikeAndStamps.js` | Key algorithmic application from Day 2026-12-13. |
| [Three Logos](https://codeforces.com/problemset/problem/581/D) | `Codeforces` | `1700` | `threeLogos.js` | Key algorithmic application from Day 2026-12-14. |
| [Look Back](https://codeforces.com/problemset/problem/1883/E) | `Codeforces` | `1700` | `lookBack.js` | Key algorithmic application from Day 2026-12-15. |
| [Orray](https://codeforces.com/problemset/problem/1742/G) | `Codeforces` | `1500` | `orray.js` | Key algorithmic application from Day 2026-12-16. |
| [Bakry and Partitioning](https://codeforces.com/problemset/problem/1592/C) | `Codeforces` | `1700` | `bakryAndPartitioning.js` | Key algorithmic application from Day 2026-12-17. |
| [The Number Of Good Substrings](https://codeforces.com/problemset/problem/1217/C) | `Codeforces` | `1700` | `theNumberOfGoodSubstrings.js` | Key algorithmic application from Day 2026-12-17. |
| [Balanced Subsets](https://codeforces.com/problemset/problem/2279/B) | `Codeforces` | `1700` | `balancedSubsets.js` | Key algorithmic application from Day 2026-12-18. |
| [0s and 1s](https://codeforces.com/problemset/problem/2278/G) | `Codeforces` | `2200` | `p0sAnd1s.js` | Key algorithmic application from Day 2026-12-18. |
| [Number Operating (Easy Version)](https://codeforces.com/problemset/problem/2277/D1) | `Codeforces` | `1700` | `numberOperatingEasyVersion.js` | Key algorithmic application from Day 2026-12-18. |
| [XOR Transformations (Easy Version)](https://codeforces.com/problemset/problem/2267/F1) | `Codeforces` | `1700` | `xORTransformationsEasyVersion.js` | Key algorithmic application from Day 2026-12-18. |
| [Turtle and an Infinite Sequence](https://codeforces.com/problemset/problem/1981/B) | `Codeforces` | `1300` | `turtleAndAnInfiniteSequence.js` | Key algorithmic application from Day 2026-12-18. |
| [The 67th XOR Problem](https://codeforces.com/problemset/problem/2218/E) | `Codeforces` | `1200` | `the67thXORProblem.js` | Key algorithmic application from Day 2026-12-19. |
| [Boneca Ambalabu](https://codeforces.com/problemset/problem/2094/E) | `Codeforces` | `1200` | `bonecaAmbalabu.js` | Key algorithmic application from Day 2026-12-19. |
| [Kevin and Binary Strings](https://codeforces.com/problemset/problem/2048/C) | `Codeforces` | `1200` | `kevinAndBinaryStrings.js` | Key algorithmic application from Day 2026-12-19. |
| [Shohag Loves XOR (Easy Version)](https://codeforces.com/problemset/problem/2039/C1) | `Codeforces` | `1200` | `shohagLovesXOREasyVersion.js` | Key algorithmic application from Day 2026-12-19. |
| [What a SauSaGe! It's All Meat](https://codeforces.com/problemset/problem/2268/B) | `Codeforces` | `1500` | `whatASausageItSAllMeat.js` | Key algorithmic application from Day 2026-12-20. |
| [XOR Sorting (Easy Version)](https://codeforces.com/problemset/problem/2247/D1) | `Codeforces` | `1500` | `xorSortingEasyVersion.js` | Key algorithmic application from Day 2026-12-20. |
| [XOR, Expression and Two Binary Numbers](https://codeforces.com/problemset/problem/2234/D) | `Codeforces` | `1500` | `xorExpressionAndTwoBinaryNumbers.js` | Key algorithmic application from Day 2026-12-20. |
| [Exceptional Segments](https://codeforces.com/problemset/problem/2225/D) | `Codeforces` | `1500` | `exceptionalSegments.js` | Key algorithmic application from Day 2026-12-20. |
| [Test Generator](https://codeforces.com/problemset/problem/2203/C) | `Codeforces` | `1500` | `testGenerator.js` | Key algorithmic application from Day 2026-12-20. |
| [Renako Amaori and XOR Game (hard version)](https://codeforces.com/problemset/problem/2171/C2) | `Codeforces` | `1400` | `renakoAmaoriAndXorGameHardVersion.js` | Key algorithmic application from Day 2026-12-21. |
| [Reverse XOR](https://codeforces.com/problemset/problem/2160/C) | `Codeforces` | `1300` | `reverseXor.js` | Key algorithmic application from Day 2026-12-21. |
| [Max Sum OR (Easy Version)](https://codeforces.com/problemset/problem/2146/D1) | `Codeforces` | `1500` | `maxSumOrEasyVersion.js` | Key algorithmic application from Day 2026-12-21. |
| [Make It Beautiful](https://codeforces.com/problemset/problem/2118/C) | `Codeforces` | `1300` | `makeItBeautiful.js` | Key algorithmic application from Day 2026-12-22. |
| [Trip to the Olympiad](https://codeforces.com/problemset/problem/2057/C) | `Codeforces` | `1500` | `tripToTheOlympiad.js` | Key algorithmic application from Day 2026-12-22. |
| [Increasing Sequence with Fixed OR](https://codeforces.com/problemset/problem/1988/C) | `Codeforces` | `1300` | `increasingSequenceWithFixedOr.js` | Key algorithmic application from Day 2026-12-23. |
| [Game with Multiset](https://codeforces.com/problemset/problem/1913/C) | `Codeforces` | `1300` | `gameWithMultiset.js` | Key algorithmic application from Day 2026-12-24. |
| [Make Almost Equal With Mod](https://codeforces.com/problemset/problem/1909/B) | `Codeforces` | `1200` | `makeAlmostEqualWithMod.js` | Key algorithmic application from Day 2026-12-24. |
| [StORage room](https://codeforces.com/problemset/problem/1903/B) | `Codeforces` | `1200` | `storageRoom.js` | Key algorithmic application from Day 2026-12-24. |
| [Friendly Arrays](https://codeforces.com/problemset/problem/1870/B) | `Codeforces` | `1200` | `friendlyArrays.js` | Key algorithmic application from Day 2026-12-24. |
| [What's the Capital of France?](https://codeforces.com/problemset/problem/2261/B) | `Codeforces` | `1100` | `whatSTheCapitalOfFrance.js` | Key algorithmic application from Day 2026-12-25. |
| [MEXOR](https://codeforces.com/problemset/problem/2245/C) | `Codeforces` | `1400` | `mexor2.js` | Key algorithmic application from Day 2026-12-25. |
| [Count Good Numbers](https://codeforces.com/problemset/problem/2125/C) | `Codeforces` | `1100` | `countGoodNumbers2.js` | Key algorithmic application from Day 2026-12-27. |
| [XOR and Triangle](https://codeforces.com/problemset/problem/2074/C) | `Codeforces` | `1100` | `xorAndTriangle.js` | Key algorithmic application from Day 2026-12-27. |
| [Goodbye, Banker Life](https://codeforces.com/problemset/problem/2072/F) | `Codeforces` | `1700` | `goodbyeBankerLife.js` | Key algorithmic application from Day 2026-12-27. |
| [Blush](https://codeforces.com/problemset/problem/2292/E) | `Codeforces` | `1600` | `blush.js` | Key algorithmic application from Day 2026-12-28. |
| [Firefly's Queries](https://codeforces.com/problemset/problem/2009/F) | `Codeforces` | `1700` | `fireflySQueries.js` | Key algorithmic application from Day 2026-12-28. |
| [Fun Game](https://codeforces.com/problemset/problem/1994/B) | `Codeforces` | `1100` | `funGame.js` | Key algorithmic application from Day 2026-12-28. |
| [Drama](https://codeforces.com/problemset/problem/2294/D) | `Codeforces` | `1700` | `drama.js` | Key algorithmic application from Day 2026-12-29. |
| [A BIT of a Construction](https://codeforces.com/problemset/problem/1957/B) | `Codeforces` | `1100` | `aBitOfAConstruction.js` | Key algorithmic application from Day 2026-12-29. |
| [Equal XOR](https://codeforces.com/problemset/problem/1944/B) | `Codeforces` | `1100` | `equalXor.js` | Key algorithmic application from Day 2026-12-29. |
| [Maximum And Queries (easy version)](https://codeforces.com/problemset/problem/1903/D1) | `Codeforces` | `1700` | `maximumAndQueriesEasyVersion.js` | Key algorithmic application from Day 2026-12-29. |
| [Separate Lily Pads](https://codeforces.com/problemset/problem/2305/D) | `Codeforces` | `1300` | `separateLilyPads.js` | Key algorithmic application from Day 2026-12-30. |
| [MEX and XOR](https://codeforces.com/problemset/problem/2297/C) | `Codeforces` | `1200` | `mexAndXor.js` | Key algorithmic application from Day 2026-12-30. |
| [Big Jumps](https://codeforces.com/problemset/problem/2295/D) | `Codeforces` | `1100` | `bigJumps.js` | Key algorithmic application from Day 2026-12-30. |
| [Candy Party (Easy Version)](https://codeforces.com/problemset/problem/1868/B1) | `Codeforces` | `1700` | `candyPartyEasyVersion.js` | Key algorithmic application from Day 2026-12-30. |
| [Tenzing and Books](https://codeforces.com/problemset/problem/1842/B) | `Codeforces` | `1100` | `tenzingAndBooks.js` | Key algorithmic application from Day 2026-12-31. |
| [Binary Cafe](https://codeforces.com/problemset/problem/1840/B) | `Codeforces` | `1100` | `binaryCafe.js` | Key algorithmic application from Day 2026-12-31. |
| [Subsequence Addition (Hard Version)](https://codeforces.com/problemset/problem/1807/G2) | `Codeforces` | `1100` | `subsequenceAdditionHardVersion.js` | Key algorithmic application from Day 2026-12-31. |
| [Fixed Prefix Permutations](https://codeforces.com/problemset/problem/1792/D) | `Codeforces` | `1700` | `fixedPrefixPermutations.js` | Key algorithmic application from Day 2026-12-31. |


## 7. Common Pitfalls & Anti-Patterns
- **Shift of 31 or Higher with Standard Numbers:** `1 << 31` yields negative numbers; `1 << 32` resets to 1.
- **Missing Parentheses:** Never write `x & 1 == 0` without parentheses `(x & 1) == 0`.
