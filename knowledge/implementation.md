# Implementation & Simulation — Algorithmic Patterns & Knowledge Base

## 1. Core Principles & Mental Model
Implementation problems require translating problem specifications directly into precise, bug-free code without requiring deep mathematical insight. The challenge lies in managing state, handling boundary and corner cases, and avoiding off-by-one errors.

### Pillars of Robust Implementation:
1. **Model the State Clearly:** Use descriptive variable names and decoupled helper functions.
2. **Direction Vectors for 2D Grids:** Represent steps using relative delta arrays (`dx`, `dy`) rather than long chains of `if/else`.
3. **Boundary Invariants:** Check array indices before accessing (`0 <= r < R && 0 <= c < C`).
4. **Coordinate Normalization:** Standardize 1-based contest inputs to 0-based indices at the boundary of your program.

---

## 2. Recognition Signals ("When you see X, think Y")
- **"Follow directions / Navigate grid (U, D, L, R)":** $\implies$ Coordinate state $(x, y)$ tracking with direction mapping.
- **"Simulate $K$ rounds of a game / process":** $\implies$ Discrete loop simulation with state updates.
- **"Reorder or rearrange array based on given rules":** $\implies$ In-place swap or auxiliary array assignment.
- **"Format / decode output string":** $\implies$ String template construction.

---

## 3. Key Mathematical Theorems & Grid Invariants
1. **Grid Movement Vectors:**
   For standard Cartesian or Matrix movements:
   ```javascript
   // 4-directional orthogonal steps (Up, Right, Down, Left)
   const DR = [-1, 0, 1, 0];
   const DC = [0, 1, 0, -1];
   ```
2. **Manhattan Distance Metric:**
   $$d((x_1, y_1), (x_2, y_2)) = |x_1 - x_2| + |y_1 - y_2|$$

---

## 4. Node.js / JavaScript Implementation Patterns & Traps

### Pattern 1: Coordinate State Navigation
```javascript
// Example: Following Directions (Codeforces 1791B)
function passesTarget(n, moves, targetX, targetY) {
  let x = 0, y = 0;
  for (let i = 0; i < n; i++) {
    const m = moves[i];
    if (m === 'U') y++;
    else if (m === 'D') y--;
    else if (m === 'R') x++;
    else if (m === 'L') x--;

    if (x === targetX && y === targetY) {
      return true;
    }
  }
  return false;
}
```

### Pattern 2: Fast Buffer Reading & Line Parsing
```javascript
const fs = require('fs');

function solve() {
  const input = fs.readFileSync(0, 'utf-8').trim().split(/\r?\n/);
  if (!input || !input[0]) return;

  let lineIdx = 0;
  const t = parseInt(input[lineIdx++], 10);
  const out = [];

  for (let tc = 0; tc < t; tc++) {
    const [n, k] = input[lineIdx++].split(' ').map(Number);
    // process test case...
  }

  console.log(out.join('\n'));
}
```

### Critical Traps:
- **String Splitting on Large Multi-Test Cases:** In input files with hundreds of thousands of numbers, `split(/\s+/)` creates millions of small strings in memory, triggering heavy V8 garbage collection pauses. For large inputs, use an index-based scanner or regex tokenizer.
- **0-Index vs 1-Index Off-by-One:** Contest problems frequently use 1-based indexing for vertices and array elements. Convert immediately upon input reading: `const u = parseInt(parts[0], 10) - 1`.

---

## 5. Sub-Patterns & Archetypes
1. **Simulation:** Mirroring real-world steps until a target or cycle is reached.
2. **Matrix Transposition & Rotations:** Swapping indices: $90^\circ$ clockwise rotation maps $(r, c) \mapsto (c, N - 1 - r)$.
3. **State Machine Parsing:** Transitioning between parser states (e.g. inside tag vs outside tag).

---

## 6. Solved Problems Catalog & Takeaways

| Problem | Platform | Rating | Solution File | Core Insight / Takeaway |
|---|---|---|---|---|
| [Following Directions](https://codeforces.com/problemset/problem/1791/B) | `Codeforces` | `800` | `followingDirections.js` | Track $(x, y)$ coordinates step-by-step; check if $(1, 1)$ is visited. |
| [Bit++](https://codeforces.com/problemset/problem/282/A) | `Codeforces` | `800` | `bitPlusPlus.js` | Check for `++` or `--` substring to modify accumulator. |
| [Next Round](https://codeforces.com/problemset/problem/158/A) | `Codeforces` | `800` | `nextRound.js` | Count participants with score $\ge score[k-1]$ and score $> 0$. |

---
| [Petya and Strings](https://codeforces.com/problemset/problem/112/A) | `undefined` | `800` | `petyaAndStrings.js` | Key algorithmic application from Day 2026-09-25. |
| [Beautiful Matrix](https://codeforces.com/problemset/problem/263/A) | `undefined` | `800` | `beautifulMatrix.js` | Key algorithmic application from Day 2026-09-25. |
| [Helpful Maths](https://codeforces.com/problemset/problem/339/A) | `undefined` | `800` | `helpfulMaths.js` | Key algorithmic application from Day 2026-09-25. |
| [Word Capitalization](https://codeforces.com/problemset/problem/281/A) | `undefined` | `800` | `wordCapitalization.js` | Key algorithmic application from Day 2026-09-25. |
| [Anton and Danik](https://codeforces.com/problemset/problem/734/A) | `undefined` | `800` | `antonAndDanik.js` | Key algorithmic application from Day 2026-09-26. |
| [Tram](https://codeforces.com/problemset/problem/116/A) | `undefined` | `800` | `tram.js` | Key algorithmic application from Day 2026-09-26. |
| [Stones on the Table](https://codeforces.com/problemset/problem/266/A) | `undefined` | `800` | `stonesOnTheTable.js` | Key algorithmic application from Day 2026-09-26. |
| [Wrong Subtraction](https://codeforces.com/problemset/problem/977/A) | `undefined` | `800` | `wrongSubtraction.js` | Key algorithmic application from Day 2026-09-26. |
| [Normal Problem](https://codeforces.com/problemset/problem/2044/B) | `undefined` | `800` | `normalProblem.js` | Key algorithmic application from Day 2026-09-26. |
| [Fox And Snake](https://codeforces.com/problemset/problem/510/A) | `undefined` | `800` | `foxAndSnake.js` | Key algorithmic application from Day 2026-09-26. |
| [Blank Space](https://codeforces.com/problemset/problem/1829/B) | `undefined` | `800` | `blankSpace.js` | Key algorithmic application from Day 2026-09-27. |
| [Maximum in Table](https://codeforces.com/problemset/problem/509/A) | `undefined` | `800` | `maximumInTable.js` | Key algorithmic application from Day 2026-09-27. |
| [Translation](https://codeforces.com/problemset/problem/41/A) | `undefined` | `800` | `translation.js` | Key algorithmic application from Day 2026-09-27. |
| [Vlad and the Best of Five](https://codeforces.com/problemset/problem/1926/A) | `undefined` | `800` | `vladAndTheBestOfFive.js` | Key algorithmic application from Day 2026-09-27. |
| [A+B?](https://codeforces.com/problemset/problem/1772/A) | `undefined` | `800` | `aPlusB.js` | Key algorithmic application from Day 2026-09-27. |
| [Vanya and Cubes](https://codeforces.com/problemset/problem/492/A) | `Codeforces` | `800` | `vanyaAndCubes.js` | Key algorithmic application from Day 2026-09-28. |
| [Sum of Round Numbers](https://codeforces.com/problemset/problem/1352/A) | `Codeforces` | `800` | `sumOfRoundNumbers.js` | Key algorithmic application from Day 2026-09-28. |
| [One and Two](https://codeforces.com/problemset/problem/1788/A) | `Codeforces` | `800` | `oneAndTwo.js` | Key algorithmic application from Day 2026-09-28. |
| [Vus the Cossack and a Contest](https://codeforces.com/problemset/problem/1186/A) | `Codeforces` | `800` | `vusTheCossackAndAContest.js` | Key algorithmic application from Day 2026-09-28. |
| [Sereja and Dima](https://codeforces.com/problemset/problem/381/A) | `Codeforces` | `800` | `serejaAndDima.js` | Key algorithmic application from Day 2026-09-28. |
| [Bear and Big Brother](https://codeforces.com/problemset/problem/791/A) | `Codeforces` | `800` | `bearAndBigBrother.js` | Key algorithmic application from Day 2026-09-28. |
| [Pascal's Triangle II](https://leetcode.com/problems/pascals-triangle-ii/) | `LeetCode` | `Easy` | `pascalSTriangleII.js` | Key algorithmic application from Day 2026-09-28. |
| [Valid Perfect Square](https://leetcode.com/problems/valid-perfect-square/) | `LeetCode` | `Easy` | `validPerfectSquare.js` | Key algorithmic application from Day 2026-09-28. |
| [Detect Capital](https://leetcode.com/problems/detect-capital/) | `LeetCode` | `Easy` | `detectCapital.js` | Key algorithmic application from Day 2026-09-28. |
| [Merge Two Sorted Lists](https://leetcode.com/problems/merge-two-sorted-lists/) | `LeetCode` | `Easy` | `mergeTwoSortedLists.js` | Key algorithmic application from Day 2026-09-28. |
| [Set Mismatch](https://leetcode.com/problems/set-mismatch/) | `LeetCode` | `Easy` | `setMismatch.js` | Key algorithmic application from Day 2026-09-28. |
| [Average Selling Price](https://leetcode.com/problems/average-selling-price/) | `LeetCode` | `Easy` | `averageSellingPrice.js` | Key algorithmic application from Day 2026-09-28. |
| [Remove Duplicates from Sorted List](https://leetcode.com/problems/remove-duplicates-from-sorted-list/) | `LeetCode` | `Easy` | `removeDuplicatesFromSortedList.js` | Key algorithmic application from Day 2026-09-28. |
| [Percentage of Users Attended a Contest](https://leetcode.com/problems/percentage-of-users-attended-a-contest/) | `LeetCode` | `Easy` | `percentageOfUsersAttendedAContest.js` | Key algorithmic application from Day 2026-09-28. |
| [Power of Four](https://leetcode.com/problems/power-of-four/) | `LeetCode` | `Easy` | `powerOfFour.js` | Key algorithmic application from Day 2026-09-28. |
| [Project Employees I](https://leetcode.com/problems/project-employees-i/) | `LeetCode` | `Easy` | `projectEmployeesI.js` | Key algorithmic application from Day 2026-09-28. |
| [Cars and Bikes](https://www.codechef.com/problems/TYRES) | `CodeChef` | `809` | `carsAndBikes.js` | Key algorithmic application from Day 2026-09-28. |
| [Buy 2 Get 1 Free](https://www.codechef.com/problems/SALE2) | `CodeChef` | `821` | `buy2Get1Free.js` | Key algorithmic application from Day 2026-09-28. |
| [Maximum Score](https://www.codechef.com/problems/MXSCWN) | `CodeChef` | `843` | `maximumScore.js` | Key algorithmic application from Day 2026-09-28. |
| [Circular Track](https://www.codechef.com/problems/LOOP) | `CodeChef` | `838` | `circularTrack.js` | Key algorithmic application from Day 2026-09-28. |
| [Id and Ship](https://www.codechef.com/problems/FLOW010) | `CodeChef` | `847` | `idAndShip.js` | Key algorithmic application from Day 2026-09-28. |
| [Equal Integers](https://www.codechef.com/problems/INCREAR) | `CodeChef` | `852` | `equalIntegers.js` | Key algorithmic application from Day 2026-09-28. |
| [Advitiya](https://www.codechef.com/problems/ADVITIYA) | `CodeChef` | `844` | `advitiya.js` | Key algorithmic application from Day 2026-09-28. |
| [Nearest Court](https://www.codechef.com/problems/NEARESTCOURT) | `CodeChef` | `819` | `nearestCourt.js` | Key algorithmic application from Day 2026-09-28. |
| [Mileage matters](https://www.codechef.com/problems/MILEAGE) | `CodeChef` | `831` | `mileageMatters.js` | Key algorithmic application from Day 2026-09-28. |
| [Best of N Sets](https://www.codechef.com/problems/BESTOFTENNIS) | `CodeChef` | `830` | `bestOfNSets.js` | Key algorithmic application from Day 2026-09-28. |
| [Borze](https://codeforces.com/problemset/problem/32/B) | `Codeforces` | `800` | `borze.js` | Key algorithmic application from Day 2026-09-29. |
| [Devu, the Singer and Churu, the Joker](https://codeforces.com/problemset/problem/439/A) | `Codeforces` | `900` | `devuTheSingerAndChuruTheJoker.js` | Key algorithmic application from Day 2026-09-29. |
| [Check If Two String Arrays are Equivalent](https://leetcode.com/problems/check-if-two-string-arrays-are-equivalent/) | `LeetCode` | `Easy` | `checkIfTwoStringArraysAreEquivalent.js` | Key algorithmic application from Day 2026-09-29. |
| [Symmetric Tree](https://leetcode.com/problems/symmetric-tree/) | `LeetCode` | `Easy` | `symmetricTree.js` | Key algorithmic application from Day 2026-09-29. |
| [Search in a Binary Search Tree](https://leetcode.com/problems/search-in-a-binary-search-tree/) | `LeetCode` | `Easy` | `searchInABinarySearchTree.js` | Key algorithmic application from Day 2026-09-29. |
| [Excel Sheet Column Number](https://leetcode.com/problems/excel-sheet-column-number/) | `LeetCode` | `Easy` | `excelSheetColumnNumber.js` | Key algorithmic application from Day 2026-09-29. |
| [Missing Number](https://leetcode.com/problems/missing-number/) | `LeetCode` | `Easy` | `missingNumber.js` | Key algorithmic application from Day 2026-09-29. |
| [Majority Element](https://leetcode.com/problems/majority-element/) | `LeetCode` | `Easy` | `majorityElement.js` | Key algorithmic application from Day 2026-09-29. |
| [Duplicate Emails](https://leetcode.com/problems/duplicate-emails/) | `LeetCode` | `Easy` | `duplicateEmails.js` | Key algorithmic application from Day 2026-09-29. |
| [Remove Linked List Elements](https://leetcode.com/problems/remove-linked-list-elements/) | `LeetCode` | `Easy` | `removeLinkedListElements.js` | Key algorithmic application from Day 2026-09-29. |
| [Maximum Depth of Binary Tree](https://leetcode.com/problems/maximum-depth-of-binary-tree/) | `LeetCode` | `Easy` | `maximumDepthOfBinaryTree.js` | Key algorithmic application from Day 2026-09-29. |
| [Convert Sorted Array to Binary Search Tree](https://leetcode.com/problems/convert-sorted-array-to-binary-search-tree/) | `LeetCode` | `Easy` | `convertSortedArrayToBinarySearchTree.js` | Key algorithmic application from Day 2026-09-29. |
| [Valid Pair](https://www.codechef.com/problems/SOCKS1) | `CodeChef` | `851` | `validPair.js` | Key algorithmic application from Day 2026-09-29. |
| [Summer Heat](https://www.codechef.com/problems/COCONUT) | `CodeChef` | `852` | `summerHeat.js` | Key algorithmic application from Day 2026-09-29. |
| [Snape and Ladder](https://www.codechef.com/problems/SNAPE) | `CodeChef` | `828` | `snapeAndLadder.js` | Key algorithmic application from Day 2026-09-29. |
| [Body Mass Index](https://www.codechef.com/problems/BMI) | `CodeChef` | `845` | `bodyMassIndex.js` | Key algorithmic application from Day 2026-09-29. |
| [Melt Gold](https://www.codechef.com/problems/MELTGOLD) | `CodeChef` | `835` | `meltGold.js` | Key algorithmic application from Day 2026-09-29. |
| [Guess the bottom face](https://www.codechef.com/problems/BOTTOM) | `CodeChef` | `815` | `guessTheBottomFace.js` | Key algorithmic application from Day 2026-09-29. |
| [Complete the credits](https://www.codechef.com/problems/CREDITS) | `CodeChef` | `809` | `completeTheCredits.js` | Key algorithmic application from Day 2026-09-29. |
| [Chess Format](https://www.codechef.com/problems/CHSFORMT) | `CodeChef` | `844` | `chessFormat.js` | Key algorithmic application from Day 2026-09-29. |
| [Sub A Add B](https://www.codechef.com/problems/SUBAADDB) | `CodeChef` | `817` | `subAAddB.js` | Key algorithmic application from Day 2026-09-29. |
| [Which Mixture](https://www.codechef.com/problems/MIXTURE) | `CodeChef` | `841` | `whichMixture.js` | Key algorithmic application from Day 2026-09-29. |
| [Plus or Minus](https://codeforces.com/problemset/problem/1807/A) | `Codeforces` | `800` | `plusOrMinus.js` | Key algorithmic application from Day 2026-09-30. |
| [Calculating Function](https://codeforces.com/problemset/problem/486/A) | `Codeforces` | `800` | `calculatingFunction.js` | Key algorithmic application from Day 2026-09-30. |
| [Medium Number](https://codeforces.com/problemset/problem/1760/A) | `Codeforces` | `800` | `mediumNumber.js` | Key algorithmic application from Day 2026-09-30. |
| [New World, New Me, New Array](https://codeforces.com/problemset/problem/2072/A) | `Codeforces` | `800` | `newWorldNewMeNewArray.js` | Key algorithmic application from Day 2026-09-30. |
| [Favorite Sequence](https://codeforces.com/problemset/problem/1462/A) | `Codeforces` | `800` | `favoriteSequence.js` | Key algorithmic application from Day 2026-09-30. |
| [Minimize Inversions](https://codeforces.com/problemset/problem/1918/B) | `Codeforces` | `900` | `minimizeInversions.js` | Key algorithmic application from Day 2026-09-30. |
| [Chess For Three](https://codeforces.com/problemset/problem/1973/A) | `Codeforces` | `900` | `chessForThree.js` | Key algorithmic application from Day 2026-09-30. |
| [Mark the Dust Sweeper](https://codeforces.com/problemset/problem/1705/B) | `Codeforces` | `900` | `markTheDustSweeper.js` | Key algorithmic application from Day 2026-09-30. |
| [Create Hello World Function](https://leetcode.com/problems/create-hello-world-function/) | `LeetCode` | `Easy` | `createHelloWorldFunction.js` | Key algorithmic application from Day 2026-09-30. |
| [Number of 1 Bits](https://leetcode.com/problems/number-of-1-bits/) | `LeetCode` | `Easy` | `numberOf1Bits.js` | Key algorithmic application from Day 2026-09-30. |
| [Maximum Product of Three Numbers](https://leetcode.com/problems/maximum-product-of-three-numbers/) | `LeetCode` | `Easy` | `maximumProductOfThreeNumbers.js` | Key algorithmic application from Day 2026-09-30. |
| [Two Sum IV - Input is a BST](https://leetcode.com/problems/two-sum-iv-input-is-a-bst/) | `LeetCode` | `Easy` | `twoSumIVInputIsABST.js` | Key algorithmic application from Day 2026-09-30. |
| [Single Number](https://leetcode.com/problems/single-number/) | `LeetCode` | `Easy` | `singleNumber.js` | Key algorithmic application from Day 2026-09-30. |
| [Best Time to Buy and Sell Stock](https://leetcode.com/problems/best-time-to-buy-and-sell-stock/) | `LeetCode` | `Easy` | `bestTimeToBuyAndSellStock.js` | Key algorithmic application from Day 2026-09-30. |
| [Isomorphic Strings](https://leetcode.com/problems/isomorphic-strings/) | `LeetCode` | `Easy` | `isomorphicStrings.js` | Key algorithmic application from Day 2026-09-30. |
| [Check if the Sentence Is Pangram](https://leetcode.com/problems/check-if-the-sentence-is-pangram/) | `LeetCode` | `Easy` | `checkIfTheSentenceIsPangram.js` | Key algorithmic application from Day 2026-09-30. |
| [Biggest Single Number](https://leetcode.com/problems/biggest-single-number/) | `LeetCode` | `Easy` | `biggestSingleNumber.js` | Key algorithmic application from Day 2026-09-30. |
| [Minimum Absolute Difference](https://leetcode.com/problems/minimum-absolute-difference/) | `LeetCode` | `Easy` | `minimumAbsoluteDifference.js` | Key algorithmic application from Day 2026-09-30. |
| [The Preparations](https://www.codechef.com/problems/SUPCHEF) | `CodeChef` | `823` | `thePreparations.js` | Key algorithmic application from Day 2026-09-30. |
| [Man of the Match](https://www.codechef.com/problems/MATCH_ALK) | `CodeChef` | `825` | `manOfTheMatch.js` | Key algorithmic application from Day 2026-09-30. |
| [Chef and His Fruit Stand](https://www.codechef.com/problems/FRUITCHAAT) | `CodeChef` | `822` | `chefAndHisFruitStand.js` | Key algorithmic application from Day 2026-09-30. |
| [Wordle](https://www.codechef.com/problems/WORDLE) | `CodeChef` | `804` | `wordle.js` | Key algorithmic application from Day 2026-09-30. |
| [DNA Storage](https://www.codechef.com/problems/DNASTORAGE) | `CodeChef` | `801` | `dNAStorage.js` | Key algorithmic application from Day 2026-09-30. |
| [Make N Zero](https://www.codechef.com/problems/MAKENZERO) | `CodeChef` | `846` | `makeNZero.js` | Key algorithmic application from Day 2026-09-30. |
| [Maximum Production](https://www.codechef.com/problems/EITA) | `CodeChef` | `833` | `maximumProduction.js` | Key algorithmic application from Day 2026-09-30. |
| [FIND A and B](https://www.codechef.com/problems/FINDK3) | `CodeChef` | `802` | `fINDAAndB.js` | Key algorithmic application from Day 2026-09-30. |
| [Paper Cutting](https://www.codechef.com/problems/CUTPAPER) | `CodeChef` | `800` | `paperCutting.js` | Key algorithmic application from Day 2026-09-30. |
| [The Block Game](https://www.codechef.com/problems/PALL01) | `CodeChef` | `830` | `theBlockGame.js` | Key algorithmic application from Day 2026-09-30. |
| [Seating](https://www.codechef.com) | `CodeChef` | `500` | `seating.js` | Direct boolean occupancy array tracking for sequential lowest-seat queries. |
| [Is your horseshoe on the other hoof?](https://codeforces.com/problemset/problem/228/A) | `Codeforces` | `800` | `isYourHorseshoeOnTheOtherHoof.js` | Key algorithmic application from Day 2026-10-01. |
| [Do Not Be Distracted!](https://codeforces.com/problemset/problem/1520/A) | `Codeforces` | `800` | `doNotBeDistracted.js` | Key algorithmic application from Day 2026-10-01. |
| [Everyone Loves to Sleep](https://codeforces.com/problemset/problem/1714/A) | `Codeforces` | `900` | `everyoneLovesToSleep.js` | Key algorithmic application from Day 2026-10-01. |
| [Richest Customer Wealth](https://leetcode.com/problems/richest-customer-wealth/) | `LeetCode` | `Easy` | `richestCustomerWealth.js` | Key algorithmic application from Day 2026-10-01. |
| [Reverse Vowels of a String](https://leetcode.com/problems/reverse-vowels-of-a-string/) | `LeetCode` | `Easy` | `reverseVowelsOfAString.js` | Key algorithmic application from Day 2026-10-01. |
| [Reverse Words in a String III](https://leetcode.com/problems/reverse-words-in-a-string-iii/) | `LeetCode` | `Easy` | `reverseWordsInAStringIII.js` | Key algorithmic application from Day 2026-10-01. |
| [Largest Odd Number in String](https://leetcode.com/problems/largest-odd-number-in-string/) | `LeetCode` | `Easy` | `largestOddNumberInString.js` | Key algorithmic application from Day 2026-10-01. |
| [Excel Sheet Column Title](https://leetcode.com/problems/excel-sheet-column-title/) | `LeetCode` | `Easy` | `excelSheetColumnTitle.js` | Key algorithmic application from Day 2026-10-01. |
| [Lemonade Change](https://leetcode.com/problems/lemonade-change/) | `LeetCode` | `Easy` | `lemonadeChange.js` | Key algorithmic application from Day 2026-10-01. |
| [Maximum Average Subarray I](https://leetcode.com/problems/maximum-average-subarray-i/) | `LeetCode` | `Easy` | `maximumAverageSubarrayI.js` | Key algorithmic application from Day 2026-10-01. |
| [Count Negative Numbers in a Sorted Matrix](https://leetcode.com/problems/count-negative-numbers-in-a-sorted-matrix/) | `LeetCode` | `Easy` | `countNegativeNumbersInASortedMatrix.js` | Key algorithmic application from Day 2026-10-01. |
| [Remove Outermost Parentheses](https://leetcode.com/problems/remove-outermost-parentheses/) | `LeetCode` | `Easy` | `removeOutermostParentheses.js` | Key algorithmic application from Day 2026-10-01. |
| [Score of a String](https://leetcode.com/problems/score-of-a-string/) | `LeetCode` | `Easy` | `scoreOfAString.js` | Key algorithmic application from Day 2026-10-01. |
| [Good Quality Bulbs](https://www.codechef.com/problems/BULBLIFE) | `CodeChef` | `846` | `goodQualityBulbs.js` | Key algorithmic application from Day 2026-10-01. |
| [Smallest Numbers of Notes](https://www.codechef.com/problems/FLOW005) | `CodeChef` | `839` | `smallestNumbersOfNotes.js` | Key algorithmic application from Day 2026-10-01. |
| [Gross Salary](https://www.codechef.com/problems/FLOW011) | `CodeChef` | `823` | `grossSalary.js` | Key algorithmic application from Day 2026-10-01. |
| [Lazy Chef](https://www.codechef.com/problems/LAZYCHF) | `CodeChef` | `801` | `lazyChef.js` | Key algorithmic application from Day 2026-10-01. |
| [Make A and B equal](https://www.codechef.com/problems/EQUALISE) | `CodeChef` | `851` | `makeAAndBEqual.js` | Key algorithmic application from Day 2026-10-01. |
| [Genes](https://www.codechef.com/problems/GENE01) | `CodeChef` | `826` | `genes.js` | Key algorithmic application from Day 2026-10-01. |
| [DIividing Candies](https://www.codechef.com/problems/DIVKIDS) | `CodeChef` | `845` | `dIividingCandies.js` | Key algorithmic application from Day 2026-10-01. |
| [Butterfly](https://www.codechef.com/problems/BFLY) | `CodeChef` | `824` | `butterfly.js` | Key algorithmic application from Day 2026-10-01. |
| [Grade The Steel](https://www.codechef.com/problems/FLOW014) | `CodeChef` | `838` | `gradeTheSteel.js` | Key algorithmic application from Day 2026-10-01. |
| [Pep Bidding](https://www.codechef.com/problems/BID) | `CodeChef` | `833` | `pepBidding.js` | Key algorithmic application from Day 2026-10-01. |
| [Delete from the Left](https://codeforces.com/problemset/problem/1005/B) | `Codeforces` | `900` | `deleteFromTheLeft.js` | Key algorithmic application from Day 2026-10-02. |
| [Digit Game](https://codeforces.com/problemset/problem/1419/A) | `Codeforces` | `900` | `digitGame.js` | Key algorithmic application from Day 2026-10-02. |
| [Little Elephant and Rozdil](https://codeforces.com/problemset/problem/205/A) | `Codeforces` | `900` | `littleElephantAndRozdil.js` | Key algorithmic application from Day 2026-10-02. |
| [Gold Rush](https://codeforces.com/problemset/problem/1829/D) | `Codeforces` | `1000` | `goldRush.js` | Key algorithmic application from Day 2026-10-02. |
| [How Many Numbers Are Smaller Than the Current Number](https://leetcode.com/problems/how-many-numbers-are-smaller-than-the-current-number/) | `LeetCode` | `Easy` | `howManyNumbersAreSmallerThanTheCurrentNumber.js` | Key algorithmic application from Day 2026-10-02. |
| [Range Sum Query - Immutable](https://leetcode.com/problems/range-sum-query-immutable/) | `LeetCode` | `Easy` | `rangeSumQueryImmutable.js` | Key algorithmic application from Day 2026-10-02. |
| [Ransom Note](https://leetcode.com/problems/ransom-note/) | `LeetCode` | `Easy` | `ransomNote.js` | Key algorithmic application from Day 2026-10-02. |
| [Reshape the Matrix](https://leetcode.com/problems/reshape-the-matrix/) | `LeetCode` | `Easy` | `reshapeTheMatrix.js` | Key algorithmic application from Day 2026-10-02. |
| [Find Greatest Common Divisor of Array](https://leetcode.com/problems/find-greatest-common-divisor-of-array/) | `LeetCode` | `Easy` | `findGreatestCommonDivisorOfArray.js` | Key algorithmic application from Day 2026-10-02. |
| [Shuffle String](https://leetcode.com/problems/shuffle-string/) | `LeetCode` | `Easy` | `shuffleString.js` | Key algorithmic application from Day 2026-10-02. |
| [Kth Missing Positive Number](https://leetcode.com/problems/kth-missing-positive-number/) | `LeetCode` | `Easy` | `kthMissingPositiveNumber.js` | Key algorithmic application from Day 2026-10-02. |
| [Valid Palindrome II](https://leetcode.com/problems/valid-palindrome-ii/) | `LeetCode` | `Easy` | `validPalindromeII.js` | Key algorithmic application from Day 2026-10-02. |
| [Implement Queue using Stacks](https://leetcode.com/problems/implement-queue-using-stacks/) | `LeetCode` | `Easy` | `implementQueueUsingStacks.js` | Key algorithmic application from Day 2026-10-02. |
| [Sign of the Product of an Array](https://leetcode.com/problems/sign-of-the-product-of-an-array/) | `LeetCode` | `Easy` | `signOfTheProductOfAnArray.js` | Key algorithmic application from Day 2026-10-02. |
| [Best Seats](https://www.codechef.com/problems/BESTSEATS) | `CodeChef` | `848` | `bestSeats.js` | Key algorithmic application from Day 2026-10-02. |
| [Hardest Problem Bet](https://www.codechef.com/problems/HARDBET) | `CodeChef` | `803` | `hardestProblemBet.js` | Key algorithmic application from Day 2026-10-02. |
| [2 Boxes](https://www.codechef.com/problems/BOX2) | `CodeChef` | `832` | `p2Boxes.js` | Key algorithmic application from Day 2026-10-02. |
| [Recover Palindrome](https://www.codechef.com/problems/P2235) | `CodeChef` | `825` | `recoverPalindrome.js` | Key algorithmic application from Day 2026-10-02. |
| [Is it a VOWEL or CONSONANT](https://www.codechef.com/problems/VOWELTB) | `CodeChef` | `840` | `isItAVOWELOrCONSONANT.js` | Key algorithmic application from Day 2026-10-02. |
| [Good Weather](https://www.codechef.com/problems/GOODWEAT) | `CodeChef` | `835` | `goodWeather.js` | Key algorithmic application from Day 2026-10-02. |
| [Equalizing Numbers](https://www.codechef.com/problems/EQLZING) | `CodeChef` | `823` | `equalizingNumbers.js` | Key algorithmic application from Day 2026-10-02. |
| [Poster Perimeter](https://www.codechef.com/problems/POSTPERI) | `CodeChef` | `812` | `posterPerimeter.js` | Key algorithmic application from Day 2026-10-02. |
| [Ambiguous Permutations](https://www.codechef.com/problems/PERMUT2) | `CodeChef` | `853` | `ambiguousPermutations.js` | Key algorithmic application from Day 2026-10-02. |
| [Bar Queue](https://www.codechef.com/problems/QBGI) | `CodeChef` | `821` | `barQueue.js` | Key algorithmic application from Day 2026-10-02. |
| [ABC String](https://codeforces.com/problemset/problem/1494/A) | `Codeforces` | `900` | `aBCString.js` | Key algorithmic application from Day 2026-10-03. |
| [Alice and Bob](https://codeforces.com/problemset/problem/2169/A) | `Codeforces` | `900` | `aliceAndBob.js` | Key algorithmic application from Day 2026-10-03. |
| [Ilya and Bank Account](https://codeforces.com/problemset/problem/313/A) | `Codeforces` | `900` | `ilyaAndBankAccount.js` | Key algorithmic application from Day 2026-10-03. |
| [Preparing for the Exam](https://codeforces.com/problemset/problem/2051/C) | `Codeforces` | `1000` | `preparingForTheExam.js` | Key algorithmic application from Day 2026-10-03. |
| [Greatest Common Divisor of Strings](https://leetcode.com/problems/greatest-common-divisor-of-strings/) | `LeetCode` | `Easy` | `greatestCommonDivisorOfStrings.js` | Key algorithmic application from Day 2026-10-03. |
| [Find Missing and Repeated Values](https://leetcode.com/problems/find-missing-and-repeated-values/) | `LeetCode` | `Easy` | `findMissingAndRepeatedValues.js` | Key algorithmic application from Day 2026-10-03. |
| [Sort Array By Parity](https://leetcode.com/problems/sort-array-by-parity/) | `LeetCode` | `Easy` | `sortArrayByParity.js` | Key algorithmic application from Day 2026-10-03. |
| [Monotonic Array](https://leetcode.com/problems/monotonic-array/) | `LeetCode` | `Easy` | `monotonicArray.js` | Key algorithmic application from Day 2026-10-03. |
| [Intersection of Two Arrays](https://leetcode.com/problems/intersection-of-two-arrays/) | `LeetCode` | `Easy` | `intersectionOfTwoArrays.js` | Key algorithmic application from Day 2026-10-03. |
| [Power of Two](https://leetcode.com/problems/power-of-two/) | `LeetCode` | `Easy` | `powerOfTwo.js` | Key algorithmic application from Day 2026-10-03. |
| [Remove All Adjacent Duplicates In String](https://leetcode.com/problems/remove-all-adjacent-duplicates-in-string/) | `LeetCode` | `Easy` | `removeAllAdjacentDuplicatesInString.js` | Key algorithmic application from Day 2026-10-03. |
| [Path Sum](https://leetcode.com/problems/path-sum/) | `LeetCode` | `Easy` | `pathSum.js` | Key algorithmic application from Day 2026-10-03. |
| [Make The String Great](https://leetcode.com/problems/make-the-string-great/) | `LeetCode` | `Easy` | `makeTheStringGreat.js` | Key algorithmic application from Day 2026-10-03. |
| [Jewels and Stones](https://leetcode.com/problems/jewels-and-stones/) | `LeetCode` | `Easy` | `jewelsAndStones.js` | Key algorithmic application from Day 2026-10-03. |
| [Cricket Ranking](https://www.codechef.com/problems/CRICRANK) | `CodeChef` | `966` | `cricketRanking.js` | Key algorithmic application from Day 2026-10-03. |
| [World Chess Championship](https://www.codechef.com/problems/WCC) | `CodeChef` | `935` | `worldChessChampionship.js` | Key algorithmic application from Day 2026-10-03. |
| [Gotta Catch Em All](https://www.codechef.com/problems/GCEA) | `CodeChef` | `898` | `gottaCatchEmAll.js` | Key algorithmic application from Day 2026-10-03. |
| [Chef and Happy String](https://www.codechef.com/problems/HAPPYSTR) | `CodeChef` | `956` | `chefAndHappyString.js` | Key algorithmic application from Day 2026-10-03. |
| [Layered Cake](https://www.codechef.com/problems/LAYERCAKE) | `CodeChef` | `875` | `layeredCake.js` | Key algorithmic application from Day 2026-10-03. |
| [Construct N](https://www.codechef.com/problems/CONN) | `CodeChef` | `860` | `constructN.js` | Key algorithmic application from Day 2026-10-03. |
| [Chef and Remissness](https://www.codechef.com/problems/REMISS) | `CodeChef` | `928` | `chefAndRemissness.js` | Key algorithmic application from Day 2026-10-03. |
| [Drunk Alcoholic](https://www.codechef.com/problems/DRUNKALK) | `CodeChef` | `874` | `drunkAlcoholic.js` | Key algorithmic application from Day 2026-10-03. |
| [Hattrick](https://www.codechef.com/problems/HATTRICK) | `CodeChef` | `853` | `hattrick.js` | Key algorithmic application from Day 2026-10-03. |
| [Farmer And His Plot](https://www.codechef.com/problems/RECTSQ) | `CodeChef` | `936` | `farmerAndHisPlot.js` | Key algorithmic application from Day 2026-10-03. |
| [Clock and Strings](https://codeforces.com/problemset/problem/1971/C) | `Codeforces` | `900` | `clockAndStrings.js` | Key algorithmic application from Day 2026-10-04. |
| [Cookies](https://codeforces.com/problemset/problem/129/A) | `Codeforces` | `900` | `cookies.js` | Key algorithmic application from Day 2026-10-04. |
| [Xenia and Ringroad](https://codeforces.com/problemset/problem/339/B) | `Codeforces` | `1000` | `xeniaAndRingroad.js` | Key algorithmic application from Day 2026-10-04. |
| [Add Digits](https://leetcode.com/problems/add-digits/) | `LeetCode` | `Easy` | `addDigits.js` | Key algorithmic application from Day 2026-10-04. |
| [Find Words Containing Character](https://leetcode.com/problems/find-words-containing-character/) | `LeetCode` | `Easy` | `findWordsContainingCharacter.js` | Key algorithmic application from Day 2026-10-04. |
| [Verifying an Alien Dictionary](https://leetcode.com/problems/verifying-an-alien-dictionary/) | `LeetCode` | `Easy` | `verifyingAnAlienDictionary.js` | Key algorithmic application from Day 2026-10-04. |
| [Complement of Base 10 Integer](https://leetcode.com/problems/complement-of-base-10-integer/) | `LeetCode` | `Easy` | `complementOfBase10Integer.js` | Key algorithmic application from Day 2026-10-04. |
| [Sort Array by Increasing Frequency](https://leetcode.com/problems/sort-array-by-increasing-frequency/) | `LeetCode` | `Easy` | `sortArrayByIncreasingFrequency.js` | Key algorithmic application from Day 2026-10-04. |
| [Intersection of Two Linked Lists](https://leetcode.com/problems/intersection-of-two-linked-lists/) | `LeetCode` | `Easy` | `intersectionOfTwoLinkedLists.js` | Key algorithmic application from Day 2026-10-04. |
| [Minimum Time Visiting All Points](https://leetcode.com/problems/minimum-time-visiting-all-points/) | `LeetCode` | `Easy` | `minimumTimeVisitingAllPoints.js` | Key algorithmic application from Day 2026-10-04. |
| [Counting Bits](https://leetcode.com/problems/counting-bits/) | `LeetCode` | `Easy` | `countingBits.js` | Key algorithmic application from Day 2026-10-04. |
| [Squares of a Sorted Array](https://leetcode.com/problems/squares-of-a-sorted-array/) | `LeetCode` | `Easy` | `squaresOfASortedArray.js` | Key algorithmic application from Day 2026-10-04. |
| [Add Binary](https://leetcode.com/problems/add-binary/) | `LeetCode` | `Easy` | `addBinary.js` | Key algorithmic application from Day 2026-10-04. |
| [Chef Judges a Competition](https://www.codechef.com/problems/CO92JUDG) | `CodeChef` | `984` | `chefJudgesACompetition.js` | Key algorithmic application from Day 2026-10-04. |
| [Chef and Profits](https://www.codechef.com/problems/CHFPROFIT) | `CodeChef` | `889` | `chefAndProfits.js` | Key algorithmic application from Day 2026-10-04. |
| [Chef and Interactive Contests](https://www.codechef.com/problems/CHFINTRO) | `CodeChef` | `951` | `chefAndInteractiveContests.js` | Key algorithmic application from Day 2026-10-04. |
| [Two Rooks](https://www.codechef.com/problems/TWOROOKS) | `CodeChef` | `957` | `twoRooks.js` | Key algorithmic application from Day 2026-10-04. |
| [Bytelandian gold coins](https://www.codechef.com/problems/COINS) | `CodeChef` | `944` | `bytelandianGoldCoins.js` | Key algorithmic application from Day 2026-10-04. |
| [Find the Direction](https://www.codechef.com/problems/FACEDIR) | `CodeChef` | `880` | `findTheDirection.js` | Key algorithmic application from Day 2026-10-04. |
| [Buying Flowers](https://www.codechef.com/problems/FLOWERBUY) | `CodeChef` | `931` | `buyingFlowers.js` | Key algorithmic application from Day 2026-10-04. |
| [Easy Pronunciation](https://www.codechef.com/problems/EZSPEAK) | `CodeChef` | `1000` | `easyPronunciation.js` | Key algorithmic application from Day 2026-10-04. |
| [Malvika is peculiar about color of balloons](https://www.codechef.com/problems/CHN09) | `CodeChef` | `988` | `malvikaIsPeculiarAboutColorOfBalloons.js` | Key algorithmic application from Day 2026-10-04. |
| [Fill The Grid](https://www.codechef.com/problems/GRIDBL) | `CodeChef` | `968` | `fillTheGrid.js` | Key algorithmic application from Day 2026-10-04. |
| [Yet Another Tetris Problem](https://codeforces.com/problemset/problem/1324/A) | `Codeforces` | `900` | `yetAnotherTetrisProblem.js` | Key algorithmic application from Day 2026-10-05. |
| [A and B and Chess](https://codeforces.com/problemset/problem/519/A) | `Codeforces` | `900` | `aAndBAndChess.js` | Key algorithmic application from Day 2026-10-05. |
| [Maximums](https://codeforces.com/problemset/problem/1326/B) | `Codeforces` | `900` | `maximums.js` | Key algorithmic application from Day 2026-10-05. |
| [Also Try Minecraft](https://codeforces.com/problemset/problem/1709/B) | `Codeforces` | `900` | `alsoTryMinecraft.js` | Key algorithmic application from Day 2026-10-05. |
| [Lecture](https://codeforces.com/problemset/problem/499/B) | `Codeforces` | `1000` | `lecture.js` | Key algorithmic application from Day 2026-10-05. |
| [Supercentral Point](https://codeforces.com/problemset/problem/165/A) | `Codeforces` | `1000` | `supercentralPoint.js` | Key algorithmic application from Day 2026-10-05. |
| [Implement Stack using Queues](https://leetcode.com/problems/implement-stack-using-queues/) | `LeetCode` | `Easy` | `implementStackUsingQueues.js` | Key algorithmic application from Day 2026-10-05. |
| [Intersection of Two Arrays II](https://leetcode.com/problems/intersection-of-two-arrays-ii/) | `LeetCode` | `Easy` | `intersectionOfTwoArraysII.js` | Key algorithmic application from Day 2026-10-05. |
| [Minimum Depth of Binary Tree](https://leetcode.com/problems/minimum-depth-of-binary-tree/) | `LeetCode` | `Easy` | `minimumDepthOfBinaryTree.js` | Key algorithmic application from Day 2026-10-05. |
| [Create Target Array in the Given Order](https://leetcode.com/problems/create-target-array-in-the-given-order/) | `LeetCode` | `Easy` | `createTargetArrayInTheGivenOrder.js` | Key algorithmic application from Day 2026-10-05. |
| [Number Complement](https://leetcode.com/problems/number-complement/) | `LeetCode` | `Easy` | `numberComplement.js` | Key algorithmic application from Day 2026-10-05. |
| [Check If N and Its Double Exist](https://leetcode.com/problems/check-if-n-and-its-double-exist/) | `LeetCode` | `Easy` | `checkIfNAndItsDoubleExist.js` | Key algorithmic application from Day 2026-10-05. |
| [Destination City](https://leetcode.com/problems/destination-city/) | `LeetCode` | `Easy` | `destinationCity.js` | Key algorithmic application from Day 2026-10-05. |
| [Keyboard Row](https://leetcode.com/problems/keyboard-row/) | `LeetCode` | `Easy` | `keyboardRow.js` | Key algorithmic application from Day 2026-10-05. |
| [Lost Weekends](https://www.codechef.com/problems/LOSTWKND) | `CodeChef` | `1063` | `lostWeekends.js` | Key algorithmic application from Day 2026-10-05. |
| [Balanced Positions in a Permutation](https://www.codechef.com/problems/P3235) | `CodeChef` | `930` | `balancedPositionsInAPermutation.js` | Key algorithmic application from Day 2026-10-05. |
| [Marbles](https://www.codechef.com/problems/MARBLES) | `CodeChef` | `925` | `marbles.js` | Key algorithmic application from Day 2026-10-05. |
| [The Man Code](https://www.codechef.com/problems/MANCODE) | `CodeChef` | `1032` | `theManCode.js` | Key algorithmic application from Day 2026-10-05. |
| [Minimum Attendance Requirement](https://www.codechef.com/problems/ATTENDU) | `CodeChef` | `1053` | `minimumAttendanceRequirement.js` | Key algorithmic application from Day 2026-10-05. |
| [Clothing Store](https://www.codechef.com/problems/XLSL) | `CodeChef` | `947` | `clothingStore.js` | Key algorithmic application from Day 2026-10-05. |
| [Chef and his Students](https://www.codechef.com/problems/CHEFSTUD) | `CodeChef` | `1047` | `chefAndHisStudents.js` | Key algorithmic application from Day 2026-10-05. |
| [The Attack of Queen](https://www.codechef.com/problems/QUEENATTACK) | `CodeChef` | `1076` | `theAttackOfQueen.js` | Key algorithmic application from Day 2026-10-05. |
| [Even Sum Subarray](https://www.codechef.com/problems/EVENSUMSUB) | `CodeChef` | `1079` | `evenSumSubarray.js` | Key algorithmic application from Day 2026-10-05. |
| [Work Smarter, Not Harder](https://www.codechef.com/problems/SMARTER) | `CodeChef` | `924` | `workSmarterNotHarder.js` | Key algorithmic application from Day 2026-10-05. |
| [Next Level](https://www.codechef.com/problems/NEXTLEVEL) | `CodeChef` | `Beginner` | `nextLevel.js` | Basic threshold comparison condition (`X >= 60`). |
| [Shooting](https://codeforces.com/problemset/problem/1216/B) | `Codeforces` | `900` | `shooting.js` | Key algorithmic application from Day 2026-10-06. |
| [Kefa and First Steps](https://codeforces.com/problemset/problem/580/A) | `Codeforces` | `900` | `kefaAndFirstSteps.js` | Key algorithmic application from Day 2026-10-06. |
| [Lunch Rush](https://codeforces.com/problemset/problem/276/A) | `Codeforces` | `900` | `lunchRush.js` | Key algorithmic application from Day 2026-10-06. |
| [Currency System in Geraldion](https://codeforces.com/problemset/problem/560/A) | `Codeforces` | `1000` | `currencySystemInGeraldion.js` | Key algorithmic application from Day 2026-10-06. |
| [Find First Palindromic String in the Array](https://leetcode.com/problems/find-first-palindromic-string-in-the-array/) | `LeetCode` | `Easy` | `findFirstPalindromicStringInTheArray.js` | Key algorithmic application from Day 2026-10-06. |
| [Rectangle Overlap](https://leetcode.com/problems/rectangle-overlap/) | `LeetCode` | `Easy` | `rectangleOverlap.js` | Key algorithmic application from Day 2026-10-06. |
| [Make Two Arrays Equal by Reversing Subarrays](https://leetcode.com/problems/make-two-arrays-equal-by-reversing-subarrays/) | `LeetCode` | `Easy` | `makeTwoArraysEqualByReversingSubarrays.js` | Key algorithmic application from Day 2026-10-06. |
| [Transpose Matrix](https://leetcode.com/problems/transpose-matrix/) | `LeetCode` | `Easy` | `transposeMatrix.js` | Key algorithmic application from Day 2026-10-06. |
| [Count Binary Substrings](https://leetcode.com/problems/count-binary-substrings/) | `LeetCode` | `Easy` | `countBinarySubstrings.js` | Key algorithmic application from Day 2026-10-06. |
| [Kids With the Greatest Number of Candies](https://leetcode.com/problems/kids-with-the-greatest-number-of-candies/) | `LeetCode` | `Easy` | `kidsWithTheGreatestNumberOfCandies.js` | Key algorithmic application from Day 2026-10-06. |
| [Longest Common Prefix](https://leetcode.com/problems/longest-common-prefix/) | `LeetCode` | `Easy` | `longestCommonPrefix.js` | Key algorithmic application from Day 2026-10-06. |
| [Find Smallest Letter Greater Than Target](https://leetcode.com/problems/find-smallest-letter-greater-than-target/) | `LeetCode` | `Easy` | `findSmallestLetterGreaterThanTarget.js` | Key algorithmic application from Day 2026-10-06. |
| [Minimum Common Value](https://leetcode.com/problems/minimum-common-value/) | `LeetCode` | `Easy` | `minimumCommonValue.js` | Key algorithmic application from Day 2026-10-06. |
| [Longest Continuous Increasing Subsequence](https://leetcode.com/problems/longest-continuous-increasing-subsequence/) | `LeetCode` | `Easy` | `longestContinuousIncreasingSubsequence.js` | Key algorithmic application from Day 2026-10-06. |
| [Shoe Fit](https://www.codechef.com/problems/SHOEFIT) | `CodeChef` | `925` | `shoeFit.js` | Key algorithmic application from Day 2026-10-06. |
| [Avoid Contact](https://www.codechef.com/problems/AVOIDCONTACT) | `CodeChef` | `907` | `avoidContact.js` | Key algorithmic application from Day 2026-10-06. |
| [Mask Policy](https://www.codechef.com/problems/MASKPOL) | `CodeChef` | `1064` | `maskPolicy.js` | Key algorithmic application from Day 2026-10-06. |
| [Two vs Ten](https://www.codechef.com/problems/TWOVSTEN) | `CodeChef` | `936` | `twoVsTen.js` | Key algorithmic application from Day 2026-10-06. |
| [Elections in Chefland](https://www.codechef.com/problems/ELECTIONS) | `CodeChef` | `1034` | `electionsInChefland.js` | Key algorithmic application from Day 2026-10-06. |
| [Uncle Johny](https://www.codechef.com/problems/JOHNY) | `CodeChef` | `1093` | `uncleJohny.js` | Key algorithmic application from Day 2026-10-06. |
| [Difficulty Rating Order](https://www.codechef.com/problems/RATINGINPRAC) | `CodeChef` | `930` | `difficultyRatingOrder.js` | Key algorithmic application from Day 2026-10-06. |
| [The Great Run](https://www.codechef.com/problems/PROC18A) | `CodeChef` | `1097` | `theGreatRun.js` | Key algorithmic application from Day 2026-10-06. |
| [Chef and Battery ](https://www.codechef.com/problems/FIFTYPE) | `CodeChef` | `901` | `chefAndBattery.js` | Key algorithmic application from Day 2026-10-06. |
| [Decoding](https://codeforces.com/problemset/problem/746/B) | `Codeforces` | `900` | `decoding.js` | Key algorithmic application from Day 2026-10-07. |
| [Balanced Round](https://codeforces.com/problemset/problem/1850/D) | `Codeforces` | `900` | `balancedRound.js` | Key algorithmic application from Day 2026-10-07. |
| [Absent Remainder](https://codeforces.com/problemset/problem/1613/B) | `Codeforces` | `1000` | `absentRemainder.js` | Key algorithmic application from Day 2026-10-07. |
| [Sqrt(x)](https://leetcode.com/problems/sqrtx/) | `LeetCode` | `Easy` | `sqrtX.js` | Key algorithmic application from Day 2026-10-07. |
| [Convert 1D Array Into 2D Array](https://leetcode.com/problems/convert-1d-array-into-2d-array/) | `LeetCode` | `Easy` | `convert1DArrayInto2DArray.js` | Key algorithmic application from Day 2026-10-07. |
| [Divisible and Non-divisible Sums Difference](https://leetcode.com/problems/divisible-and-non-divisible-sums-difference/) | `LeetCode` | `Easy` | `divisibleAndNonDivisibleSumsDifference.js` | Key algorithmic application from Day 2026-10-07. |
| [Defanging an IP Address](https://leetcode.com/problems/defanging-an-ip-address/) | `LeetCode` | `Easy` | `defangingAnIPAddress.js` | Key algorithmic application from Day 2026-10-07. |
| [Sum of All Subset XOR Totals](https://leetcode.com/problems/sum-of-all-subset-xor-totals/) | `LeetCode` | `Easy` | `sumOfAllSubsetXORTotals.js` | Key algorithmic application from Day 2026-10-07. |
| [Concatenation of Array](https://leetcode.com/problems/concatenation-of-array/) | `LeetCode` | `Easy` | `concatenationOfArray.js` | Key algorithmic application from Day 2026-10-07. |
| [Search Insert Position](https://leetcode.com/problems/search-insert-position/) | `LeetCode` | `Easy` | `searchInsertPosition.js` | Key algorithmic application from Day 2026-10-07. |
| [Merge Strings Alternately](https://leetcode.com/problems/merge-strings-alternately/) | `LeetCode` | `Easy` | `mergeStringsAlternately.js` | Key algorithmic application from Day 2026-10-07. |
| [First Unique Character in a String](https://leetcode.com/problems/first-unique-character-in-a-string/) | `LeetCode` | `Easy` | `firstUniqueCharacterInAString.js` | Key algorithmic application from Day 2026-10-07. |
| [Range Sum of BST](https://leetcode.com/problems/range-sum-of-bst/) | `LeetCode` | `Easy` | `rangeSumOfBST.js` | Key algorithmic application from Day 2026-10-07. |
| [ Am I Lucky!](https://www.codechef.com/problems/SPCP4) | `CodeChef` | `941` | `amILucky.js` | Key algorithmic application from Day 2026-10-07. |
| [Dice Number](https://www.codechef.com/problems/DICENUM) | `CodeChef` | `994` | `diceNumber.js` | Key algorithmic application from Day 2026-10-07. |
| [Exit Door](https://www.codechef.com/problems/P3BAR) | `CodeChef` | `1096` | `exitDoor.js` | Key algorithmic application from Day 2026-10-07. |
| [End Sorted](https://www.codechef.com/problems/ENDSORTED) | `CodeChef` | `1049` | `endSorted.js` | Key algorithmic application from Day 2026-10-07. |
| [Maximum Sum](https://www.codechef.com/problems/MAXSUM77) | `CodeChef` | `990` | `maximumSum.js` | Key algorithmic application from Day 2026-10-07. |
| [Reach Codetown](https://www.codechef.com/problems/CODETOWN) | `CodeChef` | `1022` | `reachCodetown.js` | Key algorithmic application from Day 2026-10-07. |
| [Existence](https://www.codechef.com/problems/EXISTENCE) | `CodeChef` | `928` | `existence.js` | Key algorithmic application from Day 2026-10-07. |
| [Maximum Coins](https://www.codechef.com/problems/MAXCOIN) | `CodeChef` | `951` | `maximumCoins.js` | Key algorithmic application from Day 2026-10-07. |
| [Which Fuel is Cheaper](https://www.codechef.com/problems/CHEAPFUEL) | `CodeChef` | `926` | `whichFuelIsCheaper.js` | Key algorithmic application from Day 2026-10-07. |
| [Lose Less](https://www.codechef.com/problems/LOSELESS) | `CodeChef` | `900` | `loseLess.js` | Key algorithmic application from Day 2026-10-07. |
| [Non-Substring Subsequence](https://codeforces.com/problemset/problem/1451/B) | `Codeforces` | `900` | `nonSubstringSubsequence.js` | Key algorithmic application from Day 2026-10-08. |
| [Lunar New Year and Number Division](https://codeforces.com/problemset/problem/1106/C) | `Codeforces` | `900` | `lunarNewYearAndNumberDivision.js` | Key algorithmic application from Day 2026-10-08. |
| [Filling Diamonds](https://codeforces.com/problemset/problem/1339/A) | `Codeforces` | `900` | `fillingDiamonds.js` | Key algorithmic application from Day 2026-10-08. |
| [Progressive Square](https://codeforces.com/problemset/problem/1955/B) | `Codeforces` | `1000` | `progressiveSquare.js` | Key algorithmic application from Day 2026-10-08. |
| [Palindromic Twist](https://codeforces.com/problemset/problem/1027/A) | `Codeforces` | `1000` | `palindromicTwist.js` | Key algorithmic application from Day 2026-10-08. |
| [Cousins in Binary Tree](https://leetcode.com/problems/cousins-in-binary-tree/) | `LeetCode` | `Easy` | `cousinsInBinaryTree.js` | Key algorithmic application from Day 2026-10-08. |
| [Distribute Candies](https://leetcode.com/problems/distribute-candies/) | `LeetCode` | `Easy` | `distributeCandies.js` | Key algorithmic application from Day 2026-10-08. |
| [Roman to Integer](https://leetcode.com/problems/roman-to-integer/) | `LeetCode` | `Easy` | `romanToInteger.js` | Key algorithmic application from Day 2026-10-08. |
| [Check if One String Swap Can Make Strings Equal](https://leetcode.com/problems/check-if-one-string-swap-can-make-strings-equal/) | `LeetCode` | `Easy` | `checkIfOneStringSwapCanMakeStringsEqual.js` | Key algorithmic application from Day 2026-10-08. |
| [Degree of an Array](https://leetcode.com/problems/degree-of-an-array/) | `LeetCode` | `Easy` | `degreeOfAnArray.js` | Key algorithmic application from Day 2026-10-08. |
| [Max Consecutive Ones](https://leetcode.com/problems/max-consecutive-ones/) | `LeetCode` | `Easy` | `maxConsecutiveOnes.js` | Key algorithmic application from Day 2026-10-08. |
| [Number of Senior Citizens](https://leetcode.com/problems/number-of-senior-citizens/) | `LeetCode` | `Easy` | `numberOfSeniorCitizens.js` | Key algorithmic application from Day 2026-10-08. |
| [Final Value of Variable After Performing Operations](https://leetcode.com/problems/final-value-of-variable-after-performing-operations/) | `LeetCode` | `Easy` | `finalValueOfVariableAfterPerformingOperations.js` | Key algorithmic application from Day 2026-10-08. |
| [Keep Multiplying Found Values by Two](https://leetcode.com/problems/keep-multiplying-found-values-by-two/) | `LeetCode` | `Easy` | `keepMultiplyingFoundValuesByTwo.js` | Key algorithmic application from Day 2026-10-08. |
| [XOR Operation in an Array](https://leetcode.com/problems/xor-operation-in-an-array/) | `LeetCode` | `Easy` | `xOROperationInAnArray.js` | Key algorithmic application from Day 2026-10-08. |
| [Easy Permutation](https://www.codechef.com/problems/EASYPERM) | `CodeChef` | `1057` | `easyPermutation.js` | Key algorithmic application from Day 2026-10-08. |
| [Bi_lindrome!](https://www.codechef.com/problems/QTOO_2523) | `CodeChef` | `1095` | `biLindrome.js` | Key algorithmic application from Day 2026-10-08. |
| [Red Light, Green Light](https://www.codechef.com/problems/DOLL) | `CodeChef` | `984` | `redLightGreenLight.js` | Key algorithmic application from Day 2026-10-08. |
| [Sequential Clamp](https://www.codechef.com/problems/SEQCLAMP) | `CodeChef` | `935` | `sequentialClamp.js` | Key algorithmic application from Day 2026-10-08. |
| [Fake Certificate](https://www.codechef.com/problems/FKMC) | `CodeChef` | `1074` | `fakeCertificate.js` | Key algorithmic application from Day 2026-10-08. |
| [Chef and Pairing Slippers](https://www.codechef.com/problems/CHEFSLP) | `CodeChef` | `930` | `chefAndPairingSlippers.js` | Key algorithmic application from Day 2026-10-08. |
| [Beginnings and Endings](https://www.codechef.com/problems/EQBEND) | `CodeChef` | `1058` | `beginningsAndEndings.js` | Key algorithmic application from Day 2026-10-08. |
| [Counting Problem](https://www.codechef.com/problems/COUNTP) | `CodeChef` | `1065` | `countingProblem.js` | Key algorithmic application from Day 2026-10-08. |
| [Naive Chef](https://www.codechef.com/problems/NAICHEF) | `CodeChef` | `990` | `naiveChef.js` | Key algorithmic application from Day 2026-10-08. |
| [Magical World](https://www.codechef.com/problems/P2149) | `CodeChef` | `1005` | `magicalWorld.js` | Key algorithmic application from Day 2026-10-08. |
| [Most Common Word](https://leetcode.com/problems/most-common-word/) | `LeetCode` | `Easy` | `mostCommonWord.js` | Key algorithmic application from Day 2026-10-09. |
| [Minimum Changes To Make Alternating Binary String](https://leetcode.com/problems/minimum-changes-to-make-alternating-binary-string/) | `LeetCode` | `Easy` | `minimumChangesToMakeAlternatingBinaryString.js` | Key algorithmic application from Day 2026-10-09. |
| [Convert the Temperature](https://leetcode.com/problems/convert-the-temperature/) | `LeetCode` | `Easy` | `convertTheTemperature.js` | Key algorithmic application from Day 2026-10-09. |
| [Repeated Substring Pattern](https://leetcode.com/problems/repeated-substring-pattern/) | `LeetCode` | `Easy` | `repeatedSubstringPattern.js` | Key algorithmic application from Day 2026-10-09. |
| [Clear Digits](https://leetcode.com/problems/clear-digits/) | `LeetCode` | `Easy` | `clearDigits.js` | Key algorithmic application from Day 2026-10-09. |
| [Binary Watch](https://leetcode.com/problems/binary-watch/) | `LeetCode` | `Easy` | `binaryWatch.js` | Key algorithmic application from Day 2026-10-09. |
| [Linked List Cycle](https://leetcode.com/problems/linked-list-cycle/) | `LeetCode` | `Easy` | `linkedListCycle.js` | Key algorithmic application from Day 2026-10-09. |
| [Climbing Stairs](https://leetcode.com/problems/climbing-stairs/) | `LeetCode` | `Easy` | `climbingStairs.js` | Key algorithmic application from Day 2026-10-09. |
| [Reverse Only Letters](https://leetcode.com/problems/reverse-only-letters/) | `LeetCode` | `Easy` | `reverseOnlyLetters.js` | Key algorithmic application from Day 2026-10-09. |
| [Find the Town Judge](https://leetcode.com/problems/find-the-town-judge/) | `LeetCode` | `Easy` | `findTheTownJudge.js` | Key algorithmic application from Day 2026-10-09. |
| [Moody Chef](https://www.codechef.com/problems/MOOCHEF) | `CodeChef` | `991` | `moodyChef.js` | Key algorithmic application from Day 2026-10-09. |
| [Non-Negative Sum](https://www.codechef.com/problems/NONNEGSUM) | `CodeChef` | `944` | `nonNegativeSum.js` | Key algorithmic application from Day 2026-10-09. |
| [AabBcCDd](https://www.codechef.com/problems/AABBCCDD) | `CodeChef` | `972` | `aabBcCDd.js` | Key algorithmic application from Day 2026-10-09. |
| [Skip One Day](https://www.codechef.com/problems/SKOD) | `CodeChef` | `948` | `skipOneDay.js` | Key algorithmic application from Day 2026-10-09. |
| [Make Multiple](https://www.codechef.com/problems/MUL123) | `CodeChef` | `959` | `makeMultiple.js` | Key algorithmic application from Day 2026-10-09. |
| [Ada School](https://www.codechef.com/problems/ADASCOOL) | `CodeChef` | `1004` | `adaSchool.js` | Key algorithmic application from Day 2026-10-09. |
| [Spell Splice](https://www.codechef.com/problems/CMIX) | `CodeChef` | `910` | `spellSplice.js` | Key algorithmic application from Day 2026-10-09. |
| [Prime Generator](https://www.codechef.com/problems/PRIME1) | `CodeChef` | `1069` | `primeGenerator.js` | Key algorithmic application from Day 2026-10-09. |
| [No Winner](https://www.codechef.com/problems/NOWINNER) | `CodeChef` | `931` | `noWinner.js` | Key algorithmic application from Day 2026-10-09. |
| [Bear and Candies 123](https://www.codechef.com/problems/CANDY123) | `CodeChef` | `1028` | `bearAndCandies123.js` | Key algorithmic application from Day 2026-10-09. |
| [Offshores](https://codeforces.com/problemset/problem/2194/B) | `Codeforces` | `1000` | `offshores.js` | Key algorithmic application from Day 2026-10-10. |
| [Black and White Stripe](https://codeforces.com/problemset/problem/1690/D) | `Codeforces` | `1000` | `blackAndWhiteStripe.js` | Key algorithmic application from Day 2026-10-10. |
| [Johnny and Ancient Computer](https://codeforces.com/problemset/problem/1362/A) | `Codeforces` | `1000` | `johnnyAndAncientComputer.js` | Key algorithmic application from Day 2026-10-10. |
| [Detective Task](https://codeforces.com/problemset/problem/1675/C) | `Codeforces` | `1100` | `detectiveTask.js` | Key algorithmic application from Day 2026-10-10. |
| [Maximum Rounding](https://codeforces.com/problemset/problem/1857/B) | `Codeforces` | `1100` | `maximumRounding.js` | Key algorithmic application from Day 2026-10-10. |
| [Average of Levels in Binary Tree](https://leetcode.com/problems/average-of-levels-in-binary-tree/) | `LeetCode` | `Easy` | `averageOfLevelsInBinaryTree.js` | Key algorithmic application from Day 2026-10-10. |
| [Assign Cookies](https://leetcode.com/problems/assign-cookies/) | `LeetCode` | `Easy` | `assignCookies.js` | Key algorithmic application from Day 2026-10-10. |
| [Baseball Game](https://leetcode.com/problems/baseball-game/) | `LeetCode` | `Easy` | `baseballGame.js` | Key algorithmic application from Day 2026-10-10. |
| [Number of Steps to Reduce a Number to Zero](https://leetcode.com/problems/number-of-steps-to-reduce-a-number-to-zero/) | `LeetCode` | `Easy` | `numberOfStepsToReduceANumberToZero.js` | Key algorithmic application from Day 2026-10-10. |
| [Decompress Run-Length Encoded List](https://leetcode.com/problems/decompress-run-length-encoded-list/) | `LeetCode` | `Easy` | `decompressRunLengthEncodedList.js` | Key algorithmic application from Day 2026-10-10. |
| [Number of Students Unable to Eat Lunch](https://leetcode.com/problems/number-of-students-unable-to-eat-lunch/) | `LeetCode` | `Easy` | `numberOfStudentsUnableToEatLunch.js` | Key algorithmic application from Day 2026-10-10. |
| [Flood Fill](https://leetcode.com/problems/flood-fill/) | `LeetCode` | `Easy` | `floodFill.js` | Key algorithmic application from Day 2026-10-10. |
| [Check If It Is a Straight Line](https://leetcode.com/problems/check-if-it-is-a-straight-line/) | `LeetCode` | `Easy` | `checkIfItIsAStraightLine.js` | Key algorithmic application from Day 2026-10-10. |
| [Counting Words With a Given Prefix](https://leetcode.com/problems/counting-words-with-a-given-prefix/) | `LeetCode` | `Easy` | `countingWordsWithAGivenPrefix.js` | Key algorithmic application from Day 2026-10-10. |
| [Goal Parser Interpretation](https://leetcode.com/problems/goal-parser-interpretation/) | `LeetCode` | `Easy` | `goalParserInterpretation.js` | Key algorithmic application from Day 2026-10-10. |
| [Chef and Subarrays](https://www.codechef.com/problems/CHEFARRP) | `CodeChef` | `1041` | `chefAndSubarrays.js` | Key algorithmic application from Day 2026-10-10. |
| [WEC-REC](https://www.codechef.com/problems/WECREC) | `CodeChef` | `968` | `wECREC.js` | Key algorithmic application from Day 2026-10-10. |
| [Danny Wants To Know](https://www.codechef.com/problems/DANOW) | `CodeChef` | `1088` | `dannyWantsToKnow.js` | Key algorithmic application from Day 2026-10-10. |
| [Swapping Marks Digits](https://www.codechef.com/problems/SWMA) | `CodeChef` | `964` | `swappingMarksDigits.js` | Key algorithmic application from Day 2026-10-10. |
| [The Begining Era Of Cyberverse](https://www.codechef.com/problems/CYBV) | `CodeChef` | `964` | `theBeginingEraOfCyberverse.js` | Key algorithmic application from Day 2026-10-10. |
| [Triplet Maximization](https://www.codechef.com/problems/MAX123) | `CodeChef` | `994` | `tripletMaximization.js` | Key algorithmic application from Day 2026-10-10. |
| [TCS Examination](https://www.codechef.com/problems/EXAMTIME) | `CodeChef` | `1006` | `tCSExamination.js` | Key algorithmic application from Day 2026-10-10. |
| [Joining Date](https://www.codechef.com/problems/JOINING) | `CodeChef` | `970` | `joiningDate.js` | Key algorithmic application from Day 2026-10-10. |
| [Equal Difference](https://www.codechef.com/problems/EQSUM) | `CodeChef` | `979` | `equalDifference.js` | Key algorithmic application from Day 2026-10-10. |
| [Add 1 or 2 Game](https://www.codechef.com/problems/ADD12GAME) | `CodeChef` | `1030` | `add1Or2Game.js` | Key algorithmic application from Day 2026-10-10. |
| [String Task](https://codeforces.com/problemset/problem/118/A) | `Codeforces` | `1000` | `stringTask.js` | Key algorithmic application from Day 2026-10-11. |
| [New Year Candles](https://codeforces.com/problemset/problem/379/A) | `Codeforces` | `1000` | `newYearCandles.js` | Key algorithmic application from Day 2026-10-11. |
| [Lucky Sum of Digits](https://codeforces.com/problemset/problem/109/A) | `Codeforces` | `1000` | `luckySumOfDigits.js` | Key algorithmic application from Day 2026-10-11. |
| [Notepad#](https://codeforces.com/problemset/problem/1766/B) | `Codeforces` | `1000` | `notepad.js` | Key algorithmic application from Day 2026-10-11. |
| [Minimum Distance Between BST Nodes](https://leetcode.com/problems/minimum-distance-between-bst-nodes/) | `LeetCode` | `Easy` | `minimumDistanceBetweenBSTNodes.js` | Key algorithmic application from Day 2026-10-11. |
| [Consecutive Characters](https://leetcode.com/problems/consecutive-characters/) | `LeetCode` | `Easy` | `consecutiveCharacters.js` | Key algorithmic application from Day 2026-10-11. |
| [Special Array I](https://leetcode.com/problems/special-array-i/) | `LeetCode` | `Easy` | `specialArrayI.js` | Key algorithmic application from Day 2026-10-11. |
| [1-bit and 2-bit Characters](https://leetcode.com/problems/1-bit-and-2-bit-characters/) | `LeetCode` | `Easy` | `p1BitAnd2BitCharacters.js` | Key algorithmic application from Day 2026-10-11. |
| [Uncommon Words from Two Sentences](https://leetcode.com/problems/uncommon-words-from-two-sentences/) | `LeetCode` | `Easy` | `uncommonWordsFromTwoSentences.js` | Key algorithmic application from Day 2026-10-11. |
| [Contains Duplicate](https://leetcode.com/problems/contains-duplicate/) | `LeetCode` | `Easy` | `containsDuplicate.js` | Key algorithmic application from Day 2026-10-11. |
| [Remove Duplicates from Sorted Array](https://leetcode.com/problems/remove-duplicates-from-sorted-array/) | `LeetCode` | `Easy` | `removeDuplicatesFromSortedArray.js` | Key algorithmic application from Day 2026-10-11. |
| [Number of Segments in a String](https://leetcode.com/problems/number-of-segments-in-a-string/) | `LeetCode` | `Easy` | `numberOfSegmentsInAString.js` | Key algorithmic application from Day 2026-10-11. |
| [Maximum Product Difference Between Two Pairs](https://leetcode.com/problems/maximum-product-difference-between-two-pairs/) | `LeetCode` | `Easy` | `maximumProductDifferenceBetweenTwoPairs.js` | Key algorithmic application from Day 2026-10-11. |
| [Find Common Characters](https://leetcode.com/problems/find-common-characters/) | `LeetCode` | `Easy` | `findCommonCharacters.js` | Key algorithmic application from Day 2026-10-11. |
| [Ratio By 2](https://www.codechef.com/problems/RATIO2) | `CodeChef` | `1035` | `ratioBy2.js` | Key algorithmic application from Day 2026-10-11. |
| [Tekken](https://www.codechef.com/problems/TEKKEN) | `CodeChef` | `947` | `tekken.js` | Key algorithmic application from Day 2026-10-11. |
| [Hidden Numbers](https://www.codechef.com/problems/UWCOI21A) | `CodeChef` | `917` | `hiddenNumbers.js` | Key algorithmic application from Day 2026-10-11. |
| [Special Missions](https://www.codechef.com/problems/SPMISS) | `CodeChef` | `1026` | `specialMissions.js` | Key algorithmic application from Day 2026-10-11. |
| [Chef Diet](https://www.codechef.com/problems/DIET) | `CodeChef` | `1025` | `chefDiet.js` | Key algorithmic application from Day 2026-10-11. |
| [Bear and Ladder](https://www.codechef.com/problems/BRLADDER) | `CodeChef` | `999` | `bearAndLadder.js` | Key algorithmic application from Day 2026-10-11. |
| [Balls and Boxes](https://www.codechef.com/problems/BALLBOX) | `CodeChef` | `994` | `ballsAndBoxes.js` | Key algorithmic application from Day 2026-10-11. |
| [Chef and Two Strings](https://www.codechef.com/problems/CHEFSTLT) | `CodeChef` | `1036` | `chefAndTwoStrings.js` | Key algorithmic application from Day 2026-10-11. |
| [Zero Ones Equal One Zeros](https://www.codechef.com/problems/ZOOZ) | `CodeChef` | `1009` | `zeroOnesEqualOneZeros.js` | Key algorithmic application from Day 2026-10-11. |
| [First and Last](https://www.codechef.com/problems/FIRSTANDLAST) | `CodeChef` | `932` | `firstAndLast.js` | Key algorithmic application from Day 2026-10-11. |
| [X-Sum](https://codeforces.com/problemset/problem/1676/D) | `Codeforces` | `1000` | `xSum.js` | Key algorithmic application from Day 2026-10-12. |
| [Rooms and Staircases](https://codeforces.com/problemset/problem/1244/B) | `Codeforces` | `1000` | `roomsAndStaircases.js` | Key algorithmic application from Day 2026-10-12. |
| [Traffic Light](https://codeforces.com/problemset/problem/1744/C) | `Codeforces` | `1000` | `trafficLight.js` | Key algorithmic application from Day 2026-10-12. |
| [Matrix Game](https://codeforces.com/problemset/problem/1365/A) | `Codeforces` | `1100` | `matrixGame.js` | Key algorithmic application from Day 2026-10-12. |
| [Balanced Binary Tree](https://leetcode.com/problems/balanced-binary-tree/) | `LeetCode` | `Easy` | `balancedBinaryTree.js` | Key algorithmic application from Day 2026-10-12. |
| [Maximum Count of Positive Integer and Negative Integer](https://leetcode.com/problems/maximum-count-of-positive-integer-and-negative-integer/) | `LeetCode` | `Easy` | `maximumCountOfPositiveIntegerAndNegativeInteger.js` | Key algorithmic application from Day 2026-10-12. |
| [Find Lucky Integer in an Array](https://leetcode.com/problems/find-lucky-integer-in-an-array/) | `LeetCode` | `Easy` | `findLuckyIntegerInAnArray.js` | Key algorithmic application from Day 2026-10-12. |
| [Ugly Number](https://leetcode.com/problems/ugly-number/) | `LeetCode` | `Easy` | `uglyNumber.js` | Key algorithmic application from Day 2026-10-12. |
| [Find Mode in Binary Search Tree](https://leetcode.com/problems/find-mode-in-binary-search-tree/) | `LeetCode` | `Easy` | `findModeInBinarySearchTree.js` | Key algorithmic application from Day 2026-10-12. |
| [Add to Array-Form of Integer](https://leetcode.com/problems/add-to-array-form-of-integer/) | `LeetCode` | `Easy` | `addToArrayFormOfInteger.js` | Key algorithmic application from Day 2026-10-12. |
| [Defuse the Bomb](https://leetcode.com/problems/defuse-the-bomb/) | `LeetCode` | `Easy` | `defuseTheBomb.js` | Key algorithmic application from Day 2026-10-12. |
| [Find the Difference of Two Arrays](https://leetcode.com/problems/find-the-difference-of-two-arrays/) | `LeetCode` | `Easy` | `findTheDifferenceOfTwoArrays.js` | Key algorithmic application from Day 2026-10-12. |
| [Largest Number At Least Twice of Others](https://leetcode.com/problems/largest-number-at-least-twice-of-others/) | `LeetCode` | `Easy` | `largestNumberAtLeastTwiceOfOthers.js` | Key algorithmic application from Day 2026-10-12. |
| [Restrict Palindromes](https://www.codechef.com/problems/RESPAL) | `CodeChef` | `1133` | `restrictPalindromes.js` | Key algorithmic application from Day 2026-10-12. |
| [Little Elephant and Candies](https://www.codechef.com/problems/LECANDY) | `CodeChef` | `1141` | `littleElephantAndCandies.js` | Key algorithmic application from Day 2026-10-12. |
| [Dotify Playlist](https://www.codechef.com/problems/DOTIFYPLAY) | `CodeChef` | `1178` | `dotifyPlaylist.js` | Key algorithmic application from Day 2026-10-12. |
| [That Is My Score!](https://www.codechef.com/problems/WATSCORE) | `CodeChef` | `1094` | `thatIsMyScore.js` | Key algorithmic application from Day 2026-10-12. |
| [Chef and Game with Sequence](https://www.codechef.com/problems/L56GAME) | `CodeChef` | `1051` | `chefAndGameWithSequence.js` | Key algorithmic application from Day 2026-10-12. |
| [Equivalent Exchange](https://www.codechef.com/problems/EQEXCH) | `CodeChef` | `1019` | `equivalentExchange.js` | Key algorithmic application from Day 2026-10-12. |
| [Download file](https://www.codechef.com/problems/DWNLD) | `CodeChef` | `1147` | `downloadFile.js` | Key algorithmic application from Day 2026-10-12. |
| [Group Assignment](https://www.codechef.com/problems/GRPASSN) | `CodeChef` | `1092` | `groupAssignment.js` | Key algorithmic application from Day 2026-10-12. |
| [Asterisk-Minor Template](https://codeforces.com/problemset/problem/1796/B) | `Codeforces` | `1000` | `asteriskMinorTemplate.js` | Key algorithmic application from Day 2026-10-13. |
| [Bear and Finding Criminals](https://codeforces.com/problemset/problem/680/B) | `Codeforces` | `1000` | `bearAndFindingCriminals.js` | Key algorithmic application from Day 2026-10-13. |
| [Move to the End](https://codeforces.com/problemset/problem/2104/B) | `Codeforces` | `1000` | `moveToTheEnd.js` | Key algorithmic application from Day 2026-10-13. |
| [Deck of Cards](https://codeforces.com/problemset/problem/2145/B) | `Codeforces` | `1000` | `deckOfCards.js` | Key algorithmic application from Day 2026-10-13. |
| [Tavas and SaDDas](https://codeforces.com/problemset/problem/535/B) | `Codeforces` | `1100` | `tavasAndSaDDas.js` | Key algorithmic application from Day 2026-10-13. |
| [Binary Tree Preorder Traversal](https://leetcode.com/problems/binary-tree-preorder-traversal/) | `LeetCode` | `Easy` | `binaryTreePreorderTraversal.js` | Key algorithmic application from Day 2026-10-13. |
| [Shuffle the Array](https://leetcode.com/problems/shuffle-the-array/) | `LeetCode` | `Easy` | `shuffleTheArray.js` | Key algorithmic application from Day 2026-10-13. |
| [Count Odd Numbers in an Interval Range](https://leetcode.com/problems/count-odd-numbers-in-an-interval-range/) | `LeetCode` | `Easy` | `countOddNumbersInAnIntervalRange.js` | Key algorithmic application from Day 2026-10-13. |
| [Find the Index of the First Occurrence in a String](https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/) | `LeetCode` | `Easy` | `findTheIndexOfTheFirstOccurrenceInAString.js` | Key algorithmic application from Day 2026-10-13. |
| [Shift 2D Grid](https://leetcode.com/problems/shift-2d-grid/) | `LeetCode` | `Easy` | `shift2DGrid.js` | Key algorithmic application from Day 2026-10-13. |
| [Can Place Flowers](https://leetcode.com/problems/can-place-flowers/) | `LeetCode` | `Easy` | `canPlaceFlowers.js` | Key algorithmic application from Day 2026-10-13. |
| [Goat Latin](https://leetcode.com/problems/goat-latin/) | `LeetCode` | `Easy` | `goatLatin.js` | Key algorithmic application from Day 2026-10-13. |
| [Rotate String](https://leetcode.com/problems/rotate-string/) | `LeetCode` | `Easy` | `rotateString.js` | Key algorithmic application from Day 2026-10-13. |
| [First Bad Version](https://leetcode.com/problems/first-bad-version/) | `LeetCode` | `Easy` | `firstBadVersion.js` | Key algorithmic application from Day 2026-10-13. |
| [Time Needed to Buy Tickets](https://leetcode.com/problems/time-needed-to-buy-tickets/) | `LeetCode` | `Easy` | `timeNeededToBuyTickets.js` | Key algorithmic application from Day 2026-10-13. |
| [A - Books](https://www.codechef.com/problems/BIT2A) | `CodeChef` | `1175` | `aBooks.js` | Key algorithmic application from Day 2026-10-13. |
| [Friends Meetup](https://www.codechef.com/problems/FRIMEET) | `CodeChef` | `1098` | `friendsMeetup.js` | Key algorithmic application from Day 2026-10-13. |
| [Chefland Library](https://www.codechef.com/problems/BORROWBOOK) | `CodeChef` | `1058` | `cheflandLibrary.js` | Key algorithmic application from Day 2026-10-13. |
| [Chef and String](https://www.codechef.com/problems/XYSTR) | `CodeChef` | `1124` | `chefAndString.js` | Key algorithmic application from Day 2026-10-13. |
| [Tanu and Head-bob](https://www.codechef.com/problems/HEADBOB) | `CodeChef` | `1065` | `tanuAndHeadBob.js` | Key algorithmic application from Day 2026-10-13. |
| [Movie Weekend](https://www.codechef.com/problems/MOVIEWKN) | `CodeChef` | `1175` | `movieWeekend.js` | Key algorithmic application from Day 2026-10-13. |
| [Bear and Segment 01](https://www.codechef.com/problems/SEGM01) | `CodeChef` | `1150` | `bearAndSegment01.js` | Key algorithmic application from Day 2026-10-13. |
| [Weird Modulo Problem ](https://www.codechef.com/problems/EXUNA) | `CodeChef` | `1104` | `weirdModuloProblem.js` | Key algorithmic application from Day 2026-10-13. |
| [From heaven to earth](https://www.codechef.com/problems/ELEVSTRS) | `CodeChef` | `1066` | `fromHeavenToEarth.js` | Key algorithmic application from Day 2026-10-13. |
| [Large Square](https://www.codechef.com/problems/XLSQUARE) | `CodeChef` | `1160` | `largeSquare.js` | Key algorithmic application from Day 2026-10-13. |
| [Shuffle Hashing](https://codeforces.com/problemset/problem/1278/A) | `Codeforces` | `1000` | `shuffleHashing.js` | Key algorithmic application from Day 2026-10-14. |
| [Middle of the Contest](https://codeforces.com/problemset/problem/1133/A) | `Codeforces` | `1000` | `middleOfTheContest.js` | Key algorithmic application from Day 2026-10-14. |
| [Diverse Substring](https://codeforces.com/problemset/problem/1073/A) | `Codeforces` | `1000` | `diverseSubstring.js` | Key algorithmic application from Day 2026-10-14. |
| [Double-ended Strings](https://codeforces.com/problemset/problem/1506/C) | `Codeforces` | `1000` | `doubleEndedStrings.js` | Key algorithmic application from Day 2026-10-14. |
| [Delete Characters to Make Fancy String](https://leetcode.com/problems/delete-characters-to-make-fancy-string/) | `LeetCode` | `Easy` | `deleteCharactersToMakeFancyString.js` | Key algorithmic application from Day 2026-10-14. |
| [Design Parking System](https://leetcode.com/problems/design-parking-system/) | `LeetCode` | `Easy` | `designParkingSystem.js` | Key algorithmic application from Day 2026-10-14. |
| [Toeplitz Matrix](https://leetcode.com/problems/toeplitz-matrix/) | `LeetCode` | `Easy` | `toeplitzMatrix.js` | Key algorithmic application from Day 2026-10-14. |
| [Divide Array Into Equal Pairs](https://leetcode.com/problems/divide-array-into-equal-pairs/) | `LeetCode` | `Easy` | `divideArrayIntoEqualPairs.js` | Key algorithmic application from Day 2026-10-14. |
| [Count Number of Pairs With Absolute Difference K](https://leetcode.com/problems/count-number-of-pairs-with-absolute-difference-k/) | `LeetCode` | `Easy` | `countNumberOfPairsWithAbsoluteDifferenceK.js` | Key algorithmic application from Day 2026-10-14. |
| [Relative Sort Array](https://leetcode.com/problems/relative-sort-array/) | `LeetCode` | `Easy` | `relativeSortArray.js` | Key algorithmic application from Day 2026-10-14. |
| [Shortest Distance to a Character](https://leetcode.com/problems/shortest-distance-to-a-character/) | `LeetCode` | `Easy` | `shortestDistanceToACharacter.js` | Key algorithmic application from Day 2026-10-14. |
| [Count Equal and Divisible Pairs in an Array](https://leetcode.com/problems/count-equal-and-divisible-pairs-in-an-array/) | `LeetCode` | `Easy` | `countEqualAndDivisiblePairsInAnArray.js` | Key algorithmic application from Day 2026-10-14. |
| [Arranging Coins](https://leetcode.com/problems/arranging-coins/) | `LeetCode` | `Easy` | `arrangingCoins.js` | Key algorithmic application from Day 2026-10-14. |
| [Count the Digits That Divide a Number](https://leetcode.com/problems/count-the-digits-that-divide-a-number/) | `LeetCode` | `Easy` | `countTheDigitsThatDivideANumber.js` | Key algorithmic application from Day 2026-10-14. |
| [String protocol](https://www.codechef.com/problems/STRP) | `CodeChef` | `1065` | `stringProtocol.js` | Key algorithmic application from Day 2026-10-14. |
| [Dominant Element](https://www.codechef.com/problems/DOMINANT2) | `CodeChef` | `1171` | `dominantElement.js` | Key algorithmic application from Day 2026-10-14. |
| [Average of Three](https://www.codechef.com/problems/AVGOF3) | `CodeChef` | `1141` | `averageOfThree.js` | Key algorithmic application from Day 2026-10-14. |
| [Candy Love](https://www.codechef.com/problems/CNDLOVE) | `CodeChef` | `1054` | `candyLove.js` | Key algorithmic application from Day 2026-10-14. |
| [Chef and Serves](https://www.codechef.com/problems/CHSERVE) | `CodeChef` | `1101` | `chefAndServes.js` | Key algorithmic application from Day 2026-10-14. |
| [Ada and crayons](https://www.codechef.com/problems/ADACRA) | `CodeChef` | `1099` | `adaAndCrayons.js` | Key algorithmic application from Day 2026-10-14. |
| [AND Plus OR](https://www.codechef.com/problems/ANDOR) | `CodeChef` | `1151` | `aNDPlusOR.js` | Key algorithmic application from Day 2026-10-14. |
| [Three Way Communications](https://www.codechef.com/problems/COMM3) | `CodeChef` | `1083` | `threeWayCommunications.js` | Key algorithmic application from Day 2026-10-14. |
| [Minimum XOR](https://www.codechef.com/problems/MINMXOR) | `CodeChef` | `1154` | `minimumXOR.js` | Key algorithmic application from Day 2026-10-14. |
| [World Record](https://www.codechef.com/problems/BOLT) | `CodeChef` | `1128` | `worldRecord.js` | Key algorithmic application from Day 2026-10-14. |
| [Array Cancellation](https://codeforces.com/problemset/problem/1405/B) | `Codeforces` | `1000` | `arrayCancellation.js` | Key algorithmic application from Day 2026-10-15. |
| [Subsequence Addition (Easy Version)](https://codeforces.com/problemset/problem/1807/G1) | `Codeforces` | `1100` | `subsequenceAdditionEasyVersion.js` | Key algorithmic application from Day 2026-10-15. |
| [Sum of Left Leaves](https://leetcode.com/problems/sum-of-left-leaves/) | `LeetCode` | `Easy` | `sumOfLeftLeaves.js` | Key algorithmic application from Day 2026-10-15. |
| [License Key Formatting](https://leetcode.com/problems/license-key-formatting/) | `LeetCode` | `Easy` | `licenseKeyFormatting.js` | Key algorithmic application from Day 2026-10-15. |
| [Find Minimum Operations to Make All Elements Divisible by Three](https://leetcode.com/problems/find-minimum-operations-to-make-all-elements-divisible-by-three/) | `LeetCode` | `Easy` | `findMinimumOperationsToMakeAllElementsDivisibleByThree.js` | Key algorithmic application from Day 2026-10-15. |
| [Pass the Pillow](https://leetcode.com/problems/pass-the-pillow/) | `LeetCode` | `Easy` | `passThePillow.js` | Key algorithmic application from Day 2026-10-15. |
| [Find Target Indices After Sorting Array](https://leetcode.com/problems/find-target-indices-after-sorting-array/) | `LeetCode` | `Easy` | `findTargetIndicesAfterSortingArray.js` | Key algorithmic application from Day 2026-10-15. |
| [Number of Employees Who Met the Target](https://leetcode.com/problems/number-of-employees-who-met-the-target/) | `LeetCode` | `Easy` | `numberOfEmployeesWhoMetTheTarget.js` | Key algorithmic application from Day 2026-10-15. |
| [Middle of the Linked List](https://leetcode.com/problems/middle-of-the-linked-list/) | `LeetCode` | `Easy` | `middleOfTheLinkedList.js` | Key algorithmic application from Day 2026-10-15. |
| [Construct Uniform Parity Array I](https://leetcode.com/problems/construct-uniform-parity-array-i/) | `LeetCode` | `Easy` | `constructUniformParityArrayI.js` | Key algorithmic application from Day 2026-10-15. |
| [Element Appearing More Than 25% In Sorted Array](https://leetcode.com/problems/element-appearing-more-than-25-in-sorted-array/) | `LeetCode` | `Easy` | `elementAppearingMoreThan25InSortedArray.js` | Key algorithmic application from Day 2026-10-15. |
| [Min Cost Climbing Stairs](https://leetcode.com/problems/min-cost-climbing-stairs/) | `LeetCode` | `Easy` | `minCostClimbingStairs.js` | Key algorithmic application from Day 2026-10-15. |
| [Chef and Work](https://www.codechef.com/problems/CHEFNWRK) | `CodeChef` | `1185` | `chefAndWork.js` | Key algorithmic application from Day 2026-10-15. |
| [Journey of the Knight](https://www.codechef.com/problems/KNIGHT2) | `CodeChef` | `1144` | `journeyOfTheKnight.js` | Key algorithmic application from Day 2026-10-15. |
| [Make Permutation](https://www.codechef.com/problems/MAKEPERM) | `CodeChef` | `1200` | `makePermutation.js` | Key algorithmic application from Day 2026-10-15. |
| [Ordered Distances](https://www.codechef.com/problems/ORDDIST) | `CodeChef` | `1112` | `orderedDistances.js` | Key algorithmic application from Day 2026-10-15. |
| [Another String](https://www.codechef.com/problems/ANOTSTR) | `CodeChef` | `1140` | `anotherString.js` | Key algorithmic application from Day 2026-10-15. |
| [Equal Elements](https://www.codechef.com/problems/EQUALELE) | `CodeChef` | `1123` | `equalElements.js` | Key algorithmic application from Day 2026-10-15. |
| [Sum to 0](https://www.codechef.com/problems/SUM0) | `CodeChef` | `1023` | `sumTo0.js` | Key algorithmic application from Day 2026-10-15. |
| [Encoding Message](https://www.codechef.com/problems/ENCMSG) | `CodeChef` | `1027` | `encodingMessage.js` | Key algorithmic application from Day 2026-10-15. |
| [No Odd Sum](https://www.codechef.com/problems/NODDSM) | `CodeChef` | `1041` | `noOddSum.js` | Key algorithmic application from Day 2026-10-15. |
| [Monsters Attack!](https://codeforces.com/problemset/problem/1923/B) | `Codeforces` | `1100` | `monstersAttack.js` | Key algorithmic application from Day 2026-10-16. |
| [Reverse Linked List](https://leetcode.com/problems/reverse-linked-list/) | `LeetCode` | `Easy` | `reverseLinkedList.js` | Key algorithmic application from Day 2026-10-16. |
| [Minimum Bit Flips to Convert Number](https://leetcode.com/problems/minimum-bit-flips-to-convert-number/) | `LeetCode` | `Easy` | `minimumBitFlipsToConvertNumber.js` | Key algorithmic application from Day 2026-10-16. |
| [Minimum Index Sum of Two Lists](https://leetcode.com/problems/minimum-index-sum-of-two-lists/) | `LeetCode` | `Easy` | `minimumIndexSumOfTwoLists.js` | Key algorithmic application from Day 2026-10-16. |
| [Merge Sorted Array](https://leetcode.com/problems/merge-sorted-array/) | `LeetCode` | `Easy` | `mergeSortedArray.js` | Key algorithmic application from Day 2026-10-16. |
| [Find a Corresponding Node of a Binary Tree in a Clone of That Tree](https://leetcode.com/problems/find-a-corresponding-node-of-a-binary-tree-in-a-clone-of-that-tree/) | `LeetCode` | `Easy` | `findACorrespondingNodeOfABinaryTreeInACloneOfThatTree.js` | Key algorithmic application from Day 2026-10-16. |
| [Second Minimum Node In a Binary Tree](https://leetcode.com/problems/second-minimum-node-in-a-binary-tree/) | `LeetCode` | `Easy` | `secondMinimumNodeInABinaryTree.js` | Key algorithmic application from Day 2026-10-16. |
| [The K Weakest Rows in a Matrix](https://leetcode.com/problems/the-k-weakest-rows-in-a-matrix/) | `LeetCode` | `Easy` | `theKWeakestRowsInAMatrix.js` | Key algorithmic application from Day 2026-10-16. |
| [Sum of Digits of String After Convert](https://leetcode.com/problems/sum-of-digits-of-string-after-convert/) | `LeetCode` | `Easy` | `sumOfDigitsOfStringAfterConvert.js` | Key algorithmic application from Day 2026-10-16. |
| [Summary Ranges](https://leetcode.com/problems/summary-ranges/) | `LeetCode` | `Easy` | `summaryRanges.js` | Key algorithmic application from Day 2026-10-16. |
| [Maximum Units on a Truck](https://leetcode.com/problems/maximum-units-on-a-truck/) | `LeetCode` | `Easy` | `maximumUnitsOnATruck.js` | Key algorithmic application from Day 2026-10-16. |
| [Chef and Employment Test](https://www.codechef.com/problems/CK87MEDI) | `CodeChef` | `1142` | `chefAndEmploymentTest.js` | Key algorithmic application from Day 2026-10-16. |
| [Invert And Equalize](https://www.codechef.com/problems/INVEQ) | `CodeChef` | `1102` | `invertAndEqualize.js` | Key algorithmic application from Day 2026-10-16. |
| [Palindrome Flipping](https://www.codechef.com/problems/FLIPPAL) | `CodeChef` | `1173` | `palindromeFlipping.js` | Key algorithmic application from Day 2026-10-16. |
| [OR Permutation](https://www.codechef.com/problems/PERMOR) | `CodeChef` | `1196` | `oRPermutation.js` | Key algorithmic application from Day 2026-10-16. |
| [One Down](https://www.codechef.com/problems/FSTS) | `CodeChef` | `1119` | `oneDown.js` | Key algorithmic application from Day 2026-10-16. |
| [Magic Mirror](https://www.codechef.com/problems/MIRRIM) | `CodeChef` | `1178` | `magicMirror.js` | Key algorithmic application from Day 2026-10-16. |
| [Packaging Cupcakes](https://www.codechef.com/problems/MUFFINS3) | `CodeChef` | `1023` | `packagingCupcakes.js` | Key algorithmic application from Day 2026-10-16. |
| [Prime Reversal](https://www.codechef.com/problems/PRIMEREVERSE) | `CodeChef` | `1053` | `primeReversal.js` | Key algorithmic application from Day 2026-10-16. |
| [Permutation Construct](https://www.codechef.com/problems/PERMCON) | `CodeChef` | `1166` | `permutationConstruct.js` | Key algorithmic application from Day 2026-10-16. |
| [Chef and Steps](https://www.codechef.com/problems/CHEFSTEP) | `CodeChef` | `1110` | `chefAndSteps.js` | Key algorithmic application from Day 2026-10-16. |
| [The Clock](https://codeforces.com/problemset/problem/1692/D) | `Codeforces` | `1100` | `theClock.js` | Key algorithmic application from Day 2026-10-17. |
| [Vicious Labyrinth](https://codeforces.com/problemset/problem/2078/B) | `Codeforces` | `1100` | `viciousLabyrinth.js` | Key algorithmic application from Day 2026-10-17. |
| [Initial Bet](https://codeforces.com/problemset/problem/478/A) | `Codeforces` | `1100` | `initialBet.js` | Key algorithmic application from Day 2026-10-17. |
| [Airport](https://codeforces.com/problemset/problem/218/B) | `Codeforces` | `1100` | `airport.js` | Key algorithmic application from Day 2026-10-17. |
| [Valid Parentheses](https://leetcode.com/problems/valid-parentheses/) | `LeetCode` | `Easy` | `validParentheses.js` | Key algorithmic application from Day 2026-10-17. |
| [Fibonacci Number](https://leetcode.com/problems/fibonacci-number/) | `LeetCode` | `Easy` | `fibonacciNumber.js` | Key algorithmic application from Day 2026-10-17. |
| [Height Checker](https://leetcode.com/problems/height-checker/) | `LeetCode` | `Easy` | `heightChecker.js` | Key algorithmic application from Day 2026-10-17. |
| [Remove Element](https://leetcode.com/problems/remove-element/) | `LeetCode` | `Easy` | `removeElement.js` | Key algorithmic application from Day 2026-10-17. |
| [Maximum Nesting Depth of the Parentheses](https://leetcode.com/problems/maximum-nesting-depth-of-the-parentheses/) | `LeetCode` | `Easy` | `maximumNestingDepthOfTheParentheses.js` | Key algorithmic application from Day 2026-10-17. |
| [Running Sum of 1d Array](https://leetcode.com/problems/running-sum-of-1d-array/) | `LeetCode` | `Easy` | `runningSumOf1dArray.js` | Key algorithmic application from Day 2026-10-17. |
| [Count Operations to Obtain Zero](https://leetcode.com/problems/count-operations-to-obtain-zero/) | `LeetCode` | `Easy` | `countOperationsToObtainZero.js` | Key algorithmic application from Day 2026-10-17. |
| [Find Closest Person](https://leetcode.com/problems/find-closest-person/) | `LeetCode` | `Easy` | `findClosestPerson.js` | Key algorithmic application from Day 2026-10-17. |
| [Sum of All Odd Length Subarrays](https://leetcode.com/problems/sum-of-all-odd-length-subarrays/) | `LeetCode` | `Easy` | `sumOfAllOddLengthSubarrays.js` | Key algorithmic application from Day 2026-10-17. |
| [Distribute Elements Into Two Arrays I](https://leetcode.com/problems/distribute-elements-into-two-arrays-i/) | `LeetCode` | `Easy` | `distributeElementsIntoTwoArraysI.js` | Key algorithmic application from Day 2026-10-17. |
| [Conveyor Belt](https://www.codechef.com/problems/CONVEYOR) | `CodeChef` | `1034` | `conveyorBelt.js` | Key algorithmic application from Day 2026-10-17. |
| [Infernos](https://www.codechef.com/problems/INFERNO) | `CodeChef` | `1162` | `infernos.js` | Key algorithmic application from Day 2026-10-17. |
| [Distinct Opposite Sums](https://www.codechef.com/problems/DISTOPPSUMS) | `CodeChef` | `1135` | `distinctOppositeSums.js` | Key algorithmic application from Day 2026-10-17. |
| [Weeding](https://www.codechef.com/problems/WEEDING) | `CodeChef` | `1119` | `weeding.js` | Key algorithmic application from Day 2026-10-17. |
| [Equal Strings](https://www.codechef.com/problems/EQUALSTRING) | `CodeChef` | `1092` | `equalStrings.js` | Key algorithmic application from Day 2026-10-17. |
| [Chocolate Distribution](https://www.codechef.com/problems/CHOCOCHEF) | `CodeChef` | `1104` | `chocolateDistribution.js` | Key algorithmic application from Day 2026-10-17. |
| [Mark Points](https://www.codechef.com/problems/MARKP) | `CodeChef` | `1064` | `markPoints.js` | Key algorithmic application from Day 2026-10-17. |
| [Airline Restrictions](https://www.codechef.com/problems/AIRLINE) | `CodeChef` | `1042` | `airlineRestrictions.js` | Key algorithmic application from Day 2026-10-17. |
| [Covid and Theatre Tickets](https://www.codechef.com/problems/COVID_19) | `CodeChef` | `1077` | `covidAndTheatreTickets.js` | Key algorithmic application from Day 2026-10-17. |
| [Retrieve the Array](https://www.codechef.com/problems/ARRAYRET) | `CodeChef` | `1193` | `retrieveTheArray.js` | Key algorithmic application from Day 2026-10-17. |
| [Maximum Even Sum](https://codeforces.com/problemset/problem/2137/C) | `Codeforces` | `1100` | `maximumEvenSum.js` | Key algorithmic application from Day 2026-10-18. |
| [Ternary String](https://codeforces.com/problemset/problem/1354/B) | `Codeforces` | `1200` | `ternaryString.js` | Key algorithmic application from Day 2026-10-18. |
| [GCD of Odd and Even Sums](https://leetcode.com/problems/gcd-of-odd-and-even-sums/) | `LeetCode` | `Easy` | `gCDOfOddAndEvenSums.js` | Key algorithmic application from Day 2026-10-18. |
| [Self Dividing Numbers](https://leetcode.com/problems/self-dividing-numbers/) | `LeetCode` | `Easy` | `selfDividingNumbers.js` | Key algorithmic application from Day 2026-10-18. |
| [Minimum Operations to Make Array Sum Divisible by K](https://leetcode.com/problems/minimum-operations-to-make-array-sum-divisible-by-k/) | `LeetCode` | `Easy` | `minimumOperationsToMakeArraySumDivisibleByK.js` | Key algorithmic application from Day 2026-10-18. |
| [Design HashMap](https://leetcode.com/problems/design-hashmap/) | `LeetCode` | `Easy` | `designHashMap.js` | Key algorithmic application from Day 2026-10-18. |
| [Find All Numbers Disappeared in an Array](https://leetcode.com/problems/find-all-numbers-disappeared-in-an-array/) | `LeetCode` | `Easy` | `findAllNumbersDisappearedInAnArray.js` | Key algorithmic application from Day 2026-10-18. |
| [Longest Palindrome](https://leetcode.com/problems/longest-palindrome/) | `LeetCode` | `Easy` | `longestPalindrome.js` | Key algorithmic application from Day 2026-10-18. |
| [Matrix Diagonal Sum](https://leetcode.com/problems/matrix-diagonal-sum/) | `LeetCode` | `Easy` | `matrixDiagonalSum.js` | Key algorithmic application from Day 2026-10-18. |
| [Find Most Frequent Vowel and Consonant](https://leetcode.com/problems/find-most-frequent-vowel-and-consonant/) | `LeetCode` | `Easy` | `findMostFrequentVowelAndConsonant.js` | Key algorithmic application from Day 2026-10-18. |
| [Longest Strictly Increasing or Strictly Decreasing Subarray](https://leetcode.com/problems/longest-strictly-increasing-or-strictly-decreasing-subarray/) | `LeetCode` | `Easy` | `longestStrictlyIncreasingOrStrictlyDecreasingSubarray.js` | Key algorithmic application from Day 2026-10-18. |
| [N-ary Tree Postorder Traversal](https://leetcode.com/problems/n-ary-tree-postorder-traversal/) | `LeetCode` | `Easy` | `nAryTreePostorderTraversal.js` | Key algorithmic application from Day 2026-10-18. |
| [Maximise Adjacent Sum](https://www.codechef.com/problems/MAXADJSUM) | `CodeChef` | `1118` | `maximiseAdjacentSum.js` | Key algorithmic application from Day 2026-10-18. |
| [The One Where It All Began](https://www.codechef.com/problems/S01E01) | `CodeChef` | `1106` | `theOneWhereItAllBegan.js` | Key algorithmic application from Day 2026-10-18. |
| [Streak Star](https://www.codechef.com/problems/STKSTR) | `CodeChef` | `1129` | `streakStar.js` | Key algorithmic application from Day 2026-10-18. |
| [Final Sum](https://www.codechef.com/problems/FINALSUM) | `CodeChef` | `1145` | `finalSum.js` | Key algorithmic application from Day 2026-10-18. |
| [Equal Card Game](https://www.codechef.com/problems/EQCARDGAME) | `CodeChef` | `1058` | `equalCardGame.js` | Key algorithmic application from Day 2026-10-18. |
| [Travel Pass](https://www.codechef.com/problems/TRAVELPS) | `CodeChef` | `1118` | `travelPass.js` | Key algorithmic application from Day 2026-10-18. |
| [Chef And Coloring](https://www.codechef.com/problems/COLOR) | `CodeChef` | `1148` | `chefAndColoring.js` | Key algorithmic application from Day 2026-10-18. |
| [Flip Prefix](https://www.codechef.com/problems/FLIPPRE) | `CodeChef` | `1148` | `flipPrefix.js` | Key algorithmic application from Day 2026-10-18. |
| [Placing 01 And 10](https://www.codechef.com/problems/PLACE0110) | `CodeChef` | `1114` | `placing01And10.js` | Key algorithmic application from Day 2026-10-18. |
| [Medel](https://www.codechef.com/problems/MDL) | `CodeChef` | `1139` | `medel.js` | Key algorithmic application from Day 2026-10-18. |
| [Good Number](https://codeforces.com/problemset/problem/365/A) | `Codeforces` | `1100` | `goodNumber.js` | Key algorithmic application from Day 2026-10-19. |
| [All Pairs Segments](https://codeforces.com/problemset/problem/2019/B) | `Codeforces` | `1200` | `allPairsSegments.js` | Key algorithmic application from Day 2026-10-19. |
| [Spiral Matrix II](https://leetcode.com/problems/spiral-matrix-ii/) | `LeetCode` | `Medium` | `spiralMatrixII.js` | Key algorithmic application from Day 2026-10-19. |
| [Network Delay Time](https://leetcode.com/problems/network-delay-time/) | `LeetCode` | `Medium` | `networkDelayTime.js` | Key algorithmic application from Day 2026-10-19. |
| [Jump Game II](https://leetcode.com/problems/jump-game-ii/) | `LeetCode` | `Medium` | `jumpGameII.js` | Key algorithmic application from Day 2026-10-19. |
| [Is Graph Bipartite?](https://leetcode.com/problems/is-graph-bipartite/) | `LeetCode` | `Medium` | `isGraphBipartite.js` | Key algorithmic application from Day 2026-10-19. |
| [Find All Duplicates in an Array](https://leetcode.com/problems/find-all-duplicates-in-an-array/) | `LeetCode` | `Medium` | `findAllDuplicatesInAnArray.js` | Key algorithmic application from Day 2026-10-19. |
| [Remove Duplicates from Sorted List II](https://leetcode.com/problems/remove-duplicates-from-sorted-list-ii/) | `LeetCode` | `Medium` | `removeDuplicatesFromSortedListII.js` | Key algorithmic application from Day 2026-10-19. |
| [Find First and Last Position of Element in Sorted Array](https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/) | `LeetCode` | `Medium` | `findFirstAndLastPositionOfElementInSortedArray.js` | Key algorithmic application from Day 2026-10-19. |
| [Course Schedule II](https://leetcode.com/problems/course-schedule-ii/) | `LeetCode` | `Medium` | `courseScheduleII.js` | Key algorithmic application from Day 2026-10-19. |
| [Pow(x, n)](https://leetcode.com/problems/powx-n/) | `LeetCode` | `Medium` | `powXN.js` | Key algorithmic application from Day 2026-10-19. |
| [Kth Smallest Element in a BST](https://leetcode.com/problems/kth-smallest-element-in-a-bst/) | `LeetCode` | `Medium` | `kthSmallestElementInABST.js` | Key algorithmic application from Day 2026-10-19. |
| [Maximum Alternating Sum](https://www.codechef.com/problems/MXALT) | `CodeChef` | `1111` | `maximumAlternatingSum.js` | Key algorithmic application from Day 2026-10-19. |
| [Superincreasing](https://www.codechef.com/problems/SUPINC) | `CodeChef` | `1201` | `superincreasing.js` | Key algorithmic application from Day 2026-10-19. |
| [Find Your Gift](https://www.codechef.com/problems/GIFTSRC) | `CodeChef` | `1157` | `findYourGift.js` | Key algorithmic application from Day 2026-10-19. |
| [Drumpf for President!](https://www.codechef.com/problems/STUDVOTE) | `CodeChef` | `1205` | `drumpfForPresident.js` | Key algorithmic application from Day 2026-10-19. |
| [Three Boxes](https://www.codechef.com/problems/THREEBOX) | `CodeChef` | `1183` | `threeBoxes.js` | Key algorithmic application from Day 2026-10-19. |
| [Reduce to Single Element Array](https://www.codechef.com/problems/DSCPPAS266) | `CodeChef` | `1150` | `reduceToSingleElementArray.js` | Key algorithmic application from Day 2026-10-19. |
| [Printing Binary Array](https://www.codechef.com/problems/PRINTINGBIN) | `CodeChef` | `1130` | `printingBinaryArray.js` | Key algorithmic application from Day 2026-10-19. |
| [Chef and Mean  ](https://www.codechef.com/problems/CHFM) | `CodeChef` | `1229` | `chefAndMean.js` | Key algorithmic application from Day 2026-10-19. |
| [Ada and Dishes](https://www.codechef.com/problems/ADADISH) | `CodeChef` | `1237` | `adaAndDishes.js` | Key algorithmic application from Day 2026-10-19. |
| [Carrot Cakes](https://codeforces.com/problemset/problem/799/A) | `Codeforces` | `1100` | `carrotCakes.js` | Key algorithmic application from Day 2026-10-20. |
| [Large Addition](https://codeforces.com/problemset/problem/1984/B) | `Codeforces` | `1100` | `largeAddition.js` | Key algorithmic application from Day 2026-10-20. |
| [Level Statistics](https://codeforces.com/problemset/problem/1334/A) | `Codeforces` | `1200` | `levelStatistics.js` | Key algorithmic application from Day 2026-10-20. |
| [Permutations II](https://leetcode.com/problems/permutations-ii/) | `LeetCode` | `Medium` | `permutationsII.js` | Key algorithmic application from Day 2026-10-20. |
| [Delete Node in a BST](https://leetcode.com/problems/delete-node-in-a-bst/) | `LeetCode` | `Medium` | `deleteNodeInABST.js` | Key algorithmic application from Day 2026-10-20. |
| [Unique Paths](https://leetcode.com/problems/unique-paths/) | `LeetCode` | `Medium` | `uniquePaths.js` | Key algorithmic application from Day 2026-10-20. |
| [Valid Sudoku](https://leetcode.com/problems/valid-sudoku/) | `LeetCode` | `Medium` | `validSudoku.js` | Key algorithmic application from Day 2026-10-20. |
| [All Nodes Distance K in Binary Tree](https://leetcode.com/problems/all-nodes-distance-k-in-binary-tree/) | `LeetCode` | `Medium` | `allNodesDistanceKInBinaryTree.js` | Key algorithmic application from Day 2026-10-20. |
| [Max Number of K-Sum Pairs](https://leetcode.com/problems/max-number-of-k-sum-pairs/) | `LeetCode` | `Medium` | `maxNumberOfKSumPairs.js` | Key algorithmic application from Day 2026-10-20. |
| [Search in Rotated Sorted Array](https://leetcode.com/problems/search-in-rotated-sorted-array/) | `LeetCode` | `Medium` | `searchInRotatedSortedArray.js` | Key algorithmic application from Day 2026-10-20. |
| [Single Element in a Sorted Array](https://leetcode.com/problems/single-element-in-a-sorted-array/) | `LeetCode` | `Medium` | `singleElementInASortedArray.js` | Key algorithmic application from Day 2026-10-20. |
| [Valid Parenthesis String](https://leetcode.com/problems/valid-parenthesis-string/) | `LeetCode` | `Medium` | `validParenthesisString.js` | Key algorithmic application from Day 2026-10-20. |
| [Lazy Jem](https://www.codechef.com/problems/TALAZY) | `CodeChef` | `1120` | `lazyJem.js` | Key algorithmic application from Day 2026-10-20. |
| [Sign Moves](https://www.codechef.com/problems/SIGNMOVE) | `CodeChef` | `1126` | `signMoves.js` | Key algorithmic application from Day 2026-10-20. |
| [Make Money](https://www.codechef.com/problems/MAKEMONEY) | `CodeChef` | `1101` | `makeMoney.js` | Key algorithmic application from Day 2026-10-20. |
| [To Divide or Not To Divide](https://www.codechef.com/problems/DIVAB) | `CodeChef` | `1224` | `toDivideOrNotToDivide.js` | Key algorithmic application from Day 2026-10-20. |
| [Rock Paper Scissors](https://www.codechef.com/problems/ROCPAPSCI) | `CodeChef` | `1220` | `rockPaperScissors.js` | Key algorithmic application from Day 2026-10-20. |
| [New Piece](https://www.codechef.com/problems/NEWPIECE) | `CodeChef` | `1216` | `newPiece.js` | Key algorithmic application from Day 2026-10-20. |
| [Disabled King](https://www.codechef.com/problems/DISABLEDKING) | `CodeChef` | `1237` | `disabledKing.js` | Key algorithmic application from Day 2026-10-20. |
| [Single Operation Part 1](https://www.codechef.com/problems/SINGLEOP1) | `CodeChef` | `1217` | `singleOperationPart1.js` | Key algorithmic application from Day 2026-10-20. |
| [Chef vs Doof](https://www.codechef.com/problems/CLLCM) | `CodeChef` | `1108` | `chefVsDoof.js` | Key algorithmic application from Day 2026-10-20. |
| [Christmas Candy](https://www.codechef.com/problems/CHRISCANDY) | `CodeChef` | `1214` | `christmasCandy.js` | Key algorithmic application from Day 2026-10-20. |
| [Medians](https://codeforces.com/problemset/problem/2032/B) | `Codeforces` | `1100` | `medians.js` | Key algorithmic application from Day 2026-10-21. |
| [Longest Repeating Character Replacement](https://leetcode.com/problems/longest-repeating-character-replacement/) | `LeetCode` | `Medium` | `longestRepeatingCharacterReplacement.js` | Key algorithmic application from Day 2026-10-21. |
| [Diagonal Traverse](https://leetcode.com/problems/diagonal-traverse/) | `LeetCode` | `Medium` | `diagonalTraverse.js` | Key algorithmic application from Day 2026-10-21. |
| [Longest Substring Without Repeating Characters](https://leetcode.com/problems/longest-substring-without-repeating-characters/) | `LeetCode` | `Medium` | `longestSubstringWithoutRepeatingCharacters.js` | Key algorithmic application from Day 2026-10-21. |
| [Maximal Square](https://leetcode.com/problems/maximal-square/) | `LeetCode` | `Medium` | `maximalSquare.js` | Key algorithmic application from Day 2026-10-21. |
| [Find Minimum in Rotated Sorted Array](https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/) | `LeetCode` | `Medium` | `findMinimumInRotatedSortedArray.js` | Key algorithmic application from Day 2026-10-21. |
| [Remove K Digits](https://leetcode.com/problems/remove-k-digits/) | `LeetCode` | `Medium` | `removeKDigits.js` | Key algorithmic application from Day 2026-10-21. |
| [Sum of Two Integers](https://leetcode.com/problems/sum-of-two-integers/) | `LeetCode` | `Medium` | `sumOfTwoIntegers.js` | Key algorithmic application from Day 2026-10-21. |
| [Find Eventual Safe States](https://leetcode.com/problems/find-eventual-safe-states/) | `LeetCode` | `Medium` | `findEventualSafeStates.js` | Key algorithmic application from Day 2026-10-21. |
| [Gas Station](https://leetcode.com/problems/gas-station/) | `LeetCode` | `Medium` | `gasStation.js` | Key algorithmic application from Day 2026-10-21. |
| [Maximum Product Subarray](https://leetcode.com/problems/maximum-product-subarray/) | `LeetCode` | `Medium` | `maximumProductSubarray.js` | Key algorithmic application from Day 2026-10-21. |
| [Tourist Translations](https://www.codechef.com/problems/TOTR) | `CodeChef` | `1252` | `touristTranslations.js` | Key algorithmic application from Day 2026-10-21. |
| [Chef and Proportion](https://www.codechef.com/problems/CHEFCBA) | `CodeChef` | `1122` | `chefAndProportion.js` | Key algorithmic application from Day 2026-10-21. |
| [Divisible by i ](https://www.codechef.com/problems/DIVBYI) | `CodeChef` | `1184` | `divisibleByI.js` | Key algorithmic application from Day 2026-10-21. |
| [Add Two Numbers (Linked List)](https://www.codechef.com/problems/ADDTWOLL) | `CodeChef` | `1150` | `addTwoNumbersLinkedList.js` | Key algorithmic application from Day 2026-10-21. |
| [OR Operations](https://www.codechef.com/problems/OROPS) | `CodeChef` | `1245` | `oROperations.js` | Key algorithmic application from Day 2026-10-21. |
| [Chef and Coupon](https://www.codechef.com/problems/COUPON2) | `CodeChef` | `1222` | `chefAndCoupon.js` | Key algorithmic application from Day 2026-10-21. |
| [Xenny and Alternating Tasks](https://www.codechef.com/problems/XENTASK) | `CodeChef` | `1110` | `xennyAndAlternatingTasks.js` | Key algorithmic application from Day 2026-10-21. |
| [Sale](https://www.codechef.com/problems/FINALSALE) | `CodeChef` | `1180` | `sale.js` | Key algorithmic application from Day 2026-10-21. |
| [Luigi and Uniformity](https://www.codechef.com/problems/DIVIDEMAKEEQ) | `CodeChef` | `1185` | `luigiAndUniformity.js` | Key algorithmic application from Day 2026-10-21. |
| [Lift Requests](https://www.codechef.com/problems/LIFTME) | `CodeChef` | `1247` | `liftRequests.js` | Key algorithmic application from Day 2026-10-21. |
| [Fedor and New Game](https://codeforces.com/problemset/problem/467/B) | `Codeforces` | `1100` | `fedorAndNewGame.js` | Key algorithmic application from Day 2026-10-22. |
| [Rank List](https://codeforces.com/problemset/problem/166/A) | `Codeforces` | `1100` | `rankList.js` | Key algorithmic application from Day 2026-10-22. |
| [Yet Another Card Deck](https://codeforces.com/problemset/problem/1511/C) | `Codeforces` | `1100` | `yetAnotherCardDeck.js` | Key algorithmic application from Day 2026-10-22. |
| [Christmas Spruce](https://codeforces.com/problemset/problem/913/B) | `Codeforces` | `1200` | `christmasSpruce.js` | Key algorithmic application from Day 2026-10-22. |
| [AccurateLee](https://codeforces.com/problemset/problem/1369/B) | `Codeforces` | `1200` | `accurateLee.js` | Key algorithmic application from Day 2026-10-22. |
| [Count Complete Tree Nodes](https://leetcode.com/problems/count-complete-tree-nodes/) | `LeetCode` | `Medium` | `countCompleteTreeNodes.js` | Key algorithmic application from Day 2026-10-22. |
| [House Robber III](https://leetcode.com/problems/house-robber-iii/) | `LeetCode` | `Medium` | `houseRobberIII.js` | Key algorithmic application from Day 2026-10-22. |
| [Accounts Merge](https://leetcode.com/problems/accounts-merge/) | `LeetCode` | `Medium` | `accountsMerge.js` | Key algorithmic application from Day 2026-10-22. |
| [Rotate Image](https://leetcode.com/problems/rotate-image/) | `LeetCode` | `Medium` | `rotateImage.js` | Key algorithmic application from Day 2026-10-22. |
| [All Paths From Source to Target](https://leetcode.com/problems/all-paths-from-source-to-target/) | `LeetCode` | `Medium` | `allPathsFromSourceToTarget.js` | Key algorithmic application from Day 2026-10-22. |
| [Capacity To Ship Packages Within D Days](https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/) | `LeetCode` | `Medium` | `capacityToShipPackagesWithinDDays.js` | Key algorithmic application from Day 2026-10-22. |
| [Boats to Save People](https://leetcode.com/problems/boats-to-save-people/) | `LeetCode` | `Medium` | `boatsToSavePeople.js` | Key algorithmic application from Day 2026-10-22. |
| [Minimum Size Subarray Sum](https://leetcode.com/problems/minimum-size-subarray-sum/) | `LeetCode` | `Medium` | `minimumSizeSubarraySum.js` | Key algorithmic application from Day 2026-10-22. |
| [Remove Nth Node From End of List](https://leetcode.com/problems/remove-nth-node-from-end-of-list/) | `LeetCode` | `Medium` | `removeNthNodeFromEndOfList.js` | Key algorithmic application from Day 2026-10-22. |
| [Best Time to Buy and Sell Stock with Cooldown](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown/) | `LeetCode` | `Medium` | `bestTimeToBuyAndSellStockWithCooldown.js` | Key algorithmic application from Day 2026-10-22. |
| [Chef in Fantasy League](https://www.codechef.com/problems/FFL) | `CodeChef` | `1225` | `chefInFantasyLeague.js` | Key algorithmic application from Day 2026-10-22. |
| [Equal Coins](https://www.codechef.com/problems/EQUALCOIN) | `CodeChef` | `1233` | `equalCoins.js` | Key algorithmic application from Day 2026-10-22. |
| [Chef and His Apartment Dues](https://www.codechef.com/problems/CHEFAPAR) | `CodeChef` | `1238` | `chefAndHisApartmentDues.js` | Key algorithmic application from Day 2026-10-22. |
| [Minimum Distance Between Two Nodes](https://www.codechef.com/problems/CHEFDIST) | `CodeChef` | `1250` | `minimumDistanceBetweenTwoNodes.js` | Key algorithmic application from Day 2026-10-22. |
| [Valid Minimum](https://www.codechef.com/problems/VALIDMIN) | `CodeChef` | `1132` | `validMinimum.js` | Key algorithmic application from Day 2026-10-22. |
| [Food Resources](https://www.codechef.com/problems/FOODRES) | `CodeChef` | `1235` | `foodResources.js` | Key algorithmic application from Day 2026-10-22. |
| [Cool Name](https://www.codechef.com/problems/CALPOWER) | `CodeChef` | `1223` | `coolName.js` | Key algorithmic application from Day 2026-10-22. |
| [Two Pile Game](https://www.codechef.com/problems/TWOPLG) | `CodeChef` | `1189` | `twoPileGame.js` | Key algorithmic application from Day 2026-10-22. |
| [Little Chef and Sums](https://www.codechef.com/problems/CHEFSUM) | `CodeChef` | `1252` | `littleChefAndSums.js` | Key algorithmic application from Day 2026-10-22. |
| [The One with Russ](https://www.codechef.com/problems/S02E10) | `CodeChef` | `1230` | `theOneWithRuss.js` | Key algorithmic application from Day 2026-10-22. |
| [Building Permutation](https://codeforces.com/problemset/problem/285/C) | `Codeforces` | `1200` | `buildingPermutation.js` | Key algorithmic application from Day 2026-10-23. |
| [Chloe and the sequence ](https://codeforces.com/problemset/problem/743/B) | `Codeforces` | `1200` | `chloeAndTheSequence.js` | Key algorithmic application from Day 2026-10-23. |
| [Fall Down](https://codeforces.com/problemset/problem/1669/G) | `Codeforces` | `1200` | `fallDown.js` | Key algorithmic application from Day 2026-10-23. |
| [Permutation Transformation](https://codeforces.com/problemset/problem/1490/D) | `Codeforces` | `1200` | `permutationTransformation.js` | Key algorithmic application from Day 2026-10-23. |
| [Pashmak and Flowers](https://codeforces.com/problemset/problem/459/B) | `Codeforces` | `1300` | `pashmakAndFlowers.js` | Key algorithmic application from Day 2026-10-23. |
| [Pacific Atlantic Water Flow](https://leetcode.com/problems/pacific-atlantic-water-flow/) | `LeetCode` | `Medium` | `pacificAtlanticWaterFlow.js` | Key algorithmic application from Day 2026-10-23. |
| [Delete Node in a Linked List](https://leetcode.com/problems/delete-node-in-a-linked-list/) | `LeetCode` | `Medium` | `deleteNodeInALinkedList.js` | Key algorithmic application from Day 2026-10-23. |
| [4Sum](https://leetcode.com/problems/4sum/) | `LeetCode` | `Medium` | `p4Sum.js` | Key algorithmic application from Day 2026-10-23. |
| [Peak Index in a Mountain Array](https://leetcode.com/problems/peak-index-in-a-mountain-array/) | `LeetCode` | `Medium` | `peakIndexInAMountainArray.js` | Key algorithmic application from Day 2026-10-23. |
| [Compare Version Numbers](https://leetcode.com/problems/compare-version-numbers/) | `LeetCode` | `Medium` | `compareVersionNumbers.js` | Key algorithmic application from Day 2026-10-23. |
| [Coin Change](https://leetcode.com/problems/coin-change/) | `LeetCode` | `Medium` | `coinChange.js` | Key algorithmic application from Day 2026-10-23. |
| [Path Sum II](https://leetcode.com/problems/path-sum-ii/) | `LeetCode` | `Medium` | `pathSumII.js` | Key algorithmic application from Day 2026-10-23. |
| [Count Good Nodes in Binary Tree](https://leetcode.com/problems/count-good-nodes-in-binary-tree/) | `LeetCode` | `Medium` | `countGoodNodesInBinaryTree.js` | Key algorithmic application from Day 2026-10-23. |
| [Partition List](https://leetcode.com/problems/partition-list/) | `LeetCode` | `Medium` | `partitionList.js` | Key algorithmic application from Day 2026-10-23. |
| [Asymmetric Swaps](https://www.codechef.com/problems/ARRSWAP) | `CodeChef` | `1230` | `asymmetricSwaps.js` | Key algorithmic application from Day 2026-10-23. |
| [Break the elements](https://www.codechef.com/problems/ARRAYBREAK) | `CodeChef` | `1191` | `breakTheElements.js` | Key algorithmic application from Day 2026-10-23. |
| [Devu and an Array](https://www.codechef.com/problems/DEVARRAY) | `CodeChef` | `1126` | `devuAndAnArray.js` | Key algorithmic application from Day 2026-10-23. |
| [Strange operations](https://www.codechef.com/problems/UTMOPR) | `CodeChef` | `1148` | `strangeOperations.js` | Key algorithmic application from Day 2026-10-23. |
| [Chef and Eid](https://www.codechef.com/problems/EID) | `CodeChef` | `1135` | `chefAndEid.js` | Key algorithmic application from Day 2026-10-23. |
| [Sarthak and his Magic Grid](https://www.codechef.com/problems/GRIDXOR) | `CodeChef` | `1227` | `sarthakAndHisMagicGrid.js` | Key algorithmic application from Day 2026-10-23. |
| [N Queens Puzzle Solved !](https://www.codechef.com/problems/EUREKA) | `CodeChef` | `1109` | `nQueensPuzzleSolved.js` | Key algorithmic application from Day 2026-10-23. |
| [Little Elephant and Strings](https://www.codechef.com/problems/LUCKYSTR) | `CodeChef` | `1166` | `littleElephantAndStrings.js` | Key algorithmic application from Day 2026-10-23. |
| [Palindromic Prime Numbers](https://www.codechef.com/problems/MD_RIEV) | `CodeChef` | `1253` | `palindromicPrimeNumbers.js` | Key algorithmic application from Day 2026-10-23. |
| [Vaccine Distribution](https://www.codechef.com/problems/VACCINE2) | `CodeChef` | `1219` | `vaccineDistribution.js` | Key algorithmic application from Day 2026-10-23. |
| [Odd Selection](https://codeforces.com/problemset/problem/1363/A) | `Codeforces` | `1200` | `oddSelection.js` | Key algorithmic application from Day 2026-10-24. |
| [A-B Palindrome](https://codeforces.com/problemset/problem/1512/C) | `Codeforces` | `1200` | `aBPalindrome.js` | Key algorithmic application from Day 2026-10-24. |
| [Weight of the System of Nested Segments](https://codeforces.com/problemset/problem/1650/C) | `Codeforces` | `1200` | `weightOfTheSystemOfNestedSegments.js` | Key algorithmic application from Day 2026-10-24. |
| [Virus](https://codeforces.com/problemset/problem/1704/C) | `Codeforces` | `1200` | `virus.js` | Key algorithmic application from Day 2026-10-24. |
| [Chat Order](https://codeforces.com/problemset/problem/637/B) | `Codeforces` | `1200` | `chatOrder.js` | Key algorithmic application from Day 2026-10-24. |
| [Vika and the Bridge](https://codeforces.com/problemset/problem/1848/B) | `Codeforces` | `1200` | `vikaAndTheBridge.js` | Key algorithmic application from Day 2026-10-24. |
| [Qingshan Loves Strings 2](https://codeforces.com/problemset/problem/1889/A) | `Codeforces` | `1300` | `qingshanLovesStrings2.js` | Key algorithmic application from Day 2026-10-24. |
| [K Closest Points to Origin](https://leetcode.com/problems/k-closest-points-to-origin/) | `LeetCode` | `Medium` | `kClosestPointsToOrigin.js` | Key algorithmic application from Day 2026-10-24. |
| [Binary Subarrays With Sum](https://leetcode.com/problems/binary-subarrays-with-sum/) | `LeetCode` | `Medium` | `binarySubarraysWithSum.js` | Key algorithmic application from Day 2026-10-24. |
| [3Sum](https://leetcode.com/problems/3sum/) | `LeetCode` | `Medium` | `p3Sum.js` | Key algorithmic application from Day 2026-10-24. |
| [Longest Common Subsequence](https://leetcode.com/problems/longest-common-subsequence/) | `LeetCode` | `Medium` | `longestCommonSubsequence.js` | Key algorithmic application from Day 2026-10-24. |
| [Minimum Cost For Tickets](https://leetcode.com/problems/minimum-cost-for-tickets/) | `LeetCode` | `Medium` | `minimumCostForTickets.js` | Key algorithmic application from Day 2026-10-24. |
| [Top K Frequent Elements](https://leetcode.com/problems/top-k-frequent-elements/) | `LeetCode` | `Medium` | `topKFrequentElements.js` | Key algorithmic application from Day 2026-10-24. |
| [Recover Binary Search Tree](https://leetcode.com/problems/recover-binary-search-tree/) | `LeetCode` | `Medium` | `recoverBinarySearchTree.js` | Key algorithmic application from Day 2026-10-24. |
| [Reorganize String](https://leetcode.com/problems/reorganize-string/) | `LeetCode` | `Medium` | `reorganizeString.js` | Key algorithmic application from Day 2026-10-24. |
| [Flatten Binary Tree to Linked List](https://leetcode.com/problems/flatten-binary-tree-to-linked-list/) | `LeetCode` | `Medium` | `flattenBinaryTreeToLinkedList.js` | Key algorithmic application from Day 2026-10-24. |
| [Merge Intervals](https://leetcode.com/problems/merge-intervals/) | `LeetCode` | `Medium` | `mergeIntervals.js` | Key algorithmic application from Day 2026-10-24. |
| [The Lead Game](https://www.codechef.com/problems/TLG) | `CodeChef` | `1190` | `theLeadGame.js` | Key algorithmic application from Day 2026-10-24. |
| [Popular Rice Recipe](https://www.codechef.com/problems/TIDRICE) | `CodeChef` | `1247` | `popularRiceRecipe.js` | Key algorithmic application from Day 2026-10-24. |
| [How many Fibs](https://www.codechef.com/problems/PD32) | `CodeChef` | `1150` | `howManyFibs.js` | Key algorithmic application from Day 2026-10-24. |
| [Find Multiset State](https://www.codechef.com/problems/ARRAYSTATE) | `CodeChef` | `1119` | `findMultisetState.js` | Key algorithmic application from Day 2026-10-24. |
| [Mixing Extraordinaire](https://www.codechef.com/problems/MIX2) | `CodeChef` | `1173` | `mixingExtraordinaire.js` | Key algorithmic application from Day 2026-10-24. |
| [Immortal Frieza](https://www.codechef.com/problems/FRIEZA) | `CodeChef` | `1172` | `immortalFrieza.js` | Key algorithmic application from Day 2026-10-24. |
| [Days in Month](https://www.codechef.com/problems/NW1) | `CodeChef` | `1228` | `daysInMonth.js` | Key algorithmic application from Day 2026-10-24. |
| [Odd GCD Permutation](https://www.codechef.com/problems/NAS_2523) | `CodeChef` | `1158` | `oddGCDPermutation.js` | Key algorithmic application from Day 2026-10-24. |
| [Max Nutrition](https://www.codechef.com/problems/NUTRITION) | `CodeChef` | `1123` | `maxNutrition.js` | Key algorithmic application from Day 2026-10-24. |
| [IPL and RCB](https://www.codechef.com/problems/CLIPLX) | `CodeChef` | `1167` | `iPLAndRCB.js` | Key algorithmic application from Day 2026-10-24. |
| [Difference Between Peaks and Valleys](https://leetcode.com/problems/difference-between-peaks-and-valleys/) | `LeetCode` | `Easy` | `peakValleyDifference.js` | Single-pass local extrema detection comparing strictly adjacent neighbors in O(N) time and O(1) space. |
| [Count Subarrays With Loose Bounds](https://leetcode.com/problems/count-subarrays-with-loose-bounds/) | `LeetCode` | `Medium` | `countSubarraysWithLooseBounds.js` | Contiguous valid run decomposition via single-pass accumulator: each valid contiguous segment of length L contributes L(L+1)/2 valid subarrays. |
| [Sanatorium](https://codeforces.com/problemset/problem/732/C) | `Codeforces` | `1200` | `sanatorium.js` | Key algorithmic application from Day 2026-10-24. |
| [Sail](https://codeforces.com/problemset/problem/298/B) | `Codeforces` | `1200` | `sail.js` | Key algorithmic application from Day 2026-10-24. |
| [Conan and Agasa play a Card Game](https://codeforces.com/problemset/problem/914/B) | `Codeforces` | `1200` | `conanAndAgasaPlayACardGame.js` | Key algorithmic application from Day 2026-10-24. |
| [Square Filling](https://codeforces.com/problemset/problem/1207/B) | `Codeforces` | `1200` | `squareFilling.js` | Key algorithmic application from Day 2026-10-24. |
| [Corners](https://codeforces.com/problemset/problem/1720/C) | `Codeforces` | `1200` | `corners.js` | Key algorithmic application from Day 2026-10-24. |
| [Unary](https://codeforces.com/problemset/problem/133/B) | `Codeforces` | `1200` | `unary.js` | Key algorithmic application from Day 2026-10-24. |
| [Soldier and Badges](https://codeforces.com/problemset/problem/546/B) | `Codeforces` | `1200` | `soldierAndBadges.js` | Key algorithmic application from Day 2026-10-24. |
| [Flipping Game](https://codeforces.com/problemset/problem/327/A) | `Codeforces` | `1200` | `flippingGame.js` | Key algorithmic application from Day 2026-10-24. |
| [Queue Sort](https://codeforces.com/problemset/problem/1899/E) | `Codeforces` | `1300` | `queueSort.js` | Key algorithmic application from Day 2026-10-24. |
| [Binary Path](https://codeforces.com/problemset/problem/1937/B) | `Codeforces` | `1300` | `binaryPath.js` | Key algorithmic application from Day 2026-10-24. |
| [Nice Matrix](https://codeforces.com/problemset/problem/1422/B) | `Codeforces` | `1300` | `niceMatrix.js` | Key algorithmic application from Day 2026-10-24. |
| [Little Elephant and Problem](https://codeforces.com/problemset/problem/220/A) | `Codeforces` | `1300` | `littleElephantAndProblem.js` | Key algorithmic application from Day 2026-10-24. |
| [Search Suggestions System](https://leetcode.com/problems/search-suggestions-system/) | `LeetCode` | `Medium` | `searchSuggestionsSystem.js` | Key algorithmic application from Day 2026-10-24. |
| [132 Pattern](https://leetcode.com/problems/132-pattern/) | `LeetCode` | `Medium` | `p132Pattern.js` | Key algorithmic application from Day 2026-10-24. |
| [Minimum Deletions to Make Character Frequencies Unique](https://leetcode.com/problems/minimum-deletions-to-make-character-frequencies-unique/) | `LeetCode` | `Medium` | `minimumDeletionsToMakeCharacterFrequenciesUnique.js` | Key algorithmic application from Day 2026-10-24. |
| [Integer to Roman](https://leetcode.com/problems/integer-to-roman/) | `LeetCode` | `Medium` | `integerToRoman.js` | Key algorithmic application from Day 2026-10-24. |
| [Sort List](https://leetcode.com/problems/sort-list/) | `LeetCode` | `Medium` | `sortList.js` | Key algorithmic application from Day 2026-10-24. |
| [Longest Increasing Subsequence](https://leetcode.com/problems/longest-increasing-subsequence/) | `LeetCode` | `Medium` | `longestIncreasingSubsequence.js` | Key algorithmic application from Day 2026-10-24. |
| [Number of Zero-Filled Subarrays](https://leetcode.com/problems/number-of-zero-filled-subarrays/) | `LeetCode` | `Medium` | `numberOfZeroFilledSubarrays.js` | Key algorithmic application from Day 2026-10-24. |
| [Find K Closest Elements](https://leetcode.com/problems/find-k-closest-elements/) | `LeetCode` | `Medium` | `findKClosestElements.js` | Key algorithmic application from Day 2026-10-24. |
| [Count Nodes Equal to Average of Subtree](https://leetcode.com/problems/count-nodes-equal-to-average-of-subtree/) | `LeetCode` | `Medium` | `countNodesEqualToAverageOfSubtree.js` | Key algorithmic application from Day 2026-10-24. |
| [Remove Duplicates from Sorted Array II](https://leetcode.com/problems/remove-duplicates-from-sorted-array-ii/) | `LeetCode` | `Medium` | `removeDuplicatesFromSortedArrayII.js` | Key algorithmic application from Day 2026-10-24. |
| [Linked List Random Node](https://leetcode.com/problems/linked-list-random-node/) | `LeetCode` | `Medium` | `linkedListRandomNode.js` | Key algorithmic application from Day 2026-10-24. |
| [Nearest Exit from Entrance in Maze](https://leetcode.com/problems/nearest-exit-from-entrance-in-maze/) | `LeetCode` | `Medium` | `nearestExitFromEntranceInMaze.js` | Key algorithmic application from Day 2026-10-24. |
| [Custom Sort String](https://leetcode.com/problems/custom-sort-string/) | `LeetCode` | `Medium` | `customSortString.js` | Key algorithmic application from Day 2026-10-24. |
| [LRU Cache](https://leetcode.com/problems/lru-cache/) | `LeetCode` | `Medium` | `lRUCache.js` | Key algorithmic application from Day 2026-10-24. |
| [Combination Sum II](https://leetcode.com/problems/combination-sum-ii/) | `LeetCode` | `Medium` | `combinationSumII.js` | Key algorithmic application from Day 2026-10-24. |
| [Decode String](https://leetcode.com/problems/decode-string/) | `LeetCode` | `Medium` | `decodeString.js` | Key algorithmic application from Day 2026-10-24. |
| [Top K Frequent Words](https://leetcode.com/problems/top-k-frequent-words/) | `LeetCode` | `Medium` | `topKFrequentWords.js` | Key algorithmic application from Day 2026-10-24. |
| [Koko Eating Bananas](https://leetcode.com/problems/koko-eating-bananas/) | `LeetCode` | `Medium` | `kokoEatingBananas.js` | Key algorithmic application from Day 2026-10-24. |
| [Snakes and Ladders](https://leetcode.com/problems/snakes-and-ladders/) | `LeetCode` | `Medium` | `snakesAndLadders.js` | Key algorithmic application from Day 2026-10-24. |
| [Game of Life](https://leetcode.com/problems/game-of-life/) | `LeetCode` | `Medium` | `gameOfLife.js` | Key algorithmic application from Day 2026-10-24. |
| [Sum Root to Leaf Numbers](https://leetcode.com/problems/sum-root-to-leaf-numbers/) | `LeetCode` | `Medium` | `sumRootToLeafNumbers.js` | Key algorithmic application from Day 2026-10-24. |
| [Rotate List](https://leetcode.com/problems/rotate-list/) | `LeetCode` | `Medium` | `rotateList.js` | Key algorithmic application from Day 2026-10-24. |
| [Arithmetic Slices](https://leetcode.com/problems/arithmetic-slices/) | `LeetCode` | `Medium` | `arithmeticSlices.js` | Key algorithmic application from Day 2026-10-24. |
| [4Sum II](https://leetcode.com/problems/4sum-ii/) | `LeetCode` | `Medium` | `p4SumII.js` | Key algorithmic application from Day 2026-10-24. |
| [Sequential Digits](https://leetcode.com/problems/sequential-digits/) | `LeetCode` | `Medium` | `sequentialDigits.js` | Key algorithmic application from Day 2026-10-24. |
| [Insertion Sort List](https://leetcode.com/problems/insertion-sort-list/) | `LeetCode` | `Medium` | `insertionSortList.js` | Key algorithmic application from Day 2026-10-24. |
| [Maximum Difference Between Node and Ancestor](https://leetcode.com/problems/maximum-difference-between-node-and-ancestor/) | `LeetCode` | `Medium` | `maximumDifferenceBetweenNodeAndAncestor.js` | Key algorithmic application from Day 2026-10-24. |
| [Car Fleet](https://leetcode.com/problems/car-fleet/) | `LeetCode` | `Medium` | `carFleet.js` | Key algorithmic application from Day 2026-10-24. |
| [Subsets II](https://leetcode.com/problems/subsets-ii/) | `LeetCode` | `Medium` | `subsetsII.js` | Key algorithmic application from Day 2026-10-24. |
| [Maximize Happiness of Selected Children](https://leetcode.com/problems/maximize-happiness-of-selected-children/) | `LeetCode` | `Medium` | `maximizeHappinessOfSelectedChildren.js` | Key algorithmic application from Day 2026-10-24. |
| [Design Linked List](https://leetcode.com/problems/design-linked-list/) | `LeetCode` | `Medium` | `designLinkedList.js` | Key algorithmic application from Day 2026-10-24. |
| [Mussadi lal and stairs](https://www.codechef.com/problems/JAM11) | `CodeChef` | `1150` | `mussadiLalAndStairs.js` | Key algorithmic application from Day 2026-10-24. |
| [Survive Engineering](https://www.codechef.com/problems/ENGINEER) | `CodeChef` | `1220` | `surviveEngineering.js` | Key algorithmic application from Day 2026-10-24. |
| [K Median](https://www.codechef.com/problems/KMED) | `CodeChef` | `1110` | `kMedian.js` | Key algorithmic application from Day 2026-10-24. |
| [Helping Lira](https://www.codechef.com/problems/HELPLIRA) | `CodeChef` | `1270` | `helpingLira.js` | Key algorithmic application from Day 2026-10-24. |
| [Array Equality](https://www.codechef.com/problems/ARREQU) | `CodeChef` | `1281` | `arrayEquality.js` | Key algorithmic application from Day 2026-10-24. |
| [Delete Not Equal](https://www.codechef.com/problems/DELNQ) | `CodeChef` | `1118` | `deleteNotEqual.js` | Key algorithmic application from Day 2026-10-24. |
| [Hard Sequence](https://www.codechef.com/problems/HRDSEQ) | `CodeChef` | `1278` | `hardSequence.js` | Key algorithmic application from Day 2026-10-24. |
| [Breaking Bricks](https://www.codechef.com/problems/BRKBKS) | `CodeChef` | `1247` | `breakingBricks.js` | Key algorithmic application from Day 2026-10-24. |
| [Chef and Subset Additions](https://www.codechef.com/problems/SUBSTADD) | `CodeChef` | `1263` | `chefAndSubsetAdditions.js` | Key algorithmic application from Day 2026-10-24. |
| [Spell Shortening](https://www.codechef.com/problems/SHORTSPELL) | `CodeChef` | `1192` | `spellShortening.js` | Key algorithmic application from Day 2026-10-24. |
| [Buy1-Get1](https://www.codechef.com/problems/BUY1GET1) | `CodeChef` | `1191` | `buy1Get1.js` | Key algorithmic application from Day 2026-10-24. |
| [Water Moving (Min)](https://www.codechef.com/problems/WATERMOVE) | `CodeChef` | `1300` | `waterMovingMin.js` | Key algorithmic application from Day 2026-10-24. |
| [Chef and Fruits](https://www.codechef.com/problems/FRUITS) | `CodeChef` | `1126` | `chefAndFruits.js` | Key algorithmic application from Day 2026-10-24. |
| [Append for OR](https://www.codechef.com/problems/APPENDOR) | `CodeChef` | `1201` | `appendForOR.js` | Key algorithmic application from Day 2026-10-24. |
| [How Many Maximums](https://www.codechef.com/problems/HOWMANYMAX) | `CodeChef` | `1202` | `howManyMaximums.js` | Key algorithmic application from Day 2026-10-24. |
| [A PLUS B Remastered](https://www.codechef.com/problems/APLUSB) | `CodeChef` | `1284` | `aPLUSBRemastered.js` | Key algorithmic application from Day 2026-10-24. |
| [Chef and his daily routine](https://www.codechef.com/problems/CHEFROUT) | `CodeChef` | `1292` | `chefAndHisDailyRoutine.js` | Key algorithmic application from Day 2026-10-24. |
| [Sticks](https://www.codechef.com/problems/STICKS) | `CodeChef` | `1261` | `sticks.js` | Key algorithmic application from Day 2026-10-24. |
| [Your Name is Mine](https://www.codechef.com/problems/NAME2) | `CodeChef` | `1285` | `yourNameIsMine.js` | Key algorithmic application from Day 2026-10-24. |
| [FlatLand](https://www.codechef.com/problems/ICL1902) | `CodeChef` | `1117` | `flatLand.js` | Key algorithmic application from Day 2026-10-24. |
| [Chef and Difficult Contests](https://www.codechef.com/problems/CHFTIRED) | `CodeChef` | `1130` | `chefAndDifficultContests.js` | Key algorithmic application from Day 2026-10-24. |
| [Check Odd Even Divisors](https://www.codechef.com/problems/ODDEVENDIV) | `CodeChef` | `1105` | `checkOddEvenDivisors.js` | Key algorithmic application from Day 2026-10-24. |
| [Good Joke!](https://www.codechef.com/problems/RRJOKE) | `CodeChef` | `1163` | `goodJoke.js` | Key algorithmic application from Day 2026-10-24. |
| [Easy Subarray Sum](https://www.codechef.com/problems/P3149) | `CodeChef` | `1253` | `easySubarraySum.js` | Key algorithmic application from Day 2026-10-24. |
| [Garden Squares](https://www.codechef.com/problems/GARDENSQ) | `CodeChef` | `1246` | `gardenSquares.js` | Key algorithmic application from Day 2026-10-24. |
| [Code Crazy Minions](https://www.codechef.com/problems/NOCODING) | `CodeChef` | `1244` | `codeCrazyMinions.js` | Key algorithmic application from Day 2026-10-24. |
| [Longest Common Pattern](https://www.codechef.com/problems/LCPESY) | `CodeChef` | `1284` | `longestCommonPattern.js` | Key algorithmic application from Day 2026-10-24. |
| [Red Alert](https://www.codechef.com/problems/REDALERT) | `CodeChef` | `1271` | `redAlert.js` | Key algorithmic application from Day 2026-10-24. |
| [Distinct Substring](https://www.codechef.com/problems/DISTSUB) | `CodeChef` | `1251` | `distinctSubstring.js` | Key algorithmic application from Day 2026-10-24. |
| [Chef and Fixed Deposits](https://www.codechef.com/problems/MINFD) | `CodeChef` | `1271` | `chefAndFixedDeposits.js` | Key algorithmic application from Day 2026-10-24. |
| [MEXimize the Array](https://www.codechef.com/problems/MEXARR) | `CodeChef` | `1289` | `mEXimizeTheArray.js` | Key algorithmic application from Day 2026-10-24. |
| [Recruit Villagers](https://www.codechef.com/problems/VILLINE) | `CodeChef` | `1270` | `recruitVillagers.js` | Key algorithmic application from Day 2026-10-24. |
| [Spotlights](https://codeforces.com/problemset/problem/729/B) | `Codeforces` | `1200` | `spotlights.js` | Key algorithmic application from Day 2026-10-25. |
| [The Bits](https://codeforces.com/problemset/problem/1017/B) | `Codeforces` | `1200` | `theBits.js` | Key algorithmic application from Day 2026-10-25. |
| [A Prosperous Lot](https://codeforces.com/problemset/problem/934/B) | `Codeforces` | `1200` | `aProsperousLot.js` | Key algorithmic application from Day 2026-10-25. |
| [Hot Potatoes at the Fairy Warehouse](https://codeforces.com/problemset/problem/2255/A) | `Codeforces` | `1200` | `hotPotatoesAtTheFairyWarehouse.js` | Key algorithmic application from Day 2026-10-25. |
| [Vlad and a Sum of Sum of Digits](https://codeforces.com/problemset/problem/1926/C) | `Codeforces` | `1200` | `vladAndASumOfSumOfDigits.js` | Key algorithmic application from Day 2026-10-25. |
| [Right Left Wrong](https://codeforces.com/problemset/problem/2000/D) | `Codeforces` | `1200` | `rightLeftWrong.js` | Key algorithmic application from Day 2026-10-25. |
| [Vessels, Heights and Two Versions (Easy Version)](https://codeforces.com/problemset/problem/2234/C) | `Codeforces` | `1200` | `vesselsHeightsAndTwoVersionsEasyVersion.js` | Key algorithmic application from Day 2026-10-25. |
| [Longest Strike](https://codeforces.com/problemset/problem/1676/F) | `Codeforces` | `1300` | `longestStrike.js` | Key algorithmic application from Day 2026-10-25. |
| [Word Subsets](https://leetcode.com/problems/word-subsets/) | `LeetCode` | `Medium` | `wordSubsets.js` | Key algorithmic application from Day 2026-10-25. |
| [Serialize and Deserialize BST](https://leetcode.com/problems/serialize-and-deserialize-bst/) | `LeetCode` | `Medium` | `serializeAndDeserializeBST.js` | Key algorithmic application from Day 2026-10-25. |
| [Coin Change II](https://leetcode.com/problems/coin-change-ii/) | `LeetCode` | `Medium` | `coinChangeII.js` | Key algorithmic application from Day 2026-10-25. |
| [Letter Case Permutation](https://leetcode.com/problems/letter-case-permutation/) | `LeetCode` | `Medium` | `letterCasePermutation.js` | Key algorithmic application from Day 2026-10-25. |
| [H-Index](https://leetcode.com/problems/h-index/) | `LeetCode` | `Medium` | `hIndex.js` | Key algorithmic application from Day 2026-10-25. |
| [Find the Smallest Divisor Given a Threshold](https://leetcode.com/problems/find-the-smallest-divisor-given-a-threshold/) | `LeetCode` | `Medium` | `findTheSmallestDivisorGivenAThreshold.js` | Key algorithmic application from Day 2026-10-25. |
| [Find Bottom Left Tree Value](https://leetcode.com/problems/find-bottom-left-tree-value/) | `LeetCode` | `Medium` | `findBottomLeftTreeValue.js` | Key algorithmic application from Day 2026-10-25. |
| [Restore IP Addresses](https://leetcode.com/problems/restore-ip-addresses/) | `LeetCode` | `Medium` | `restoreIPAddresses.js` | Key algorithmic application from Day 2026-10-25. |
| [Deepest Leaves Sum](https://leetcode.com/problems/deepest-leaves-sum/) | `LeetCode` | `Medium` | `deepestLeavesSum.js` | Key algorithmic application from Day 2026-10-25. |
| [2 Keys Keyboard](https://leetcode.com/problems/2-keys-keyboard/) | `LeetCode` | `Medium` | `p2KeysKeyboard.js` | Key algorithmic application from Day 2026-10-25. |
| [Length of Longest Subarray With at Most K Frequency](https://leetcode.com/problems/length-of-longest-subarray-with-at-most-k-frequency/) | `LeetCode` | `Medium` | `lengthOfLongestSubarrayWithAtMostKFrequency.js` | Key algorithmic application from Day 2026-10-25. |
| [Max Sum of a Pair With Equal Sum of Digits](https://leetcode.com/problems/max-sum-of-a-pair-with-equal-sum-of-digits/) | `LeetCode` | `Medium` | `maxSumOfAPairWithEqualSumOfDigits.js` | Key algorithmic application from Day 2026-10-25. |
| [Sum of Subarray Minimums](https://leetcode.com/problems/sum-of-subarray-minimums/) | `LeetCode` | `Medium` | `sumOfSubarrayMinimums.js` | Key algorithmic application from Day 2026-10-25. |
| [Repeated DNA Sequences](https://leetcode.com/problems/repeated-dna-sequences/) | `LeetCode` | `Medium` | `repeatedDNASequences.js` | Key algorithmic application from Day 2026-10-25. |
| [Range Sum Query 2D - Immutable](https://leetcode.com/problems/range-sum-query-2d-immutable/) | `LeetCode` | `Medium` | `rangeSumQuery2DImmutable.js` | Key algorithmic application from Day 2026-10-25. |
| [Count Good Numbers](https://leetcode.com/problems/count-good-numbers/) | `LeetCode` | `Medium` | `countGoodNumbers.js` | Key algorithmic application from Day 2026-10-25. |
| [Most Stones Removed with Same Row or Column](https://leetcode.com/problems/most-stones-removed-with-same-row-or-column/) | `LeetCode` | `Medium` | `mostStonesRemovedWithSameRowOrColumn.js` | Key algorithmic application from Day 2026-10-25. |
| [Find the City With the Smallest Number of Neighbors at a Threshold Distance](https://leetcode.com/problems/find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance/) | `LeetCode` | `Medium` | `findTheCityWithTheSmallestNumberOfNeighborsAtAThresholdDistance.js` | Key algorithmic application from Day 2026-10-25. |
| [Evaluate Reverse Polish Notation](https://leetcode.com/problems/evaluate-reverse-polish-notation/) | `LeetCode` | `Medium` | `evaluateReversePolishNotation.js` | Key algorithmic application from Day 2026-10-25. |
| [Binary Tree Pruning](https://leetcode.com/problems/binary-tree-pruning/) | `LeetCode` | `Medium` | `binaryTreePruning.js` | Key algorithmic application from Day 2026-10-25. |
| [Longest Continuous Subarray With Absolute Diff Less Than or Equal to Limit](https://leetcode.com/problems/longest-continuous-subarray-with-absolute-diff-less-than-or-equal-to-limit/) | `LeetCode` | `Medium` | `longestContinuousSubarrayWithAbsoluteDiffLessThanOrEqualToLimit.js` | Key algorithmic application from Day 2026-10-25. |
| [Flatten Nested List Iterator](https://leetcode.com/problems/flatten-nested-list-iterator/) | `LeetCode` | `Medium` | `flattenNestedListIterator.js` | Key algorithmic application from Day 2026-10-25. |
| [Champagne Tower](https://leetcode.com/problems/champagne-tower/) | `LeetCode` | `Medium` | `champagneTower.js` | Key algorithmic application from Day 2026-10-25. |
| [Longest ZigZag Path in a Binary Tree](https://leetcode.com/problems/longest-zigzag-path-in-a-binary-tree/) | `LeetCode` | `Medium` | `longestZigZagPathInABinaryTree.js` | Key algorithmic application from Day 2026-10-25. |
| [Maximum Length of a Concatenated String with Unique Characters](https://leetcode.com/problems/maximum-length-of-a-concatenated-string-with-unique-characters/) | `LeetCode` | `Medium` | `maximumLengthOfAConcatenatedStringWithUniqueCharacters.js` | Key algorithmic application from Day 2026-10-25. |
| [Find Peak Element](https://leetcode.com/problems/find-peak-element/) | `LeetCode` | `Medium` | `findPeakElement.js` | Key algorithmic application from Day 2026-10-25. |
| [Insert Greatest Common Divisors in Linked List](https://leetcode.com/problems/insert-greatest-common-divisors-in-linked-list/) | `LeetCode` | `Medium` | `insertGreatestCommonDivisorsInLinkedList.js` | Key algorithmic application from Day 2026-10-25. |
| [Magnetic Force Between Two Balls](https://leetcode.com/problems/magnetic-force-between-two-balls/) | `LeetCode` | `Medium` | `magneticForceBetweenTwoBalls.js` | Key algorithmic application from Day 2026-10-25. |
| [Time Based Key-Value Store](https://leetcode.com/problems/time-based-key-value-store/) | `LeetCode` | `Medium` | `timeBasedKeyValueStore.js` | Key algorithmic application from Day 2026-10-25. |
| [Number of Laser Beams in a Bank](https://leetcode.com/problems/number-of-laser-beams-in-a-bank/) | `LeetCode` | `Medium` | `numberOfLaserBeamsInABank.js` | Key algorithmic application from Day 2026-10-25. |
| [Find Players With Zero or One Losses](https://leetcode.com/problems/find-players-with-zero-or-one-losses/) | `LeetCode` | `Medium` | `findPlayersWithZeroOrOneLosses.js` | Key algorithmic application from Day 2026-10-25. |
| [Delete Nodes From Linked List Present in Array](https://leetcode.com/problems/delete-nodes-from-linked-list-present-in-array/) | `LeetCode` | `Medium` | `deleteNodesFromLinkedListPresentInArray.js` | Key algorithmic application from Day 2026-10-25. |
| [Factorial](https://www.codechef.com/problems/FCTRL) | `CodeChef` | `1300` | `factorial.js` | Key algorithmic application from Day 2026-10-25. |
| [Sugar Limit](https://www.codechef.com/problems/SULIM) | `CodeChef` | `1111` | `sugarLimit.js` | Key algorithmic application from Day 2026-10-25. |
| [Sum of palindromic numbers](https://www.codechef.com/problems/SPALNUM) | `CodeChef` | `1230` | `sumOfPalindromicNumbers.js` | Key algorithmic application from Day 2026-10-25. |
| [Rectangular Tiling](https://www.codechef.com/problems/RCT) | `CodeChef` | `1182` | `rectangularTiling.js` | Key algorithmic application from Day 2026-10-25. |
| [Pyramid of Bricks](https://www.codechef.com/problems/BSEX02) | `CodeChef` | `1250` | `pyramidOfBricks.js` | Key algorithmic application from Day 2026-10-25. |
| [Balanced Reversals](https://www.codechef.com/problems/BALREV) | `CodeChef` | `1165` | `balancedReversals.js` | Key algorithmic application from Day 2026-10-25. |
| [Delete the Middle Node of a Linked List](https://www.codechef.com/problems/DELMIDLL) | `CodeChef` | `1150` | `deleteTheMiddleNodeOfALinkedList.js` | Key algorithmic application from Day 2026-10-25. |
| [Chef and Party](https://www.codechef.com/problems/CHFPARTY) | `CodeChef` | `1223` | `chefAndParty.js` | Key algorithmic application from Day 2026-10-25. |
| [My First Geometry Problem](https://www.codechef.com/problems/FIRSTGEO) | `CodeChef` | `1171` | `myFirstGeometryProblem.js` | Key algorithmic application from Day 2026-10-25. |
| [Easy Math](https://www.codechef.com/problems/RPD) | `CodeChef` | `1133` | `easyMath.js` | Key algorithmic application from Day 2026-10-25. |
| [Plus Multiply](https://www.codechef.com/problems/PLMU) | `CodeChef` | `1277` | `plusMultiply.js` | Key algorithmic application from Day 2026-10-25. |
| [Three Powers of Two](https://www.codechef.com/problems/THREEPOW2) | `CodeChef` | `1253` | `threePowersOfTwo.js` | Key algorithmic application from Day 2026-10-25. |
| [Chef and Glove](https://www.codechef.com/problems/CHEGLOVE) | `CodeChef` | `1104` | `chefAndGlove.js` | Key algorithmic application from Day 2026-10-25. |
| [Bear and Milky Cookies](https://www.codechef.com/problems/COOMILK) | `CodeChef` | `1244` | `bearAndMilkyCookies.js` | Key algorithmic application from Day 2026-10-25. |
| [Sorting Prefixes](https://www.codechef.com/problems/SORTPREF) | `CodeChef` | `1291` | `sortingPrefixes.js` | Key algorithmic application from Day 2026-10-25. |
| [Gasoline Introduction](https://www.codechef.com/problems/BEGGASOL) | `CodeChef` | `1263` | `gasolineIntroduction.js` | Key algorithmic application from Day 2026-10-25. |
| [A Good Set](https://www.codechef.com/problems/GOODSET) | `CodeChef` | `1231` | `aGoodSet.js` | Key algorithmic application from Day 2026-10-25. |
| [Dice Deception](https://www.codechef.com/problems/DIDE) | `CodeChef` | `1106` | `diceDeception.js` | Key algorithmic application from Day 2026-10-25. |
| [Count Good Elements](https://www.codechef.com/problems/CGOOE) | `CodeChef` | `1269` | `countGoodElements.js` | Key algorithmic application from Day 2026-10-25. |
| [Chef and the Gemstones](https://www.codechef.com/problems/CHEFGEM) | `CodeChef` | `1250` | `chefAndTheGemstones.js` | Key algorithmic application from Day 2026-10-25. |
| [Staircase Edits](https://www.codechef.com/problems/STAIRCASE7) | `CodeChef` | `1211` | `staircaseEdits.js` | Key algorithmic application from Day 2026-10-25. |
| [Laddu](https://www.codechef.com/problems/LADDU) | `CodeChef` | `1241` | `laddu.js` | Key algorithmic application from Day 2026-10-25. |
| [Chef and Demonetisation](https://www.codechef.com/problems/CHFMOT18) | `CodeChef` | `1250` | `chefAndDemonetisation.js` | Key algorithmic application from Day 2026-10-25. |
| [Chef and Cook-Off Contests](https://www.codechef.com/problems/C00K0FF) | `CodeChef` | `1185` | `chefAndCookOffContests.js` | Key algorithmic application from Day 2026-10-25. |
| [Nahaane Jaa](https://www.codechef.com/problems/EQSARRAY) | `CodeChef` | `1280` | `nahaaneJaa.js` | Key algorithmic application from Day 2026-10-25. |
| [Maximum Dance Partners](https://www.codechef.com/problems/MADNER) | `CodeChef` | `1124` | `maximumDancePartners.js` | Key algorithmic application from Day 2026-10-25. |
| [Piece of cake](https://www.codechef.com/problems/LCH15JAB) | `CodeChef` | `1144` | `pieceOfCake.js` | Key algorithmic application from Day 2026-10-25. |
| [Caesar Cipher](https://www.codechef.com/problems/CAESAR) | `CodeChef` | `1232` | `caesarCipher.js` | Key algorithmic application from Day 2026-10-25. |
| [Ups and Downs](https://www.codechef.com/problems/ANUUND) | `CodeChef` | `1198` | `upsAndDowns.js` | Key algorithmic application from Day 2026-10-25. |
| [Temperature Balance](https://www.codechef.com/problems/TEMPBAL) | `CodeChef` | `1245` | `temperatureBalance.js` | Key algorithmic application from Day 2026-10-25. |
| [Phone Numbers](https://codeforces.com/problemset/problem/151/B) | `Codeforces` | `1200` | `phoneNumbers.js` | Key algorithmic application from Day 2026-10-26. |
| [Center Alignment](https://codeforces.com/problemset/problem/5/B) | `Codeforces` | `1200` | `centerAlignment.js` | Key algorithmic application from Day 2026-10-26. |
| [Worms](https://codeforces.com/problemset/problem/474/B) | `Codeforces` | `1200` | `worms.js` | Key algorithmic application from Day 2026-10-26. |
| [Garland](https://codeforces.com/problemset/problem/408/B) | `Codeforces` | `1200` | `garland.js` | Key algorithmic application from Day 2026-10-26. |
| [Lefthanders and Righthanders ](https://codeforces.com/problemset/problem/234/A) | `Codeforces` | `1200` | `lefthandersAndRighthanders.js` | Key algorithmic application from Day 2026-10-26. |
| [Vanya and Books](https://codeforces.com/problemset/problem/552/B) | `Codeforces` | `1200` | `vanyaAndBooks.js` | Key algorithmic application from Day 2026-10-26. |
| [Bracket Sequence Deletion](https://codeforces.com/problemset/problem/1657/C) | `Codeforces` | `1200` | `bracketSequenceDeletion.js` | Key algorithmic application from Day 2026-10-26. |
| [Delete Two Elements](https://codeforces.com/problemset/problem/1598/C) | `Codeforces` | `1200` | `deleteTwoElements.js` | Key algorithmic application from Day 2026-10-26. |
| [Sereja and Contests](https://codeforces.com/problemset/problem/401/B) | `Codeforces` | `1200` | `serejaAndContests.js` | Key algorithmic application from Day 2026-10-26. |
| [World Cup](https://codeforces.com/problemset/problem/931/B) | `Codeforces` | `1200` | `worldCup.js` | Key algorithmic application from Day 2026-10-26. |
| [Switches and Lamps](https://codeforces.com/problemset/problem/985/B) | `Codeforces` | `1200` | `switchesAndLamps.js` | Key algorithmic application from Day 2026-10-26. |
| [Vasya and Book](https://codeforces.com/problemset/problem/1082/A) | `Codeforces` | `1200` | `vasyaAndBook.js` | Key algorithmic application from Day 2026-10-26. |
| [T-primes](https://codeforces.com/problemset/problem/230/B) | `Codeforces` | `1300` | `tPrimes.js` | Key algorithmic application from Day 2026-10-26. |
| [Petya and Java](https://codeforces.com/problemset/problem/66/A) | `Codeforces` | `1300` | `petyaAndJava.js` | Key algorithmic application from Day 2026-10-26. |
| [Nastya and Door](https://codeforces.com/problemset/problem/1341/B) | `Codeforces` | `1300` | `nastyaAndDoor.js` | Key algorithmic application from Day 2026-10-26. |
| [Summarize to the Power of Two](https://codeforces.com/problemset/problem/1005/C) | `Codeforces` | `1300` | `summarizeToThePowerOfTwo.js` | Key algorithmic application from Day 2026-10-26. |
| [Binary Tree Zigzag Level Order Traversal](https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/) | `LeetCode` | `Medium` | `binaryTreeZigzagLevelOrderTraversal.js` | Key algorithmic application from Day 2026-10-26. |
| [Least Number of Unique Integers after K Removals](https://leetcode.com/problems/least-number-of-unique-integers-after-k-removals/) | `LeetCode` | `Medium` | `leastNumberOfUniqueIntegersAfterKRemovals.js` | Key algorithmic application from Day 2026-10-26. |
| [All Elements in Two Binary Search Trees](https://leetcode.com/problems/all-elements-in-two-binary-search-trees/) | `LeetCode` | `Medium` | `allElementsInTwoBinarySearchTrees.js` | Key algorithmic application from Day 2026-10-26. |
| [Count Number of Teams](https://leetcode.com/problems/count-number-of-teams/) | `LeetCode` | `Medium` | `countNumberOfTeams.js` | Key algorithmic application from Day 2026-10-26. |
| [Flip Equivalent Binary Trees](https://leetcode.com/problems/flip-equivalent-binary-trees/) | `LeetCode` | `Medium` | `flipEquivalentBinaryTrees.js` | Key algorithmic application from Day 2026-10-26. |
| [Design Circular Queue](https://leetcode.com/problems/design-circular-queue/) | `LeetCode` | `Medium` | `designCircularQueue.js` | Key algorithmic application from Day 2026-10-26. |
| [Delete Operation for Two Strings](https://leetcode.com/problems/delete-operation-for-two-strings/) | `LeetCode` | `Medium` | `deleteOperationForTwoStrings.js` | Key algorithmic application from Day 2026-10-26. |
| [Magic Squares In Grid](https://leetcode.com/problems/magic-squares-in-grid/) | `LeetCode` | `Medium` | `magicSquaresInGrid.js` | Key algorithmic application from Day 2026-10-26. |
| [Maximum Length of Pair Chain](https://leetcode.com/problems/maximum-length-of-pair-chain/) | `LeetCode` | `Medium` | `maximumLengthOfPairChain.js` | Key algorithmic application from Day 2026-10-26. |
| [Grumpy Bookstore Owner](https://leetcode.com/problems/grumpy-bookstore-owner/) | `LeetCode` | `Medium` | `grumpyBookstoreOwner.js` | Key algorithmic application from Day 2026-10-26. |
| [Successful Pairs of Spells and Potions](https://leetcode.com/problems/successful-pairs-of-spells-and-potions/) | `LeetCode` | `Medium` | `successfulPairsOfSpellsAndPotions.js` | Key algorithmic application from Day 2026-10-26. |
| [Maximum Erasure Value](https://leetcode.com/problems/maximum-erasure-value/) | `LeetCode` | `Medium` | `maximumErasureValue.js` | Key algorithmic application from Day 2026-10-26. |
| [Unique Paths II](https://leetcode.com/problems/unique-paths-ii/) | `LeetCode` | `Medium` | `uniquePathsII.js` | Key algorithmic application from Day 2026-10-26. |
| [Minimum Path Sum](https://leetcode.com/problems/minimum-path-sum/) | `LeetCode` | `Medium` | `minimumPathSum.js` | Key algorithmic application from Day 2026-10-26. |
| [Rotate Array](https://leetcode.com/problems/rotate-array/) | `LeetCode` | `Medium` | `rotateArray.js` | Key algorithmic application from Day 2026-10-26. |
| [Stone Game](https://leetcode.com/problems/stone-game/) | `LeetCode` | `Medium` | `stoneGame.js` | Key algorithmic application from Day 2026-10-26. |
| [Maximum Sum Circular Subarray](https://leetcode.com/problems/maximum-sum-circular-subarray/) | `LeetCode` | `Medium` | `maximumSumCircularSubarray.js` | Key algorithmic application from Day 2026-10-26. |
| [Minimum Number of Steps to Make Two Strings Anagram](https://leetcode.com/problems/minimum-number-of-steps-to-make-two-strings-anagram/) | `LeetCode` | `Medium` | `minimumNumberOfStepsToMakeTwoStringsAnagram.js` | Key algorithmic application from Day 2026-10-26. |
| [Push Dominoes](https://leetcode.com/problems/push-dominoes/) | `LeetCode` | `Medium` | `pushDominoes.js` | Key algorithmic application from Day 2026-10-26. |
| [Valid Triangle Number](https://leetcode.com/problems/valid-triangle-number/) | `LeetCode` | `Medium` | `validTriangleNumber.js` | Key algorithmic application from Day 2026-10-26. |
| [Zigzag Conversion](https://leetcode.com/problems/zigzag-conversion/) | `LeetCode` | `Medium` | `zigzagConversion.js` | Key algorithmic application from Day 2026-10-26. |
| [Add One Row to Tree](https://leetcode.com/problems/add-one-row-to-tree/) | `LeetCode` | `Medium` | `addOneRowToTree.js` | Key algorithmic application from Day 2026-10-26. |
| [Longest Palindromic Subsequence](https://leetcode.com/problems/longest-palindromic-subsequence/) | `LeetCode` | `Medium` | `longestPalindromicSubsequence.js` | Key algorithmic application from Day 2026-10-26. |
| [Convert Sorted List to Binary Search Tree](https://leetcode.com/problems/convert-sorted-list-to-binary-search-tree/) | `LeetCode` | `Medium` | `convertSortedListToBinarySearchTree.js` | Key algorithmic application from Day 2026-10-26. |
| [Design Add and Search Words Data Structure](https://leetcode.com/problems/design-add-and-search-words-data-structure/) | `LeetCode` | `Medium` | `designAddAndSearchWordsDataStructure.js` | Key algorithmic application from Day 2026-10-26. |
| [Unique Binary Search Trees II](https://leetcode.com/problems/unique-binary-search-trees-ii/) | `LeetCode` | `Medium` | `uniqueBinarySearchTreesII.js` | Key algorithmic application from Day 2026-10-26. |
| [Reorder Data in Log Files](https://leetcode.com/problems/reorder-data-in-log-files/) | `LeetCode` | `Medium` | `reorderDataInLogFiles.js` | Key algorithmic application from Day 2026-10-26. |
| [Remove Sub-Folders from the Filesystem](https://leetcode.com/problems/remove-sub-folders-from-the-filesystem/) | `LeetCode` | `Medium` | `removeSubFoldersFromTheFilesystem.js` | Key algorithmic application from Day 2026-10-26. |
| [Single Number III](https://leetcode.com/problems/single-number-iii/) | `LeetCode` | `Medium` | `singleNumberIII.js` | Key algorithmic application from Day 2026-10-26. |
| [Longest Substring with At Least K Repeating Characters](https://leetcode.com/problems/longest-substring-with-at-least-k-repeating-characters/) | `LeetCode` | `Medium` | `longestSubstringWithAtLeastKRepeatingCharacters.js` | Key algorithmic application from Day 2026-10-26. |
| [Construct Binary Tree from Inorder and Postorder Traversal](https://leetcode.com/problems/construct-binary-tree-from-inorder-and-postorder-traversal/) | `LeetCode` | `Medium` | `constructBinaryTreeFromInorderAndPostorderTraversal.js` | Key algorithmic application from Day 2026-10-26. |
| [Find All Anagrams in a String](https://leetcode.com/problems/find-all-anagrams-in-a-string/) | `LeetCode` | `Medium` | `findAllAnagramsInAString.js` | Key algorithmic application from Day 2026-10-26. |
| [Sell All the Cars](https://www.codechef.com/problems/CARSELL) | `CodeChef` | `1380` | `sellAllTheCars.js` | Key algorithmic application from Day 2026-10-26. |
| [Chef and Memory Limit](https://www.codechef.com/problems/CBARG) | `CodeChef` | `1255` | `chefAndMemoryLimit.js` | Key algorithmic application from Day 2026-10-26. |
| [Xor Again](https://www.codechef.com/problems/XORAGN) | `CodeChef` | `1334` | `xorAgain.js` | Key algorithmic application from Day 2026-10-26. |
| [Cards Game](https://www.codechef.com/problems/ICL1701) | `CodeChef` | `1369` | `cardsGame.js` | Key algorithmic application from Day 2026-10-26. |
| [Chef and new recipe](https://www.codechef.com/problems/CHEFRP) | `CodeChef` | `1310` | `chefAndNewRecipe.js` | Key algorithmic application from Day 2026-10-26. |
| [Palindromes Not Allowed](https://www.codechef.com/problems/NOPAL) | `CodeChef` | `1360` | `palindromesNotAllowed.js` | Key algorithmic application from Day 2026-10-26. |
| [Permutation Clear](https://www.codechef.com/problems/PERMCLEAR) | `CodeChef` | `1308` | `permutationClear.js` | Key algorithmic application from Day 2026-10-26. |
| [Two Trains](https://www.codechef.com/problems/TWOTRAINS) | `CodeChef` | `1230` | `twoTrains.js` | Key algorithmic application from Day 2026-10-26. |
| [Xor Palindrome](https://www.codechef.com/problems/XORPAL) | `CodeChef` | `1339` | `xorPalindrome.js` | Key algorithmic application from Day 2026-10-26. |
| [Spoon in Matrix](https://www.codechef.com/problems/SPOON) | `CodeChef` | `1303` | `spoonInMatrix.js` | Key algorithmic application from Day 2026-10-26. |
| [ORST ](https://www.codechef.com/problems/SRTO3) | `CodeChef` | `1278` | `oRST.js` | Key algorithmic application from Day 2026-10-26. |
| [Subsequence Equality](https://www.codechef.com/problems/LIKECS01) | `CodeChef` | `1363` | `subsequenceEquality.js` | Key algorithmic application from Day 2026-10-26. |
| [Daily Train](https://www.codechef.com/problems/DAILY) | `CodeChef` | `1222` | `dailyTrain.js` | Key algorithmic application from Day 2026-10-26. |
| [Closest Vowels](https://www.codechef.com/problems/CLOSEVOWEL) | `CodeChef` | `1241` | `closestVowels.js` | Key algorithmic application from Day 2026-10-26. |
| [Minimum And Maximum I](https://www.codechef.com/problems/MINANDMAX) | `CodeChef` | `1288` | `minimumAndMaximumI.js` | Key algorithmic application from Day 2026-10-26. |
| [Another Card Game Problem](https://www.codechef.com/problems/CRDGAME3) | `CodeChef` | `1230` | `anotherCardGameProblem.js` | Key algorithmic application from Day 2026-10-26. |
| [Separation](https://www.codechef.com/problems/SEPX) | `CodeChef` | `1203` | `separation.js` | Key algorithmic application from Day 2026-10-26. |
| [Chef and Street Food](https://www.codechef.com/problems/STFOOD) | `CodeChef` | `1268` | `chefAndStreetFood.js` | Key algorithmic application from Day 2026-10-26. |
| [Max count of 1](https://www.codechef.com/problems/MAX1XOR) | `CodeChef` | `1381` | `maxCountOf1.js` | Key algorithmic application from Day 2026-10-26. |
| [Minimum Good Permutation](https://www.codechef.com/problems/MINPERM) | `CodeChef` | `1315` | `minimumGoodPermutation.js` | Key algorithmic application from Day 2026-10-26. |
| [Archi and Comparsion](https://www.codechef.com/problems/NUMCOMP) | `CodeChef` | `1320` | `archiAndComparsion.js` | Key algorithmic application from Day 2026-10-26. |
| [Open the Dragon Scroll](https://www.codechef.com/problems/DRAGNXOR) | `CodeChef` | `1257` | `openTheDragonScroll.js` | Key algorithmic application from Day 2026-10-26. |
| [Count Steps in Matrix](https://www.codechef.com/problems/MSTEP) | `CodeChef` | `1293` | `countStepsInMatrix.js` | Key algorithmic application from Day 2026-10-26. |
| [Favourite String of Chef](https://www.codechef.com/problems/CHEFFAV) | `CodeChef` | `1284` | `favouriteStringOfChef.js` | Key algorithmic application from Day 2026-10-26. |
| [Brackets](https://www.codechef.com/problems/BRACKETS) | `CodeChef` | `1207` | `brackets.js` | Key algorithmic application from Day 2026-10-26. |
| [Take it Easy](https://www.codechef.com/problems/TIES) | `CodeChef` | `1289` | `takeItEasy.js` | Key algorithmic application from Day 2026-10-26. |
| [Hello Equation](https://www.codechef.com/problems/HLEQN) | `CodeChef` | `1315` | `helloEquation.js` | Key algorithmic application from Day 2026-10-26. |
| [Bowling Strategy](https://www.codechef.com/problems/BOWLERS) | `CodeChef` | `1366` | `bowlingStrategy.js` | Key algorithmic application from Day 2026-10-26. |
| [The Deadly Sin](https://www.codechef.com/problems/SINS) | `CodeChef` | `1372` | `theDeadlySin.js` | Key algorithmic application from Day 2026-10-26. |
| [Beautiful Garden](https://www.codechef.com/problems/DPF) | `CodeChef` | `1227` | `beautifulGarden.js` | Key algorithmic application from Day 2026-10-26. |
| [Racing Horses](https://www.codechef.com/problems/HORSES) | `CodeChef` | `1231` | `racingHorses.js` | Key algorithmic application from Day 2026-10-26. |
| [Eugeny and Play List](https://codeforces.com/problemset/problem/302/B) | `Codeforces` | `1200` | `eugenyAndPlayList.js` | Key algorithmic application from Day 2026-10-27. |
| [Lesha and array splitting](https://codeforces.com/problemset/problem/754/A) | `Codeforces` | `1200` | `leshaAndArraySplitting.js` | Key algorithmic application from Day 2026-10-27. |
| [Lecture Sleep](https://codeforces.com/problemset/problem/961/B) | `Codeforces` | `1200` | `lectureSleep.js` | Key algorithmic application from Day 2026-10-27. |
| [Inna and New Matrix of Candies](https://codeforces.com/problemset/problem/400/B) | `Codeforces` | `1200` | `innaAndNewMatrixOfCandies.js` | Key algorithmic application from Day 2026-10-27. |
| [Robot's Task](https://codeforces.com/problemset/problem/583/B) | `Codeforces` | `1200` | `robotSTask.js` | Key algorithmic application from Day 2026-10-27. |
| [Check the string](https://codeforces.com/problemset/problem/960/A) | `Codeforces` | `1200` | `checkTheString.js` | Key algorithmic application from Day 2026-10-27. |
| [Two Cakes](https://codeforces.com/problemset/problem/911/B) | `Codeforces` | `1200` | `twoCakes.js` | Key algorithmic application from Day 2026-10-27. |
| [Sereja and Array](https://codeforces.com/problemset/problem/315/B) | `Codeforces` | `1200` | `serejaAndArray.js` | Key algorithmic application from Day 2026-10-27. |
| [Maximum Number](https://codeforces.com/problemset/problem/774/C) | `Codeforces` | `1200` | `maximumNumber.js` | Key algorithmic application from Day 2026-10-27. |
| [News About Credit](https://codeforces.com/problemset/problem/769/B) | `Codeforces` | `1200` | `newsAboutCredit.js` | Key algorithmic application from Day 2026-10-27. |
| [Two Problems](https://codeforces.com/problemset/problem/203/A) | `Codeforces` | `1200` | `twoProblems.js` | Key algorithmic application from Day 2026-10-27. |
| [Postcard](https://codeforces.com/problemset/problem/1099/C) | `Codeforces` | `1200` | `postcard.js` | Key algorithmic application from Day 2026-10-27. |
| [Training Before the Olympiad](https://codeforces.com/problemset/problem/1916/C) | `Codeforces` | `1200` | `trainingBeforeTheOlympiad.js` | Key algorithmic application from Day 2026-10-27. |
| [Polycarp's Practice](https://codeforces.com/problemset/problem/1006/B) | `Codeforces` | `1200` | `polycarpSPractice.js` | Key algorithmic application from Day 2026-10-27. |
| [Jeff and Periods](https://codeforces.com/problemset/problem/352/B) | `Codeforces` | `1300` | `jeffAndPeriods.js` | Key algorithmic application from Day 2026-10-27. |
| [Closest Cities](https://codeforces.com/problemset/problem/1922/C) | `Codeforces` | `1300` | `closestCities.js` | Key algorithmic application from Day 2026-10-27. |
| [Distribute Coins in Binary Tree](https://leetcode.com/problems/distribute-coins-in-binary-tree/) | `LeetCode` | `Medium` | `distributeCoinsInBinaryTree.js` | Key algorithmic application from Day 2026-10-27. |
| [Shortest Path in Binary Matrix](https://leetcode.com/problems/shortest-path-in-binary-matrix/) | `LeetCode` | `Medium` | `shortestPathInBinaryMatrix.js` | Key algorithmic application from Day 2026-10-27. |
| [Minimum Genetic Mutation](https://leetcode.com/problems/minimum-genetic-mutation/) | `LeetCode` | `Medium` | `minimumGeneticMutation.js` | Key algorithmic application from Day 2026-10-27. |
| [Random Pick with Weight](https://leetcode.com/problems/random-pick-with-weight/) | `LeetCode` | `Medium` | `randomPickWithWeight.js` | Key algorithmic application from Day 2026-10-27. |
| [Kth Largest Element in an Array](https://leetcode.com/problems/kth-largest-element-in-an-array/) | `LeetCode` | `Medium` | `kthLargestElementInAnArray.js` | Key algorithmic application from Day 2026-10-27. |
| [Find All Possible Recipes from Given Supplies](https://leetcode.com/problems/find-all-possible-recipes-from-given-supplies/) | `LeetCode` | `Medium` | `findAllPossibleRecipesFromGivenSupplies.js` | Key algorithmic application from Day 2026-10-27. |
| [Insert Delete GetRandom O(1)](https://leetcode.com/problems/insert-delete-getrandom-o1/) | `LeetCode` | `Medium` | `insertDeleteGetRandomO1.js` | Key algorithmic application from Day 2026-10-27. |
| [Construct Binary Tree from Preorder and Inorder Traversal](https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/) | `LeetCode` | `Medium` | `constructBinaryTreeFromPreorderAndInorderTraversal.js` | Key algorithmic application from Day 2026-10-27. |
| [Time Needed to Inform All Employees](https://leetcode.com/problems/time-needed-to-inform-all-employees/) | `LeetCode` | `Medium` | `timeNeededToInformAllEmployees.js` | Key algorithmic application from Day 2026-10-27. |
| [Maximum Width of Binary Tree](https://leetcode.com/problems/maximum-width-of-binary-tree/) | `LeetCode` | `Medium` | `maximumWidthOfBinaryTree.js` | Key algorithmic application from Day 2026-10-27. |
| [Count Number of Maximum Bitwise-OR Subsets](https://leetcode.com/problems/count-number-of-maximum-bitwise-or-subsets/) | `LeetCode` | `Medium` | `countNumberOfMaximumBitwiseORSubsets.js` | Key algorithmic application from Day 2026-10-27. |
| [Interleaving String](https://leetcode.com/problems/interleaving-string/) | `LeetCode` | `Medium` | `interleavingString.js` | Key algorithmic application from Day 2026-10-27. |
| [Word Break](https://leetcode.com/problems/word-break/) | `LeetCode` | `Medium` | `wordBreak.js` | Key algorithmic application from Day 2026-10-27. |
| [Maximum Binary Tree](https://leetcode.com/problems/maximum-binary-tree/) | `LeetCode` | `Medium` | `maximumBinaryTree.js` | Key algorithmic application from Day 2026-10-27. |
| [Number of Substrings Containing All Three Characters](https://leetcode.com/problems/number-of-substrings-containing-all-three-characters/) | `LeetCode` | `Medium` | `numberOfSubstringsContainingAllThreeCharacters.js` | Key algorithmic application from Day 2026-10-27. |
| [Create Binary Tree From Descriptions](https://leetcode.com/problems/create-binary-tree-from-descriptions/) | `LeetCode` | `Medium` | `createBinaryTreeFromDescriptions.js` | Key algorithmic application from Day 2026-10-27. |
| [Subarray Product Less Than K](https://leetcode.com/problems/subarray-product-less-than-k/) | `LeetCode` | `Medium` | `subarrayProductLessThanK.js` | Key algorithmic application from Day 2026-10-27. |
| [Maximum Candies Allocated to K Children](https://leetcode.com/problems/maximum-candies-allocated-to-k-children/) | `LeetCode` | `Medium` | `maximumCandiesAllocatedToKChildren.js` | Key algorithmic application from Day 2026-10-27. |
| [Rearrange Array Elements by Sign](https://leetcode.com/problems/rearrange-array-elements-by-sign/) | `LeetCode` | `Medium` | `rearrangeArrayElementsBySign.js` | Key algorithmic application from Day 2026-10-27. |
| [Smallest Subtree with all the Deepest Nodes](https://leetcode.com/problems/smallest-subtree-with-all-the-deepest-nodes/) | `LeetCode` | `Medium` | `smallestSubtreeWithAllTheDeepestNodes.js` | Key algorithmic application from Day 2026-10-27. |
| [Battleships in a Board](https://leetcode.com/problems/battleships-in-a-board/) | `LeetCode` | `Medium` | `battleshipsInABoard.js` | Key algorithmic application from Day 2026-10-27. |
| [Maximum Points You Can Obtain from Cards](https://leetcode.com/problems/maximum-points-you-can-obtain-from-cards/) | `LeetCode` | `Medium` | `maximumPointsYouCanObtainFromCards.js` | Key algorithmic application from Day 2026-10-27. |
| [Word Search](https://leetcode.com/problems/word-search/) | `LeetCode` | `Medium` | `wordSearch.js` | Key algorithmic application from Day 2026-10-27. |
| [Decode Ways](https://leetcode.com/problems/decode-ways/) | `LeetCode` | `Medium` | `decodeWays.js` | Key algorithmic application from Day 2026-10-27. |
| [Continuous Subarray Sum](https://leetcode.com/problems/continuous-subarray-sum/) | `LeetCode` | `Medium` | `continuousSubarraySum.js` | Key algorithmic application from Day 2026-10-27. |
| [Best Time to Buy and Sell Stock with Transaction Fee](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-transaction-fee/) | `LeetCode` | `Medium` | `bestTimeToBuyAndSellStockWithTransactionFee.js` | Key algorithmic application from Day 2026-10-27. |
| [Group Anagrams](https://leetcode.com/problems/group-anagrams/) | `LeetCode` | `Medium` | `groupAnagrams.js` | Key algorithmic application from Day 2026-10-27. |
| [Open the Lock](https://leetcode.com/problems/open-the-lock/) | `LeetCode` | `Medium` | `openTheLock.js` | Key algorithmic application from Day 2026-10-27. |
| [Longest Palindrome by Concatenating Two Letter Words](https://leetcode.com/problems/longest-palindrome-by-concatenating-two-letter-words/) | `LeetCode` | `Medium` | `longestPalindromeByConcatenatingTwoLetterWords.js` | Key algorithmic application from Day 2026-10-27. |
| [Partition Equal Subset Sum](https://leetcode.com/problems/partition-equal-subset-sum/) | `LeetCode` | `Medium` | `partitionEqualSubsetSum.js` | Key algorithmic application from Day 2026-10-27. |
| [Construct Binary Search Tree from Preorder Traversal](https://leetcode.com/problems/construct-binary-search-tree-from-preorder-traversal/) | `LeetCode` | `Medium` | `constructBinarySearchTreeFromPreorderTraversal.js` | Key algorithmic application from Day 2026-10-27. |
| [Remove Nodes From Linked List](https://leetcode.com/problems/remove-nodes-from-linked-list/) | `LeetCode` | `Medium` | `removeNodesFromLinkedList.js` | Key algorithmic application from Day 2026-10-27. |
| [Longest Subarray With Maximum Bitwise AND](https://leetcode.com/problems/longest-subarray-with-maximum-bitwise-and/) | `LeetCode` | `Medium` | `longestSubarrayWithMaximumBitwiseAND.js` | Key algorithmic application from Day 2026-10-27. |
| [Synapse ,Life Universe and Everything](https://www.codechef.com/problems/SYLLUE) | `CodeChef` | `1300` | `synapseLifeUniverseAndEverything.js` | Key algorithmic application from Day 2026-10-27. |
| [Truth and Dare](https://www.codechef.com/problems/TRUEDARE) | `CodeChef` | `1231` | `truthAndDare.js` | Key algorithmic application from Day 2026-10-27. |
| [The Grid Fill Problem](https://www.codechef.com/problems/FILLGRID) | `CodeChef` | `1393` | `theGridFillProblem.js` | Key algorithmic application from Day 2026-10-27. |
| [Even Equal Odd](https://www.codechef.com/problems/EVEQODD) | `CodeChef` | `1363` | `evenEqualOdd.js` | Key algorithmic application from Day 2026-10-27. |
| [Pair Pain](https://www.codechef.com/problems/PAIRPAIN) | `CodeChef` | `1327` | `pairPain.js` | Key algorithmic application from Day 2026-10-27. |
| [Covid Spread](https://www.codechef.com/problems/COVSPRD) | `CodeChef` | `1346` | `covidSpread.js` | Key algorithmic application from Day 2026-10-27. |
| [Attic Crossing](https://www.codechef.com/problems/ATTIC) | `CodeChef` | `1295` | `atticCrossing.js` | Key algorithmic application from Day 2026-10-27. |
| [Chef and Pal](https://www.codechef.com/problems/ANTIPAL) | `CodeChef` | `1282` | `chefAndPal.js` | Key algorithmic application from Day 2026-10-27. |
| [Pairing Chefs](https://www.codechef.com/problems/PAIRING) | `CodeChef` | `1317` | `pairingChefs.js` | Key algorithmic application from Day 2026-10-27. |
| [Make a Permutation](https://www.codechef.com/problems/MAKPERM) | `CodeChef` | `1357` | `makeAPermutation.js` | Key algorithmic application from Day 2026-10-27. |
| [Another Good String ](https://www.codechef.com/problems/ADVITIYA4) | `CodeChef` | `1314` | `anotherGoodString.js` | Key algorithmic application from Day 2026-10-27. |
| [Chef and Ground](https://www.codechef.com/problems/CHEFGR) | `CodeChef` | `1331` | `chefAndGround.js` | Key algorithmic application from Day 2026-10-27. |
| [Graphs - Capture Regions](https://www.codechef.com/problems/PREP35P) | `CodeChef` | `1350` | `graphsCaptureRegions.js` | Key algorithmic application from Day 2026-10-27. |
| [ Houses Under Watch](https://www.codechef.com/problems/HUNDW) | `CodeChef` | `1242` | `housesUnderWatch.js` | Key algorithmic application from Day 2026-10-27. |
| [Maximum Distance Permutations](https://www.codechef.com/problems/MAXDISTPERM) | `CodeChef` | `1387` | `maximumDistancePermutations.js` | Key algorithmic application from Day 2026-10-27. |
| [Chef and Left-Right](https://www.codechef.com/problems/CHEFLR) | `CodeChef` | `1394` | `chefAndLeftRight.js` | Key algorithmic application from Day 2026-10-27. |
| [Find the Maximum Value](https://www.codechef.com/problems/LOSTMAX) | `CodeChef` | `1392` | `findTheMaximumValue.js` | Key algorithmic application from Day 2026-10-27. |
| [Jolly Jolly](https://www.codechef.com/problems/JLY) | `CodeChef` | `1300` | `jollyJolly.js` | Key algorithmic application from Day 2026-10-27. |
| [Maximum Remaining](https://www.codechef.com/problems/MAXREM) | `CodeChef` | `1221` | `maximumRemaining.js` | Key algorithmic application from Day 2026-10-27. |
| [Binary Flip](https://www.codechef.com/problems/P4BAR) | `CodeChef` | `1398` | `binaryFlip.js` | Key algorithmic application from Day 2026-10-27. |
| [Split and Maximize](https://www.codechef.com/problems/SPLITMAX) | `CodeChef` | `1313` | `splitAndMaximize.js` | Key algorithmic application from Day 2026-10-27. |
| [Distribute Apples](https://www.codechef.com/problems/DSTAPLS) | `CodeChef` | `1374` | `distributeApples.js` | Key algorithmic application from Day 2026-10-27. |
| [Final Element](https://www.codechef.com/problems/FINELE) | `CodeChef` | `1244` | `finalElement.js` | Key algorithmic application from Day 2026-10-27. |
| [Cleaning Up](https://www.codechef.com/problems/CLEANUP) | `CodeChef` | `1309` | `cleaningUp.js` | Key algorithmic application from Day 2026-10-27. |
| [Chef and Numbers](https://www.codechef.com/problems/RECNDNOS) | `CodeChef` | `1396` | `chefAndNumbers.js` | Key algorithmic application from Day 2026-10-27. |
| [Modular Mirrors](https://www.codechef.com/problems/MODMIR) | `CodeChef` | `1373` | `modularMirrors.js` | Key algorithmic application from Day 2026-10-27. |
| [Currency Exchange](https://www.codechef.com/problems/CUREX) | `CodeChef` | `1357` | `currencyExchange.js` | Key algorithmic application from Day 2026-10-27. |
| [EVM Hacking](https://www.codechef.com/problems/EVMHACK) | `CodeChef` | `1223` | `eVMHacking.js` | Key algorithmic application from Day 2026-10-27. |
| [Whats in the Name](https://www.codechef.com/problems/NITIKA) | `CodeChef` | `1299` | `whatsInTheName.js` | Key algorithmic application from Day 2026-10-27. |
| [Phone Prices](https://www.codechef.com/problems/S10E) | `CodeChef` | `1269` | `phonePrices.js` | Key algorithmic application from Day 2026-10-27. |
| [Bear and Extra Number](https://www.codechef.com/problems/EXTRAN) | `CodeChef` | `1311` | `bearAndExtraNumber.js` | Key algorithmic application from Day 2026-10-27. |
| [Difference is GCD](https://www.codechef.com/problems/DIFFGCD) | `CodeChef` | `1345` | `differenceIsGCD.js` | Key algorithmic application from Day 2026-10-27. |
| [Permutation And Median](https://www.codechef.com/problems/PER_MED) | `CodeChef` | `1318` | `permutationAndMedian.js` | Key algorithmic application from Day 2026-10-27. |
| [Obtaining the String](https://codeforces.com/problemset/problem/1015/B) | `Codeforces` | `1200` | `obtainingTheString.js` | Key algorithmic application from Day 2026-10-28. |
| [Single Wildcard Pattern Matching](https://codeforces.com/problemset/problem/1023/A) | `Codeforces` | `1200` | `singleWildcardPatternMatching.js` | Key algorithmic application from Day 2026-10-28. |
| [Data Recovery](https://codeforces.com/problemset/problem/413/A) | `Codeforces` | `1200` | `dataRecovery.js` | Key algorithmic application from Day 2026-10-28. |
| [Prizes, Prizes, more Prizes](https://codeforces.com/problemset/problem/208/D) | `Codeforces` | `1200` | `prizesPrizesMorePrizes.js` | Key algorithmic application from Day 2026-10-28. |
| [Jellyfish and Game](https://codeforces.com/problemset/problem/1874/A) | `Codeforces` | `1200` | `jellyfishAndGame.js` | Key algorithmic application from Day 2026-10-28. |
| [Collecting Packages](https://codeforces.com/problemset/problem/1294/B) | `Codeforces` | `1200` | `collectingPackages.js` | Key algorithmic application from Day 2026-10-28. |
| [Bear and Displayed Friends](https://codeforces.com/problemset/problem/639/A) | `Codeforces` | `1200` | `bearAndDisplayedFriends.js` | Key algorithmic application from Day 2026-10-28. |
| [Games](https://codeforces.com/problemset/problem/2141/B) | `Codeforces` | `1200` | `games.js` | Key algorithmic application from Day 2026-10-28. |
| [The Modcrab](https://codeforces.com/problemset/problem/903/B) | `Codeforces` | `1200` | `theModcrab.js` | Key algorithmic application from Day 2026-10-28. |
| [Replace and Keep Sorted](https://codeforces.com/problemset/problem/1485/B) | `Codeforces` | `1200` | `replaceAndKeepSorted.js` | Key algorithmic application from Day 2026-10-28. |
| [Bets](https://codeforces.com/problemset/problem/69/B) | `Codeforces` | `1200` | `bets.js` | Key algorithmic application from Day 2026-10-28. |
| [From S To T](https://codeforces.com/problemset/problem/1194/C) | `Codeforces` | `1300` | `fromSToT.js` | Key algorithmic application from Day 2026-10-28. |
| [Alyona and copybooks](https://codeforces.com/problemset/problem/740/A) | `Codeforces` | `1300` | `alyonaAndCopybooks.js` | Key algorithmic application from Day 2026-10-28. |
| [Good Numbers (easy version)](https://codeforces.com/problemset/problem/1249/C1) | `Codeforces` | `1300` | `goodNumbersEasyVersion.js` | Key algorithmic application from Day 2026-10-28. |
| [Number of Subsequences That Satisfy the Given Sum Condition](https://leetcode.com/problems/number-of-subsequences-that-satisfy-the-given-sum-condition/) | `LeetCode` | `Medium` | `numberOfSubsequencesThatSatisfyTheGivenSumCondition.js` | Key algorithmic application from Day 2026-10-28. |
| [Majority Element II](https://leetcode.com/problems/majority-element-ii/) | `LeetCode` | `Medium` | `majorityElementII.js` | Key algorithmic application from Day 2026-10-28. |
| [Group the People Given the Group Size They Belong To](https://leetcode.com/problems/group-the-people-given-the-group-size-they-belong-to/) | `LeetCode` | `Medium` | `groupThePeopleGivenTheGroupSizeTheyBelongTo.js` | Key algorithmic application from Day 2026-10-28. |
| [Minimum Moves to Equal Array Elements](https://leetcode.com/problems/minimum-moves-to-equal-array-elements/) | `LeetCode` | `Medium` | `minimumMovesToEqualArrayElements.js` | Key algorithmic application from Day 2026-10-28. |
| [Search a 2D Matrix](https://leetcode.com/problems/search-a-2d-matrix/) | `LeetCode` | `Medium` | `searchA2DMatrix.js` | Key algorithmic application from Day 2026-10-28. |
| [Beautiful Arrangement](https://leetcode.com/problems/beautiful-arrangement/) | `LeetCode` | `Medium` | `beautifulArrangement.js` | Key algorithmic application from Day 2026-10-28. |
| [Longest Consecutive Sequence](https://leetcode.com/problems/longest-consecutive-sequence/) | `LeetCode` | `Medium` | `longestConsecutiveSequence.js` | Key algorithmic application from Day 2026-10-28. |
| [Next Greater Element III](https://leetcode.com/problems/next-greater-element-iii/) | `LeetCode` | `Medium` | `nextGreaterElementIII.js` | Key algorithmic application from Day 2026-10-28. |
| [Path with Maximum Gold](https://leetcode.com/problems/path-with-maximum-gold/) | `LeetCode` | `Medium` | `pathWithMaximumGold.js` | Key algorithmic application from Day 2026-10-28. |
| [Validate Binary Search Tree](https://leetcode.com/problems/validate-binary-search-tree/) | `LeetCode` | `Medium` | `validateBinarySearchTree.js` | Key algorithmic application from Day 2026-10-28. |
| [Remove Duplicate Letters](https://leetcode.com/problems/remove-duplicate-letters/) | `LeetCode` | `Medium` | `removeDuplicateLetters.js` | Key algorithmic application from Day 2026-10-28. |
| [Implement Trie (Prefix Tree)](https://leetcode.com/problems/implement-trie-prefix-tree/) | `LeetCode` | `Medium` | `implementTriePrefixTree.js` | Key algorithmic application from Day 2026-10-28. |
| [Maximum Gap](https://leetcode.com/problems/maximum-gap/) | `LeetCode` | `Medium` | `maximumGap.js` | Key algorithmic application from Day 2026-10-28. |
| [Walking Robot Simulation](https://leetcode.com/problems/walking-robot-simulation/) | `LeetCode` | `Medium` | `walkingRobotSimulation.js` | Key algorithmic application from Day 2026-10-28. |
| [Search a 2D Matrix II](https://leetcode.com/problems/search-a-2d-matrix-ii/) | `LeetCode` | `Medium` | `searchA2DMatrixII.js` | Key algorithmic application from Day 2026-10-28. |
| [Maximum Element After Decreasing and Rearranging](https://leetcode.com/problems/maximum-element-after-decreasing-and-rearranging/) | `LeetCode` | `Medium` | `maximumElementAfterDecreasingAndRearranging.js` | Key algorithmic application from Day 2026-10-28. |
| [Design Circular Deque](https://leetcode.com/problems/design-circular-deque/) | `LeetCode` | `Medium` | `designCircularDeque.js` | Key algorithmic application from Day 2026-10-28. |
| [Populating Next Right Pointers in Each Node II](https://leetcode.com/problems/populating-next-right-pointers-in-each-node-ii/) | `LeetCode` | `Medium` | `populatingNextRightPointersInEachNodeII.js` | Key algorithmic application from Day 2026-10-28. |
| [Simplify Path](https://leetcode.com/problems/simplify-path/) | `LeetCode` | `Medium` | `simplifyPath.js` | Key algorithmic application from Day 2026-10-28. |
| [Max Area of Island](https://leetcode.com/problems/max-area-of-island/) | `LeetCode` | `Medium` | `maxAreaOfIsland.js` | Key algorithmic application from Day 2026-10-28. |
| [Average Waiting Time](https://leetcode.com/problems/average-waiting-time/) | `LeetCode` | `Medium` | `averageWaitingTime.js` | Key algorithmic application from Day 2026-10-28. |
| [Longest Arithmetic Subsequence](https://leetcode.com/problems/longest-arithmetic-subsequence/) | `LeetCode` | `Medium` | `longestArithmeticSubsequence.js` | Key algorithmic application from Day 2026-10-28. |
| [Maximum Score From Removing Substrings](https://leetcode.com/problems/maximum-score-from-removing-substrings/) | `LeetCode` | `Medium` | `maximumScoreFromRemovingSubstrings.js` | Key algorithmic application from Day 2026-10-28. |
| [Ones and Zeroes](https://leetcode.com/problems/ones-and-zeroes/) | `LeetCode` | `Medium` | `onesAndZeroes.js` | Key algorithmic application from Day 2026-10-28. |
| [XOR Queries of a Subarray](https://leetcode.com/problems/xor-queries-of-a-subarray/) | `LeetCode` | `Medium` | `xORQueriesOfASubarray.js` | Key algorithmic application from Day 2026-10-28. |
| [Asteroid Collision](https://leetcode.com/problems/asteroid-collision/) | `LeetCode` | `Medium` | `asteroidCollision.js` | Key algorithmic application from Day 2026-10-28. |
| [Redundant Connection](https://leetcode.com/problems/redundant-connection/) | `LeetCode` | `Medium` | `redundantConnection.js` | Key algorithmic application from Day 2026-10-28. |
| [Equal Row and Column Pairs](https://leetcode.com/problems/equal-row-and-column-pairs/) | `LeetCode` | `Medium` | `equalRowAndColumnPairs.js` | Key algorithmic application from Day 2026-10-28. |
| [Remove Covered Intervals](https://leetcode.com/problems/remove-covered-intervals/) | `LeetCode` | `Medium` | `removeCoveredIntervals.js` | Key algorithmic application from Day 2026-10-28. |
| [Robot Bounded In Circle](https://leetcode.com/problems/robot-bounded-in-circle/) | `LeetCode` | `Medium` | `robotBoundedInCircle.js` | Key algorithmic application from Day 2026-10-28. |
| [Convert an Array Into a 2D Array With Conditions](https://leetcode.com/problems/convert-an-array-into-a-2d-array-with-conditions/) | `LeetCode` | `Medium` | `convertAnArrayIntoA2DArrayWithConditions.js` | Key algorithmic application from Day 2026-10-28. |
| [Geometric Mean Inequality](https://www.codechef.com/problems/GMINEQ) | `CodeChef` | `1254` | `geometricMeanInequality.js` | Key algorithmic application from Day 2026-10-28. |
| [Palindromic substrings](https://www.codechef.com/problems/STRPALIN) | `CodeChef` | `1238` | `palindromicSubstrings.js` | Key algorithmic application from Day 2026-10-28. |
| [Chef in Heaven ](https://www.codechef.com/problems/CCHEAVEN) | `CodeChef` | `1317` | `chefInHeaven.js` | Key algorithmic application from Day 2026-10-28. |
| [Substring Shift](https://www.codechef.com/problems/STRINGSHIFT) | `CodeChef` | `1249` | `substringShift.js` | Key algorithmic application from Day 2026-10-28. |
| [Check if Linked List is Palindrome](https://www.codechef.com/problems/PALINLIST) | `CodeChef` | `1250` | `checkIfLinkedListIsPalindrome.js` | Key algorithmic application from Day 2026-10-28. |
| [Chef Chick](https://www.codechef.com/problems/CHFCHK) | `CodeChef` | `1295` | `chefChick.js` | Key algorithmic application from Day 2026-10-28. |
| [Ada King](https://www.codechef.com/problems/ADAKING) | `CodeChef` | `1378` | `adaKing.js` | Key algorithmic application from Day 2026-10-28. |
| [Careless Chef](https://www.codechef.com/problems/LOSTSEQ) | `CodeChef` | `1345` | `carelessChef.js` | Key algorithmic application from Day 2026-10-28. |
| [Single Operation Part 2](https://www.codechef.com/problems/SINGLEOP2) | `CodeChef` | `1273` | `singleOperationPart2.js` | Key algorithmic application from Day 2026-10-28. |
| [Minimum Maximum](https://www.codechef.com/problems/MNMX) | `CodeChef` | `1392` | `minimumMaximum.js` | Key algorithmic application from Day 2026-10-28. |
| [Kill them with your success](https://www.codechef.com/problems/PROC18B) | `CodeChef` | `1367` | `killThemWithYourSuccess.js` | Key algorithmic application from Day 2026-10-28. |
| [Villages and Tribes](https://www.codechef.com/problems/VILTRIBE) | `CodeChef` | `1318` | `villagesAndTribes.js` | Key algorithmic application from Day 2026-10-28. |
| [Max power](https://www.codechef.com/problems/MAX2) | `CodeChef` | `1282` | `maxPower.js` | Key algorithmic application from Day 2026-10-28. |
| [Ones and Zeroes I](https://www.codechef.com/problems/OZ1) | `CodeChef` | `1323` | `onesAndZeroesI.js` | Key algorithmic application from Day 2026-10-28. |
| [Knockout tournament](https://www.codechef.com/problems/KNOCKOUT) | `CodeChef` | `1279` | `knockoutTournament.js` | Key algorithmic application from Day 2026-10-28. |
| [Schrodinger Smiley](https://www.codechef.com/problems/SMILEY) | `CodeChef` | `1371` | `schrodingerSmiley.js` | Key algorithmic application from Day 2026-10-28. |
| [Chef and Ballons](https://www.codechef.com/problems/CHBLLNS) | `CodeChef` | `1399` | `chefAndBallons.js` | Key algorithmic application from Day 2026-10-28. |
| [Chef and Chain](https://www.codechef.com/problems/CHEFCH) | `CodeChef` | `1332` | `chefAndChain.js` | Key algorithmic application from Day 2026-10-28. |
| [Lockpicking Chef](https://www.codechef.com/problems/LPC) | `CodeChef` | `1311` | `lockpickingChef.js` | Key algorithmic application from Day 2026-10-28. |
| [Interesting Subarray](https://www.codechef.com/problems/SUBARRY) | `CodeChef` | `1375` | `interestingSubarray.js` | Key algorithmic application from Day 2026-10-28. |
| [Andrew and the Meatballs](https://www.codechef.com/problems/AMMEAT) | `CodeChef` | `1275` | `andrewAndTheMeatballs.js` | Key algorithmic application from Day 2026-10-28. |
| [Permutation Disturbance](https://www.codechef.com/problems/PERDIS) | `CodeChef` | `1270` | `permutationDisturbance.js` | Key algorithmic application from Day 2026-10-28. |
| [Lcm hates Gcd](https://www.codechef.com/problems/LCM_GCD) | `CodeChef` | `1369` | `lcmHatesGcd.js` | Key algorithmic application from Day 2026-10-28. |
| [Chef Feeds Cats](https://www.codechef.com/problems/CATFEED) | `CodeChef` | `1343` | `chefFeedsCats.js` | Key algorithmic application from Day 2026-10-28. |
| [Make A-B Same](https://www.codechef.com/problems/MAKE_AB_SAME) | `CodeChef` | `1335` | `makeABSame.js` | Key algorithmic application from Day 2026-10-28. |
| [Minimum Types](https://www.codechef.com/problems/MINBUY) | `CodeChef` | `1394` | `minimumTypes.js` | Key algorithmic application from Day 2026-10-28. |
| [Minimum Sum](https://www.codechef.com/problems/MINSM) | `CodeChef` | `1315` | `minimumSum.js` | Key algorithmic application from Day 2026-10-28. |
| [Maximum Deliciousness](https://www.codechef.com/problems/KDELI) | `CodeChef` | `1263` | `maximumDeliciousness.js` | Key algorithmic application from Day 2026-10-28. |
| [Sorted Substrings](https://www.codechef.com/problems/SSUBSTR) | `CodeChef` | `1310` | `sortedSubstrings.js` | Key algorithmic application from Day 2026-10-28. |
| [Chef Loves 1010](https://www.codechef.com/problems/CHEF1010) | `CodeChef` | `1335` | `chefLoves1010.js` | Key algorithmic application from Day 2026-10-28. |
| [What is for dinner?](https://codeforces.com/problemset/problem/33/A) | `Codeforces` | `1200` | `whatIsForDinner.js` | Key algorithmic application from Day 2026-10-29. |
| [The Wall (easy)](https://codeforces.com/problemset/problem/690/D1) | `Codeforces` | `1200` | `theWallEasy.js` | Key algorithmic application from Day 2026-10-29. |
| [Devu, the Dumb Guy](https://codeforces.com/problemset/problem/439/B) | `Codeforces` | `1200` | `devuTheDumbGuy.js` | Key algorithmic application from Day 2026-10-29. |
| [Contrast Value](https://codeforces.com/problemset/problem/1832/C) | `Codeforces` | `1200` | `contrastValue.js` | Key algorithmic application from Day 2026-10-29. |
| [King's Task](https://codeforces.com/problemset/problem/1510/K) | `Codeforces` | `1200` | `kingSTask.js` | Key algorithmic application from Day 2026-10-29. |
| [Rudolf and the Ball Game](https://codeforces.com/problemset/problem/1941/D) | `Codeforces` | `1200` | `rudolfAndTheBallGame.js` | Key algorithmic application from Day 2026-10-29. |
| [Divisor Subtraction](https://codeforces.com/problemset/problem/1076/B) | `Codeforces` | `1200` | `divisorSubtraction.js` | Key algorithmic application from Day 2026-10-29. |
| [Three Activities](https://codeforces.com/problemset/problem/1914/D) | `Codeforces` | `1200` | `threeActivities.js` | Key algorithmic application from Day 2026-10-29. |
| [Collatz Conjecture](https://codeforces.com/problemset/problem/1982/B) | `Codeforces` | `1200` | `collatzConjecture.js` | Key algorithmic application from Day 2026-10-29. |
| [Planning The Expedition](https://codeforces.com/problemset/problem/1011/B) | `Codeforces` | `1200` | `planningTheExpedition.js` | Key algorithmic application from Day 2026-10-29. |
| [A-B-C Sort](https://codeforces.com/problemset/problem/1674/D) | `Codeforces` | `1200` | `aBCSort.js` | Key algorithmic application from Day 2026-10-29. |
| [Vertical Paths](https://codeforces.com/problemset/problem/1675/D) | `Codeforces` | `1300` | `verticalPaths.js` | Key algorithmic application from Day 2026-10-29. |
| [Good Array](https://codeforces.com/problemset/problem/1077/C) | `Codeforces` | `1300` | `goodArray.js` | Key algorithmic application from Day 2026-10-29. |
| [Logical OR of Two Binary Grids Represented as Quad-Trees](https://leetcode.com/problems/logical-or-of-two-binary-grids-represented-as-quad-trees/) | `LeetCode` | `Medium` | `logicalOROfTwoBinaryGridsRepresentedAsQuadTrees.js` | Key algorithmic application from Day 2026-10-29. |
| [Non-decreasing Array](https://leetcode.com/problems/non-decreasing-array/) | `LeetCode` | `Medium` | `nonDecreasingArray.js` | Key algorithmic application from Day 2026-10-29. |
| [Peeking Iterator](https://leetcode.com/problems/peeking-iterator/) | `LeetCode` | `Medium` | `peekingIterator.js` | Key algorithmic application from Day 2026-10-29. |
| [Bulb Switcher](https://leetcode.com/problems/bulb-switcher/) | `LeetCode` | `Medium` | `bulbSwitcher.js` | Key algorithmic application from Day 2026-10-29. |
| [Flatten a Multilevel Doubly Linked List](https://leetcode.com/problems/flatten-a-multilevel-doubly-linked-list/) | `LeetCode` | `Medium` | `flattenAMultilevelDoublyLinkedList.js` | Key algorithmic application from Day 2026-10-29. |
| [Target Sum](https://leetcode.com/problems/target-sum/) | `LeetCode` | `Medium` | `targetSum.js` | Key algorithmic application from Day 2026-10-29. |
| [Reconstruct Original Digits from English](https://leetcode.com/problems/reconstruct-original-digits-from-english/) | `LeetCode` | `Medium` | `reconstructOriginalDigitsFromEnglish.js` | Key algorithmic application from Day 2026-10-29. |
| [01 Matrix](https://leetcode.com/problems/01-matrix/) | `LeetCode` | `Medium` | `p01Matrix.js` | Key algorithmic application from Day 2026-10-29. |
| [Complex Number Multiplication](https://leetcode.com/problems/complex-number-multiplication/) | `LeetCode` | `Medium` | `complexNumberMultiplication.js` | Key algorithmic application from Day 2026-10-29. |
| [Elimination Game](https://leetcode.com/problems/elimination-game/) | `LeetCode` | `Medium` | `eliminationGame.js` | Key algorithmic application from Day 2026-10-29. |
| [Count Primes](https://leetcode.com/problems/count-primes/) | `LeetCode` | `Medium` | `countPrimes.js` | Key algorithmic application from Day 2026-10-29. |
| [Sort Characters By Frequency](https://leetcode.com/problems/sort-characters-by-frequency/) | `LeetCode` | `Medium` | `sortCharactersByFrequency.js` | Key algorithmic application from Day 2026-10-29. |
| [Minesweeper](https://leetcode.com/problems/minesweeper/) | `LeetCode` | `Medium` | `minesweeper.js` | Key algorithmic application from Day 2026-10-29. |
| [Word Frequency](https://leetcode.com/problems/word-frequency/) | `LeetCode` | `Medium` | `wordFrequency.js` | Key algorithmic application from Day 2026-10-29. |
| [Water and Jug Problem](https://leetcode.com/problems/water-and-jug-problem/) | `LeetCode` | `Medium` | `waterAndJugProblem.js` | Key algorithmic application from Day 2026-10-29. |
| [Total Hamming Distance](https://leetcode.com/problems/total-hamming-distance/) | `LeetCode` | `Medium` | `totalHammingDistance.js` | Key algorithmic application from Day 2026-10-29. |
| [Best Time to Buy and Sell Stock II](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-ii/) | `LeetCode` | `Medium` | `bestTimeToBuyAndSellStockII.js` | Key algorithmic application from Day 2026-10-29. |
| [Fraction Addition and Subtraction](https://leetcode.com/problems/fraction-addition-and-subtraction/) | `LeetCode` | `Medium` | `fractionAdditionAndSubtraction.js` | Key algorithmic application from Day 2026-10-29. |
| [Consecutive Numbers](https://leetcode.com/problems/consecutive-numbers/) | `LeetCode` | `Medium` | `consecutiveNumbers.js` | Key algorithmic application from Day 2026-10-29. |
| [Sum of Square Numbers](https://leetcode.com/problems/sum-of-square-numbers/) | `LeetCode` | `Medium` | `sumOfSquareNumbers.js` | Key algorithmic application from Day 2026-10-29. |
| [Circular Array Loop](https://leetcode.com/problems/circular-array-loop/) | `LeetCode` | `Medium` | `circularArrayLoop.js` | Key algorithmic application from Day 2026-10-29. |
| [Add Two Numbers II](https://leetcode.com/problems/add-two-numbers-ii/) | `LeetCode` | `Medium` | `addTwoNumbersII.js` | Key algorithmic application from Day 2026-10-29. |
| [Sort Colors](https://leetcode.com/problems/sort-colors/) | `LeetCode` | `Medium` | `sortColors.js` | Key algorithmic application from Day 2026-10-29. |
| [Map Sum Pairs](https://leetcode.com/problems/map-sum-pairs/) | `LeetCode` | `Medium` | `mapSumPairs.js` | Key algorithmic application from Day 2026-10-29. |
| [Insert into a Binary Search Tree](https://leetcode.com/problems/insert-into-a-binary-search-tree/) | `LeetCode` | `Medium` | `insertIntoABinarySearchTree.js` | Key algorithmic application from Day 2026-10-29. |
| [Container With Most Water](https://leetcode.com/problems/container-with-most-water/) | `LeetCode` | `Medium` | `containerWithMostWater.js` | Key algorithmic application from Day 2026-10-29. |
| [UTF-8 Validation](https://leetcode.com/problems/utf-8-validation/) | `LeetCode` | `Medium` | `uTF8Validation.js` | Key algorithmic application from Day 2026-10-29. |
| [Reorder List](https://leetcode.com/problems/reorder-list/) | `LeetCode` | `Medium` | `reorderList.js` | Key algorithmic application from Day 2026-10-29. |
| [Rank Scores](https://leetcode.com/problems/rank-scores/) | `LeetCode` | `Medium` | `rankScores.js` | Key algorithmic application from Day 2026-10-29. |
| [Employee Importance](https://leetcode.com/problems/employee-importance/) | `LeetCode` | `Medium` | `employeeImportance.js` | Key algorithmic application from Day 2026-10-29. |
| [Managers with at Least 5 Direct Reports](https://leetcode.com/problems/managers-with-at-least-5-direct-reports/) | `LeetCode` | `Medium` | `managersWithAtLeast5DirectReports.js` | Key algorithmic application from Day 2026-10-29. |
| [Minimise LCS](https://www.codechef.com/problems/MINLCS) | `CodeChef` | `1367` | `minimiseLCS.js` | Key algorithmic application from Day 2026-10-29. |
| [Distinct Characters Subsequence](https://www.codechef.com/problems/DISCHAR) | `CodeChef` | `1314` | `distinctCharactersSubsequence.js` | Key algorithmic application from Day 2026-10-29. |
| [Gift Rift](https://www.codechef.com/problems/SAD) | `CodeChef` | `1306` | `giftRift.js` | Key algorithmic application from Day 2026-10-29. |
| [Distance between two nodes](https://www.codechef.com/problems/NODESDIST) | `CodeChef` | `1250` | `distanceBetweenTwoNodes.js` | Key algorithmic application from Day 2026-10-29. |
| [Akash and Grid](https://www.codechef.com/problems/CHEFGRD) | `CodeChef` | `1311` | `akashAndGrid.js` | Key algorithmic application from Day 2026-10-29. |
| [Transform the Expression](https://www.codechef.com/problems/ONP) | `CodeChef` | `1250` | `transformTheExpression.js` | Key algorithmic application from Day 2026-10-29. |
| [Granama Recipes](https://www.codechef.com/problems/GRANAMA) | `CodeChef` | `1337` | `granamaRecipes.js` | Key algorithmic application from Day 2026-10-29. |
| [Transfusion Chain](https://www.codechef.com/problems/TRANCHAIN) | `CodeChef` | `1214` | `transfusionChain.js` | Key algorithmic application from Day 2026-10-29. |
| [Obtain the Sum](https://www.codechef.com/problems/BIGARRAY) | `CodeChef` | `1368` | `obtainTheSum.js` | Key algorithmic application from Day 2026-10-29. |
| [Chef-jumping](https://www.codechef.com/problems/OJUMPS) | `CodeChef` | `1232` | `chefJumping.js` | Key algorithmic application from Day 2026-10-29. |
| [Subset GCD](https://www.codechef.com/problems/GCDPERM) | `CodeChef` | `1362` | `subsetGCD.js` | Key algorithmic application from Day 2026-10-29. |
| [Eventually Equal](https://www.codechef.com/problems/EQMNG) | `CodeChef` | `1287` | `eventuallyEqual.js` | Key algorithmic application from Day 2026-10-29. |
| [Not Divisible](https://www.codechef.com/problems/NOTDIVISIBLE) | `CodeChef` | `1363` | `notDivisible.js` | Key algorithmic application from Day 2026-10-29. |
| [Swap and Flip](https://www.codechef.com/problems/SWAPFLIP) | `CodeChef` | `1302` | `swapAndFlip.js` | Key algorithmic application from Day 2026-10-29. |
| [Little Elephant and Bombs](https://www.codechef.com/problems/LEBOMBS) | `CodeChef` | `1284` | `littleElephantAndBombs.js` | Key algorithmic application from Day 2026-10-29. |
| [B - Pseudo Palindrome](https://www.codechef.com/problems/ICPC25P2TMP) | `CodeChef` | `1300` | `bPseudoPalindrome.js` | Key algorithmic application from Day 2026-10-29. |
| [Bob and His Friends](https://www.codechef.com/problems/BFRIEND) | `CodeChef` | `1332` | `bobAndHisFriends.js` | Key algorithmic application from Day 2026-10-29. |
| [Reversing a Linked List](https://www.codechef.com/problems/REVLL) | `CodeChef` | `1250` | `reversingALinkedList.js` | Key algorithmic application from Day 2026-10-29. |
| [Primary Proposal](https://www.codechef.com/problems/PROPOSAL) | `CodeChef` | `1300` | `primaryProposal.js` | Key algorithmic application from Day 2026-10-29. |
| [Divisibility by 9](https://www.codechef.com/problems/DIVNINE) | `CodeChef` | `1400` | `divisibilityBy9.js` | Key algorithmic application from Day 2026-10-29. |
| [Chef and An Ideal Problem](https://www.codechef.com/problems/CHFIDEAL) | `CodeChef` | `1294` | `chefAndAnIdealProblem.js` | Key algorithmic application from Day 2026-10-29. |
| [Maximise XOR](https://www.codechef.com/problems/XORMAX) | `CodeChef` | `1229` | `maximiseXOR.js` | Key algorithmic application from Day 2026-10-29. |
| [3 Logicians Walk into a Bar](https://www.codechef.com/problems/LOGICIAN) | `CodeChef` | `1269` | `p3LogiciansWalkIntoABar.js` | Key algorithmic application from Day 2026-10-29. |
| [Making a Meal](https://www.codechef.com/problems/CFMM) | `CodeChef` | `1214` | `makingAMeal.js` | Key algorithmic application from Day 2026-10-29. |
| [GAME 11](https://www.codechef.com/problems/GAME_XI) | `CodeChef` | `1353` | `gAME11.js` | Key algorithmic application from Day 2026-10-29. |
| [Average Number](https://www.codechef.com/problems/AVG) | `CodeChef` | `1202` | `averageNumber.js` | Key algorithmic application from Day 2026-10-29. |
| [Maximum Pairwise Modular Sum](https://www.codechef.com/problems/MXMODSUM) | `CodeChef` | `1370` | `maximumPairwiseModularSum.js` | Key algorithmic application from Day 2026-10-29. |
| [Chef and Kingship](https://www.codechef.com/problems/KINGSHIP) | `CodeChef` | `1386` | `chefAndKingship.js` | Key algorithmic application from Day 2026-10-29. |
| [Anti Adjacent Swaps](https://www.codechef.com/problems/ANADSW) | `CodeChef` | `1306` | `antiAdjacentSwaps.js` | Key algorithmic application from Day 2026-10-29. |
| [Chef and Stones](https://www.codechef.com/problems/CHEFSTON) | `CodeChef` | `1327` | `chefAndStones.js` | Key algorithmic application from Day 2026-10-29. |
| [Fancy Quotes](https://www.codechef.com/problems/FANCY) | `CodeChef` | `1279` | `fancyQuotes.js` | Key algorithmic application from Day 2026-10-29. |
| [Doubled Distances](https://www.codechef.com/problems/DOUBLEDDIST) | `CodeChef` | `1241` | `doubledDistances.js` | Key algorithmic application from Day 2026-10-29. |
| [Sonya and Exhibition](https://codeforces.com/problemset/problem/1004/B) | `Codeforces` | `1300` | `sonyaAndExhibition.js` | Key algorithmic application from Day 2026-10-30. |
| [Expansion coefficient of the array](https://codeforces.com/problemset/problem/1159/B) | `Codeforces` | `1300` | `expansionCoefficientOfTheArray.js` | Key algorithmic application from Day 2026-10-30. |
| [Colorful Table](https://codeforces.com/problemset/problem/1870/C) | `Codeforces` | `1300` | `colorfulTable.js` | Key algorithmic application from Day 2026-10-30. |
| [Twist the Permutation](https://codeforces.com/problemset/problem/1650/D) | `Codeforces` | `1300` | `twistThePermutation.js` | Key algorithmic application from Day 2026-10-30. |
| [Cosmic Tables](https://codeforces.com/problemset/problem/222/B) | `Codeforces` | `1300` | `cosmicTables.js` | Key algorithmic application from Day 2026-10-30. |
| [Amr and The Large Array](https://codeforces.com/problemset/problem/558/B) | `Codeforces` | `1300` | `amrAndTheLargeArray.js` | Key algorithmic application from Day 2026-10-30. |
| [Game of Ball Passing](https://codeforces.com/problemset/problem/1649/B) | `Codeforces` | `1300` | `gameOfBallPassing.js` | Key algorithmic application from Day 2026-10-30. |
| [Particles](https://codeforces.com/problemset/problem/1844/C) | `Codeforces` | `1300` | `particles.js` | Key algorithmic application from Day 2026-10-30. |
| [Insane Problem](https://codeforces.com/problemset/problem/2044/E) | `Codeforces` | `1300` | `insaneProblem.js` | Key algorithmic application from Day 2026-10-30. |
| [pspspsps](https://codeforces.com/problemset/problem/2049/B) | `Codeforces` | `1300` | `pspspsps.js` | Key algorithmic application from Day 2026-10-30. |
| [Mex in the Grid](https://codeforces.com/problemset/problem/2101/A) | `Codeforces` | `1300` | `mexInTheGrid.js` | Key algorithmic application from Day 2026-10-30. |
| [Prefix Permutation Sums](https://codeforces.com/problemset/problem/1851/D) | `Codeforces` | `1300` | `prefixPermutationSums.js` | Key algorithmic application from Day 2026-10-30. |
| [Vasya and Golden Ticket](https://codeforces.com/problemset/problem/1030/C) | `Codeforces` | `1300` | `vasyaAndGoldenTicket.js` | Key algorithmic application from Day 2026-10-30. |
| [You Soared Afar With Grace](https://codeforces.com/problemset/problem/2084/C) | `Codeforces` | `1400` | `youSoaredAfarWithGrace.js` | Key algorithmic application from Day 2026-10-30. |
| [Binary Tree Level Order Traversal II](https://leetcode.com/problems/binary-tree-level-order-traversal-ii/) | `LeetCode` | `Medium` | `binaryTreeLevelOrderTraversalII.js` | Key algorithmic application from Day 2026-10-30. |
| [Combinations](https://leetcode.com/problems/combinations/) | `LeetCode` | `Medium` | `combinations.js` | Key algorithmic application from Day 2026-10-30. |
| [Min Stack](https://leetcode.com/problems/min-stack/) | `LeetCode` | `Medium` | `minStack.js` | Key algorithmic application from Day 2026-10-30. |
| [Construct String from Binary Tree](https://leetcode.com/problems/construct-string-from-binary-tree/) | `LeetCode` | `Medium` | `constructStringFromBinaryTree.js` | Key algorithmic application from Day 2026-10-30. |
| [Reverse Integer](https://leetcode.com/problems/reverse-integer/) | `LeetCode` | `Medium` | `reverseInteger.js` | Key algorithmic application from Day 2026-10-30. |
| [Palindrome Partitioning](https://leetcode.com/problems/palindrome-partitioning/) | `LeetCode` | `Medium` | `palindromePartitioning.js` | Key algorithmic application from Day 2026-10-30. |
| [Transpose File](https://leetcode.com/problems/transpose-file/) | `LeetCode` | `Medium` | `transposeFile.js` | Key algorithmic application from Day 2026-10-30. |
| [Heaters](https://leetcode.com/problems/heaters/) | `LeetCode` | `Medium` | `heaters.js` | Key algorithmic application from Day 2026-10-30. |
| [Unique Substrings in Wraparound String](https://leetcode.com/problems/unique-substrings-in-wraparound-string/) | `LeetCode` | `Medium` | `uniqueSubstringsInWraparoundString.js` | Key algorithmic application from Day 2026-10-30. |
| [Beautiful Arrangement II](https://leetcode.com/problems/beautiful-arrangement-ii/) | `LeetCode` | `Medium` | `beautifulArrangementII.js` | Key algorithmic application from Day 2026-10-30. |
| [Generate Parentheses](https://leetcode.com/problems/generate-parentheses/) | `LeetCode` | `Medium` | `generateParentheses.js` | Key algorithmic application from Day 2026-10-30. |
| [Rectangle Area](https://leetcode.com/problems/rectangle-area/) | `LeetCode` | `Medium` | `rectangleArea.js` | Key algorithmic application from Day 2026-10-30. |
| [Bulls and Cows](https://leetcode.com/problems/bulls-and-cows/) | `LeetCode` | `Medium` | `bullsAndCows.js` | Key algorithmic application from Day 2026-10-30. |
| [Binary Search Tree Iterator](https://leetcode.com/problems/binary-search-tree-iterator/) | `LeetCode` | `Medium` | `binarySearchTreeIterator.js` | Key algorithmic application from Day 2026-10-30. |
| [Longest Univalue Path](https://leetcode.com/problems/longest-univalue-path/) | `LeetCode` | `Medium` | `longestUnivaluePath.js` | Key algorithmic application from Day 2026-10-30. |
| [Gray Code](https://leetcode.com/problems/gray-code/) | `LeetCode` | `Medium` | `grayCode.js` | Key algorithmic application from Day 2026-10-30. |
| [Shuffle an Array](https://leetcode.com/problems/shuffle-an-array/) | `LeetCode` | `Medium` | `shuffleAnArray.js` | Key algorithmic application from Day 2026-10-30. |
| [Count Numbers with Unique Digits](https://leetcode.com/problems/count-numbers-with-unique-digits/) | `LeetCode` | `Medium` | `countNumbersWithUniqueDigits.js` | Key algorithmic application from Day 2026-10-30. |
| [Letter Combinations of a Phone Number](https://leetcode.com/problems/letter-combinations-of-a-phone-number/) | `LeetCode` | `Medium` | `letterCombinationsOfAPhoneNumber.js` | Key algorithmic application from Day 2026-10-30. |
| [Lexicographical Numbers](https://leetcode.com/problems/lexicographical-numbers/) | `LeetCode` | `Medium` | `lexicographicalNumbers.js` | Key algorithmic application from Day 2026-10-30. |
| [Nth Digit](https://leetcode.com/problems/nth-digit/) | `LeetCode` | `Medium` | `nthDigit.js` | Key algorithmic application from Day 2026-10-30. |
| [Optimal Division](https://leetcode.com/problems/optimal-division/) | `LeetCode` | `Medium` | `optimalDivision.js` | Key algorithmic application from Day 2026-10-30. |
| [Friend Requests II: Who Has the Most Friends](https://leetcode.com/problems/friend-requests-ii-who-has-the-most-friends/) | `LeetCode` | `Medium` | `friendRequestsIIWhoHasTheMostFriends.js` | Key algorithmic application from Day 2026-10-30. |
| [Random Pick Index](https://leetcode.com/problems/random-pick-index/) | `LeetCode` | `Medium` | `randomPickIndex.js` | Key algorithmic application from Day 2026-10-30. |
| [Bitwise AND of Numbers Range](https://leetcode.com/problems/bitwise-and-of-numbers-range/) | `LeetCode` | `Medium` | `bitwiseANDOfNumbersRange.js` | Key algorithmic application from Day 2026-10-30. |
| [Out of Boundary Paths](https://leetcode.com/problems/out-of-boundary-paths/) | `LeetCode` | `Medium` | `outOfBoundaryPaths.js` | Key algorithmic application from Day 2026-10-30. |
| [Construct Quad Tree](https://leetcode.com/problems/construct-quad-tree/) | `LeetCode` | `Medium` | `constructQuadTree.js` | Key algorithmic application from Day 2026-10-30. |
| [Solve the Equation](https://leetcode.com/problems/solve-the-equation/) | `LeetCode` | `Medium` | `solveTheEquation.js` | Key algorithmic application from Day 2026-10-30. |
| [Binary Tree Right Side View](https://leetcode.com/problems/binary-tree-right-side-view/) | `LeetCode` | `Medium` | `binaryTreeRightSideView.js` | Key algorithmic application from Day 2026-10-30. |
| [Non-decreasing Subsequences](https://leetcode.com/problems/non-decreasing-subsequences/) | `LeetCode` | `Medium` | `nonDecreasingSubsequences.js` | Key algorithmic application from Day 2026-10-30. |
| [Combination Sum III](https://leetcode.com/problems/combination-sum-iii/) | `LeetCode` | `Medium` | `combinationSumIII.js` | Key algorithmic application from Day 2026-10-30. |
| [XOR! Wait for it](https://www.codechef.com/problems/XORNEY) | `CodeChef` | `1389` | `xORWaitForIt.js` | Key algorithmic application from Day 2026-10-30. |
| [Create Binary String](https://www.codechef.com/problems/CREATEBINSTR) | `CodeChef` | `1374` | `createBinaryString.js` | Key algorithmic application from Day 2026-10-30. |
| [Maximise Score](https://www.codechef.com/problems/MAXIMSCORE) | `CodeChef` | `1390` | `maximiseScore.js` | Key algorithmic application from Day 2026-10-30. |
| [The Ball And Cups](https://www.codechef.com/problems/TAVISUAL) | `CodeChef` | `1306` | `theBallAndCups.js` | Key algorithmic application from Day 2026-10-30. |
| [Maximise Sum](https://www.codechef.com/problems/P4149) | `CodeChef` | `1372` | `maximiseSum.js` | Key algorithmic application from Day 2026-10-30. |
| [Convert string](https://www.codechef.com/problems/SAMESTR) | `CodeChef` | `1361` | `convertString.js` | Key algorithmic application from Day 2026-10-30. |
| [Crazy Bishops on Chessboard](https://www.codechef.com/problems/CRZBISHOP) | `CodeChef` | `1351` | `crazyBishopsOnChessboard.js` | Key algorithmic application from Day 2026-10-30. |
| [Chef and Proxy](https://www.codechef.com/problems/PROXYC) | `CodeChef` | `1383` | `chefAndProxy.js` | Key algorithmic application from Day 2026-10-30. |
| [Two Different Palindromes](https://www.codechef.com/problems/TWODIFFPALIN) | `CodeChef` | `1216` | `twoDifferentPalindromes.js` | Key algorithmic application from Day 2026-10-30. |
| [Devu and Grapes](https://www.codechef.com/problems/DEVUGRAP) | `CodeChef` | `1343` | `devuAndGrapes.js` | Key algorithmic application from Day 2026-10-30. |
| [Chain Reaction](https://www.codechef.com/problems/REACTION) | `CodeChef` | `1341` | `chainReaction.js` | Key algorithmic application from Day 2026-10-30. |
| [Fake GCD](https://www.codechef.com/problems/FAKEGCD) | `CodeChef` | `1362` | `fakeGCD.js` | Key algorithmic application from Day 2026-10-30. |
| [Number Game Revisited](https://www.codechef.com/problems/NUMGAME2) | `CodeChef` | `1316` | `numberGameRevisited.js` | Key algorithmic application from Day 2026-10-30. |
| [Mean and Median](https://www.codechef.com/problems/MEANMEDIAN) | `CodeChef` | `1371` | `meanAndMedian.js` | Key algorithmic application from Day 2026-10-30. |
| [Little Elephant and Permutations](https://www.codechef.com/problems/LEPERMUT) | `CodeChef` | `1261` | `littleElephantAndPermutations.js` | Key algorithmic application from Day 2026-10-30. |
| [Distinct Binary Strings](https://www.codechef.com/problems/BINSTRING) | `CodeChef` | `1262` | `distinctBinaryStrings.js` | Key algorithmic application from Day 2026-10-30. |
| [Spell Bob](https://www.codechef.com/problems/SPELLBOB) | `CodeChef` | `1283` | `spellBob.js` | Key algorithmic application from Day 2026-10-30. |
| [Weird Walk](https://www.codechef.com/problems/WWALK) | `CodeChef` | `1274` | `weirdWalk.js` | Key algorithmic application from Day 2026-10-30. |
| [Make Palindrome 2](https://www.codechef.com/problems/MAKEPAL2) | `CodeChef` | `1393` | `makePalindrome2.js` | Key algorithmic application from Day 2026-10-30. |
| [Permutation Creation](https://www.codechef.com/problems/PERMCREATE) | `CodeChef` | `1323` | `permutationCreation.js` | Key algorithmic application from Day 2026-10-30. |
| [Chef-Detective](https://www.codechef.com/problems/CHEFDETE) | `CodeChef` | `1253` | `chefDetective.js` | Key algorithmic application from Day 2026-10-30. |
| [Chef and Equality](https://www.codechef.com/problems/CHEFEQ) | `CodeChef` | `1386` | `chefAndEquality.js` | Key algorithmic application from Day 2026-10-30. |
| [Minimum or Maximum](https://www.codechef.com/problems/MINORMAX) | `CodeChef` | `1233` | `minimumOrMaximum.js` | Key algorithmic application from Day 2026-10-30. |
| [Distinct Palindrome](https://www.codechef.com/problems/DISPAL) | `CodeChef` | `1304` | `distinctPalindrome.js` | Key algorithmic application from Day 2026-10-30. |
| [The Best Box](https://www.codechef.com/problems/J7) | `CodeChef` | `1314` | `theBestBox.js` | Key algorithmic application from Day 2026-10-30. |
| [Lucky lucky number](https://www.codechef.com/problems/CHEFLUCK) | `CodeChef` | `1302` | `luckyLuckyNumber.js` | Key algorithmic application from Day 2026-10-30. |
| [Differing Values](https://www.codechef.com/problems/DIFFVAL) | `CodeChef` | `1342` | `differingValues.js` | Key algorithmic application from Day 2026-10-30. |
| [Buggy Calculator](https://www.codechef.com/problems/BUGCAL) | `CodeChef` | `1363` | `buggyCalculator.js` | Key algorithmic application from Day 2026-10-30. |
| [Possible GCD](https://www.codechef.com/problems/DISTGCD) | `CodeChef` | `1297` | `possibleGCD.js` | Key algorithmic application from Day 2026-10-30. |
| [Alt-Tab](https://www.codechef.com/problems/ALTTAB) | `CodeChef` | `1396` | `altTab.js` | Key algorithmic application from Day 2026-10-30. |
| [Isolation Centers](https://www.codechef.com/problems/CORUS) | `CodeChef` | `1305` | `isolationCenters.js` | Key algorithmic application from Day 2026-10-30. |
| [Splitting Candies](https://www.codechef.com/problems/SPCANDY) | `CodeChef` | `1314` | `splittingCandies.js` | Key algorithmic application from Day 2026-10-30. |
| [Ela's Fitness and the Luxury Number](https://codeforces.com/problemset/problem/1737/B) | `Codeforces` | `1300` | `elaSFitnessAndTheLuxuryNumber.js` | Key algorithmic application from Day 2026-10-31. |
| [Students in Railway Carriage](https://codeforces.com/problemset/problem/962/B) | `Codeforces` | `1300` | `studentsInRailwayCarriage.js` | Key algorithmic application from Day 2026-10-31. |
| [Funky Numbers](https://codeforces.com/problemset/problem/192/A) | `Codeforces` | `1300` | `funkyNumbers.js` | Key algorithmic application from Day 2026-10-31. |
| [Ice Sculptures](https://codeforces.com/problemset/problem/158/D) | `Codeforces` | `1300` | `iceSculptures.js` | Key algorithmic application from Day 2026-10-31. |
| [Permutation Operations](https://codeforces.com/problemset/problem/1746/C) | `Codeforces` | `1300` | `permutationOperations.js` | Key algorithmic application from Day 2026-10-31. |
| [Find the Permutation](https://codeforces.com/problemset/problem/2056/B) | `Codeforces` | `1300` | `findThePermutation.js` | Key algorithmic application from Day 2026-10-31. |
| [Cloning Toys](https://codeforces.com/problemset/problem/922/A) | `Codeforces` | `1300` | `cloningToys.js` | Key algorithmic application from Day 2026-10-31. |
| [Dasha and friends](https://codeforces.com/problemset/problem/761/B) | `Codeforces` | `1300` | `dashaAndFriends.js` | Key algorithmic application from Day 2026-10-31. |
| [Strings of Power](https://codeforces.com/problemset/problem/318/B) | `Codeforces` | `1300` | `stringsOfPower.js` | Key algorithmic application from Day 2026-10-31. |
| [Alice's Adventures in Permuting](https://codeforces.com/problemset/problem/2028/B) | `Codeforces` | `1400` | `aliceSAdventuresInPermuting.js` | Key algorithmic application from Day 2026-10-31. |
| [PIN Codes](https://codeforces.com/problemset/problem/1263/B) | `Codeforces` | `1400` | `pINCodes.js` | Key algorithmic application from Day 2026-10-31. |
| [Polo the Penguin and Matrix](https://codeforces.com/problemset/problem/289/B) | `Codeforces` | `1400` | `poloThePenguinAndMatrix.js` | Key algorithmic application from Day 2026-10-31. |
| [Insert Interval](https://leetcode.com/problems/insert-interval/) | `LeetCode` | `Medium` | `insertInterval.js` | Key algorithmic application from Day 2026-10-31. |
| [Minimum Time Difference](https://leetcode.com/problems/minimum-time-difference/) | `LeetCode` | `Medium` | `minimumTimeDifference.js` | Key algorithmic application from Day 2026-10-31. |
| [Number of Longest Increasing Subsequence](https://leetcode.com/problems/number-of-longest-increasing-subsequence/) | `LeetCode` | `Medium` | `numberOfLongestIncreasingSubsequence.js` | Key algorithmic application from Day 2026-10-31. |
| [Design Twitter](https://leetcode.com/problems/design-twitter/) | `LeetCode` | `Medium` | `designTwitter.js` | Key algorithmic application from Day 2026-10-31. |
| [Perfect Squares](https://leetcode.com/problems/perfect-squares/) | `LeetCode` | `Medium` | `perfectSquares.js` | Key algorithmic application from Day 2026-10-31. |
| [Surrounded Regions](https://leetcode.com/problems/surrounded-regions/) | `LeetCode` | `Medium` | `surroundedRegions.js` | Key algorithmic application from Day 2026-10-31. |
| [Lowest Common Ancestor of a Binary Search Tree](https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/) | `LeetCode` | `Medium` | `lowestCommonAncestorOfABinarySearchTree.js` | Key algorithmic application from Day 2026-10-31. |
| [Edit Distance](https://leetcode.com/problems/edit-distance/) | `LeetCode` | `Medium` | `editDistance.js` | Key algorithmic application from Day 2026-10-31. |
| [String Compression](https://leetcode.com/problems/string-compression/) | `LeetCode` | `Medium` | `stringCompression.js` | Key algorithmic application from Day 2026-10-31. |
| [Can I Win](https://leetcode.com/problems/can-i-win/) | `LeetCode` | `Medium` | `canIWin.js` | Key algorithmic application from Day 2026-10-31. |
| [Find Right Interval](https://leetcode.com/problems/find-right-interval/) | `LeetCode` | `Medium` | `findRightInterval.js` | Key algorithmic application from Day 2026-10-31. |
| [Minimum Moves to Equal Array Elements II](https://leetcode.com/problems/minimum-moves-to-equal-array-elements-ii/) | `LeetCode` | `Medium` | `minimumMovesToEqualArrayElementsII.js` | Key algorithmic application from Day 2026-10-31. |
| [Number of Islands](https://leetcode.com/problems/number-of-islands/) | `LeetCode` | `Medium` | `numberOfIslands.js` | Key algorithmic application from Day 2026-10-31. |
| [Contiguous Array](https://leetcode.com/problems/contiguous-array/) | `LeetCode` | `Medium` | `contiguousArray.js` | Key algorithmic application from Day 2026-10-31. |
| [Longest Absolute File Path](https://leetcode.com/problems/longest-absolute-file-path/) | `LeetCode` | `Medium` | `longestAbsoluteFilePath.js` | Key algorithmic application from Day 2026-10-31. |
| [Exclusive Time of Functions](https://leetcode.com/problems/exclusive-time-of-functions/) | `LeetCode` | `Medium` | `exclusiveTimeOfFunctions.js` | Key algorithmic application from Day 2026-10-31. |
| [Convert BST to Greater Tree](https://leetcode.com/problems/convert-bst-to-greater-tree/) | `LeetCode` | `Medium` | `convertBSTToGreaterTree.js` | Key algorithmic application from Day 2026-10-31. |
| [Combination Sum IV](https://leetcode.com/problems/combination-sum-iv/) | `LeetCode` | `Medium` | `combinationSumIV.js` | Key algorithmic application from Day 2026-10-31. |
| [Number of Provinces](https://leetcode.com/problems/number-of-provinces/) | `LeetCode` | `Medium` | `numberOfProvinces.js` | Key algorithmic application from Day 2026-10-31. |
| [Longest Word in Dictionary through Deleting](https://leetcode.com/problems/longest-word-in-dictionary-through-deleting/) | `LeetCode` | `Medium` | `longestWordInDictionaryThroughDeleting.js` | Key algorithmic application from Day 2026-10-31. |
| [Multiply Strings](https://leetcode.com/problems/multiply-strings/) | `LeetCode` | `Medium` | `multiplyStrings.js` | Key algorithmic application from Day 2026-10-31. |
| [Super Ugly Number](https://leetcode.com/problems/super-ugly-number/) | `LeetCode` | `Medium` | `superUglyNumber.js` | Key algorithmic application from Day 2026-10-31. |
| [Find the Duplicate Number](https://leetcode.com/problems/find-the-duplicate-number/) | `LeetCode` | `Medium` | `findTheDuplicateNumber.js` | Key algorithmic application from Day 2026-10-31. |
| [Set Matrix Zeroes](https://leetcode.com/problems/set-matrix-zeroes/) | `LeetCode` | `Medium` | `setMatrixZeroes.js` | Key algorithmic application from Day 2026-10-31. |
| [Find Duplicate File in System](https://leetcode.com/problems/find-duplicate-file-in-system/) | `LeetCode` | `Medium` | `findDuplicateFileInSystem.js` | Key algorithmic application from Day 2026-10-31. |
| [Rotate Function](https://leetcode.com/problems/rotate-function/) | `LeetCode` | `Medium` | `rotateFunction.js` | Key algorithmic application from Day 2026-10-31. |
| [H-Index II](https://leetcode.com/problems/h-index-ii/) | `LeetCode` | `Medium` | `hIndexII.js` | Key algorithmic application from Day 2026-10-31. |
| [Chef and Dolls](https://www.codechef.com/problems/MISSP) | `CodeChef` | `1300` | `chefAndDolls.js` | Key algorithmic application from Day 2026-10-31. |
| [Maximum OR Minimum](https://www.codechef.com/problems/MAXORMIN) | `CodeChef` | `1313` | `maximumORMinimum.js` | Key algorithmic application from Day 2026-10-31. |
| [Unlock The Safe](https://www.codechef.com/problems/UNLOCKSAFE) | `CodeChef` | `1332` | `unlockTheSafe.js` | Key algorithmic application from Day 2026-10-31. |
| [Chef and Secret Ingredients](https://www.codechef.com/problems/CHEFING) | `CodeChef` | `1376` | `chefAndSecretIngredients.js` | Key algorithmic application from Day 2026-10-31. |
| [Camp Or Not](https://www.codechef.com/problems/CAMPON) | `CodeChef` | `1350` | `campOrNot.js` | Key algorithmic application from Day 2026-10-31. |
| [Difference Matrix](https://www.codechef.com/problems/MATDIF) | `CodeChef` | `1377` | `differenceMatrix.js` | Key algorithmic application from Day 2026-10-31. |
| [Mode of Frequencies](https://www.codechef.com/problems/MODEFREQ) | `CodeChef` | `1234` | `modeOfFrequencies.js` | Key algorithmic application from Day 2026-10-31. |
| [Prime factorisation of numbers](https://www.codechef.com/problems/PRIMENUMBERS) | `CodeChef` | `1350` | `primeFactorisationOfNumbers.js` | Key algorithmic application from Day 2026-10-31. |
| [Partition Score](https://www.codechef.com/problems/PARTSCORE) | `CodeChef` | `1380` | `partitionScore.js` | Key algorithmic application from Day 2026-10-31. |
| [Khaled in HIT](https://www.codechef.com/problems/HIT) | `CodeChef` | `1342` | `khaledInHIT.js` | Key algorithmic application from Day 2026-10-31. |
| [Button Pairs](https://www.codechef.com/problems/UWCOI20B) | `CodeChef` | `1309` | `buttonPairs.js` | Key algorithmic application from Day 2026-10-31. |
| [Chef And Babla](https://www.codechef.com/problems/BAB_I) | `CodeChef` | `1346` | `chefAndBabla.js` | Key algorithmic application from Day 2026-10-31. |
| [Cats and Dogs](https://www.codechef.com/problems/CATSDOGS) | `CodeChef` | `1389` | `catsAndDogs.js` | Key algorithmic application from Day 2026-10-31. |
| [Similar Heights](https://www.codechef.com/problems/HEIGHTS) | `CodeChef` | `1390` | `similarHeights.js` | Key algorithmic application from Day 2026-10-31. |
| [Rat In Maze](https://www.codechef.com/problems/RATMAZE) | `CodeChef` | `1350` | `ratInMaze.js` | Key algorithmic application from Day 2026-10-31. |
| [Mark All](https://www.codechef.com/problems/MARKALL) | `CodeChef` | `1386` | `markAll.js` | Key algorithmic application from Day 2026-10-31. |
| [Exact Marks](https://www.codechef.com/problems/GENIUS) | `CodeChef` | `1291` | `exactMarks.js` | Key algorithmic application from Day 2026-10-31. |
| [Coupon System](https://www.codechef.com/problems/COUPSYS) | `CodeChef` | `1220` | `couponSystem.js` | Key algorithmic application from Day 2026-10-31. |
| [Sad Splits](https://www.codechef.com/problems/SPLITPAIR) | `CodeChef` | `1390` | `sadSplits.js` | Key algorithmic application from Day 2026-10-31. |
| [False Number](https://www.codechef.com/problems/FALSNUM) | `CodeChef` | `1286` | `falseNumber.js` | Key algorithmic application from Day 2026-10-31. |
| [Subtraction Game 1](https://www.codechef.com/problems/AMSGAME1) | `CodeChef` | `1250` | `subtractionGame1.js` | Key algorithmic application from Day 2026-10-31. |
| [Greedy puppy](https://www.codechef.com/problems/GDOG) | `CodeChef` | `1306` | `greedyPuppy.js` | Key algorithmic application from Day 2026-10-31. |
| [Ada and the Staircase](https://www.codechef.com/problems/ADASTAIR) | `CodeChef` | `1320` | `adaAndTheStaircase.js` | Key algorithmic application from Day 2026-10-31. |
| [Deletion and Difference](https://www.codechef.com/problems/DELDIF) | `CodeChef` | `1343` | `deletionAndDifference.js` | Key algorithmic application from Day 2026-10-31. |
| [Make An AP](https://www.codechef.com/problems/MAKEAP7) | `CodeChef` | `1340` | `makeAnAP.js` | Key algorithmic application from Day 2026-10-31. |
| [Toy Boxes](https://www.codechef.com/problems/SHOPI) | `CodeChef` | `1308` | `toyBoxes.js` | Key algorithmic application from Day 2026-10-31. |
| [Chef and digits of a number](https://www.codechef.com/problems/LONGSEQ) | `CodeChef` | `1209` | `chefAndDigitsOfANumber.js` | Key algorithmic application from Day 2026-10-31. |
| [Make Odd](https://www.codechef.com/problems/P2P) | `CodeChef` | `1203` | `makeOdd.js` | Key algorithmic application from Day 2026-10-31. |
| [Pintu and Fruits](https://www.codechef.com/problems/CHPINTU) | `CodeChef` | `1313` | `pintuAndFruits.js` | Key algorithmic application from Day 2026-10-31. |
| [The Minimum Number Of Moves](https://www.codechef.com/problems/SALARY) | `CodeChef` | `1286` | `theMinimumNumberOfMoves.js` | Key algorithmic application from Day 2026-10-31. |
| [Lucky Permutation Triple](https://codeforces.com/problemset/problem/303/A) | `Codeforces` | `1300` | `luckyPermutationTriple.js` | Key algorithmic application from Day 2026-11-01. |
| [Segment Occurrences](https://codeforces.com/problemset/problem/1016/B) | `Codeforces` | `1300` | `segmentOccurrences.js` | Key algorithmic application from Day 2026-11-01. |
| [Laurenty and Shop](https://codeforces.com/problemset/problem/586/B) | `Codeforces` | `1300` | `laurentyAndShop.js` | Key algorithmic application from Day 2026-11-01. |
| [Array Sharpening](https://codeforces.com/problemset/problem/1291/B) | `Codeforces` | `1300` | `arraySharpening.js` | Key algorithmic application from Day 2026-11-01. |
| [Holidays](https://codeforces.com/problemset/problem/44/C) | `Codeforces` | `1300` | `holidays.js` | Key algorithmic application from Day 2026-11-01. |
| [Square Earth?](https://codeforces.com/problemset/problem/57/A) | `Codeforces` | `1300` | `squareEarth.js` | Key algorithmic application from Day 2026-11-01. |
| [Precision Alignment](https://codeforces.com/problemset/problem/2275/D) | `Codeforces` | `1300` | `precisionAlignment.js` | Key algorithmic application from Day 2026-11-01. |
| [Labs](https://codeforces.com/problemset/problem/1236/C) | `Codeforces` | `1300` | `labs.js` | Key algorithmic application from Day 2026-11-01. |
| [Meeting](https://codeforces.com/problemset/problem/144/B) | `Codeforces` | `1300` | `meeting.js` | Key algorithmic application from Day 2026-11-01. |
| [SUMdamental Decomposition](https://codeforces.com/problemset/problem/2108/B) | `Codeforces` | `1300` | `sUMdamentalDecomposition.js` | Key algorithmic application from Day 2026-11-01. |
| [Calendar](https://codeforces.com/problemset/problem/304/B) | `Codeforces` | `1300` | `calendar.js` | Key algorithmic application from Day 2026-11-01. |
| [OR in Matrix](https://codeforces.com/problemset/problem/486/B) | `Codeforces` | `1300` | `oRInMatrix.js` | Key algorithmic application from Day 2026-11-01. |
| [Interview](https://codeforces.com/problemset/problem/1807/E) | `Codeforces` | `1300` | `interview.js` | Key algorithmic application from Day 2026-11-01. |
| [Lose it!](https://codeforces.com/problemset/problem/1176/C) | `Codeforces` | `1300` | `loseIt.js` | Key algorithmic application from Day 2026-11-01. |
| [Yuhao and a Parenthesis](https://codeforces.com/problemset/problem/1097/C) | `Codeforces` | `1400` | `yuhaoAndAParenthesis.js` | Key algorithmic application from Day 2026-11-01. |
| [Tokitsukaze and Discard Items](https://codeforces.com/problemset/problem/1190/A) | `Codeforces` | `1400` | `tokitsukazeAndDiscardItems.js` | Key algorithmic application from Day 2026-11-01. |
| [Encode and Decode TinyURL](https://leetcode.com/problems/encode-and-decode-tinyurl/) | `LeetCode` | `Medium` | `encodeAndDecodeTinyURL.js` | Key algorithmic application from Day 2026-11-01. |
| [Wiggle Sort II](https://leetcode.com/problems/wiggle-sort-ii/) | `LeetCode` | `Medium` | `wiggleSortII.js` | Key algorithmic application from Day 2026-11-01. |
| [Validate IP Address](https://leetcode.com/problems/validate-ip-address/) | `LeetCode` | `Medium` | `validateIPAddress.js` | Key algorithmic application from Day 2026-11-01. |
| [Mini Parser](https://leetcode.com/problems/mini-parser/) | `LeetCode` | `Medium` | `miniParser.js` | Key algorithmic application from Day 2026-11-01. |
| [Random Flip Matrix](https://leetcode.com/problems/random-flip-matrix/) | `LeetCode` | `Medium` | `randomFlipMatrix.js` | Key algorithmic application from Day 2026-11-01. |
| [Integer Replacement](https://leetcode.com/problems/integer-replacement/) | `LeetCode` | `Medium` | `integerReplacement.js` | Key algorithmic application from Day 2026-11-01. |
| [Count and Say](https://leetcode.com/problems/count-and-say/) | `LeetCode` | `Medium` | `countAndSay.js` | Key algorithmic application from Day 2026-11-01. |
| [Implement Rand10() Using Rand7()](https://leetcode.com/problems/implement-rand10-using-rand7/) | `LeetCode` | `Medium` | `implementRand10UsingRand7.js` | Key algorithmic application from Day 2026-11-01. |
| [Array Nesting](https://leetcode.com/problems/array-nesting/) | `LeetCode` | `Medium` | `arrayNesting.js` | Key algorithmic application from Day 2026-11-01. |
| [Permutation in String](https://leetcode.com/problems/permutation-in-string/) | `LeetCode` | `Medium` | `permutationInString.js` | Key algorithmic application from Day 2026-11-01. |
| [Next Permutation](https://leetcode.com/problems/next-permutation/) | `LeetCode` | `Medium` | `nextPermutation.js` | Key algorithmic application from Day 2026-11-01. |
| [Matchsticks to Square](https://leetcode.com/problems/matchsticks-to-square/) | `LeetCode` | `Medium` | `matchsticksToSquare.js` | Key algorithmic application from Day 2026-11-01. |
| [Repeated String Match](https://leetcode.com/problems/repeated-string-match/) | `LeetCode` | `Medium` | `repeatedStringMatch.js` | Key algorithmic application from Day 2026-11-01. |
| [Ugly Number II](https://leetcode.com/problems/ugly-number-ii/) | `LeetCode` | `Medium` | `uglyNumberII.js` | Key algorithmic application from Day 2026-11-01. |
| [Wiggle Subsequence](https://leetcode.com/problems/wiggle-subsequence/) | `LeetCode` | `Medium` | `wiggleSubsequence.js` | Key algorithmic application from Day 2026-11-01. |
| [Knight Probability in Chessboard](https://leetcode.com/problems/knight-probability-in-chessboard/) | `LeetCode` | `Medium` | `knightProbabilityInChessboard.js` | Key algorithmic application from Day 2026-11-01. |
| [Trim a Binary Search Tree](https://leetcode.com/problems/trim-a-binary-search-tree/) | `LeetCode` | `Medium` | `trimABinarySearchTree.js` | Key algorithmic application from Day 2026-11-01. |
| [Find K Pairs with Smallest Sums](https://leetcode.com/problems/find-k-pairs-with-smallest-sums/) | `LeetCode` | `Medium` | `findKPairsWithSmallestSums.js` | Key algorithmic application from Day 2026-11-01. |
| [Bulb Switcher II](https://leetcode.com/problems/bulb-switcher-ii/) | `LeetCode` | `Medium` | `bulbSwitcherII.js` | Key algorithmic application from Day 2026-11-01. |
| [Replace Words](https://leetcode.com/problems/replace-words/) | `LeetCode` | `Medium` | `replaceWords.js` | Key algorithmic application from Day 2026-11-01. |
| [Partition to K Equal Sum Subsets](https://leetcode.com/problems/partition-to-k-equal-sum-subsets/) | `LeetCode` | `Medium` | `partitionToKEqualSumSubsets.js` | Key algorithmic application from Day 2026-11-01. |
| [Investments in 2016](https://leetcode.com/problems/investments-in-2016/) | `LeetCode` | `Medium` | `investmentsIn2016.js` | Key algorithmic application from Day 2026-11-01. |
| [Non-overlapping Intervals](https://leetcode.com/problems/non-overlapping-intervals/) | `LeetCode` | `Medium` | `nonOverlappingIntervals.js` | Key algorithmic application from Day 2026-11-01. |
| [Fraction to Recurring Decimal](https://leetcode.com/problems/fraction-to-recurring-decimal/) | `LeetCode` | `Medium` | `fractionToRecurringDecimal.js` | Key algorithmic application from Day 2026-11-01. |
| [Evaluate Division](https://leetcode.com/problems/evaluate-division/) | `LeetCode` | `Medium` | `evaluateDivision.js` | Key algorithmic application from Day 2026-11-01. |
| [Integer Break](https://leetcode.com/problems/integer-break/) | `LeetCode` | `Medium` | `integerBreak.js` | Key algorithmic application from Day 2026-11-01. |
| [Number of Boomerangs](https://leetcode.com/problems/number-of-boomerangs/) | `LeetCode` | `Medium` | `numberOfBoomerangs.js` | Key algorithmic application from Day 2026-11-01. |
| [Super Pow](https://leetcode.com/problems/super-pow/) | `LeetCode` | `Medium` | `superPow.js` | Key algorithmic application from Day 2026-11-01. |
| [Brick Wall](https://leetcode.com/problems/brick-wall/) | `LeetCode` | `Medium` | `brickWall.js` | Key algorithmic application from Day 2026-11-01. |
| [Longest Palindromic Substring](https://leetcode.com/problems/longest-palindromic-substring/) | `LeetCode` | `Medium` | `longestPalindromicSubstring.js` | Key algorithmic application from Day 2026-11-01. |
| [Strong Language](https://www.codechef.com/problems/SSCRIPT) | `CodeChef` | `1291` | `strongLanguage.js` | Key algorithmic application from Day 2026-11-01. |
| [Aqualoo Plants](https://www.codechef.com/problems/ICODER3) | `CodeChef` | `1350` | `aqualooPlants.js` | Key algorithmic application from Day 2026-11-01. |
| [An Interesting Sequence](https://www.codechef.com/problems/INTSEQ) | `CodeChef` | `1393` | `anInterestingSequence.js` | Key algorithmic application from Day 2026-11-01. |
| [Coronavirus Spread](https://www.codechef.com/problems/COVID19) | `CodeChef` | `1219` | `coronavirusSpread.js` | Key algorithmic application from Day 2026-11-01. |
| [Swapping Chefs Way](https://www.codechef.com/problems/SWAPCW) | `CodeChef` | `1238` | `swappingChefsWay.js` | Key algorithmic application from Day 2026-11-01. |
| [Up-Down Palindrome](https://www.codechef.com/problems/UPDWPAL) | `CodeChef` | `1375` | `upDownPalindrome.js` | Key algorithmic application from Day 2026-11-01. |
| [Odd Repeat](https://www.codechef.com/problems/REPEAT) | `CodeChef` | `1218` | `oddRepeat.js` | Key algorithmic application from Day 2026-11-01. |
| [Hamming equivalent](https://www.codechef.com/problems/P4169) | `CodeChef` | `1298` | `hammingEquivalent.js` | Key algorithmic application from Day 2026-11-01. |
| [Approximately](https://www.codechef.com/problems/APPROX) | `CodeChef` | `1310` | `approximately.js` | Key algorithmic application from Day 2026-11-01. |
| [Fierce Battles](https://www.codechef.com/problems/DRGNBOOL) | `CodeChef` | `1271` | `fierceBattles.js` | Key algorithmic application from Day 2026-11-01. |
| [The Tom and Jerry Game!](https://www.codechef.com/problems/EOEO) | `CodeChef` | `1337` | `theTomAndJerryGame.js` | Key algorithmic application from Day 2026-11-01. |
| [Arya In Grid](https://www.codechef.com/problems/ARYAGRID) | `CodeChef` | `1341` | `aryaInGrid.js` | Key algorithmic application from Day 2026-11-01. |
| [At the Gates](https://www.codechef.com/problems/POPGATES) | `CodeChef` | `1275` | `atTheGates.js` | Key algorithmic application from Day 2026-11-01. |
| [Santa and Chocolates](https://www.codechef.com/problems/SANTACHOC) | `CodeChef` | `1285` | `santaAndChocolates.js` | Key algorithmic application from Day 2026-11-01. |
| [Funny Hand](https://www.codechef.com/problems/FUNHAND) | `CodeChef` | `1306` | `funnyHand.js` | Key algorithmic application from Day 2026-11-01. |
| [Collisions](https://www.codechef.com/problems/LCOLLIS) | `CodeChef` | `1352` | `collisions.js` | Key algorithmic application from Day 2026-11-01. |
| [Racing Horses](https://www.codechef.com/problems/HORSES) | `CodeChef` | `1210` | `racingHorses.js` | Key algorithmic application from Day 2026-11-01. |
| [Fall Prevention](https://www.codechef.com/problems/FALLPR) | `CodeChef` | `1297` | `fallPrevention.js` | Key algorithmic application from Day 2026-11-01. |
| [Bigger is Better](https://www.codechef.com/problems/BIGNAME) | `CodeChef` | `1227` | `biggerIsBetter.js` | Key algorithmic application from Day 2026-11-01. |
| [Make Equal](https://www.codechef.com/problems/MKEQ) | `CodeChef` | `1373` | `makeEqual.js` | Key algorithmic application from Day 2026-11-01. |
| [Strike or Spare](https://www.codechef.com/problems/PINS) | `CodeChef` | `1320` | `strikeOrSpare.js` | Key algorithmic application from Day 2026-11-01. |
| [Permutation Construction](https://www.codechef.com/problems/CREATEPERM) | `CodeChef` | `1389` | `permutationConstruction.js` | Key algorithmic application from Day 2026-11-01. |
| [Chef and Apple Trees](https://www.codechef.com/problems/CAPPLE) | `CodeChef` | `1301` | `chefAndAppleTrees.js` | Key algorithmic application from Day 2026-11-01. |
| [Akhil And Colored Balls](https://www.codechef.com/problems/ACBALL) | `CodeChef` | `1329` | `akhilAndColoredBalls.js` | Key algorithmic application from Day 2026-11-01. |
| [First and last occurrence of a given number](https://www.codechef.com/problems/FIRSTNDLAST) | `CodeChef` | `1250` | `firstAndLastOccurrenceOfAGivenNumber.js` | Key algorithmic application from Day 2026-11-01. |
| [Chef and Notebooks](https://www.codechef.com/problems/CNOTE) | `CodeChef` | `1255` | `chefAndNotebooks.js` | Key algorithmic application from Day 2026-11-01. |
| [Chef and Chocolate](https://www.codechef.com/problems/CHCHCL) | `CodeChef` | `1343` | `chefAndChocolate.js` | Key algorithmic application from Day 2026-11-01. |
| [Valid Expression](https://www.codechef.com/problems/EVALMAS) | `CodeChef` | `1354` | `validExpression.js` | Key algorithmic application from Day 2026-11-01. |
| [Discrepancies in the Voters List](https://www.codechef.com/problems/VOTERS) | `CodeChef` | `1400` | `discrepanciesInTheVotersList.js` | Key algorithmic application from Day 2026-11-01. |
| [Eidi Gift](https://www.codechef.com/problems/EID2) | `CodeChef` | `1378` | `eidiGift.js` | Key algorithmic application from Day 2026-11-01. |
| [Minimum Number of Arrows to Burst Balloons](undefined) | `LeetCode` | `undefined` | `minimumNumberOfArrowsToBurstBalloons.js` | Key algorithmic application from Day 2026-11-01. |
| [Cubes for Masha](https://codeforces.com/problemset/problem/887/B) | `Codeforces` | `1300` | `cubesForMasha.js` | Key algorithmic application from Day 2026-11-02. |
| [Accordion](https://codeforces.com/problemset/problem/1101/B) | `Codeforces` | `1300` | `accordion.js` | Key algorithmic application from Day 2026-11-02. |
| [Down the Hatch!](https://codeforces.com/problemset/problem/332/A) | `Codeforces` | `1300` | `downTheHatch.js` | Key algorithmic application from Day 2026-11-02. |
| [Playing Cubes](https://codeforces.com/problemset/problem/257/B) | `Codeforces` | `1300` | `playingCubes.js` | Key algorithmic application from Day 2026-11-02. |
| [Black Square](https://codeforces.com/problemset/problem/828/B) | `Codeforces` | `1300` | `blackSquare.js` | Key algorithmic application from Day 2026-11-02. |
| [Prime Permutation](https://codeforces.com/problemset/problem/123/A) | `Codeforces` | `1300` | `primePermutation.js` | Key algorithmic application from Day 2026-11-02. |
| [Brain Network (easy)](https://codeforces.com/problemset/problem/690/C1) | `Codeforces` | `1300` | `brainNetworkEasy.js` | Key algorithmic application from Day 2026-11-02. |
| [Progress Bar](https://codeforces.com/problemset/problem/71/B) | `Codeforces` | `1300` | `progressBar.js` | Key algorithmic application from Day 2026-11-02. |
| [Lost in Transliteration](https://codeforces.com/problemset/problem/883/F) | `Codeforces` | `1300` | `lostInTransliteration.js` | Key algorithmic application from Day 2026-11-02. |
| [T-Shirt Hunt](https://codeforces.com/problemset/problem/807/B) | `Codeforces` | `1300` | `tShirtHunt.js` | Key algorithmic application from Day 2026-11-02. |
| [Tear It Apart](https://codeforces.com/problemset/problem/1821/C) | `Codeforces` | `1300` | `tearItApart.js` | Key algorithmic application from Day 2026-11-02. |
| [Vasya and Football](https://codeforces.com/problemset/problem/493/A) | `Codeforces` | `1300` | `vasyaAndFootball.js` | Key algorithmic application from Day 2026-11-02. |
| [Plus from Picture](https://codeforces.com/problemset/problem/1182/B) | `Codeforces` | `1300` | `plusFromPicture.js` | Key algorithmic application from Day 2026-11-02. |
| [Semifinals](https://codeforces.com/problemset/problem/378/B) | `Codeforces` | `1300` | `semifinals.js` | Key algorithmic application from Day 2026-11-02. |
| [Reverse String](https://codeforces.com/problemset/problem/1553/B) | `Codeforces` | `1300` | `reverseString.js` | Key algorithmic application from Day 2026-11-02. |
| [Vika and Squares](https://codeforces.com/problemset/problem/610/B) | `Codeforces` | `1300` | `vikaAndSquares.js` | Key algorithmic application from Day 2026-11-02. |
| [Intense Heat](https://codeforces.com/problemset/problem/1003/C) | `Codeforces` | `1300` | `intenseHeat.js` | Key algorithmic application from Day 2026-11-02. |
| [Incremental Stay](https://codeforces.com/problemset/problem/2151/C) | `Codeforces` | `1400` | `incrementalStay.js` | Key algorithmic application from Day 2026-11-02. |
| [Quasi Binary](https://codeforces.com/problemset/problem/538/B) | `Codeforces` | `1400` | `quasiBinary.js` | Key algorithmic application from Day 2026-11-02. |
| [Divide Two Integers](https://leetcode.com/problems/divide-two-integers/) | `LeetCode` | `Medium` | `divideTwoIntegers.js` | Key algorithmic application from Day 2026-11-02. |
| [Longest Uncommon Subsequence II](https://leetcode.com/problems/longest-uncommon-subsequence-ii/) | `LeetCode` | `Medium` | `longestUncommonSubsequenceII.js` | Key algorithmic application from Day 2026-11-02. |
| [Subarray Sum Equals K](https://leetcode.com/problems/subarray-sum-equals-k/) | `LeetCode` | `Medium` | `subarraySumEqualsK.js` | Key algorithmic application from Day 2026-11-02. |
| [Delete and Earn](https://leetcode.com/problems/delete-and-earn/) | `LeetCode` | `Medium` | `deleteAndEarn.js` | Key algorithmic application from Day 2026-11-02. |
| [Find Largest Value in Each Tree Row](https://leetcode.com/problems/find-largest-value-in-each-tree-row/) | `LeetCode` | `Medium` | `findLargestValueInEachTreeRow.js` | Key algorithmic application from Day 2026-11-02. |
| [Clone Graph](https://leetcode.com/problems/clone-graph/) | `LeetCode` | `Medium` | `cloneGraph.js` | Key algorithmic application from Day 2026-11-02. |
| [K-diff Pairs in an Array](https://leetcode.com/problems/k-diff-pairs-in-an-array/) | `LeetCode` | `Medium` | `kDiffPairsInAnArray.js` | Key algorithmic application from Day 2026-11-02. |
| [Maximum Product of Word Lengths](https://leetcode.com/problems/maximum-product-of-word-lengths/) | `LeetCode` | `Medium` | `maximumProductOfWordLengths.js` | Key algorithmic application from Day 2026-11-02. |
| [Split Array into Consecutive Subsequences](https://leetcode.com/problems/split-array-into-consecutive-subsequences/) | `LeetCode` | `Medium` | `splitArrayIntoConsecutiveSubsequences.js` | Key algorithmic application from Day 2026-11-02. |
| [Monotone Increasing Digits](https://leetcode.com/problems/monotone-increasing-digits/) | `LeetCode` | `Medium` | `monotoneIncreasingDigits.js` | Key algorithmic application from Day 2026-11-02. |
| [Factorial Trailing Zeroes](https://leetcode.com/problems/factorial-trailing-zeroes/) | `LeetCode` | `Medium` | `factorialTrailingZeroes.js` | Key algorithmic application from Day 2026-11-02. |
| [Reverse Linked List II](https://leetcode.com/problems/reverse-linked-list-ii/) | `LeetCode` | `Medium` | `reverseLinkedListII.js` | Key algorithmic application from Day 2026-11-02. |
| [Copy List with Random Pointer](https://leetcode.com/problems/copy-list-with-random-pointer/) | `LeetCode` | `Medium` | `copyListWithRandomPointer.js` | Key algorithmic application from Day 2026-11-02. |
| [Find Duplicate Subtrees](https://leetcode.com/problems/find-duplicate-subtrees/) | `LeetCode` | `Medium` | `findDuplicateSubtrees.js` | Key algorithmic application from Day 2026-11-02. |
| [3Sum Closest](https://leetcode.com/problems/3sum-closest/) | `LeetCode` | `Medium` | `p3SumClosest.js` | Key algorithmic application from Day 2026-11-02. |
| [String to Integer (atoi)](https://leetcode.com/problems/string-to-integer-atoi/) | `LeetCode` | `Medium` | `stringToIntegerAtoi.js` | Key algorithmic application from Day 2026-11-02. |
| [Different Ways to Add Parentheses](https://leetcode.com/problems/different-ways-to-add-parentheses/) | `LeetCode` | `Medium` | `differentWaysToAddParentheses.js` | Key algorithmic application from Day 2026-11-02. |
| [Queue Reconstruction by Height](https://leetcode.com/problems/queue-reconstruction-by-height/) | `LeetCode` | `Medium` | `queueReconstructionByHeight.js` | Key algorithmic application from Day 2026-11-02. |
| [My Calendar I](https://leetcode.com/problems/my-calendar-i/) | `LeetCode` | `Medium` | `myCalendarI.js` | Key algorithmic application from Day 2026-11-02. |
| [Two Sum II - Input Array Is Sorted](https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/) | `LeetCode` | `Medium` | `twoSumIIInputArrayIsSorted.js` | Key algorithmic application from Day 2026-11-02. |
| [Guess Number Higher or Lower II](https://leetcode.com/problems/guess-number-higher-or-lower-ii/) | `LeetCode` | `Medium` | `guessNumberHigherOrLowerII.js` | Key algorithmic application from Day 2026-11-02. |
| [Lowest Common Ancestor of a Binary Tree](https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/) | `LeetCode` | `Medium` | `lowestCommonAncestorOfABinaryTree.js` | Key algorithmic application from Day 2026-11-02. |
| [Split Linked List in Parts](https://leetcode.com/problems/split-linked-list-in-parts/) | `LeetCode` | `Medium` | `splitLinkedListInParts.js` | Key algorithmic application from Day 2026-11-02. |
| [My Calendar II](https://leetcode.com/problems/my-calendar-ii/) | `LeetCode` | `Medium` | `myCalendarII.js` | Key algorithmic application from Day 2026-11-02. |
| [Print Binary Tree](https://leetcode.com/problems/print-binary-tree/) | `LeetCode` | `Medium` | `printBinaryTree.js` | Key algorithmic application from Day 2026-11-02. |
| [Shortest Unsorted Continuous Subarray](https://leetcode.com/problems/shortest-unsorted-continuous-subarray/) | `LeetCode` | `Medium` | `shortestUnsortedContinuousSubarray.js` | Key algorithmic application from Day 2026-11-02. |
| [Minimum Height Trees](https://leetcode.com/problems/minimum-height-trees/) | `LeetCode` | `Medium` | `minimumHeightTrees.js` | Key algorithmic application from Day 2026-11-02. |
| [Verify Preorder Serialization of a Binary Tree](https://leetcode.com/problems/verify-preorder-serialization-of-a-binary-tree/) | `LeetCode` | `Medium` | `verifyPreorderSerializationOfABinaryTree.js` | Key algorithmic application from Day 2026-11-02. |
| [Random Point in Non-overlapping Rectangles](https://leetcode.com/problems/random-point-in-non-overlapping-rectangles/) | `LeetCode` | `Medium` | `randomPointInNonOverlappingRectangles.js` | Key algorithmic application from Day 2026-11-02. |
| [Task Scheduler](https://leetcode.com/problems/task-scheduler/) | `LeetCode` | `Medium` | `taskScheduler.js` | Key algorithmic application from Day 2026-11-02. |
| [Most Frequent Subtree Sum](https://leetcode.com/problems/most-frequent-subtree-sum/) | `LeetCode` | `Medium` | `mostFrequentSubtreeSum.js` | Key algorithmic application from Day 2026-11-02. |
| [Chocolate Party](https://www.codechef.com/problems/MTSN001) | `CodeChef` | `1314` | `chocolateParty.js` | Key algorithmic application from Day 2026-11-02. |
| [GCD operations](https://www.codechef.com/problems/GCDOPS) | `CodeChef` | `1462` | `gCDOperations.js` | Key algorithmic application from Day 2026-11-02. |
| [Redundant Array](https://www.codechef.com/problems/REDUARRAY) | `CodeChef` | `1499` | `redundantArray.js` | Key algorithmic application from Day 2026-11-02. |
| [Chef Builds Twitter](https://www.codechef.com/problems/HRYQX01) | `CodeChef` | `1450` | `chefBuildsTwitter.js` | Key algorithmic application from Day 2026-11-02. |
| [Dull Operation](https://www.codechef.com/problems/DUPLET) | `CodeChef` | `1490` | `dullOperation.js` | Key algorithmic application from Day 2026-11-02. |
| [AB or C](https://www.codechef.com/problems/ABC7) | `CodeChef` | `1373` | `aBOrC.js` | Key algorithmic application from Day 2026-11-02. |
| [The Sticky Keypad](https://www.codechef.com/problems/EXKEYPAD) | `CodeChef` | `1481` | `theStickyKeypad.js` | Key algorithmic application from Day 2026-11-02. |
| [Trick Or Treat](https://www.codechef.com/problems/TREATS) | `CodeChef` | `1425` | `trickOrTreat.js` | Key algorithmic application from Day 2026-11-02. |
| [Problem Difficulties](https://www.codechef.com/problems/PROBDIFF) | `CodeChef` | `1321` | `problemDifficulties.js` | Key algorithmic application from Day 2026-11-02. |
| [Min-Max Deletion](https://www.codechef.com/problems/MNMXDEL) | `CodeChef` | `1411` | `minMaxDeletion.js` | Key algorithmic application from Day 2026-11-02. |
| [Chef and Coins Game](https://www.codechef.com/problems/CHCOINSG) | `CodeChef` | `1442` | `chefAndCoinsGame.js` | Key algorithmic application from Day 2026-11-02. |
| [Missing Sums](https://www.codechef.com/problems/MISSSUMS) | `CodeChef` | `1374` | `missingSums.js` | Key algorithmic application from Day 2026-11-02. |
| [Good Ranking (Pair)](https://www.codechef.com/problems/GOODRANK2) | `CodeChef` | `1439` | `goodRankingPair.js` | Key algorithmic application from Day 2026-11-02. |
| [Maximize Colours](https://www.codechef.com/problems/COLOUR) | `CodeChef` | `1415` | `maximizeColours.js` | Key algorithmic application from Day 2026-11-02. |
| [Even Matrix](https://www.codechef.com/problems/EVENM) | `CodeChef` | `1376` | `evenMatrix.js` | Key algorithmic application from Day 2026-11-02. |
| [Make Bob Win ](https://www.codechef.com/problems/DLSB) | `CodeChef` | `1450` | `makeBobWin.js` | Key algorithmic application from Day 2026-11-02. |
| [Harrenhal](https://www.codechef.com/problems/HHAL) | `CodeChef` | `1495` | `harrenhal.js` | Key algorithmic application from Day 2026-11-02. |
| [Positive Prefixes](https://www.codechef.com/problems/POSPREFS) | `CodeChef` | `1498` | `positivePrefixes.js` | Key algorithmic application from Day 2026-11-02. |
| [Tweedle-Dee and Tweedle-Dum ](https://www.codechef.com/problems/TWEED) | `CodeChef` | `1484` | `tweedleDeeAndTweedleDum.js` | Key algorithmic application from Day 2026-11-02. |
| [Good Subset (Easy)](https://www.codechef.com/problems/GOODSUBSETEZ) | `CodeChef` | `1401` | `goodSubsetEasy.js` | Key algorithmic application from Day 2026-11-02. |
| [Distance to Nearest 0](https://www.codechef.com/problems/MATNEARESTO) | `CodeChef` | `1450` | `distanceToNearest0.js` | Key algorithmic application from Day 2026-11-02. |
| [XOR Smaller](https://www.codechef.com/problems/XORSMALL) | `CodeChef` | `1488` | `xORSmaller.js` | Key algorithmic application from Day 2026-11-02. |
| [CAO Stage-1](https://www.codechef.com/problems/CAOS1) | `CodeChef` | `1488` | `cAOStage1.js` | Key algorithmic application from Day 2026-11-02. |
| [Lucky Long](https://www.codechef.com/problems/LUCKY5) | `CodeChef` | `1478` | `luckyLong.js` | Key algorithmic application from Day 2026-11-02. |
| [emitL](https://www.codechef.com/problems/EMITL) | `CodeChef` | `1483` | `emitL.js` | Key algorithmic application from Day 2026-11-02. |
| [Please like me](https://www.codechef.com/problems/PLZLYKME) | `CodeChef` | `1371` | `pleaseLikeMe.js` | Key algorithmic application from Day 2026-11-02. |
| [Different Medians](https://www.codechef.com/problems/DIFFMED) | `CodeChef` | `1408` | `differentMedians.js` | Key algorithmic application from Day 2026-11-02. |
| [Is this priority or parity!](https://www.codechef.com/problems/ISPAR) | `CodeChef` | `1305` | `isThisPriorityOrParity.js` | Key algorithmic application from Day 2026-11-02. |
| [B - Valentine Couples](https://www.codechef.com/problems/VCOUPLE) | `CodeChef` | `1412` | `bValentineCouples.js` | Key algorithmic application from Day 2026-11-02. |
| [Birthday Feast](https://www.codechef.com/problems/BTFEA) | `CodeChef` | `1450` | `birthdayFeast.js` | Key algorithmic application from Day 2026-11-02. |
| [Maxim and Dividers](https://www.codechef.com/problems/MAANDI) | `CodeChef` | `1466` | `maximAndDividers.js` | Key algorithmic application from Day 2026-11-02. |
| [Binary Base Basics](https://www.codechef.com/problems/BINBASBASIC) | `CodeChef` | `1447` | `binaryBaseBasics.js` | Key algorithmic application from Day 2026-11-02. |
| [Take Not Less](https://www.codechef.com/problems/TAKENOTLESS) | `CodeChef` | `1432` | `takeNotLess.js` | Key algorithmic application from Day 2026-11-02. |
| [Penalty Shots](https://www.codechef.com/problems/PENALTY) | `CodeChef` | `925` | `penaltyShots.js` | Key algorithmic application from Day 2026-11-02. |
| [Kitchen Timetable](https://www.codechef.com/problems/KTTABLE) | `CodeChef` | `950` | `kitchenTimetable.js` | Key algorithmic application from Day 2026-11-02. |
| [The Old Saint And Three Questions](https://www.codechef.com/problems/THREEQ) | `CodeChef` | `954` | `theOldSaintAndThreeQuestions.js` | Key algorithmic application from Day 2026-11-02. |
| [Ciel and Receipt](https://www.codechef.com/problems/CIELRCPT) | `CodeChef` | `936` | `cielAndReceipt.js` | Key algorithmic application from Day 2026-11-02. |
| [Berland National Library](https://codeforces.com/problemset/problem/567/B) | `Codeforces` | `1300` | `berlandNationalLibrary.js` | Key algorithmic application from Day 2026-11-03. |
| [Find Color](https://codeforces.com/problemset/problem/40/A) | `Codeforces` | `1300` | `findColor.js` | Key algorithmic application from Day 2026-11-03. |
| [Broken Clock](https://codeforces.com/problemset/problem/722/A) | `Codeforces` | `1300` | `brokenClock.js` | Key algorithmic application from Day 2026-11-03. |
| [Boarding Queue](https://codeforces.com/problemset/problem/2073/L) | `Codeforces` | `1300` | `boardingQueue.js` | Key algorithmic application from Day 2026-11-03. |
| [Art Union](https://codeforces.com/problemset/problem/416/B) | `Codeforces` | `1300` | `artUnion.js` | Key algorithmic application from Day 2026-11-03. |
| [MUH and Important Things](https://codeforces.com/problemset/problem/471/B) | `Codeforces` | `1300` | `mUHAndImportantThings.js` | Key algorithmic application from Day 2026-11-03. |
| [Spyke Chatting](https://codeforces.com/problemset/problem/413/B) | `Codeforces` | `1300` | `spykeChatting.js` | Key algorithmic application from Day 2026-11-03. |
| [Cutting Banner](https://codeforces.com/problemset/problem/538/A) | `Codeforces` | `1400` | `cuttingBanner.js` | Key algorithmic application from Day 2026-11-03. |
| [Search in Rotated Sorted Array II](https://leetcode.com/problems/search-in-rotated-sorted-array-ii/) | `LeetCode` | `Medium` | `searchInRotatedSortedArrayII.js` | Key algorithmic application from Day 2026-11-03. |
| [Largest Divisible Subset](https://leetcode.com/problems/largest-divisible-subset/) | `LeetCode` | `Medium` | `largestDivisibleSubset.js` | Key algorithmic application from Day 2026-11-03. |
| [Maximum Subarray](https://leetcode.com/problems/maximum-subarray/) | `LeetCode` | `Medium` | `maximumSubarray.js` | Key algorithmic application from Day 2026-11-03. |
| [Increasing Triplet Subsequence](https://leetcode.com/problems/increasing-triplet-subsequence/) | `LeetCode` | `Medium` | `increasingTripletSubsequence.js` | Key algorithmic application from Day 2026-11-03. |
| [Dota2 Senate](https://leetcode.com/problems/dota2-senate/) | `LeetCode` | `Medium` | `dota2Senate.js` | Key algorithmic application from Day 2026-11-03. |
| [Maximum Swap](https://leetcode.com/problems/maximum-swap/) | `LeetCode` | `Medium` | `maximumSwap.js` | Key algorithmic application from Day 2026-11-03. |
| [Remove Comments](https://leetcode.com/problems/remove-comments/) | `LeetCode` | `Medium` | `removeComments.js` | Key algorithmic application from Day 2026-11-03. |
| [Maximum Length of Repeated Subarray](https://leetcode.com/problems/maximum-length-of-repeated-subarray/) | `LeetCode` | `Medium` | `maximumLengthOfRepeatedSubarray.js` | Key algorithmic application from Day 2026-11-03. |
| [Implement Magic Dictionary](https://leetcode.com/problems/implement-magic-dictionary/) | `LeetCode` | `Medium` | `implementMagicDictionary.js` | Key algorithmic application from Day 2026-11-03. |
| [Odd Even Linked List](https://leetcode.com/problems/odd-even-linked-list/) | `LeetCode` | `Medium` | `oddEvenLinkedList.js` | Key algorithmic application from Day 2026-11-03. |
| [Path Sum III](https://leetcode.com/problems/path-sum-iii/) | `LeetCode` | `Medium` | `pathSumIII.js` | Key algorithmic application from Day 2026-11-03. |
| [Generate Random Point in a Circle](https://leetcode.com/problems/generate-random-point-in-a-circle/) | `LeetCode` | `Medium` | `generateRandomPointInACircle.js` | Key algorithmic application from Day 2026-11-03. |
| [Predict the Winner](https://leetcode.com/problems/predict-the-winner/) | `LeetCode` | `Medium` | `predictTheWinner.js` | Key algorithmic application from Day 2026-11-03. |
| [Shopping Offers](https://leetcode.com/problems/shopping-offers/) | `LeetCode` | `Medium` | `shoppingOffers.js` | Key algorithmic application from Day 2026-11-03. |
| [Product of Array Except Self](https://leetcode.com/problems/product-of-array-except-self/) | `LeetCode` | `Medium` | `productOfArrayExceptSelf.js` | Key algorithmic application from Day 2026-11-03. |
| [Swap Nodes in Pairs](https://leetcode.com/problems/swap-nodes-in-pairs/) | `LeetCode` | `Medium` | `swapNodesInPairs.js` | Key algorithmic application from Day 2026-11-03. |
| [N-ary Tree Level Order Traversal](https://leetcode.com/problems/n-ary-tree-level-order-traversal/) | `LeetCode` | `Medium` | `nAryTreeLevelOrderTraversal.js` | Key algorithmic application from Day 2026-11-03. |
| [Linked List Cycle II](https://leetcode.com/problems/linked-list-cycle-ii/) | `LeetCode` | `Medium` | `linkedListCycleII.js` | Key algorithmic application from Day 2026-11-03. |
| [Daily Temperatures](https://leetcode.com/problems/daily-temperatures/) | `LeetCode` | `Medium` | `dailyTemperatures.js` | Key algorithmic application from Day 2026-11-03. |
| [Valid Square](https://leetcode.com/problems/valid-square/) | `LeetCode` | `Medium` | `validSquare.js` | Key algorithmic application from Day 2026-11-03. |
| [Maximum XOR of Two Numbers in an Array](https://leetcode.com/problems/maximum-xor-of-two-numbers-in-an-array/) | `LeetCode` | `Medium` | `maximumXOROfTwoNumbersInAnArray.js` | Key algorithmic application from Day 2026-11-03. |
| [Maximum Distance in Arrays](https://leetcode.com/problems/maximum-distance-in-arrays/) | `LeetCode` | `Medium` | `maximumDistanceInArrays.js` | Key algorithmic application from Day 2026-11-03. |
| [Kth Smallest Element in a Sorted Matrix](https://leetcode.com/problems/kth-smallest-element-in-a-sorted-matrix/) | `LeetCode` | `Medium` | `kthSmallestElementInASortedMatrix.js` | Key algorithmic application from Day 2026-11-03. |
| [Additive Number](https://leetcode.com/problems/additive-number/) | `LeetCode` | `Medium` | `additiveNumber.js` | Key algorithmic application from Day 2026-11-03. |
| [Minimum ASCII Delete Sum for Two Strings](https://leetcode.com/problems/minimum-ascii-delete-sum-for-two-strings/) | `LeetCode` | `Medium` | `minimumASCIIDeleteSumForTwoStrings.js` | Key algorithmic application from Day 2026-11-03. |
| [Range Sum Query - Mutable](https://leetcode.com/problems/range-sum-query-mutable/) | `LeetCode` | `Medium` | `rangeSumQueryMutable.js` | Key algorithmic application from Day 2026-11-03. |
| [Basic Calculator II](https://leetcode.com/problems/basic-calculator-ii/) | `LeetCode` | `Medium` | `basicCalculatorII.js` | Key algorithmic application from Day 2026-11-03. |
| [Magical String](https://leetcode.com/problems/magical-string/) | `LeetCode` | `Medium` | `magicalString.js` | Key algorithmic application from Day 2026-11-03. |
| [Chef and Adventures](https://www.codechef.com/problems/CHEFADV) | `CodeChef` | `1462` | `chefAndAdventures.js` | Key algorithmic application from Day 2026-11-03. |
| [Maximum Light Up](https://www.codechef.com/problems/DIWALI1) | `CodeChef` | `1481` | `maximumLightUp.js` | Key algorithmic application from Day 2026-11-03. |
| [Chef and Dice](https://www.codechef.com/problems/SDICE) | `CodeChef` | `1477` | `chefAndDice.js` | Key algorithmic application from Day 2026-11-03. |
| [Chef Learning Hungarian Algorithm](https://www.codechef.com/problems/HUNGALGO) | `CodeChef` | `1439` | `chefLearningHungarianAlgorithm.js` | Key algorithmic application from Day 2026-11-03. |
| [Total Correct Submissions](https://www.codechef.com/problems/TOTCRT) | `CodeChef` | `1499` | `totalCorrectSubmissions.js` | Key algorithmic application from Day 2026-11-03. |
| [Power Badges](https://www.codechef.com/problems/AFLMON) | `CodeChef` | `1442` | `powerBadges.js` | Key algorithmic application from Day 2026-11-03. |
| [Little Elephant and Subarrays](https://www.codechef.com/problems/SUBMIN) | `CodeChef` | `1475` | `littleElephantAndSubarrays.js` | Key algorithmic application from Day 2026-11-03. |
| [Discount in a Shop](https://www.codechef.com/problems/DISCSHOP) | `CodeChef` | `1300` | `discountInAShop.js` | Key algorithmic application from Day 2026-11-03. |
| [Reversing directions](https://www.codechef.com/problems/DIRECTI) | `CodeChef` | `1426` | `reversingDirections.js` | Key algorithmic application from Day 2026-11-03. |
| [Interesting XOR!](https://www.codechef.com/problems/IRSTXOR) | `CodeChef` | `1487` | `interestingXOR.js` | Key algorithmic application from Day 2026-11-03. |
| [Magical Planks](https://www.codechef.com/problems/MKGPLNKS) | `CodeChef` | `1467` | `magicalPlanks.js` | Key algorithmic application from Day 2026-11-03. |
| [Shuffling Parities](https://www.codechef.com/problems/SHUFFLIN) | `CodeChef` | `1347` | `shufflingParities.js` | Key algorithmic application from Day 2026-11-03. |
| [Alternating subarray prefix](https://www.codechef.com/problems/ALTARAY) | `CodeChef` | `1408` | `alternatingSubarrayPrefix.js` | Key algorithmic application from Day 2026-11-03. |
| [Courses in an university](https://www.codechef.com/problems/UNICOURS) | `CodeChef` | `1417` | `coursesInAnUniversity.js` | Key algorithmic application from Day 2026-11-03. |
| [Digital clock](https://www.codechef.com/problems/ONOZ) | `CodeChef` | `1482` | `digitalClock.js` | Key algorithmic application from Day 2026-11-03. |
| [Byte to Bit](https://www.codechef.com/problems/BITOBYT) | `CodeChef` | `1395` | `byteToBit.js` | Key algorithmic application from Day 2026-11-03. |
| [Forgotten Language](https://www.codechef.com/problems/FRGTNLNG) | `CodeChef` | `1329` | `forgottenLanguage.js` | Key algorithmic application from Day 2026-11-03. |
| [Total Score](https://www.codechef.com/problems/TOTSCR) | `CodeChef` | `1448` | `totalScore.js` | Key algorithmic application from Day 2026-11-03. |
| [Chef and Girlfriend](https://www.codechef.com/problems/GERALD04) | `CodeChef` | `1421` | `chefAndGirlfriend.js` | Key algorithmic application from Day 2026-11-03. |
| [Triangle Classification](https://www.codechef.com/problems/TRIANGCL) | `CodeChef` | `1462` | `triangleClassification.js` | Key algorithmic application from Day 2026-11-03. |
| [Correctness of Knight Move](https://www.codechef.com/problems/KNIGHTMV) | `CodeChef` | `1482` | `correctnessOfKnightMove.js` | Key algorithmic application from Day 2026-11-03. |
| [Chef and the stones](https://www.codechef.com/problems/CHEFST) | `CodeChef` | `1441` | `chefAndTheStones.js` | Key algorithmic application from Day 2026-11-03. |
| [Help Voldemort](https://www.codechef.com/problems/HELPVOLD) | `CodeChef` | `1302` | `helpVoldemort.js` | Key algorithmic application from Day 2026-11-03. |
| [Balanced and Unique Arrays](https://www.codechef.com/problems/UNQEQ) | `CodeChef` | `1431` | `balancedAndUniqueArrays.js` | Key algorithmic application from Day 2026-11-03. |
| [Tax Slabs](https://www.codechef.com/problems/SLAB) | `CodeChef` | `1406` | `taxSlabs.js` | Key algorithmic application from Day 2026-11-03. |
| [Divide the Cake](https://www.codechef.com/problems/ANUDTC) | `CodeChef` | `1426` | `divideTheCake.js` | Key algorithmic application from Day 2026-11-03. |
| [Correct Sentence](https://www.codechef.com/problems/CORTSENT) | `CodeChef` | `1485` | `correctSentence.js` | Key algorithmic application from Day 2026-11-03. |
| [Arranging the Appetizers](https://www.codechef.com/problems/ARRANGE) | `CodeChef` | `1462` | `arrangingTheAppetizers.js` | Key algorithmic application from Day 2026-11-03. |
| [Sum Queries](https://www.codechef.com/problems/RRSUM) | `CodeChef` | `1438` | `sumQueries.js` | Key algorithmic application from Day 2026-11-03. |
| [Chef goes Left Right Left](https://www.codechef.com/problems/CLRL) | `CodeChef` | `1498` | `chefGoesLeftRightLeft.js` | Key algorithmic application from Day 2026-11-03. |
| [Chef and Cube](https://www.codechef.com/problems/CHCUBE) | `CodeChef` | `1320` | `chefAndCube.js` | Key algorithmic application from Day 2026-11-03. |
| [Superheroes and villains](https://www.codechef.com/problems/SUPVIL) | `CodeChef` | `1446` | `superheroesAndVillains.js` | Key algorithmic application from Day 2026-11-03. |
| [Exactly N plus 1 Values](https://www.codechef.com/problems/N1VALUES) | `CodeChef` | `1495` | `exactlyNPlus1Values.js` | Key algorithmic application from Day 2026-11-03. |
| [Flip String to Monotone Increasing](https://leetcode.com/problems/flip-string-to-monotone-increasing/) | `LeetCode` | `Medium` | `flipStringToMonotoneIncreasing.js` | Key algorithmic application from Day 2026-11-03. |
| [Can You Eat Your Favorite Candy on Your Favorite Day?](https://leetcode.com/problems/can-you-eat-your-favorite-candy-on-your-favorite-day/) | `LeetCode` | `Medium` | `canYouEatYourFavoriteCandyOnYourFavoriteDay.js` | Key algorithmic application from Day 2026-11-03. |
| [Find Original Array From Doubled Array](https://leetcode.com/problems/find-original-array-from-doubled-array/) | `LeetCode` | `Medium` | `findOriginalArrayFromDoubledArray.js` | Key algorithmic application from Day 2026-11-03. |
| [Manhattan Permutations](https://codeforces.com/problemset/problem/1978/C) | `Codeforces` | `1300` | `manhattanPermutations.js` | Key algorithmic application from Day 2026-11-04. |
| [Arrange the Numbers in a Circle](https://codeforces.com/problemset/problem/2230/C) | `Codeforces` | `1300` | `arrangeTheNumbersInACircle.js` | Key algorithmic application from Day 2026-11-04. |
| [Many Equal Substrings](https://codeforces.com/problemset/problem/1029/A) | `Codeforces` | `1300` | `manyEqualSubstrings.js` | Key algorithmic application from Day 2026-11-04. |
| [Seat Arrangements](https://codeforces.com/problemset/problem/919/C) | `Codeforces` | `1300` | `seatArrangements.js` | Key algorithmic application from Day 2026-11-04. |
| [K-th Beautiful String](https://codeforces.com/problemset/problem/1328/B) | `Codeforces` | `1300` | `kThBeautifulString.js` | Key algorithmic application from Day 2026-11-04. |
| [2-3-numbers](https://codeforces.com/problemset/problem/926/A) | `Codeforces` | `1300` | `p23Numbers.js` | Key algorithmic application from Day 2026-11-04. |
| [Problems for Round](https://codeforces.com/problemset/problem/673/B) | `Codeforces` | `1300` | `problemsForRound.js` | Key algorithmic application from Day 2026-11-04. |
| [Snow Footprints](https://codeforces.com/problemset/problem/298/A) | `Codeforces` | `1300` | `snowFootprints.js` | Key algorithmic application from Day 2026-11-04. |
| [Create The Teams](https://codeforces.com/problemset/problem/1380/C) | `Codeforces` | `1400` | `createTheTeams.js` | Key algorithmic application from Day 2026-11-04. |
| [Minimum Increment to Make Array Unique](https://leetcode.com/problems/minimum-increment-to-make-array-unique/) | `LeetCode` | `Medium` | `minimumIncrementToMakeArrayUnique.js` | Key algorithmic application from Day 2026-11-04. |
| [Minimum Swaps to Make Strings Equal](https://leetcode.com/problems/minimum-swaps-to-make-strings-equal/) | `LeetCode` | `Medium` | `minimumSwapsToMakeStringsEqual.js` | Key algorithmic application from Day 2026-11-04. |
| [Replace the Substring for Balanced String](https://leetcode.com/problems/replace-the-substring-for-balanced-string/) | `LeetCode` | `Medium` | `replaceTheSubstringForBalancedString.js` | Key algorithmic application from Day 2026-11-04. |
| [Build an Array With Stack Operations](https://leetcode.com/problems/build-an-array-with-stack-operations/) | `LeetCode` | `Medium` | `buildAnArrayWithStackOperations.js` | Key algorithmic application from Day 2026-11-04. |
| [Split Two Strings to Make Palindrome](https://leetcode.com/problems/split-two-strings-to-make-palindrome/) | `LeetCode` | `Medium` | `splitTwoStringsToMakePalindrome.js` | Key algorithmic application from Day 2026-11-04. |
| [Maximum Number of Eaten Apples](https://leetcode.com/problems/maximum-number-of-eaten-apples/) | `LeetCode` | `Medium` | `maximumNumberOfEatenApples.js` | Key algorithmic application from Day 2026-11-04. |
| [Linked List in Binary Tree](https://leetcode.com/problems/linked-list-in-binary-tree/) | `LeetCode` | `Medium` | `linkedListInBinaryTree.js` | Key algorithmic application from Day 2026-11-04. |
| [Reveal Cards In Increasing Order](https://leetcode.com/problems/reveal-cards-in-increasing-order/) | `LeetCode` | `Medium` | `revealCardsInIncreasingOrder.js` | Key algorithmic application from Day 2026-11-04. |
| [Maximum Sum Obtained of Any Permutation](https://leetcode.com/problems/maximum-sum-obtained-of-any-permutation/) | `LeetCode` | `Medium` | `maximumSumObtainedOfAnyPermutation.js` | Key algorithmic application from Day 2026-11-04. |
| [Shortest Path with Alternating Colors](https://leetcode.com/problems/shortest-path-with-alternating-colors/) | `LeetCode` | `Medium` | `shortestPathWithAlternatingColors.js` | Key algorithmic application from Day 2026-11-04. |
| [Maximum Level Sum of a Binary Tree](https://leetcode.com/problems/maximum-level-sum-of-a-binary-tree/) | `LeetCode` | `Medium` | `maximumLevelSumOfABinaryTree.js` | Key algorithmic application from Day 2026-11-04. |
| [Split Array into Fibonacci Sequence](https://leetcode.com/problems/split-array-into-fibonacci-sequence/) | `LeetCode` | `Medium` | `splitArrayIntoFibonacciSequence.js` | Key algorithmic application from Day 2026-11-04. |
| [Subrectangle Queries](https://leetcode.com/problems/subrectangle-queries/) | `LeetCode` | `Medium` | `subrectangleQueries.js` | Key algorithmic application from Day 2026-11-04. |
| [Minimum Cost Tree From Leaf Values](https://leetcode.com/problems/minimum-cost-tree-from-leaf-values/) | `LeetCode` | `Medium` | `minimumCostTreeFromLeafValues.js` | Key algorithmic application from Day 2026-11-04. |
| [Reverse Substrings Between Each Pair of Parentheses](https://leetcode.com/problems/reverse-substrings-between-each-pair-of-parentheses/) | `LeetCode` | `Medium` | `reverseSubstringsBetweenEachPairOfParentheses.js` | Key algorithmic application from Day 2026-11-04. |
| [Maximum Score From Removing Stones](https://leetcode.com/problems/maximum-score-from-removing-stones/) | `LeetCode` | `Medium` | `maximumScoreFromRemovingStones.js` | Key algorithmic application from Day 2026-11-04. |
| [Powerful Integers](https://leetcode.com/problems/powerful-integers/) | `LeetCode` | `Medium` | `powerfulIntegers.js` | Key algorithmic application from Day 2026-11-04. |
| [Global and Local Inversions](https://leetcode.com/problems/global-and-local-inversions/) | `LeetCode` | `Medium` | `globalAndLocalInversions.js` | Key algorithmic application from Day 2026-11-04. |
| [Lexicographically Smallest Equivalent String](https://leetcode.com/problems/lexicographically-smallest-equivalent-string/) | `LeetCode` | `Medium` | `lexicographicallySmallestEquivalentString.js` | Key algorithmic application from Day 2026-11-04. |
| [Circular Permutation in Binary Representation](https://leetcode.com/problems/circular-permutation-in-binary-representation/) | `LeetCode` | `Medium` | `circularPermutationInBinaryRepresentation.js` | Key algorithmic application from Day 2026-11-04. |
| [Check if There is a Valid Path in a Grid](https://leetcode.com/problems/check-if-there-is-a-valid-path-in-a-grid/) | `LeetCode` | `Medium` | `checkIfThereIsAValidPathInAGrid.js` | Key algorithmic application from Day 2026-11-04. |
| [Subarray Sums Divisible by K](https://leetcode.com/problems/subarray-sums-divisible-by-k/) | `LeetCode` | `Medium` | `subarraySumsDivisibleByK.js` | Key algorithmic application from Day 2026-11-04. |
| [Stone Game II](https://leetcode.com/problems/stone-game-ii/) | `LeetCode` | `Medium` | `stoneGameII.js` | Key algorithmic application from Day 2026-11-04. |
| [Number of Dice Rolls With Target Sum](https://leetcode.com/problems/number-of-dice-rolls-with-target-sum/) | `LeetCode` | `Medium` | `numberOfDiceRollsWithTargetSum.js` | Key algorithmic application from Day 2026-11-04. |
| [Four Divisors](https://leetcode.com/problems/four-divisors/) | `LeetCode` | `Medium` | `fourDivisors.js` | Key algorithmic application from Day 2026-11-04. |
| [Sort Integers by The Power Value](https://leetcode.com/problems/sort-integers-by-the-power-value/) | `LeetCode` | `Medium` | `sortIntegersByThePowerValue.js` | Key algorithmic application from Day 2026-11-04. |
| [Moving Stones Until Consecutive II](https://leetcode.com/problems/moving-stones-until-consecutive-ii/) | `LeetCode` | `Medium` | `movingStonesUntilConsecutiveII.js` | Key algorithmic application from Day 2026-11-04. |
| [Number of Matching Subsequences](https://leetcode.com/problems/number-of-matching-subsequences/) | `LeetCode` | `Medium` | `numberOfMatchingSubsequences.js` | Key algorithmic application from Day 2026-11-04. |
| [Spiral Matrix III](https://leetcode.com/problems/spiral-matrix-iii/) | `LeetCode` | `Medium` | `spiralMatrixIII.js` | Key algorithmic application from Day 2026-11-04. |
| [Find and Replace Pattern](https://leetcode.com/problems/find-and-replace-pattern/) | `LeetCode` | `Medium` | `findAndReplacePattern.js` | Key algorithmic application from Day 2026-11-04. |
| [Maximum Area of a Piece of Cake After Horizontal and Vertical Cuts](https://leetcode.com/problems/maximum-area-of-a-piece-of-cake-after-horizontal-and-vertical-cuts/) | `LeetCode` | `Medium` | `maximumAreaOfAPieceOfCakeAfterHorizontalAndVerticalCuts.js` | Key algorithmic application from Day 2026-11-04. |
| [Number of Times Binary String Is Prefix-Aligned](https://leetcode.com/problems/number-of-times-binary-string-is-prefix-aligned/) | `LeetCode` | `Medium` | `numberOfTimesBinaryStringIsPrefixAligned.js` | Key algorithmic application from Day 2026-11-04. |
| [HTML Entity Parser](https://leetcode.com/problems/html-entity-parser/) | `LeetCode` | `Medium` | `hTMLEntityParser.js` | Key algorithmic application from Day 2026-11-04. |
| [Cutting Pizza](https://www.codechef.com/problems/CUTPIZ) | `CodeChef` | `1446` | `cuttingPizza.js` | Key algorithmic application from Day 2026-11-04. |
| [Task for Alexey](https://www.codechef.com/problems/ALEXTASK) | `CodeChef` | `1449` | `taskForAlexey.js` | Key algorithmic application from Day 2026-11-04. |
| [Fun with Rotation](https://www.codechef.com/problems/ROTATION) | `CodeChef` | `1446` | `funWithRotation.js` | Key algorithmic application from Day 2026-11-04. |
| [BIT Magazine](https://www.codechef.com/problems/TRMAG) | `CodeChef` | `1463` | `bITMagazine.js` | Key algorithmic application from Day 2026-11-04. |
| [Deputy Chef](https://www.codechef.com/problems/DEPCHEF) | `CodeChef` | `1397` | `deputyChef.js` | Key algorithmic application from Day 2026-11-04. |
| [Chef Solves Sudoku](https://www.codechef.com/problems/UELPQ01) | `CodeChef` | `1450` | `chefSolvesSudoku.js` | Key algorithmic application from Day 2026-11-04. |
| [Football Match](https://www.codechef.com/problems/FBMT) | `CodeChef` | `1379` | `footballMatch.js` | Key algorithmic application from Day 2026-11-04. |
| [Magic Set](https://www.codechef.com/problems/MGCSET) | `CodeChef` | `1472` | `magicSet.js` | Key algorithmic application from Day 2026-11-04. |
| [Decreasing Srrnmieeda](https://www.codechef.com/problems/DECREM) | `CodeChef` | `1423` | `decreasingSrrnmieeda.js` | Key algorithmic application from Day 2026-11-04. |
| [Hotel Bytelandia](https://www.codechef.com/problems/HOTEL) | `CodeChef` | `1405` | `hotelBytelandia.js` | Key algorithmic application from Day 2026-11-04. |
| [Knight Chess](https://www.codechef.com/problems/KCHESS) | `CodeChef` | `1420` | `knightChess.js` | Key algorithmic application from Day 2026-11-04. |
| [Chef and Three Dogs](https://www.codechef.com/problems/CHDOGS) | `CodeChef` | `1473` | `chefAndThreeDogs.js` | Key algorithmic application from Day 2026-11-04. |
| [Full Barrier Alchemist](https://www.codechef.com/problems/PIPSQUIK) | `CodeChef` | `1426` | `fullBarrierAlchemist.js` | Key algorithmic application from Day 2026-11-04. |
| [Maximum Difference in a Tree](https://www.codechef.com/problems/MDIT) | `CodeChef` | `1450` | `maximumDifferenceInATree.js` | Key algorithmic application from Day 2026-11-04. |
| [Chef and Bored Games](https://www.codechef.com/problems/PCJ18B) | `CodeChef` | `1402` | `chefAndBoredGames.js` | Key algorithmic application from Day 2026-11-04. |
| [Majin Vegeta](https://www.codechef.com/problems/VEGETA) | `CodeChef` | `1477` | `majinVegeta.js` | Key algorithmic application from Day 2026-11-04. |
| [Approximately II](https://www.codechef.com/problems/APPROX2) | `CodeChef` | `1471` | `approximatelyII.js` | Key algorithmic application from Day 2026-11-04. |
| [Professor And Directions](https://www.codechef.com/problems/DIRECTN) | `CodeChef` | `1420` | `professorAndDirections.js` | Key algorithmic application from Day 2026-11-04. |
| [Reach The Point](https://www.codechef.com/problems/RETPO) | `CodeChef` | `1495` | `reachThePoint.js` | Key algorithmic application from Day 2026-11-04. |
| [Little Chef and Numbers](https://www.codechef.com/problems/PROSUM) | `CodeChef` | `1490` | `littleChefAndNumbers.js` | Key algorithmic application from Day 2026-11-04. |
| [Internet Media Types](https://www.codechef.com/problems/MIME2) | `CodeChef` | `1362` | `internetMediaTypes.js` | Key algorithmic application from Day 2026-11-04. |
| [Dilemma](https://www.codechef.com/problems/CHEFDIL) | `CodeChef` | `1461` | `dilemma.js` | Key algorithmic application from Day 2026-11-04. |
| [Chef and easy problem](https://www.codechef.com/problems/CHEFA) | `CodeChef` | `1408` | `chefAndEasyProblem.js` | Key algorithmic application from Day 2026-11-04. |
| [Who dares to be a millionaire](https://www.codechef.com/problems/WDTBAM) | `CodeChef` | `1497` | `whoDaresToBeAMillionaire.js` | Key algorithmic application from Day 2026-11-04. |
| [Faded Palindromes](https://www.codechef.com/problems/LEXOPAL) | `CodeChef` | `1335` | `fadedPalindromes.js` | Key algorithmic application from Day 2026-11-04. |
| [Name Reduction](https://www.codechef.com/problems/NAME1) | `CodeChef` | `1404` | `nameReduction.js` | Key algorithmic application from Day 2026-11-04. |
| [The Largest Bouquet](https://www.codechef.com/problems/BOUQUET) | `CodeChef` | `1423` | `theLargestBouquet.js` | Key algorithmic application from Day 2026-11-04. |
| [Bella ciao](https://www.codechef.com/problems/CHFHEIST) | `CodeChef` | `1410` | `bellaCiao.js` | Key algorithmic application from Day 2026-11-04. |
| [The Tricky Deal](https://www.codechef.com/problems/TRICKYDL) | `CodeChef` | `1431` | `theTrickyDeal.js` | Key algorithmic application from Day 2026-11-04. |
| [One or Zero(keteki)](https://www.codechef.com/problems/QM20A) | `CodeChef` | `1450` | `oneOrZeroKeteki.js` | Key algorithmic application from Day 2026-11-04. |
| [Counting Flags](https://www.codechef.com/problems/FLAGS) | `CodeChef` | `1446` | `countingFlags.js` | Key algorithmic application from Day 2026-11-04. |
| [Missing some chairs](https://www.codechef.com/problems/MCHAIRS) | `CodeChef` | `1456` | `missingSomeChairs.js` | Key algorithmic application from Day 2026-11-04. |
| [Painting Pebbles](https://codeforces.com/problemset/problem/509/B) | `Codeforces` | `1300` | `paintingPebbles.js` | Key algorithmic application from Day 2026-11-05. |
| [The Bento Box Adventure](https://codeforces.com/problemset/problem/2041/A) | `Codeforces` | `1300` | `theBentoBoxAdventure.js` | Key algorithmic application from Day 2026-11-05. |
| [Triple Operations](https://codeforces.com/problemset/problem/1999/E) | `Codeforces` | `1300` | `tripleOperations.js` | Key algorithmic application from Day 2026-11-05. |
| [Broken checker](https://codeforces.com/problemset/problem/171/D) | `Codeforces` | `1300` | `brokenChecker.js` | Key algorithmic application from Day 2026-11-05. |
| [Take Your Places!](https://codeforces.com/problemset/problem/1556/B) | `Codeforces` | `1300` | `takeYourPlaces.js` | Key algorithmic application from Day 2026-11-05. |
| [Difference Row](https://codeforces.com/problemset/problem/347/A) | `Codeforces` | `1300` | `differenceRow.js` | Key algorithmic application from Day 2026-11-05. |
| [Hamiltonian Wall](https://codeforces.com/problemset/problem/1766/C) | `Codeforces` | `1300` | `hamiltonianWall.js` | Key algorithmic application from Day 2026-11-05. |
| [Bear and Poker](https://codeforces.com/problemset/problem/573/A) | `Codeforces` | `1300` | `bearAndPoker.js` | Key algorithmic application from Day 2026-11-05. |
| [String Modification](https://codeforces.com/problemset/problem/1316/B) | `Codeforces` | `1400` | `stringModification.js` | Key algorithmic application from Day 2026-11-05. |
| [Schedule Management](https://codeforces.com/problemset/problem/1701/C) | `Codeforces` | `1400` | `scheduleManagement.js` | Key algorithmic application from Day 2026-11-05. |
| [Applejack and Storages](https://codeforces.com/problemset/problem/1393/B) | `Codeforces` | `1400` | `applejackAndStorages.js` | Key algorithmic application from Day 2026-11-05. |
| [Bouncing Ball](https://codeforces.com/problemset/problem/1415/C) | `Codeforces` | `1400` | `bouncingBall.js` | Key algorithmic application from Day 2026-11-05. |
| [Get Watched Videos by Your Friends](https://leetcode.com/problems/get-watched-videos-by-your-friends/) | `LeetCode` | `Medium` | `getWatchedVideosByYourFriends.js` | Key algorithmic application from Day 2026-11-05. |
| [Find the Longest Substring Containing Vowels in Even Counts](https://leetcode.com/problems/find-the-longest-substring-containing-vowels-in-even-counts/) | `LeetCode` | `Medium` | `findTheLongestSubstringContainingVowelsInEvenCounts.js` | Key algorithmic application from Day 2026-11-05. |
| [3Sum With Multiplicity](https://leetcode.com/problems/3sum-with-multiplicity/) | `LeetCode` | `Medium` | `p3SumWithMultiplicity.js` | Key algorithmic application from Day 2026-11-05. |
| [Sell Diminishing-Valued Colored Balls](https://leetcode.com/problems/sell-diminishing-valued-colored-balls/) | `LeetCode` | `Medium` | `sellDiminishingValuedColoredBalls.js` | Key algorithmic application from Day 2026-11-05. |
| [Lowest Common Ancestor of Deepest Leaves](https://leetcode.com/problems/lowest-common-ancestor-of-deepest-leaves/) | `LeetCode` | `Medium` | `lowestCommonAncestorOfDeepestLeaves.js` | Key algorithmic application from Day 2026-11-05. |
| [Linked List Components](https://leetcode.com/problems/linked-list-components/) | `LeetCode` | `Medium` | `linkedListComponents.js` | Key algorithmic application from Day 2026-11-05. |
| [Count Submatrices With All Ones](https://leetcode.com/problems/count-submatrices-with-all-ones/) | `LeetCode` | `Medium` | `countSubmatricesWithAllOnes.js` | Key algorithmic application from Day 2026-11-05. |
| [Minimum Area Rectangle](https://leetcode.com/problems/minimum-area-rectangle/) | `LeetCode` | `Medium` | `minimumAreaRectangle.js` | Key algorithmic application from Day 2026-11-05. |
| [Minimum Sideway Jumps](https://leetcode.com/problems/minimum-sideway-jumps/) | `LeetCode` | `Medium` | `minimumSidewayJumps.js` | Key algorithmic application from Day 2026-11-05. |
| [K-th Smallest Prime Fraction](https://leetcode.com/problems/k-th-smallest-prime-fraction/) | `LeetCode` | `Medium` | `kThSmallestPrimeFraction.js` | Key algorithmic application from Day 2026-11-05. |
| [Get Biggest Three Rhombus Sums in a Grid](https://leetcode.com/problems/get-biggest-three-rhombus-sums-in-a-grid/) | `LeetCode` | `Medium` | `getBiggestThreeRhombusSumsInAGrid.js` | Key algorithmic application from Day 2026-11-05. |
| [Minimum Flips to Make a OR b Equal to c](https://leetcode.com/problems/minimum-flips-to-make-a-or-b-equal-to-c/) | `LeetCode` | `Medium` | `minimumFlipsToMakeAORBEqualToC.js` | Key algorithmic application from Day 2026-11-05. |
| [Number of Burgers with No Waste of Ingredients](https://leetcode.com/problems/number-of-burgers-with-no-waste-of-ingredients/) | `LeetCode` | `Medium` | `numberOfBurgersWithNoWasteOfIngredients.js` | Key algorithmic application from Day 2026-11-05. |
| [Closest Divisors](https://leetcode.com/problems/closest-divisors/) | `LeetCode` | `Medium` | `closestDivisors.js` | Key algorithmic application from Day 2026-11-05. |
| [Fruit Into Baskets](https://leetcode.com/problems/fruit-into-baskets/) | `LeetCode` | `Medium` | `fruitIntoBaskets.js` | Key algorithmic application from Day 2026-11-05. |
| [Statistics from a Large Sample](https://leetcode.com/problems/statistics-from-a-large-sample/) | `LeetCode` | `Medium` | `statisticsFromALargeSample.js` | Key algorithmic application from Day 2026-11-05. |
| [RLE Iterator](https://leetcode.com/problems/rle-iterator/) | `LeetCode` | `Medium` | `rLEIterator.js` | Key algorithmic application from Day 2026-11-05. |
| [Partitioning Into Minimum Number Of Deci-Binary Numbers](https://leetcode.com/problems/partitioning-into-minimum-number-of-deci-binary-numbers/) | `LeetCode` | `Medium` | `partitioningIntoMinimumNumberOfDeciBinaryNumbers.js` | Key algorithmic application from Day 2026-11-05. |
| [Number of Steps to Reduce a Number in Binary Representation to One](https://leetcode.com/problems/number-of-steps-to-reduce-a-number-in-binary-representation-to-one/) | `LeetCode` | `Medium` | `numberOfStepsToReduceANumberInBinaryRepresentationToOne.js` | Key algorithmic application from Day 2026-11-05. |
| [Maximal Network Rank](https://leetcode.com/problems/maximal-network-rank/) | `LeetCode` | `Medium` | `maximalNetworkRank.js` | Key algorithmic application from Day 2026-11-05. |
| [Find Kth Bit in Nth Binary String](https://leetcode.com/problems/find-kth-bit-in-nth-binary-string/) | `LeetCode` | `Medium` | `findKthBitInNthBinaryString.js` | Key algorithmic application from Day 2026-11-05. |
| [Sort an Array](https://leetcode.com/problems/sort-an-array/) | `LeetCode` | `Medium` | `sortAnArray.js` | Key algorithmic application from Day 2026-11-05. |
| [Minimum Insertions to Balance a Parentheses String](https://leetcode.com/problems/minimum-insertions-to-balance-a-parentheses-string/) | `LeetCode` | `Medium` | `minimumInsertionsToBalanceAParenthesesString.js` | Key algorithmic application from Day 2026-11-05. |
| [Jump Game VII](https://leetcode.com/problems/jump-game-vii/) | `LeetCode` | `Medium` | `jumpGameVII.js` | Key algorithmic application from Day 2026-11-05. |
| [Find the Student that Will Replace the Chalk](https://leetcode.com/problems/find-the-student-that-will-replace-the-chalk/) | `LeetCode` | `Medium` | `findTheStudentThatWillReplaceTheChalk.js` | Key algorithmic application from Day 2026-11-05. |
| [Even Odd Tree](https://leetcode.com/problems/even-odd-tree/) | `LeetCode` | `Medium` | `evenOddTree.js` | Key algorithmic application from Day 2026-11-05. |
| [Construct Binary Tree from Preorder and Postorder Traversal](https://leetcode.com/problems/construct-binary-tree-from-preorder-and-postorder-traversal/) | `LeetCode` | `Medium` | `constructBinaryTreeFromPreorderAndPostorderTraversal.js` | Key algorithmic application from Day 2026-11-05. |
| [Number of Sets of K Non-Overlapping Line Segments](https://leetcode.com/problems/number-of-sets-of-k-non-overlapping-line-segments/) | `LeetCode` | `Medium` | `numberOfSetsOfKNonOverlappingLineSegments.js` | Key algorithmic application from Day 2026-11-05. |
| [Map of Highest Peak](https://leetcode.com/problems/map-of-highest-peak/) | `LeetCode` | `Medium` | `mapOfHighestPeak.js` | Key algorithmic application from Day 2026-11-05. |
| [The k-th Lexicographical String of All Happy Strings of Length n](https://leetcode.com/problems/the-k-th-lexicographical-string-of-all-happy-strings-of-length-n/) | `LeetCode` | `Medium` | `theKThLexicographicalStringOfAllHappyStringsOfLengthN.js` | Key algorithmic application from Day 2026-11-05. |
| [Check if Move is Legal](https://leetcode.com/problems/check-if-move-is-legal/) | `LeetCode` | `Medium` | `checkIfMoveIsLegal.js` | Key algorithmic application from Day 2026-11-05. |
| [Snapshot Array](https://leetcode.com/problems/snapshot-array/) | `LeetCode` | `Medium` | `snapshotArray.js` | Key algorithmic application from Day 2026-11-05. |
| [Rank Teams by Votes](https://leetcode.com/problems/rank-teams-by-votes/) | `LeetCode` | `Medium` | `rankTeamsByVotes.js` | Key algorithmic application from Day 2026-11-05. |
| [Chef and Rainbow Array](https://www.codechef.com/problems/RAINBOWA) | `CodeChef` | `1467` | `chefAndRainbowArray.js` | Key algorithmic application from Day 2026-11-05. |
| [Select Training Set](https://www.codechef.com/problems/TRAINSET) | `CodeChef` | `1400` | `selectTrainingSet.js` | Key algorithmic application from Day 2026-11-05. |
| [Polygon Relationship](https://www.codechef.com/problems/POLYREL) | `CodeChef` | `1460` | `polygonRelationship.js` | Key algorithmic application from Day 2026-11-05. |
| [Money Transformation](https://www.codechef.com/problems/MONTRANS) | `CodeChef` | `1449` | `moneyTransformation.js` | Key algorithmic application from Day 2026-11-05. |
| [Most Popular Friend](https://www.codechef.com/problems/LOKBIL) | `CodeChef` | `1431` | `mostPopularFriend.js` | Key algorithmic application from Day 2026-11-05. |
| [HTML Tags](https://www.codechef.com/problems/HTMLTAGS) | `CodeChef` | `1441` | `hTMLTags.js` | Key algorithmic application from Day 2026-11-05. |
| [Chef and Recipe](https://www.codechef.com/problems/CHEFRECP) | `CodeChef` | `1398` | `chefAndRecipe.js` | Key algorithmic application from Day 2026-11-05. |
| [Chef and Problem Setting](https://www.codechef.com/problems/PROBSET) | `CodeChef` | `1406` | `chefAndProblemSetting.js` | Key algorithmic application from Day 2026-11-05. |
| [Chef and Pick Digit](https://www.codechef.com/problems/CHEFPDIG) | `CodeChef` | `1460` | `chefAndPickDigit.js` | Key algorithmic application from Day 2026-11-05. |
| [Yet another SOD problem](https://www.codechef.com/problems/SOD3) | `CodeChef` | `1459` | `yetAnotherSODProblem.js` | Key algorithmic application from Day 2026-11-05. |
| [Lucky Number Game](https://www.codechef.com/problems/HP18) | `CodeChef` | `1500` | `luckyNumberGame.js` | Key algorithmic application from Day 2026-11-05. |
| [Fit to Play](https://www.codechef.com/problems/PLAYFIT) | `CodeChef` | `1419` | `fitToPlay.js` | Key algorithmic application from Day 2026-11-05. |
| [Chef Goes to the Cinema](https://www.codechef.com/problems/CO92SUBW) | `CodeChef` | `1493` | `chefGoesToTheCinema.js` | Key algorithmic application from Day 2026-11-05. |
| [The Catering Challenge](https://www.codechef.com/problems/CTRCH) | `CodeChef` | `1500` | `theCateringChallenge.js` | Key algorithmic application from Day 2026-11-05. |
| [Maximise Function](https://www.codechef.com/problems/MAXFUN) | `CodeChef` | `1301` | `maximiseFunction.js` | Key algorithmic application from Day 2026-11-05. |
| [Friend or Girlfriend](https://www.codechef.com/problems/STRCH) | `CodeChef` | `1486` | `friendOrGirlfriend.js` | Key algorithmic application from Day 2026-11-05. |
| [Chef Travel Routes](https://www.codechef.com/problems/TRAVELER) | `CodeChef` | `1478` | `chefTravelRoutes.js` | Key algorithmic application from Day 2026-11-05. |
| [Xor Equality](https://www.codechef.com/problems/XOREQUAL) | `CodeChef` | `1405` | `xorEquality.js` | Key algorithmic application from Day 2026-11-05. |
| [Nothing in Common](https://www.codechef.com/problems/NOTINCOM) | `CodeChef` | `1386` | `nothingInCommon.js` | Key algorithmic application from Day 2026-11-05. |
| [Ada Matrix](https://www.codechef.com/problems/ADAMAT) | `CodeChef` | `1437` | `adaMatrix.js` | Key algorithmic application from Day 2026-11-05. |
| [Xenny and Coin Rankings](https://www.codechef.com/problems/XENRANK) | `CodeChef` | `1370` | `xennyAndCoinRankings.js` | Key algorithmic application from Day 2026-11-05. |
| [Cricket Score](https://www.codechef.com/problems/CRICSCR) | `CodeChef` | `1335` | `cricketScore.js` | Key algorithmic application from Day 2026-11-05. |
| [Eat Twice](https://www.codechef.com/problems/EATTWICE) | `CodeChef` | `1370` | `eatTwice.js` | Key algorithmic application from Day 2026-11-05. |
| [Mike and Matrices ](https://www.codechef.com/problems/MIKE1) | `CodeChef` | `1482` | `mikeAndMatrices.js` | Key algorithmic application from Day 2026-11-05. |
| [Mighty Friend](https://www.codechef.com/problems/MTYFRI) | `CodeChef` | `1406` | `mightyFriend.js` | Key algorithmic application from Day 2026-11-05. |
| [Chef And his Cake](https://www.codechef.com/problems/GIT01) | `CodeChef` | `1451` | `chefAndHisCake.js` | Key algorithmic application from Day 2026-11-05. |
| [Cache Hits](https://www.codechef.com/problems/CACHEHIT) | `CodeChef` | `1320` | `cacheHits.js` | Key algorithmic application from Day 2026-11-05. |
| [Mr Pr in a Dilemma ](https://www.codechef.com/problems/ICM2008) | `CodeChef` | `1441` | `mrPrInADilemma.js` | Key algorithmic application from Day 2026-11-05. |
| [Chef and Walking on the rectangle ](https://www.codechef.com/problems/CHRECT) | `CodeChef` | `1435` | `chefAndWalkingOnTheRectangle.js` | Key algorithmic application from Day 2026-11-05. |
| [Approximating a Constant Range](https://codeforces.com/problemset/problem/602/B) | `Codeforces` | `1400` | `approximatingAConstantRange.js` | Key algorithmic application from Day 2026-11-06. |
| [Gena's Code](https://codeforces.com/problemset/problem/614/B) | `Codeforces` | `1400` | `genaSCode.js` | Key algorithmic application from Day 2026-11-06. |
| [Where is the Pizza?](https://codeforces.com/problemset/problem/1670/C) | `Codeforces` | `1400` | `whereIsThePizza.js` | Key algorithmic application from Day 2026-11-06. |
| [Views Matter](https://codeforces.com/problemset/problem/1061/B) | `Codeforces` | `1400` | `viewsMatter.js` | Key algorithmic application from Day 2026-11-06. |
| [Anonymous Informant](https://codeforces.com/problemset/problem/1893/A) | `Codeforces` | `1400` | `anonymousInformant.js` | Key algorithmic application from Day 2026-11-06. |
| [Cracking the Code](https://codeforces.com/problemset/problem/630/L) | `Codeforces` | `1400` | `crackingTheCode.js` | Key algorithmic application from Day 2026-11-06. |
| [Adding Powers](https://codeforces.com/problemset/problem/1312/C) | `Codeforces` | `1400` | `addingPowers.js` | Key algorithmic application from Day 2026-11-06. |
| [Minimum number of steps](https://codeforces.com/problemset/problem/804/B) | `Codeforces` | `1400` | `minimumNumberOfSteps.js` | Key algorithmic application from Day 2026-11-06. |
| [Farewell Party](https://codeforces.com/problemset/problem/1081/B) | `Codeforces` | `1500` | `farewellParty.js` | Key algorithmic application from Day 2026-11-06. |
| [Serval and Toxel's Arrays](https://codeforces.com/problemset/problem/1789/C) | `Codeforces` | `1500` | `servalAndToxelSArrays.js` | Key algorithmic application from Day 2026-11-06. |
| [Two Substrings](https://codeforces.com/problemset/problem/550/A) | `Codeforces` | `1500` | `twoSubstrings.js` | Key algorithmic application from Day 2026-11-06. |
| [Hand of Straights](https://leetcode.com/problems/hand-of-straights/) | `LeetCode` | `Medium` | `handOfStraights.js` | Key algorithmic application from Day 2026-11-06. |
| [Number of Ways to Split a String](https://leetcode.com/problems/number-of-ways-to-split-a-string/) | `LeetCode` | `Medium` | `numberOfWaysToSplitAString.js` | Key algorithmic application from Day 2026-11-06. |
| [Minimum Number of Flips to Make the Binary String Alternating](https://leetcode.com/problems/minimum-number-of-flips-to-make-the-binary-string-alternating/) | `LeetCode` | `Medium` | `minimumNumberOfFlipsToMakeTheBinaryStringAlternating.js` | Key algorithmic application from Day 2026-11-06. |
| [Number of Subarrays with Bounded Maximum](https://leetcode.com/problems/number-of-subarrays-with-bounded-maximum/) | `LeetCode` | `Medium` | `numberOfSubarraysWithBoundedMaximum.js` | Key algorithmic application from Day 2026-11-06. |
| [Soup Servings](https://leetcode.com/problems/soup-servings/) | `LeetCode` | `Medium` | `soupServings.js` | Key algorithmic application from Day 2026-11-06. |
| [Partition Array into Disjoint Intervals](https://leetcode.com/problems/partition-array-into-disjoint-intervals/) | `LeetCode` | `Medium` | `partitionArrayIntoDisjointIntervals.js` | Key algorithmic application from Day 2026-11-06. |
| [Partition Array for Maximum Sum](https://leetcode.com/problems/partition-array-for-maximum-sum/) | `LeetCode` | `Medium` | `partitionArrayForMaximumSum.js` | Key algorithmic application from Day 2026-11-06. |
| [Decrease Elements To Make Array Zigzag](https://leetcode.com/problems/decrease-elements-to-make-array-zigzag/) | `LeetCode` | `Medium` | `decreaseElementsToMakeArrayZigzag.js` | Key algorithmic application from Day 2026-11-06. |
| [Smallest String With Swaps](https://leetcode.com/problems/smallest-string-with-swaps/) | `LeetCode` | `Medium` | `smallestStringWithSwaps.js` | Key algorithmic application from Day 2026-11-06. |
| [Smallest Integer Divisible by K](https://leetcode.com/problems/smallest-integer-divisible-by-k/) | `LeetCode` | `Medium` | `smallestIntegerDivisibleByK.js` | Key algorithmic application from Day 2026-11-06. |
| [Eliminate Maximum Number of Monsters](https://leetcode.com/problems/eliminate-maximum-number-of-monsters/) | `LeetCode` | `Medium` | `eliminateMaximumNumberOfMonsters.js` | Key algorithmic application from Day 2026-11-06. |
| [Smallest String With A Given Numeric Value](https://leetcode.com/problems/smallest-string-with-a-given-numeric-value/) | `LeetCode` | `Medium` | `smallestStringWithAGivenNumericValue.js` | Key algorithmic application from Day 2026-11-06. |
| [Minimum Moves to Make Array Complementary](https://leetcode.com/problems/minimum-moves-to-make-array-complementary/) | `LeetCode` | `Medium` | `minimumMovesToMakeArrayComplementary.js` | Key algorithmic application from Day 2026-11-06. |
| [Best Sightseeing Pair](https://leetcode.com/problems/best-sightseeing-pair/) | `LeetCode` | `Medium` | `bestSightseeingPair.js` | Key algorithmic application from Day 2026-11-06. |
| [Minimum Length of String After Deleting Similar Ends](https://leetcode.com/problems/minimum-length-of-string-after-deleting-similar-ends/) | `LeetCode` | `Medium` | `minimumLengthOfStringAfterDeletingSimilarEnds.js` | Key algorithmic application from Day 2026-11-06. |
| [Get Equal Substrings Within Budget](https://leetcode.com/problems/get-equal-substrings-within-budget/) | `LeetCode` | `Medium` | `getEqualSubstringsWithinBudget.js` | Key algorithmic application from Day 2026-11-06. |
| [String Without AAA or BBB](https://leetcode.com/problems/string-without-aaa-or-bbb/) | `LeetCode` | `Medium` | `stringWithoutAAAOrBBB.js` | Key algorithmic application from Day 2026-11-06. |
| [Maximum XOR for Each Query](https://leetcode.com/problems/maximum-xor-for-each-query/) | `LeetCode` | `Medium` | `maximumXORForEachQuery.js` | Key algorithmic application from Day 2026-11-06. |
| [Array With Elements Not Equal to Average of Neighbors](https://leetcode.com/problems/array-with-elements-not-equal-to-average-of-neighbors/) | `LeetCode` | `Medium` | `arrayWithElementsNotEqualToAverageOfNeighbors.js` | Key algorithmic application from Day 2026-11-06. |
| [Minimum Number of Swaps to Make the String Balanced](https://leetcode.com/problems/minimum-number-of-swaps-to-make-the-string-balanced/) | `LeetCode` | `Medium` | `minimumNumberOfSwapsToMakeTheStringBalanced.js` | Key algorithmic application from Day 2026-11-06. |
| [Count Substrings That Differ by One Character](https://leetcode.com/problems/count-substrings-that-differ-by-one-character/) | `LeetCode` | `Medium` | `countSubstringsThatDifferByOneCharacter.js` | Key algorithmic application from Day 2026-11-06. |
| [Diagonal Traverse II](https://leetcode.com/problems/diagonal-traverse-ii/) | `LeetCode` | `Medium` | `diagonalTraverseII.js` | Key algorithmic application from Day 2026-11-06. |
| [Advantage Shuffle](https://leetcode.com/problems/advantage-shuffle/) | `LeetCode` | `Medium` | `advantageShuffle.js` | Key algorithmic application from Day 2026-11-06. |
| [Last Stone Weight II](https://leetcode.com/problems/last-stone-weight-ii/) | `LeetCode` | `Medium` | `lastStoneWeightII.js` | Key algorithmic application from Day 2026-11-06. |
| [Prison Cells After N Days](https://leetcode.com/problems/prison-cells-after-n-days/) | `LeetCode` | `Medium` | `prisonCellsAfterNDays.js` | Key algorithmic application from Day 2026-11-06. |
| [Maximum Subarray Sum with One Deletion](https://leetcode.com/problems/maximum-subarray-sum-with-one-deletion/) | `LeetCode` | `Medium` | `maximumSubarraySumWithOneDeletion.js` | Key algorithmic application from Day 2026-11-06. |
| [Minimum Operations to Make Array Equal](https://leetcode.com/problems/minimum-operations-to-make-array-equal/) | `LeetCode` | `Medium` | `minimumOperationsToMakeArrayEqual.js` | Key algorithmic application from Day 2026-11-06. |
| [Vowel Spellchecker](https://leetcode.com/problems/vowel-spellchecker/) | `LeetCode` | `Medium` | `vowelSpellchecker.js` | Key algorithmic application from Day 2026-11-06. |
| [Jump Game III](https://leetcode.com/problems/jump-game-iii/) | `LeetCode` | `Medium` | `jumpGameIII.js` | Key algorithmic application from Day 2026-11-06. |
| [Minimum Time to Collect All Apples in a Tree](https://leetcode.com/problems/minimum-time-to-collect-all-apples-in-a-tree/) | `LeetCode` | `Medium` | `minimumTimeToCollectAllApplesInATree.js` | Key algorithmic application from Day 2026-11-06. |
| [Number of Restricted Paths From First to Last Node](https://leetcode.com/problems/number-of-restricted-paths-from-first-to-last-node/) | `LeetCode` | `Medium` | `numberOfRestrictedPathsFromFirstToLastNode.js` | Key algorithmic application from Day 2026-11-06. |
| [Maximum Earnings From Taxi](https://leetcode.com/problems/maximum-earnings-from-taxi/) | `LeetCode` | `Medium` | `maximumEarningsFromTaxi.js` | Key algorithmic application from Day 2026-11-06. |
| [Find Unique Binary String](https://leetcode.com/problems/find-unique-binary-string/) | `LeetCode` | `Medium` | `findUniqueBinaryString.js` | Key algorithmic application from Day 2026-11-06. |
| [Om Nom and Spiders](https://codeforces.com/problemset/problem/436/B) | `Codeforces` | `1400` | `omNomAndSpiders.js` | Key algorithmic application from Day 2026-11-06. |
| [T-shirt buying](https://codeforces.com/problemset/problem/799/B) | `Codeforces` | `1400` | `tShirtBuying.js` | Key algorithmic application from Day 2026-11-06. |
| [Cows and Primitive Roots](https://codeforces.com/problemset/problem/284/A) | `Codeforces` | `1400` | `cowsAndPrimitiveRoots.js` | Key algorithmic application from Day 2026-11-06. |
| [Increase Subarray Sums](https://codeforces.com/problemset/problem/1644/C) | `Codeforces` | `1400` | `increaseSubarraySums.js` | Key algorithmic application from Day 2026-11-06. |
| [Meximum Array](https://codeforces.com/problemset/problem/1628/A) | `Codeforces` | `1400` | `meximumArray.js` | Key algorithmic application from Day 2026-11-06. |
| [LIS or Reverse LIS?](https://codeforces.com/problemset/problem/1682/C) | `Codeforces` | `1400` | `lISOrReverseLIS.js` | Key algorithmic application from Day 2026-11-06. |
| [LuoTianyi and the Show](https://codeforces.com/problemset/problem/1824/A) | `Codeforces` | `1400` | `luoTianyiAndTheShow.js` | Key algorithmic application from Day 2026-11-06. |
| [Fishingprince Plays With Array](https://codeforces.com/problemset/problem/1696/C) | `Codeforces` | `1400` | `fishingprincePlaysWithArray.js` | Key algorithmic application from Day 2026-11-06. |
| [The Fair Nut and String](https://codeforces.com/problemset/problem/1084/C) | `Codeforces` | `1500` | `theFairNutAndString.js` | Key algorithmic application from Day 2026-11-06. |
| [Minimum Number of Operations to Move All Balls to Each Box](https://leetcode.com/problems/minimum-number-of-operations-to-move-all-balls-to-each-box/) | `LeetCode` | `Medium` | `minimumNumberOfOperationsToMoveAllBallsToEachBox.js` | Key algorithmic application from Day 2026-11-06. |
| [Pairs of Songs With Total Durations Divisible by 60](https://leetcode.com/problems/pairs-of-songs-with-total-durations-divisible-by-60/) | `LeetCode` | `Medium` | `pairsOfSongsWithTotalDurationsDivisibleBy60.js` | Key algorithmic application from Day 2026-11-06. |
| [Reach a Number](https://leetcode.com/problems/reach-a-number/) | `LeetCode` | `Medium` | `reachANumber.js` | Key algorithmic application from Day 2026-11-06. |
| [Sum of Mutated Array Closest to Target](https://leetcode.com/problems/sum-of-mutated-array-closest-to-target/) | `LeetCode` | `Medium` | `sumOfMutatedArrayClosestToTarget.js` | Key algorithmic application from Day 2026-11-06. |
| [Largest Values From Labels](https://leetcode.com/problems/largest-values-from-labels/) | `LeetCode` | `Medium` | `largestValuesFromLabels.js` | Key algorithmic application from Day 2026-11-06. |
| [Filling Bookcase Shelves](https://leetcode.com/problems/filling-bookcase-shelves/) | `LeetCode` | `Medium` | `fillingBookcaseShelves.js` | Key algorithmic application from Day 2026-11-06. |
| [Longest Substring Of All Vowels in Order](https://leetcode.com/problems/longest-substring-of-all-vowels-in-order/) | `LeetCode` | `Medium` | `longestSubstringOfAllVowelsInOrder.js` | Key algorithmic application from Day 2026-11-06. |
| [Evaluate the Bracket Pairs of a String](https://leetcode.com/problems/evaluate-the-bracket-pairs-of-a-string/) | `LeetCode` | `Medium` | `evaluateTheBracketPairsOfAString.js` | Key algorithmic application from Day 2026-11-06. |
| [Largest Sum of Averages](https://leetcode.com/problems/largest-sum-of-averages/) | `LeetCode` | `Medium` | `largestSumOfAverages.js` | Key algorithmic application from Day 2026-11-06. |
| [Letter Tile Possibilities](https://leetcode.com/problems/letter-tile-possibilities/) | `LeetCode` | `Medium` | `letterTilePossibilities.js` | Key algorithmic application from Day 2026-11-06. |
| [Largest Number After Mutating Substring](https://leetcode.com/problems/largest-number-after-mutating-substring/) | `LeetCode` | `Medium` | `largestNumberAfterMutatingSubstring.js` | Key algorithmic application from Day 2026-11-06. |
| [Maximum Sum of Two Non-Overlapping Subarrays](https://leetcode.com/problems/maximum-sum-of-two-non-overlapping-subarrays/) | `LeetCode` | `Medium` | `maximumSumOfTwoNonOverlappingSubarrays.js` | Key algorithmic application from Day 2026-11-06. |
| [Finding the Users Active Minutes](https://leetcode.com/problems/finding-the-users-active-minutes/) | `LeetCode` | `Medium` | `findingTheUsersActiveMinutes.js` | Key algorithmic application from Day 2026-11-06. |
| [Minimize Maximum Pair Sum in Array](https://leetcode.com/problems/minimize-maximum-pair-sum-in-array/) | `LeetCode` | `Medium` | `minimizeMaximumPairSumInArray.js` | Key algorithmic application from Day 2026-11-06. |
| [Compare Strings by Frequency of the Smallest Character](https://leetcode.com/problems/compare-strings-by-frequency-of-the-smallest-character/) | `LeetCode` | `Medium` | `compareStringsByFrequencyOfTheSmallestCharacter.js` | Key algorithmic application from Day 2026-11-06. |
| [Count Number of Nice Subarrays](https://leetcode.com/problems/count-number-of-nice-subarrays/) | `LeetCode` | `Medium` | `countNumberOfNiceSubarrays.js` | Key algorithmic application from Day 2026-11-06. |
| [Minimum Difference Between Largest and Smallest Value in Three Moves](https://leetcode.com/problems/minimum-difference-between-largest-and-smallest-value-in-three-moves/) | `LeetCode` | `Medium` | `minimumDifferenceBetweenLargestAndSmallestValueInThreeMoves.js` | Key algorithmic application from Day 2026-11-06. |
| [Sum of Beauty in the Array](https://leetcode.com/problems/sum-of-beauty-in-the-array/) | `LeetCode` | `Medium` | `sumOfBeautyInTheArray.js` | Key algorithmic application from Day 2026-11-06. |
| [Max Increase to Keep City Skyline](https://leetcode.com/problems/max-increase-to-keep-city-skyline/) | `LeetCode` | `Medium` | `maxIncreaseToKeepCitySkyline.js` | Key algorithmic application from Day 2026-11-06. |
| [Remove All Adjacent Duplicates in String II](https://leetcode.com/problems/remove-all-adjacent-duplicates-in-string-ii/) | `LeetCode` | `Medium` | `removeAllAdjacentDuplicatesInStringII.js` | Key algorithmic application from Day 2026-11-06. |
| [Maximum Non Negative Product in a Matrix](https://leetcode.com/problems/maximum-non-negative-product-in-a-matrix/) | `LeetCode` | `Medium` | `maximumNonNegativeProductInAMatrix.js` | Key algorithmic application from Day 2026-11-06. |
| [Max Difference You Can Get From Changing an Integer](https://leetcode.com/problems/max-difference-you-can-get-from-changing-an-integer/) | `LeetCode` | `Medium` | `maxDifferenceYouCanGetFromChangingAnInteger.js` | Key algorithmic application from Day 2026-11-06. |
| [Check Completeness of a Binary Tree](https://leetcode.com/problems/check-completeness-of-a-binary-tree/) | `LeetCode` | `Medium` | `checkCompletenessOfABinaryTree.js` | Key algorithmic application from Day 2026-11-06. |
| [Flip Binary Tree To Match Preorder Traversal](https://leetcode.com/problems/flip-binary-tree-to-match-preorder-traversal/) | `LeetCode` | `Medium` | `flipBinaryTreeToMatchPreorderTraversal.js` | Key algorithmic application from Day 2026-11-06. |
| [Check If a String Can Break Another String](https://leetcode.com/problems/check-if-a-string-can-break-another-string/) | `LeetCode` | `Medium` | `checkIfAStringCanBreakAnotherString.js` | Key algorithmic application from Day 2026-11-06. |
| [Seat Reservation Manager](https://leetcode.com/problems/seat-reservation-manager/) | `LeetCode` | `Medium` | `seatReservationManager.js` | Key algorithmic application from Day 2026-11-06. |
| [Find Valid Matrix Given Row and Column Sums](https://leetcode.com/problems/find-valid-matrix-given-row-and-column-sums/) | `LeetCode` | `Medium` | `findValidMatrixGivenRowAndColumnSums.js` | Key algorithmic application from Day 2026-11-06. |
| [The Number of the Smallest Unoccupied Chair](https://leetcode.com/problems/the-number-of-the-smallest-unoccupied-chair/) | `LeetCode` | `Medium` | `theNumberOfTheSmallestUnoccupiedChair.js` | Key algorithmic application from Day 2026-11-06. |
| [Construct K Palindrome Strings](https://leetcode.com/problems/construct-k-palindrome-strings/) | `LeetCode` | `Medium` | `constructKPalindromeStrings.js` | Key algorithmic application from Day 2026-11-06. |
| [Number of Operations to Make Network Connected](https://leetcode.com/problems/number-of-operations-to-make-network-connected/) | `LeetCode` | `Medium` | `numberOfOperationsToMakeNetworkConnected.js` | Key algorithmic application from Day 2026-11-06. |
| [Flip Columns For Maximum Number of Equal Rows](https://leetcode.com/problems/flip-columns-for-maximum-number-of-equal-rows/) | `LeetCode` | `Medium` | `flipColumnsForMaximumNumberOfEqualRows.js` | Key algorithmic application from Day 2026-11-06. |
| [Yet another subarray problem](https://www.codechef.com/problems/SUBPRB) | `CodeChef` | `1478` | `yetAnotherSubarrayProblem.js` | Key algorithmic application from Day 2026-11-06. |
| [Weird Palindrome Making](https://www.codechef.com/problems/MAKEPAL) | `CodeChef` | `1486` | `weirdPalindromeMaking.js` | Key algorithmic application from Day 2026-11-06. |
| [Add Permutation](https://www.codechef.com/problems/ADDPERM) | `CodeChef` | `1406` | `addPermutation.js` | Key algorithmic application from Day 2026-11-06. |
| [All the Nodes at a distance of K in a Binary Tree](https://www.codechef.com/problems/KDISTANCETRE) | `CodeChef` | `1480` | `allTheNodesAtADistanceOfKInABinaryTree.js` | Key algorithmic application from Day 2026-11-06. |
| [Deleting Array Again](https://www.codechef.com/problems/DELARR77) | `CodeChef` | `1444` | `deletingArrayAgain.js` | Key algorithmic application from Day 2026-11-06. |
| [Distinct Dilemma](https://www.codechef.com/problems/DISTDILEM) | `CodeChef` | `1420` | `distinctDilemma.js` | Key algorithmic application from Day 2026-11-06. |
| [Vedant and his Hidden Array](https://www.codechef.com/problems/SUMPARITY) | `CodeChef` | `1448` | `vedantAndHisHiddenArray.js` | Key algorithmic application from Day 2026-11-06. |
| [Split Permutation](https://www.codechef.com/problems/SPLITPERM) | `CodeChef` | `1495` | `splitPermutation.js` | Key algorithmic application from Day 2026-11-06. |
| [Coin Mining](https://www.codechef.com/problems/BTCMINE) | `CodeChef` | `1388` | `coinMining.js` | Key algorithmic application from Day 2026-11-06. |
| [Beautiful Strings](https://www.codechef.com/problems/BEAUTYSTR) | `CodeChef` | `1473` | `beautifulStrings.js` | Key algorithmic application from Day 2026-11-06. |
| [If Only I Could Read](https://www.codechef.com/problems/NOREAD) | `CodeChef` | `1350` | `ifOnlyICouldRead.js` | Key algorithmic application from Day 2026-11-06. |
| [Average Permutation](https://www.codechef.com/problems/AVGPERM) | `CodeChef` | `1401` | `averagePermutation.js` | Key algorithmic application from Day 2026-11-06. |
| [Prime Sum](https://www.codechef.com/problems/PRIMESM) | `CodeChef` | `1462` | `primeSum.js` | Key algorithmic application from Day 2026-11-06. |
| [Sliding Window Maximum](https://www.codechef.com/problems/DSA3B) | `CodeChef` | `1450` | `slidingWindowMaximum.js` | Key algorithmic application from Day 2026-11-06. |
| [Make same](https://www.codechef.com/problems/P3_175) | `CodeChef` | `1492` | `makeSame.js` | Key algorithmic application from Day 2026-11-06. |
| [Costly Summit](https://www.codechef.com/problems/LSU) | `CodeChef` | `1425` | `costlySummit.js` | Key algorithmic application from Day 2026-11-06. |
| [Subarray Mex](https://www.codechef.com/problems/SUBMEX) | `CodeChef` | `1499` | `subarrayMex.js` | Key algorithmic application from Day 2026-11-06. |
| [The Prize Ladder](https://www.codechef.com/problems/EXPRIZE) | `CodeChef` | `1424` | `thePrizeLadder.js` | Key algorithmic application from Day 2026-11-06. |
| [Sum Neq ](https://www.codechef.com/problems/SUMNEQ7) | `CodeChef` | `1448` | `sumNeq.js` | Key algorithmic application from Day 2026-11-06. |
| [Far Swapping (Ver 1)](https://www.codechef.com/problems/FARSWAPLEX) | `CodeChef` | `1455` | `farSwappingVer1.js` | Key algorithmic application from Day 2026-11-06. |
| [Average Array](https://www.codechef.com/problems/AVGARR) | `CodeChef` | `1424` | `averageArray.js` | Key algorithmic application from Day 2026-11-06. |
| [Collapsee](https://www.codechef.com/problems/COLLAPSEE) | `CodeChef` | `1485` | `collapsee.js` | Key algorithmic application from Day 2026-11-06. |
| [Shall we play a game](https://www.codechef.com/problems/SWPG) | `CodeChef` | `1361` | `shallWePlayAGame.js` | Key algorithmic application from Day 2026-11-06. |
| [Simple XOR](https://www.codechef.com/problems/SIMPLE_XOR) | `CodeChef` | `1362` | `simpleXOR.js` | Key algorithmic application from Day 2026-11-06. |
| [Minimize Sum](https://www.codechef.com/problems/MINSMODM) | `CodeChef` | `1402` | `minimizeSum.js` | Key algorithmic application from Day 2026-11-06. |
| [Guess the winner!](https://www.codechef.com/problems/FIZZBUZZ2305) | `CodeChef` | `1421` | `guessTheWinner.js` | Key algorithmic application from Day 2026-11-06. |
| [Equal Mex Splitting](https://www.codechef.com/problems/MEXSPLIT) | `CodeChef` | `1428` | `equalMexSplitting.js` | Key algorithmic application from Day 2026-11-06. |
| [Subtract or Divide](https://www.codechef.com/problems/SUBDIV) | `CodeChef` | `1445` | `subtractOrDivide.js` | Key algorithmic application from Day 2026-11-06. |
| [Yet Another Monsters Problem](https://www.codechef.com/problems/YETMON) | `CodeChef` | `1375` | `yetAnotherMonstersProblem.js` | Key algorithmic application from Day 2026-11-06. |
| [Two Buttons](https://codeforces.com/problemset/problem/520/B) | `Codeforces` | `1400` | `twoButtons.js` | Key algorithmic application from Day 2026-11-07. |
| [Flag Day](https://codeforces.com/problemset/problem/357/B) | `Codeforces` | `1400` | `flagDay.js` | Key algorithmic application from Day 2026-11-07. |
| [XOR-distance](https://codeforces.com/problemset/problem/1918/C) | `Codeforces` | `1400` | `xORDistance.js` | Key algorithmic application from Day 2026-11-07. |
| [Suffix Structures](https://codeforces.com/problemset/problem/448/B) | `Codeforces` | `1400` | `suffixStructures.js` | Key algorithmic application from Day 2026-11-07. |
| [Colorful Field](https://codeforces.com/problemset/problem/79/B) | `Codeforces` | `1400` | `colorfulField.js` | Key algorithmic application from Day 2026-11-07. |
| [Strongly Connected City](https://codeforces.com/problemset/problem/475/B) | `Codeforces` | `1400` | `stronglyConnectedCity.js` | Key algorithmic application from Day 2026-11-07. |
| [Tic-Tac-Toe](https://codeforces.com/problemset/problem/907/B) | `Codeforces` | `1400` | `ticTacToe.js` | Key algorithmic application from Day 2026-11-07. |
| [Jeopardy of Dropped Balls](https://codeforces.com/problemset/problem/1575/J) | `Codeforces` | `1500` | `jeopardyOfDroppedBalls.js` | Key algorithmic application from Day 2026-11-07. |
| [Kolya and Tandem Repeat](https://codeforces.com/problemset/problem/443/B) | `Codeforces` | `1500` | `kolyaAndTandemRepeat.js` | Key algorithmic application from Day 2026-11-07. |
| [Minimum Ties](https://codeforces.com/problemset/problem/1487/C) | `Codeforces` | `1500` | `minimumTies.js` | Key algorithmic application from Day 2026-11-07. |
| [Invalid Transactions](https://leetcode.com/problems/invalid-transactions/) | `LeetCode` | `Medium` | `invalidTransactions.js` | Key algorithmic application from Day 2026-11-07. |
| [First Day Where You Have Been in All the Rooms](https://leetcode.com/problems/first-day-where-you-have-been-in-all-the-rooms/) | `LeetCode` | `Medium` | `firstDayWhereYouHaveBeenInAllTheRooms.js` | Key algorithmic application from Day 2026-11-07. |
| [Find a Peak Element II](https://leetcode.com/problems/find-a-peak-element-ii/) | `LeetCode` | `Medium` | `findAPeakElementII.js` | Key algorithmic application from Day 2026-11-07. |
| [Count Triplets That Can Form Two Arrays of Equal XOR](https://leetcode.com/problems/count-triplets-that-can-form-two-arrays-of-equal-xor/) | `LeetCode` | `Medium` | `countTripletsThatCanFormTwoArraysOfEqualXOR.js` | Key algorithmic application from Day 2026-11-07. |
| [Design Authentication Manager](https://leetcode.com/problems/design-authentication-manager/) | `LeetCode` | `Medium` | `designAuthenticationManager.js` | Key algorithmic application from Day 2026-11-07. |
| [Possible Bipartition](https://leetcode.com/problems/possible-bipartition/) | `LeetCode` | `Medium` | `possibleBipartition.js` | Key algorithmic application from Day 2026-11-07. |
| [Minimum Adjacent Swaps to Reach the Kth Smallest Number](https://leetcode.com/problems/minimum-adjacent-swaps-to-reach-the-kth-smallest-number/) | `LeetCode` | `Medium` | `minimumAdjacentSwapsToReachTheKthSmallestNumber.js` | Key algorithmic application from Day 2026-11-07. |
| [Find All Lonely Numbers in the Array](https://leetcode.com/problems/find-all-lonely-numbers-in-the-array/) | `LeetCode` | `Medium` | `findAllLonelyNumbersInTheArray.js` | Key algorithmic application from Day 2026-11-07. |
| [Minimum Operations to Convert Number](https://leetcode.com/problems/minimum-operations-to-convert-number/) | `LeetCode` | `Medium` | `minimumOperationsToConvertNumber.js` | Key algorithmic application from Day 2026-11-07. |
| [Largest Merge Of Two Strings](https://leetcode.com/problems/largest-merge-of-two-strings/) | `LeetCode` | `Medium` | `largestMergeOfTwoStrings.js` | Key algorithmic application from Day 2026-11-07. |
| [Watering Plants II](https://leetcode.com/problems/watering-plants-ii/) | `LeetCode` | `Medium` | `wateringPlantsII.js` | Key algorithmic application from Day 2026-11-07. |
| [Card Flipping Game](https://leetcode.com/problems/card-flipping-game/) | `LeetCode` | `Medium` | `cardFlippingGame.js` | Key algorithmic application from Day 2026-11-07. |
| [Maximum Nesting Depth of Two Valid Parentheses Strings](https://leetcode.com/problems/maximum-nesting-depth-of-two-valid-parentheses-strings/) | `LeetCode` | `Medium` | `maximumNestingDepthOfTwoValidParenthesesStrings.js` | Key algorithmic application from Day 2026-11-07. |
| [Maximum Compatibility Score Sum](https://leetcode.com/problems/maximum-compatibility-score-sum/) | `LeetCode` | `Medium` | `maximumCompatibilityScoreSum.js` | Key algorithmic application from Day 2026-11-07. |
| [Find Positive Integer Solution for a Given Equation](https://leetcode.com/problems/find-positive-integer-solution-for-a-given-equation/) | `LeetCode` | `Medium` | `findPositiveIntegerSolutionForAGivenEquation.js` | Key algorithmic application from Day 2026-11-07. |
| [Can Make Palindrome from Substring](https://leetcode.com/problems/can-make-palindrome-from-substring/) | `LeetCode` | `Medium` | `canMakePalindromeFromSubstring.js` | Key algorithmic application from Day 2026-11-07. |
| [Design Bitset](https://leetcode.com/problems/design-bitset/) | `LeetCode` | `Medium` | `designBitset.js` | Key algorithmic application from Day 2026-11-07. |
| [Longest Subarray of 1's After Deleting One Element](https://leetcode.com/problems/longest-subarray-of-1s-after-deleting-one-element/) | `LeetCode` | `Medium` | `longestSubarrayOf1SAfterDeletingOneElement.js` | Key algorithmic application from Day 2026-11-07. |
| [Maximum Number of Events That Can Be Attended](https://leetcode.com/problems/maximum-number-of-events-that-can-be-attended/) | `LeetCode` | `Medium` | `maximumNumberOfEventsThatCanBeAttended.js` | Key algorithmic application from Day 2026-11-07. |
| [Maximum Side Length of a Square with Sum Less than or Equal to Threshold](https://leetcode.com/problems/maximum-side-length-of-a-square-with-sum-less-than-or-equal-to-threshold/) | `LeetCode` | `Medium` | `maximumSideLengthOfASquareWithSumLessThanOrEqualToThreshold.js` | Key algorithmic application from Day 2026-11-07. |
| [Queries on a Permutation With Key](https://leetcode.com/problems/queries-on-a-permutation-with-key/) | `LeetCode` | `Medium` | `queriesOnAPermutationWithKey.js` | Key algorithmic application from Day 2026-11-07. |
| [Find Two Non-overlapping Sub-arrays Each With Target Sum](https://leetcode.com/problems/find-two-non-overlapping-sub-arrays-each-with-target-sum/) | `LeetCode` | `Medium` | `findTwoNonOverlappingSubArraysEachWithTargetSum.js` | Key algorithmic application from Day 2026-11-07. |
| [Minimum Number of Food Buckets to Feed the Hamsters](https://leetcode.com/problems/minimum-number-of-food-buckets-to-feed-the-hamsters/) | `LeetCode` | `Medium` | `minimumNumberOfFoodBucketsToFeedTheHamsters.js` | Key algorithmic application from Day 2026-11-07. |
| [Maximum Binary String After Change](https://leetcode.com/problems/maximum-binary-string-after-change/) | `LeetCode` | `Medium` | `maximumBinaryStringAfterChange.js` | Key algorithmic application from Day 2026-11-07. |
| [Product of the Last K Numbers](https://leetcode.com/problems/product-of-the-last-k-numbers/) | `LeetCode` | `Medium` | `productOfTheLastKNumbers.js` | Key algorithmic application from Day 2026-11-07. |
| [All Ancestors of a Node in a Directed Acyclic Graph](https://leetcode.com/problems/all-ancestors-of-a-node-in-a-directed-acyclic-graph/) | `LeetCode` | `Medium` | `allAncestorsOfANodeInADirectedAcyclicGraph.js` | Key algorithmic application from Day 2026-11-07. |
| [Minimum Elements to Add to Form a Given Sum](https://leetcode.com/problems/minimum-elements-to-add-to-form-a-given-sum/) | `LeetCode` | `Medium` | `minimumElementsToAddToFormAGivenSum.js` | Key algorithmic application from Day 2026-11-07. |
| [Maximum Subarray Min-Product](https://leetcode.com/problems/maximum-subarray-min-product/) | `LeetCode` | `Medium` | `maximumSubarrayMinProduct.js` | Key algorithmic application from Day 2026-11-07. |
| [Equalizer](https://www.codechef.com/problems/EQLZR) | `CodeChef` | `1430` | `equalizer.js` | Key algorithmic application from Day 2026-11-07. |
| [Creature Hunter](https://www.codechef.com/problems/CREAHUN) | `CodeChef` | `1477` | `creatureHunter.js` | Key algorithmic application from Day 2026-11-07. |
| [Alternating Divisibility](https://www.codechef.com/problems/ALTERNATEDIV) | `CodeChef` | `1483` | `alternatingDivisibility.js` | Key algorithmic application from Day 2026-11-07. |
| [Detect Start of Cycle in Linked List](https://www.codechef.com/problems/LLCYCLE) | `CodeChef` | `1450` | `detectStartOfCycleInLinkedList.js` | Key algorithmic application from Day 2026-11-07. |
| [Maximum Angriness](https://www.codechef.com/problems/MAXAGRY) | `CodeChef` | `1432` | `maximumAngriness.js` | Key algorithmic application from Day 2026-11-07. |
| [Remove Multiples](https://www.codechef.com/problems/REMOVEMUL) | `CodeChef` | `1315` | `removeMultiples.js` | Key algorithmic application from Day 2026-11-07. |
| [Prefix Ones](https://www.codechef.com/problems/PREFONES) | `CodeChef` | `1455` | `prefixOnes.js` | Key algorithmic application from Day 2026-11-07. |
| [Expensive Steps ](https://www.codechef.com/problems/EXPSTP) | `CodeChef` | `1310` | `expensiveSteps.js` | Key algorithmic application from Day 2026-11-07. |
| [Not Prime Permutation](https://www.codechef.com/problems/NPRPE) | `CodeChef` | `1447` | `notPrimePermutation.js` | Key algorithmic application from Day 2026-11-07. |
| [Substring of a Substring](https://www.codechef.com/problems/SUBSTRING) | `CodeChef` | `1442` | `substringOfASubstring.js` | Key algorithmic application from Day 2026-11-07. |
| [Permuted Greater than 2](https://www.codechef.com/problems/PERMGE2) | `CodeChef` | `1352` | `permutedGreaterThan2.js` | Key algorithmic application from Day 2026-11-07. |
| [EVacuate to Moon](https://www.codechef.com/problems/MOONSOON) | `CodeChef` | `1479` | `eVacuateToMoon.js` | Key algorithmic application from Day 2026-11-07. |
| [Plusle and Minun on Array](https://www.codechef.com/problems/PMA) | `CodeChef` | `1412` | `plusleAndMinunOnArray.js` | Key algorithmic application from Day 2026-11-07. |
| [Balloon Smash Party](https://www.codechef.com/problems/BOP3E) | `CodeChef` | `1373` | `balloonSmashParty.js` | Key algorithmic application from Day 2026-11-07. |
| [Warrior Chef](https://www.codechef.com/problems/WARRIORCHEF) | `CodeChef` | `1433` | `warriorChef.js` | Key algorithmic application from Day 2026-11-07. |
| [Minimum And Maximum II](https://www.codechef.com/problems/MINANDMAX2) | `CodeChef` | `1446` | `minimumAndMaximumII.js` | Key algorithmic application from Day 2026-11-07. |
| [Permutation GCD](https://www.codechef.com/problems/PERMGCD) | `CodeChef` | `1328` | `permutationGCD.js` | Key algorithmic application from Day 2026-11-07. |
| [Yet Another Palindrome Making Problem](https://www.codechef.com/problems/MAKEPALAGAIN) | `CodeChef` | `1328` | `yetAnotherPalindromeMakingProblem.js` | Key algorithmic application from Day 2026-11-07. |
| [Exclusion-Inclusion](https://www.codechef.com/problems/ONEFROMK) | `CodeChef` | `1307` | `exclusionInclusion.js` | Key algorithmic application from Day 2026-11-07. |
| [Prime in a binary string](https://www.codechef.com/problems/PINBS) | `CodeChef` | `1473` | `primeInABinaryString.js` | Key algorithmic application from Day 2026-11-07. |
| [Four Equidistant Points on a Grid](https://www.codechef.com/problems/DISTCON) | `CodeChef` | `1460` | `fourEquidistantPointsOnAGrid.js` | Key algorithmic application from Day 2026-11-07. |
| [Alternate Adding](https://www.codechef.com/problems/ALTADD) | `CodeChef` | `1434` | `alternateAdding.js` | Key algorithmic application from Day 2026-11-07. |
| [Another Game](https://www.codechef.com/problems/KARR) | `CodeChef` | `1363` | `anotherGame.js` | Key algorithmic application from Day 2026-11-07. |
| [Permutation Xority](https://www.codechef.com/problems/PERMXORITY) | `CodeChef` | `1437` | `permutationXority.js` | Key algorithmic application from Day 2026-11-07. |
| [Make them Zero](https://www.codechef.com/problems/MAKEZERO) | `CodeChef` | `1320` | `makeThemZero.js` | Key algorithmic application from Day 2026-11-07. |
| [Crazy Permutations](https://www.codechef.com/problems/P2HOME) | `CodeChef` | `1408` | `crazyPermutations.js` | Key algorithmic application from Day 2026-11-07. |
| [GCD to 1 (Hard)](https://www.codechef.com/problems/MINGCD_1) | `CodeChef` | `1464` | `gCDTo1Hard.js` | Key algorithmic application from Day 2026-11-07. |
| [Odd Operations](https://www.codechef.com/problems/LMP3) | `CodeChef` | `1409` | `oddOperations.js` | Key algorithmic application from Day 2026-11-07. |
| [GCND](https://www.codechef.com/problems/GUCD) | `CodeChef` | `1477` | `gCND.js` | Key algorithmic application from Day 2026-11-07. |
| [Minimum distance between 1s](https://www.codechef.com/problems/MINDIST1) | `CodeChef` | `1335` | `minimumDistanceBetween1s.js` | Key algorithmic application from Day 2026-11-07. |
| [Rotting Apples](https://www.codechef.com/problems/MATROTAPPLE) | `CodeChef` | `1450` | `rottingApples.js` | Key algorithmic application from Day 2026-11-07. |
| [White Wall](https://www.codechef.com/problems/WHITEWALL) | `CodeChef` | `1475` | `whiteWall.js` | Key algorithmic application from Day 2026-11-07. |
| [Suit and Tie](https://codeforces.com/problemset/problem/995/B) | `Codeforces` | `1400` | `suitAndTie.js` | Key algorithmic application from Day 2026-11-08. |
| [Bitwise Balancing](https://codeforces.com/problemset/problem/2020/C) | `Codeforces` | `1400` | `bitwiseBalancing.js` | Key algorithmic application from Day 2026-11-08. |
| [Guess a number!](https://codeforces.com/problemset/problem/416/A) | `Codeforces` | `1400` | `guessANumber.js` | Key algorithmic application from Day 2026-11-08. |
| [Subsequence Hate](https://codeforces.com/problemset/problem/1363/B) | `Codeforces` | `1400` | `subsequenceHate.js` | Key algorithmic application from Day 2026-11-08. |
| [USB vs. PS/2](https://codeforces.com/problemset/problem/762/B) | `Codeforces` | `1400` | `uSBVsPS2.js` | Key algorithmic application from Day 2026-11-08. |
| [Hongcow Solves A Puzzle](https://codeforces.com/problemset/problem/745/B) | `Codeforces` | `1400` | `hongcowSolvesAPuzzle.js` | Key algorithmic application from Day 2026-11-08. |
| [Guilty --- to the kitchen!](https://codeforces.com/problemset/problem/42/A) | `Codeforces` | `1400` | `guiltyToTheKitchen.js` | Key algorithmic application from Day 2026-11-08. |
| [Berpizza](https://codeforces.com/problemset/problem/1468/C) | `Codeforces` | `1400` | `berpizza.js` | Key algorithmic application from Day 2026-11-08. |
| [Race Against Time](https://codeforces.com/problemset/problem/868/B) | `Codeforces` | `1400` | `raceAgainstTime.js` | Key algorithmic application from Day 2026-11-08. |
| [Death Stars (easy)](https://codeforces.com/problemset/problem/958/A1) | `Codeforces` | `1400` | `deathStarsEasy.js` | Key algorithmic application from Day 2026-11-08. |
| [Three Strings](https://codeforces.com/problemset/problem/2050/E) | `Codeforces` | `1500` | `threeStrings.js` | Key algorithmic application from Day 2026-11-08. |
| [Secret Combination](https://codeforces.com/problemset/problem/496/B) | `Codeforces` | `1500` | `secretCombination.js` | Key algorithmic application from Day 2026-11-08. |
| [Nastya and Strange Generator](https://codeforces.com/problemset/problem/1340/A) | `Codeforces` | `1500` | `nastyaAndStrangeGenerator.js` | Key algorithmic application from Day 2026-11-08. |
| [Minimum Moves to Reach Target Score](https://leetcode.com/problems/minimum-moves-to-reach-target-score/) | `LeetCode` | `Medium` | `minimumMovesToReachTargetScore.js` | Key algorithmic application from Day 2026-11-08. |
| [Rabbits in Forest](https://leetcode.com/problems/rabbits-in-forest/) | `LeetCode` | `Medium` | `rabbitsInForest.js` | Key algorithmic application from Day 2026-11-08. |
| [Array of Doubled Pairs](https://leetcode.com/problems/array-of-doubled-pairs/) | `LeetCode` | `Medium` | `arrayOfDoubledPairs.js` | Key algorithmic application from Day 2026-11-08. |
| [Number of Nodes in the Sub-Tree With the Same Label](https://leetcode.com/problems/number-of-nodes-in-the-sub-tree-with-the-same-label/) | `LeetCode` | `Medium` | `numberOfNodesInTheSubTreeWithTheSameLabel.js` | Key algorithmic application from Day 2026-11-08. |
| [Angle Between Hands of a Clock](https://leetcode.com/problems/angle-between-hands-of-a-clock/) | `LeetCode` | `Medium` | `angleBetweenHandsOfAClock.js` | Key algorithmic application from Day 2026-11-08. |
| [Swap For Longest Repeated Character Substring](https://leetcode.com/problems/swap-for-longest-repeated-character-substring/) | `LeetCode` | `Medium` | `swapForLongestRepeatedCharacterSubstring.js` | Key algorithmic application from Day 2026-11-08. |
| [Simplified Fractions](https://leetcode.com/problems/simplified-fractions/) | `LeetCode` | `Medium` | `simplifiedFractions.js` | Key algorithmic application from Day 2026-11-08. |
| [Maximum Distance Between a Pair of Values](https://leetcode.com/problems/maximum-distance-between-a-pair-of-values/) | `LeetCode` | `Medium` | `maximumDistanceBetweenAPairOfValues.js` | Key algorithmic application from Day 2026-11-08. |
| [Validate Binary Tree Nodes](https://leetcode.com/problems/validate-binary-tree-nodes/) | `LeetCode` | `Medium` | `validateBinaryTreeNodes.js` | Key algorithmic application from Day 2026-11-08. |
| [Rearrange Words in a Sentence](https://leetcode.com/problems/rearrange-words-in-a-sentence/) | `LeetCode` | `Medium` | `rearrangeWordsInASentence.js` | Key algorithmic application from Day 2026-11-08. |
| [Range Sum of Sorted Subarray Sums](https://leetcode.com/problems/range-sum-of-sorted-subarray-sums/) | `LeetCode` | `Medium` | `rangeSumOfSortedSubarraySums.js` | Key algorithmic application from Day 2026-11-08. |
| [Video Stitching](https://leetcode.com/problems/video-stitching/) | `LeetCode` | `Medium` | `videoStitching.js` | Key algorithmic application from Day 2026-11-08. |
| [Score of Parentheses](https://leetcode.com/problems/score-of-parentheses/) | `LeetCode` | `Medium` | `scoreOfParentheses.js` | Key algorithmic application from Day 2026-11-08. |
| [Score After Flipping Matrix](https://leetcode.com/problems/score-after-flipping-matrix/) | `LeetCode` | `Medium` | `scoreAfterFlippingMatrix.js` | Key algorithmic application from Day 2026-11-08. |
| [Adding Two Negabinary Numbers](https://leetcode.com/problems/adding-two-negabinary-numbers/) | `LeetCode` | `Medium` | `addingTwoNegabinaryNumbers.js` | Key algorithmic application from Day 2026-11-08. |
| [Minimum Operations to Halve Array Sum](https://leetcode.com/problems/minimum-operations-to-halve-array-sum/) | `LeetCode` | `Medium` | `minimumOperationsToHalveArraySum.js` | Key algorithmic application from Day 2026-11-08. |
| [Convert to Base -2](https://leetcode.com/problems/convert-to-base-2/) | `LeetCode` | `Medium` | `convertToBase2.js` | Key algorithmic application from Day 2026-11-08. |
| [Splitting a String Into Descending Consecutive Values](https://leetcode.com/problems/splitting-a-string-into-descending-consecutive-values/) | `LeetCode` | `Medium` | `splittingAStringIntoDescendingConsecutiveValues.js` | Key algorithmic application from Day 2026-11-08. |
| [Find the Minimum and Maximum Number of Nodes Between Critical Points](https://leetcode.com/problems/find-the-minimum-and-maximum-number-of-nodes-between-critical-points/) | `LeetCode` | `Medium` | `findTheMinimumAndMaximumNumberOfNodesBetweenCriticalPoints.js` | Key algorithmic application from Day 2026-11-08. |
| [Expressive Words](https://leetcode.com/problems/expressive-words/) | `LeetCode` | `Medium` | `expressiveWords.js` | Key algorithmic application from Day 2026-11-08. |
| [Detect Cycles in 2D Grid](https://leetcode.com/problems/detect-cycles-in-2d-grid/) | `LeetCode` | `Medium` | `detectCyclesIn2DGrid.js` | Key algorithmic application from Day 2026-11-08. |
| [Equal Sum Arrays With Minimum Number of Operations](https://leetcode.com/problems/equal-sum-arrays-with-minimum-number-of-operations/) | `LeetCode` | `Medium` | `equalSumArraysWithMinimumNumberOfOperations.js` | Key algorithmic application from Day 2026-11-08. |
| [Delete Nodes And Return Forest](https://leetcode.com/problems/delete-nodes-and-return-forest/) | `LeetCode` | `Medium` | `deleteNodesAndReturnForest.js` | Key algorithmic application from Day 2026-11-08. |
| [Binary Trees With Factors](https://leetcode.com/problems/binary-trees-with-factors/) | `LeetCode` | `Medium` | `binaryTreesWithFactors.js` | Key algorithmic application from Day 2026-11-08. |
| [Min Cost to Connect All Points](https://leetcode.com/problems/min-cost-to-connect-all-points/) | `LeetCode` | `Medium` | `minCostToConnectAllPoints.js` | Key algorithmic application from Day 2026-11-08. |
| [Groups of Special-Equivalent Strings](https://leetcode.com/problems/groups-of-special-equivalent-strings/) | `LeetCode` | `Medium` | `groupsOfSpecialEquivalentStrings.js` | Key algorithmic application from Day 2026-11-08. |
| [Avoid Flood in The City](https://leetcode.com/problems/avoid-flood-in-the-city/) | `LeetCode` | `Medium` | `avoidFloodInTheCity.js` | Key algorithmic application from Day 2026-11-08. |
| [Arithmetic Subarrays](https://leetcode.com/problems/arithmetic-subarrays/) | `LeetCode` | `Medium` | `arithmeticSubarrays.js` | Key algorithmic application from Day 2026-11-08. |
| [Furthest Building You Can Reach](https://leetcode.com/problems/furthest-building-you-can-reach/) | `LeetCode` | `Medium` | `furthestBuildingYouCanReach.js` | Key algorithmic application from Day 2026-11-08. |
| [Maximum Number of Occurrences of a Substring](https://leetcode.com/problems/maximum-number-of-occurrences-of-a-substring/) | `LeetCode` | `Medium` | `maximumNumberOfOccurrencesOfASubstring.js` | Key algorithmic application from Day 2026-11-08. |
| [Filter Restaurants by Vegan-Friendly, Price and Distance](https://leetcode.com/problems/filter-restaurants-by-vegan-friendly-price-and-distance/) | `LeetCode` | `Medium` | `filterRestaurantsByVeganFriendlyPriceAndDistance.js` | Key algorithmic application from Day 2026-11-08. |
| [Reconstruct a 2-Row Binary Matrix](https://leetcode.com/problems/reconstruct-a-2-row-binary-matrix/) | `LeetCode` | `Medium` | `reconstructA2RowBinaryMatrix.js` | Key algorithmic application from Day 2026-11-08. |
| [Triple Threat](https://www.codechef.com/problems/TRTR3) | `CodeChef` | `1479` | `tripleThreat.js` | Key algorithmic application from Day 2026-11-08. |
| [Chef Odd](https://www.codechef.com/problems/CHEFODD) | `CodeChef` | `1486` | `chefOdd.js` | Key algorithmic application from Day 2026-11-08. |
| [The Unchanging OR](https://www.codechef.com/problems/UNCHANGEDOR) | `CodeChef` | `1389` | `theUnchangingOR.js` | Key algorithmic application from Day 2026-11-08. |
| [Xorry 1](https://www.codechef.com/problems/XORRY1) | `CodeChef` | `1472` | `xorry1.js` | Key algorithmic application from Day 2026-11-08. |
| [Alarm Alert](https://www.codechef.com/problems/ALRMALRT) | `CodeChef` | `1311` | `alarmAlert.js` | Key algorithmic application from Day 2026-11-08. |
| [Light All](https://www.codechef.com/problems/LTALL) | `CodeChef` | `1379` | `lightAll.js` | Key algorithmic application from Day 2026-11-08. |
| [Palindromic Score](https://www.codechef.com/problems/LPSS) | `CodeChef` | `1401` | `palindromicScore.js` | Key algorithmic application from Day 2026-11-08. |
| [Less than Max](https://www.codechef.com/problems/LEQMAX) | `CodeChef` | `1450` | `lessThanMax.js` | Key algorithmic application from Day 2026-11-08. |
| [Gcd of Subarrays](https://www.codechef.com/problems/GCDSUBARRAYS) | `CodeChef` | `1498` | `gcdOfSubarrays.js` | Key algorithmic application from Day 2026-11-08. |
| [Unreachable](https://www.codechef.com/problems/BLREACH) | `CodeChef` | `1410` | `unreachable.js` | Key algorithmic application from Day 2026-11-08. |
| [Array Halves](https://www.codechef.com/problems/ARRHALVES) | `CodeChef` | `1407` | `arrayHalves.js` | Key algorithmic application from Day 2026-11-08. |
| [Parallel Processing](https://www.codechef.com/problems/PLPROCESS) | `CodeChef` | `1425` | `parallelProcessing.js` | Key algorithmic application from Day 2026-11-08. |
| [Caesar Cipher Lite](https://www.codechef.com/problems/CAESARLITE) | `CodeChef` | `1426` | `caesarCipherLite.js` | Key algorithmic application from Day 2026-11-08. |
| [Jogging](https://www.codechef.com/problems/JOGGING) | `CodeChef` | `1484` | `jogging.js` | Key algorithmic application from Day 2026-11-08. |
| [Chocolate Game](https://www.codechef.com/problems/CHOCGM) | `CodeChef` | `1320` | `chocolateGame.js` | Key algorithmic application from Day 2026-11-08. |
| [Confusing Concatenations](https://www.codechef.com/problems/CONFCAT) | `CodeChef` | `1488` | `confusingConcatenations.js` | Key algorithmic application from Day 2026-11-08. |
| [String Game ](https://www.codechef.com/problems/STRAME) | `CodeChef` | `1413` | `stringGame.js` | Key algorithmic application from Day 2026-11-08. |
| [FightBots](https://www.codechef.com/problems/FIGBOT) | `CodeChef` | `1329` | `fightBots.js` | Key algorithmic application from Day 2026-11-08. |
| [Adjacent Sum Array](https://www.codechef.com/problems/ADJSUMLOST) | `CodeChef` | `1388` | `adjacentSumArray.js` | Key algorithmic application from Day 2026-11-08. |
| [Ball Distribution](https://www.codechef.com/problems/BLDST) | `CodeChef` | `1442` | `ballDistribution.js` | Key algorithmic application from Day 2026-11-08. |
| [Suspense String](https://www.codechef.com/problems/SUSSTR) | `CodeChef` | `1500` | `suspenseString.js` | Key algorithmic application from Day 2026-11-08. |
| [Make Array Odd](https://www.codechef.com/problems/MAKEARRAYODD) | `CodeChef` | `1445` | `makeArrayOdd.js` | Key algorithmic application from Day 2026-11-08. |
| [Control the Pollution](https://www.codechef.com/problems/SMOKE) | `CodeChef` | `1450` | `controlThePollution.js` | Key algorithmic application from Day 2026-11-08. |
| [Akash and Dinner](https://www.codechef.com/problems/CHEFDINE) | `CodeChef` | `1438` | `akashAndDinner.js` | Key algorithmic application from Day 2026-11-08. |
| [Not-too-far Replacement](https://www.codechef.com/problems/TWOCLOSE) | `CodeChef` | `1336` | `notTooFarReplacement.js` | Key algorithmic application from Day 2026-11-08. |
| [Order by XOR](https://www.codechef.com/problems/XOR_ORDER) | `CodeChef` | `1476` | `orderByXOR.js` | Key algorithmic application from Day 2026-11-08. |
| [N Triplets](https://www.codechef.com/problems/NTRIPLETS) | `CodeChef` | `1426` | `nTriplets.js` | Key algorithmic application from Day 2026-11-08. |
| [First Element Counting](https://www.codechef.com/problems/FIRSTCNT) | `CodeChef` | `1406` | `firstElementCounting.js` | Key algorithmic application from Day 2026-11-08. |
| [Playing with OR](https://www.codechef.com/problems/FIZZBUZZ2304) | `CodeChef` | `1365` | `playingWithOR.js` | Key algorithmic application from Day 2026-11-08. |
| [Grid game](https://codeforces.com/problemset/problem/1103/A) | `Codeforces` | `1400` | `gridGame.js` | Key algorithmic application from Day 2026-11-09. |
| [Han Solo and Lazer Gun](https://codeforces.com/problemset/problem/514/B) | `Codeforces` | `1400` | `hanSoloAndLazerGun.js` | Key algorithmic application from Day 2026-11-09. |
| [Tanya and Postcard](https://codeforces.com/problemset/problem/518/B) | `Codeforces` | `1400` | `tanyaAndPostcard.js` | Key algorithmic application from Day 2026-11-09. |
| [Ingenuity-2](https://codeforces.com/problemset/problem/1974/D) | `Codeforces` | `1400` | `ingenuity2.js` | Key algorithmic application from Day 2026-11-09. |
| [Fighting Tournament](https://codeforces.com/problemset/problem/1719/C) | `Codeforces` | `1400` | `fightingTournament.js` | Key algorithmic application from Day 2026-11-09. |
| [Om Nom and Dark Park](https://codeforces.com/problemset/problem/526/B) | `Codeforces` | `1400` | `omNomAndDarkPark.js` | Key algorithmic application from Day 2026-11-09. |
| [LR-remainders](https://codeforces.com/problemset/problem/1932/C) | `Codeforces` | `1400` | `lRRemainders.js` | Key algorithmic application from Day 2026-11-09. |
| [Gourmet Cat](https://codeforces.com/problemset/problem/1154/C) | `Codeforces` | `1400` | `gourmetCat.js` | Key algorithmic application from Day 2026-11-09. |
| [Sonya and Queries](https://codeforces.com/problemset/problem/713/A) | `Codeforces` | `1400` | `sonyaAndQueries.js` | Key algorithmic application from Day 2026-11-09. |
| [Qpwoeirut And The City](https://codeforces.com/problemset/problem/1706/C) | `Codeforces` | `1400` | `qpwoeirutAndTheCity.js` | Key algorithmic application from Day 2026-11-09. |
| [Mishka and trip](https://codeforces.com/problemset/problem/703/B) | `Codeforces` | `1400` | `mishkaAndTrip.js` | Key algorithmic application from Day 2026-11-09. |
| [Chess Cheater](https://codeforces.com/problemset/problem/1427/B) | `Codeforces` | `1400` | `chessCheater.js` | Key algorithmic application from Day 2026-11-09. |
| [String Equality](https://codeforces.com/problemset/problem/1451/C) | `Codeforces` | `1400` | `stringEquality.js` | Key algorithmic application from Day 2026-11-09. |
| [XOR and OR](https://codeforces.com/problemset/problem/282/C) | `Codeforces` | `1500` | `xORAndOR.js` | Key algorithmic application from Day 2026-11-09. |
| [Xenia and Spies](https://codeforces.com/problemset/problem/342/B) | `Codeforces` | `1500` | `xeniaAndSpies.js` | Key algorithmic application from Day 2026-11-09. |
| [Lorenzo Von Matterhorn](https://codeforces.com/problemset/problem/696/A) | `Codeforces` | `1500` | `lorenzoVonMatterhorn.js` | Key algorithmic application from Day 2026-11-09. |
| [Find Missing Observations](https://leetcode.com/problems/find-missing-observations/) | `LeetCode` | `Medium` | `findMissingObservations.js` | Key algorithmic application from Day 2026-11-09. |
| [Stone Game IX](https://leetcode.com/problems/stone-game-ix/) | `LeetCode` | `Medium` | `stoneGameIX.js` | Key algorithmic application from Day 2026-11-09. |
| [The Time When the Network Becomes Idle](https://leetcode.com/problems/the-time-when-the-network-becomes-idle/) | `LeetCode` | `Medium` | `theTimeWhenTheNetworkBecomesIdle.js` | Key algorithmic application from Day 2026-11-09. |
| [Count Words Obtained After Adding a Letter](https://leetcode.com/problems/count-words-obtained-after-adding-a-letter/) | `LeetCode` | `Medium` | `countWordsObtainedAfterAddingALetter.js` | Key algorithmic application from Day 2026-11-09. |
| [Count Artifacts That Can Be Extracted](https://leetcode.com/problems/count-artifacts-that-can-be-extracted/) | `LeetCode` | `Medium` | `countArtifactsThatCanBeExtracted.js` | Key algorithmic application from Day 2026-11-09. |
| [Validate Stack Sequences](https://leetcode.com/problems/validate-stack-sequences/) | `LeetCode` | `Medium` | `validateStackSequences.js` | Key algorithmic application from Day 2026-11-09. |
| [Sum of Even Numbers After Queries](https://leetcode.com/problems/sum-of-even-numbers-after-queries/) | `LeetCode` | `Medium` | `sumOfEvenNumbersAfterQueries.js` | Key algorithmic application from Day 2026-11-09. |
| [Removing Stars From a String](https://leetcode.com/problems/removing-stars-from-a-string/) | `LeetCode` | `Medium` | `removingStarsFromAString.js` | Key algorithmic application from Day 2026-11-09. |
| [Maximum Split of Positive Even Integers](https://leetcode.com/problems/maximum-split-of-positive-even-integers/) | `LeetCode` | `Medium` | `maximumSplitOfPositiveEvenIntegers.js` | Key algorithmic application from Day 2026-11-09. |
| [Bitwise XOR of All Pairings](https://leetcode.com/problems/bitwise-xor-of-all-pairings/) | `LeetCode` | `Medium` | `bitwiseXOROfAllPairings.js` | Key algorithmic application from Day 2026-11-09. |
| [Tweet Counts Per Frequency](https://leetcode.com/problems/tweet-counts-per-frequency/) | `LeetCode` | `Medium` | `tweetCountsPerFrequency.js` | Key algorithmic application from Day 2026-11-09. |
| [Minimum Number of Operations to Reinitialize a Permutation](https://leetcode.com/problems/minimum-number-of-operations-to-reinitialize-a-permutation/) | `LeetCode` | `Medium` | `minimumNumberOfOperationsToReinitializeAPermutation.js` | Key algorithmic application from Day 2026-11-09. |
| [Maximum Average Pass Ratio](https://leetcode.com/problems/maximum-average-pass-ratio/) | `LeetCode` | `Medium` | `maximumAveragePassRatio.js` | Key algorithmic application from Day 2026-11-09. |
| [Step-By-Step Directions From a Binary Tree Node to Another](https://leetcode.com/problems/step-by-step-directions-from-a-binary-tree-node-to-another/) | `LeetCode` | `Medium` | `stepByStepDirectionsFromABinaryTreeNodeToAnother.js` | Key algorithmic application from Day 2026-11-09. |
| [Minimum Number of Frogs Croaking](https://leetcode.com/problems/minimum-number-of-frogs-croaking/) | `LeetCode` | `Medium` | `minimumNumberOfFrogsCroaking.js` | Key algorithmic application from Day 2026-11-09. |
| [Maximum Alternating Subsequence Sum](https://leetcode.com/problems/maximum-alternating-subsequence-sum/) | `LeetCode` | `Medium` | `maximumAlternatingSubsequenceSum.js` | Key algorithmic application from Day 2026-11-09. |
| [Sum of Subarray Ranges](https://leetcode.com/problems/sum-of-subarray-ranges/) | `LeetCode` | `Medium` | `sumOfSubarrayRanges.js` | Key algorithmic application from Day 2026-11-09. |
| [Delete Leaves With a Given Value](https://leetcode.com/problems/delete-leaves-with-a-given-value/) | `LeetCode` | `Medium` | `deleteLeavesWithAGivenValue.js` | Key algorithmic application from Day 2026-11-09. |
| [Maximum Rows Covered by Columns](https://leetcode.com/problems/maximum-rows-covered-by-columns/) | `LeetCode` | `Medium` | `maximumRowsCoveredByColumns.js` | Key algorithmic application from Day 2026-11-09. |
| [Design Underground System](https://leetcode.com/problems/design-underground-system/) | `LeetCode` | `Medium` | `designUndergroundSystem.js` | Key algorithmic application from Day 2026-11-09. |
| [Longest Binary Subsequence Less Than or Equal to K](https://leetcode.com/problems/longest-binary-subsequence-less-than-or-equal-to-k/) | `LeetCode` | `Medium` | `longestBinarySubsequenceLessThanOrEqualToK.js` | Key algorithmic application from Day 2026-11-09. |
| [Maximum XOR After Operations ](https://leetcode.com/problems/maximum-xor-after-operations/) | `LeetCode` | `Medium` | `maximumXORAfterOperations.js` | Key algorithmic application from Day 2026-11-09. |
| [Throne Inheritance](https://leetcode.com/problems/throne-inheritance/) | `LeetCode` | `Medium` | `throneInheritance.js` | Key algorithmic application from Day 2026-11-09. |
| [Maximum Value at a Given Index in a Bounded Array](https://leetcode.com/problems/maximum-value-at-a-given-index-in-a-bounded-array/) | `LeetCode` | `Medium` | `maximumValueAtAGivenIndexInABoundedArray.js` | Key algorithmic application from Day 2026-11-09. |
| [Construct String With Repeat Limit](https://leetcode.com/problems/construct-string-with-repeat-limit/) | `LeetCode` | `Medium` | `constructStringWithRepeatLimit.js` | Key algorithmic application from Day 2026-11-09. |
| [K-th Symbol in Grammar](https://leetcode.com/problems/k-th-symbol-in-grammar/) | `LeetCode` | `Medium` | `kThSymbolInGrammar.js` | Key algorithmic application from Day 2026-11-09. |
| [Reduce to One](https://www.codechef.com/problems/REDONE) | `CodeChef` | `1507` | `reduceToOne.js` | Key algorithmic application from Day 2026-11-09. |
| [Flip the String](https://www.codechef.com/problems/FLIP) | `CodeChef` | `1538` | `flipTheString.js` | Key algorithmic application from Day 2026-11-09. |
| [Minimum Distinct ](https://www.codechef.com/problems/MINDIS6) | `CodeChef` | `1586` | `minimumDistinct.js` | Key algorithmic application from Day 2026-11-09. |
| [Temporary Temperature](https://www.codechef.com/problems/TMPTMP) | `CodeChef` | `1516` | `temporaryTemperature.js` | Key algorithmic application from Day 2026-11-09. |
| [Dish Of Life](https://www.codechef.com/problems/DISHLIFE) | `CodeChef` | `1543` | `dishOfLife.js` | Key algorithmic application from Day 2026-11-09. |
| [Square Digit Squares](https://www.codechef.com/problems/SDSQUARE) | `CodeChef` | `1521` | `squareDigitSquares.js` | Key algorithmic application from Day 2026-11-09. |
| [Minion AND Range](https://www.codechef.com/problems/MINIAND) | `CodeChef` | `1567` | `minionANDRange.js` | Key algorithmic application from Day 2026-11-09. |
| [Magda and Silly Pairs](https://www.codechef.com/problems/SILLYPRS) | `CodeChef` | `1507` | `magdaAndSillyPairs.js` | Key algorithmic application from Day 2026-11-09. |
| [Binary Removals](https://www.codechef.com/problems/BINREM) | `CodeChef` | `1572` | `binaryRemovals.js` | Key algorithmic application from Day 2026-11-09. |
| [GCD and LCM](https://www.codechef.com/problems/GCDLM) | `CodeChef` | `1419` | `gCDAndLCM.js` | Key algorithmic application from Day 2026-11-09. |
| [Black And White Cells](https://www.codechef.com/problems/BWCELL) | `CodeChef` | `1515` | `blackAndWhiteCells.js` | Key algorithmic application from Day 2026-11-09. |
| [Split The String](https://www.codechef.com/problems/SPLSTR) | `CodeChef` | `1567` | `splitTheString.js` | Key algorithmic application from Day 2026-11-09. |
| [Chef and Happiness](https://www.codechef.com/problems/CHHAPPY) | `CodeChef` | `1594` | `chefAndHappiness.js` | Key algorithmic application from Day 2026-11-09. |
| [Chef And Binary Operation](https://www.codechef.com/problems/BINOP) | `CodeChef` | `1544` | `chefAndBinaryOperation.js` | Key algorithmic application from Day 2026-11-09. |
| [AP Grid](https://www.codechef.com/problems/APGRID) | `CodeChef` | `1562` | `aPGrid.js` | Key algorithmic application from Day 2026-11-09. |
| [Chef Teams](https://www.codechef.com/problems/CTEAMS) | `CodeChef` | `1577` | `chefTeams.js` | Key algorithmic application from Day 2026-11-09. |
| [Fast Food](https://www.codechef.com/problems/FASTFOOD) | `CodeChef` | `1530` | `fastFood.js` | Key algorithmic application from Day 2026-11-09. |
| [Equal MEX](https://www.codechef.com/problems/EQUALMEX) | `CodeChef` | `1598` | `equalMEX.js` | Key algorithmic application from Day 2026-11-09. |
| [Andrew and the Meatballs again](https://www.codechef.com/problems/AMMEAT2) | `CodeChef` | `1597` | `andrewAndTheMeatballsAgain.js` | Key algorithmic application from Day 2026-11-09. |
| [Counting Optimal Arrays](https://www.codechef.com/problems/CNTARR7) | `CodeChef` | `1588` | `countingOptimalArrays.js` | Key algorithmic application from Day 2026-11-09. |
| [Largest K](https://www.codechef.com/problems/LARGESTK) | `CodeChef` | `1547` | `largestK.js` | Key algorithmic application from Day 2026-11-09. |
| [Small, Smaller, Smallest](https://www.codechef.com/problems/BSHORT) | `CodeChef` | `1403` | `smallSmallerSmallest.js` | Key algorithmic application from Day 2026-11-09. |
| [Non-Primes 101](https://www.codechef.com/problems/NONPRIME101) | `CodeChef` | `1516` | `nonPrimes101.js` | Key algorithmic application from Day 2026-11-09. |
| [Sum of numbers](https://www.codechef.com/problems/NUMSUM) | `CodeChef` | `1510` | `sumOfNumbers.js` | Key algorithmic application from Day 2026-11-09. |
| [Sereja and ASum](https://www.codechef.com/problems/LFEB14B) | `CodeChef` | `1559` | `serejaAndASum.js` | Key algorithmic application from Day 2026-11-09. |
| [Equal by XORing](https://www.codechef.com/problems/EQBYXOR) | `CodeChef` | `1507` | `equalByXORing.js` | Key algorithmic application from Day 2026-11-09. |
| [Nice Array](https://www.codechef.com/problems/NICEARRAY) | `CodeChef` | `1546` | `niceArray.js` | Key algorithmic application from Day 2026-11-09. |
| [Good Binary Strings](https://www.codechef.com/problems/GOODBINSTR) | `CodeChef` | `1573` | `goodBinaryStrings.js` | Key algorithmic application from Day 2026-11-09. |
| [Binary Conversion](https://www.codechef.com/problems/CONVERT) | `CodeChef` | `1557` | `binaryConversion.js` | Key algorithmic application from Day 2026-11-09. |
| [Adjacency Hatred](https://www.codechef.com/problems/ADJHATE) | `CodeChef` | `1510` | `adjacencyHatred.js` | Key algorithmic application from Day 2026-11-09. |
| [Array Removal](https://www.codechef.com/problems/ARRREM) | `CodeChef` | `1550` | `arrayRemoval.js` | Key algorithmic application from Day 2026-11-09. |
| [Remember the recipe](https://www.codechef.com/problems/TWSTR) | `CodeChef` | `1529` | `rememberTheRecipe.js` | Key algorithmic application from Day 2026-11-09. |
| [Greedy LIS Algorithm](https://www.codechef.com/problems/GREEDYLIS) | `CodeChef` | `1559` | `greedyLISAlgorithm.js` | Key algorithmic application from Day 2026-11-09. |
| [Complex Market Analysis](https://codeforces.com/problemset/problem/1609/C) | `Codeforces` | `1400` | `complexMarketAnalysis.js` | Key algorithmic application from Day 2026-11-10. |
| [Factory](https://codeforces.com/problemset/problem/485/A) | `Codeforces` | `1400` | `factory.js` | Key algorithmic application from Day 2026-11-10. |
| [NEKO's Maze Game](https://codeforces.com/problemset/problem/1292/A) | `Codeforces` | `1400` | `nEKOSMazeGame.js` | Key algorithmic application from Day 2026-11-10. |
| [Sea and Islands](https://codeforces.com/problemset/problem/544/B) | `Codeforces` | `1400` | `seaAndIslands.js` | Key algorithmic application from Day 2026-11-10. |
| [Two Tables](https://codeforces.com/problemset/problem/228/B) | `Codeforces` | `1400` | `twoTables.js` | Key algorithmic application from Day 2026-11-10. |
| [Greg and Array](https://codeforces.com/problemset/problem/295/A) | `Codeforces` | `1400` | `gregAndArray.js` | Key algorithmic application from Day 2026-11-10. |
| [Fillomino 2](https://codeforces.com/problemset/problem/1517/C) | `Codeforces` | `1400` | `fillomino2.js` | Key algorithmic application from Day 2026-11-10. |
| [Permutation Counting](https://codeforces.com/problemset/problem/1967/A) | `Codeforces` | `1400` | `permutationCounting.js` | Key algorithmic application from Day 2026-11-10. |
| [Ticks](https://codeforces.com/problemset/problem/1579/C) | `Codeforces` | `1500` | `ticks.js` | Key algorithmic application from Day 2026-11-10. |
| [Vlad and an Odd Ordering](https://codeforces.com/problemset/problem/1926/E) | `Codeforces` | `1500` | `vladAndAnOddOrdering.js` | Key algorithmic application from Day 2026-11-10. |
| [Count Servers that Communicate](https://leetcode.com/problems/count-servers-that-communicate/) | `LeetCode` | `Medium` | `countServersThatCommunicate.js` | Key algorithmic application from Day 2026-11-10. |
| [Vowels of All Substrings](https://leetcode.com/problems/vowels-of-all-substrings/) | `LeetCode` | `Medium` | `vowelsOfAllSubstrings.js` | Key algorithmic application from Day 2026-11-10. |
| [Iterator for Combination](https://leetcode.com/problems/iterator-for-combination/) | `LeetCode` | `Medium` | `iteratorForCombination.js` | Key algorithmic application from Day 2026-11-10. |
| [Reverse Nodes in Even Length Groups](https://leetcode.com/problems/reverse-nodes-in-even-length-groups/) | `LeetCode` | `Medium` | `reverseNodesInEvenLengthGroups.js` | Key algorithmic application from Day 2026-11-10. |
| [Remove Colored Pieces if Both Neighbors are the Same Color](https://leetcode.com/problems/remove-colored-pieces-if-both-neighbors-are-the-same-color/) | `LeetCode` | `Medium` | `removeColoredPiecesIfBothNeighborsAreTheSameColor.js` | Key algorithmic application from Day 2026-11-10. |
| [Sender With Largest Word Count](https://leetcode.com/problems/sender-with-largest-word-count/) | `LeetCode` | `Medium` | `senderWithLargestWordCount.js` | Key algorithmic application from Day 2026-11-10. |
| [Minimum Amount of Time to Collect Garbage](https://leetcode.com/problems/minimum-amount-of-time-to-collect-garbage/) | `LeetCode` | `Medium` | `minimumAmountOfTimeToCollectGarbage.js` | Key algorithmic application from Day 2026-11-10. |
| [Minimum Suffix Flips](https://leetcode.com/problems/minimum-suffix-flips/) | `LeetCode` | `Medium` | `minimumSuffixFlips.js` | Key algorithmic application from Day 2026-11-10. |
| [Making File Names Unique](https://leetcode.com/problems/making-file-names-unique/) | `LeetCode` | `Medium` | `makingFileNamesUnique.js` | Key algorithmic application from Day 2026-11-10. |
| [Sort the Jumbled Numbers](https://leetcode.com/problems/sort-the-jumbled-numbers/) | `LeetCode` | `Medium` | `sortTheJumbledNumbers.js` | Key algorithmic application from Day 2026-11-10. |
| [Domino and Tromino Tiling](https://leetcode.com/problems/domino-and-tromino-tiling/) | `LeetCode` | `Medium` | `dominoAndTrominoTiling.js` | Key algorithmic application from Day 2026-11-10. |
| [Number of Closed Islands](https://leetcode.com/problems/number-of-closed-islands/) | `LeetCode` | `Medium` | `numberOfClosedIslands.js` | Key algorithmic application from Day 2026-11-10. |
| [K Divisible Elements Subarrays](https://leetcode.com/problems/k-divisible-elements-subarrays/) | `LeetCode` | `Medium` | `kDivisibleElementsSubarrays.js` | Key algorithmic application from Day 2026-11-10. |
| [Count Number of Homogenous Substrings](https://leetcode.com/problems/count-number-of-homogenous-substrings/) | `LeetCode` | `Medium` | `countNumberOfHomogenousSubstrings.js` | Key algorithmic application from Day 2026-11-10. |
| [Minimum Swaps to Group All 1's Together II](https://leetcode.com/problems/minimum-swaps-to-group-all-1s-together-ii/) | `LeetCode` | `Medium` | `minimumSwapsToGroupAll1STogetherII.js` | Key algorithmic application from Day 2026-11-10. |
| [Removing Minimum Number of Magic Beans](https://leetcode.com/problems/removing-minimum-number-of-magic-beans/) | `LeetCode` | `Medium` | `removingMinimumNumberOfMagicBeans.js` | Key algorithmic application from Day 2026-11-10. |
| [Largest Combination With Bitwise AND Greater Than Zero](https://leetcode.com/problems/largest-combination-with-bitwise-and-greater-than-zero/) | `LeetCode` | `Medium` | `largestCombinationWithBitwiseANDGreaterThanZero.js` | Key algorithmic application from Day 2026-11-10. |
| [Sum of Beauty of All Substrings](https://leetcode.com/problems/sum-of-beauty-of-all-substrings/) | `LeetCode` | `Medium` | `sumOfBeautyOfAllSubstrings.js` | Key algorithmic application from Day 2026-11-10. |
| [Smallest Subarrays With Maximum Bitwise OR](https://leetcode.com/problems/smallest-subarrays-with-maximum-bitwise-or/) | `LeetCode` | `Medium` | `smallestSubarraysWithMaximumBitwiseOR.js` | Key algorithmic application from Day 2026-11-10. |
| [K Radius Subarray Averages](https://leetcode.com/problems/k-radius-subarray-averages/) | `LeetCode` | `Medium` | `kRadiusSubarrayAverages.js` | Key algorithmic application from Day 2026-11-10. |
| [Can Convert String in K Moves](https://leetcode.com/problems/can-convert-string-in-k-moves/) | `LeetCode` | `Medium` | `canConvertStringInKMoves.js` | Key algorithmic application from Day 2026-11-10. |
| [Path With Minimum Effort](https://leetcode.com/problems/path-with-minimum-effort/) | `LeetCode` | `Medium` | `pathWithMinimumEffort.js` | Key algorithmic application from Day 2026-11-10. |
| [Path with Maximum Probability](https://leetcode.com/problems/path-with-maximum-probability/) | `LeetCode` | `Medium` | `pathWithMaximumProbability.js` | Key algorithmic application from Day 2026-11-10. |
| [Keys and Rooms](https://leetcode.com/problems/keys-and-rooms/) | `LeetCode` | `Medium` | `keysAndRooms.js` | Key algorithmic application from Day 2026-11-10. |
| [Partition Array Such That Maximum Difference Is K](https://leetcode.com/problems/partition-array-such-that-maximum-difference-is-k/) | `LeetCode` | `Medium` | `partitionArraySuchThatMaximumDifferenceIsK.js` | Key algorithmic application from Day 2026-11-10. |
| [Minimum Operations to Reduce X to Zero](https://leetcode.com/problems/minimum-operations-to-reduce-x-to-zero/) | `LeetCode` | `Medium` | `minimumOperationsToReduceXToZero.js` | Key algorithmic application from Day 2026-11-10. |
| [Number of Enclaves](https://leetcode.com/problems/number-of-enclaves/) | `LeetCode` | `Medium` | `numberOfEnclaves.js` | Key algorithmic application from Day 2026-11-10. |
| [Minimum Non-Zero Product of the Array Elements](https://leetcode.com/problems/minimum-non-zero-product-of-the-array-elements/) | `LeetCode` | `Medium` | `minimumNonZeroProductOfTheArrayElements.js` | Key algorithmic application from Day 2026-11-10. |
| [Bag of Tokens](https://leetcode.com/problems/bag-of-tokens/) | `LeetCode` | `Medium` | `bagOfTokens.js` | Key algorithmic application from Day 2026-11-10. |
| [Pyramid Transition Matrix](https://leetcode.com/problems/pyramid-transition-matrix/) | `LeetCode` | `Medium` | `pyramidTransitionMatrix.js` | Key algorithmic application from Day 2026-11-10. |
| [Count Sub Islands](https://leetcode.com/problems/count-sub-islands/) | `LeetCode` | `Medium` | `countSubIslands.js` | Key algorithmic application from Day 2026-11-10. |
| [Number of Sub-arrays of Size K and Average Greater than or Equal to Threshold](https://leetcode.com/problems/number-of-sub-arrays-of-size-k-and-average-greater-than-or-equal-to-threshold/) | `LeetCode` | `Medium` | `numberOfSubArraysOfSizeKAndAverageGreaterThanOrEqualToThreshold.js` | Key algorithmic application from Day 2026-11-10. |
| [Find All Good Indices](https://leetcode.com/problems/find-all-good-indices/) | `LeetCode` | `Medium` | `findAllGoodIndices.js` | Key algorithmic application from Day 2026-11-10. |
| [MEX Spectrum](https://www.codechef.com/problems/P5235) | `CodeChef` | `1426` | `mEXSpectrum.js` | Key algorithmic application from Day 2026-11-10. |
| [Chef and squares](https://www.codechef.com/problems/CHSQR) | `CodeChef` | `1576` | `chefAndSquares.js` | Key algorithmic application from Day 2026-11-10. |
| [Tennis Tournament](https://www.codechef.com/problems/EXUNB) | `CodeChef` | `1503` | `tennisTournament.js` | Key algorithmic application from Day 2026-11-10. |
| [Maximize Hamming Distance](https://www.codechef.com/problems/MAXHAMDIST) | `CodeChef` | `1545` | `maximizeHammingDistance.js` | Key algorithmic application from Day 2026-11-10. |
| [Unstable Subarray](https://www.codechef.com/problems/COUNTSUB) | `CodeChef` | `1545` | `unstableSubarray.js` | Key algorithmic application from Day 2026-11-10. |
| [Intersecting Intervals (Easy)](https://www.codechef.com/problems/INTINT) | `CodeChef` | `1508` | `intersectingIntervalsEasy.js` | Key algorithmic application from Day 2026-11-10. |
| [Easy Fibonacci](https://www.codechef.com/problems/FIBEASY) | `CodeChef` | `1567` | `easyFibonacci.js` | Key algorithmic application from Day 2026-11-10. |
| [Dibs on Fibs](https://www.codechef.com/problems/DBFB) | `CodeChef` | `1579` | `dibsOnFibs.js` | Key algorithmic application from Day 2026-11-10. |
| [Flower Reversal](https://www.codechef.com/problems/FLREV) | `CodeChef` | `1537` | `flowerReversal.js` | Key algorithmic application from Day 2026-11-10. |
| [Random Nim](https://www.codechef.com/problems/RANDOM_NIM) | `CodeChef` | `1523` | `randomNim.js` | Key algorithmic application from Day 2026-11-10. |
| [Right Triangle](https://www.codechef.com/problems/RIGHTTRI) | `CodeChef` | `1572` | `rightTriangle.js` | Key algorithmic application from Day 2026-11-10. |
| [Distinct Sequence](https://www.codechef.com/problems/DISTINCTSEQ) | `CodeChef` | `1587` | `distinctSequence.js` | Key algorithmic application from Day 2026-11-10. |
| [Expected move](https://www.codechef.com/problems/EXMV) | `CodeChef` | `1541` | `expectedMove.js` | Key algorithmic application from Day 2026-11-10. |
| [XxOoRr](https://www.codechef.com/problems/XXOORR) | `CodeChef` | `1551` | `xxOoRr.js` | Key algorithmic application from Day 2026-11-10. |
| [Sum Not Equal](https://www.codechef.com/problems/NOTSUM) | `CodeChef` | `1589` | `sumNotEqual.js` | Key algorithmic application from Day 2026-11-10. |
| [K-th Maximum](https://www.codechef.com/problems/KMAX2) | `CodeChef` | `1519` | `kThMaximum.js` | Key algorithmic application from Day 2026-11-10. |
| [Chef and Sign Sequences](https://www.codechef.com/problems/CHEFSIGN) | `CodeChef` | `1563` | `chefAndSignSequences.js` | Key algorithmic application from Day 2026-11-10. |
| [Randomly Testing Circuits](https://www.codechef.com/problems/CIRCUITS) | `CodeChef` | `1539` | `randomlyTestingCircuits.js` | Key algorithmic application from Day 2026-11-10. |
| [Superpowers of 2](https://www.codechef.com/problems/SPOTWO) | `CodeChef` | `1593` | `superpowersOf2.js` | Key algorithmic application from Day 2026-11-10. |
| [Team of Two](https://www.codechef.com/problems/TEAMOF2) | `CodeChef` | `1512` | `teamOfTwo.js` | Key algorithmic application from Day 2026-11-10. |
| [Road Signs](https://www.codechef.com/problems/RSIGNS) | `CodeChef` | `1592` | `roadSigns.js` | Key algorithmic application from Day 2026-11-10. |
| [One-XOR Deletions](https://www.codechef.com/problems/DELXORONE) | `CodeChef` | `1516` | `oneXORDeletions.js` | Key algorithmic application from Day 2026-11-10. |
| [Make Length 1](https://www.codechef.com/problems/MAKELENGTH1) | `CodeChef` | `1530` | `makeLength1.js` | Key algorithmic application from Day 2026-11-10. |
| [Let us play with rank list](https://www.codechef.com/problems/RANKLIST) | `CodeChef` | `1543` | `letUsPlayWithRankList.js` | Key algorithmic application from Day 2026-11-10. |
| [Mean Maximization](https://www.codechef.com/problems/MEANMAX) | `CodeChef` | `1520` | `meanMaximization.js` | Key algorithmic application from Day 2026-11-10. |
| [Na2a and lucky stone](https://www.codechef.com/problems/LCKYST) | `CodeChef` | `1543` | `na2aAndLuckyStone.js` | Key algorithmic application from Day 2026-11-10. |
| [Merging (Easy)](https://www.codechef.com/problems/MERGEEZ) | `CodeChef` | `1593` | `mergingEasy.js` | Key algorithmic application from Day 2026-11-10. |
| [Infinite Grid Game](https://www.codechef.com/problems/IGAME) | `CodeChef` | `1512` | `infiniteGridGame.js` | Key algorithmic application from Day 2026-11-10. |
| [The Attack of Knight](https://www.codechef.com/problems/KNIGHTATTACK) | `CodeChef` | `1577` | `theAttackOfKnight.js` | Key algorithmic application from Day 2026-11-10. |
| [Free Shuttle Service](https://www.codechef.com/problems/SHUTTLE) | `CodeChef` | `1585` | `freeShuttleService.js` | Key algorithmic application from Day 2026-11-10. |
| [Periodic Palindrome Construction](https://www.codechef.com/problems/PERPALIN) | `CodeChef` | `1567` | `periodicPalindromeConstruction.js` | Key algorithmic application from Day 2026-11-10. |
| [Chef And Magical Path](https://www.codechef.com/problems/CHEFPATH) | `CodeChef` | `1503` | `chefAndMagicalPath.js` | Key algorithmic application from Day 2026-11-10. |
| [Given Length and Sum of Digits...](https://codeforces.com/problemset/problem/489/C) | `Codeforces` | `1400` | `givenLengthAndSumOfDigits.js` | Key algorithmic application from Day 2026-11-11. |
| [Dreamoon Likes Permutations](https://codeforces.com/problemset/problem/1330/B) | `Codeforces` | `1400` | `dreamoonLikesPermutations.js` | Key algorithmic application from Day 2026-11-11. |
| [Gabriel and Caterpillar](https://codeforces.com/problemset/problem/652/A) | `Codeforces` | `1400` | `gabrielAndCaterpillar.js` | Key algorithmic application from Day 2026-11-11. |
| [Valera and Fruits](https://codeforces.com/problemset/problem/441/B) | `Codeforces` | `1400` | `valeraAndFruits.js` | Key algorithmic application from Day 2026-11-11. |
| [Berstagram](https://codeforces.com/problemset/problem/1250/A) | `Codeforces` | `1400` | `berstagram.js` | Key algorithmic application from Day 2026-11-11. |
| [Splitting money](https://codeforces.com/problemset/problem/1046/F) | `Codeforces` | `1400` | `splittingMoney.js` | Key algorithmic application from Day 2026-11-11. |
| [a-Good String](https://codeforces.com/problemset/problem/1385/D) | `Codeforces` | `1500` | `aGoodString.js` | Key algorithmic application from Day 2026-11-11. |
| [Find Elements in a Contaminated Binary Tree](https://leetcode.com/problems/find-elements-in-a-contaminated-binary-tree/) | `LeetCode` | `Medium` | `findElementsInAContaminatedBinaryTree.js` | Key algorithmic application from Day 2026-11-11. |
| [Find the Kth Largest Integer in the Array](https://leetcode.com/problems/find-the-kth-largest-integer-in-the-array/) | `LeetCode` | `Medium` | `findTheKthLargestIntegerInTheArray.js` | Key algorithmic application from Day 2026-11-11. |
| [Minimize XOR](https://leetcode.com/problems/minimize-xor/) | `LeetCode` | `Medium` | `minimizeXOR.js` | Key algorithmic application from Day 2026-11-11. |
| [Bitwise ORs of Subarrays](https://leetcode.com/problems/bitwise-ors-of-subarrays/) | `LeetCode` | `Medium` | `bitwiseORsOfSubarrays.js` | Key algorithmic application from Day 2026-11-11. |
| [People Whose List of Favorite Companies Is Not a Subset of Another List](https://leetcode.com/problems/people-whose-list-of-favorite-companies-is-not-a-subset-of-another-list/) | `LeetCode` | `Medium` | `peopleWhoseListOfFavoriteCompaniesIsNotASubsetOfAnotherList.js` | Key algorithmic application from Day 2026-11-11. |
| [Image Overlap](https://leetcode.com/problems/image-overlap/) | `LeetCode` | `Medium` | `imageOverlap.js` | Key algorithmic application from Day 2026-11-11. |
| [Incremental Memory Leak](https://leetcode.com/problems/incremental-memory-leak/) | `LeetCode` | `Medium` | `incrementalMemoryLeak.js` | Key algorithmic application from Day 2026-11-11. |
| [Minimum Swaps to Arrange a Binary Grid](https://leetcode.com/problems/minimum-swaps-to-arrange-a-binary-grid/) | `LeetCode` | `Medium` | `minimumSwapsToArrangeABinaryGrid.js` | Key algorithmic application from Day 2026-11-11. |
| [Form Array by Concatenating Subarrays of Another Array](https://leetcode.com/problems/form-array-by-concatenating-subarrays-of-another-array/) | `LeetCode` | `Medium` | `formArrayByConcatenatingSubarraysOfAnotherArray.js` | Key algorithmic application from Day 2026-11-11. |
| [Minimum Limit of Balls in a Bag](https://leetcode.com/problems/minimum-limit-of-balls-in-a-bag/) | `LeetCode` | `Medium` | `minimumLimitOfBallsInABag.js` | Key algorithmic application from Day 2026-11-11. |
| [Optimal Partition of String](https://leetcode.com/problems/optimal-partition-of-string/) | `LeetCode` | `Medium` | `optimalPartitionOfString.js` | Key algorithmic application from Day 2026-11-11. |
| [Move Pieces to Obtain a String](https://leetcode.com/problems/move-pieces-to-obtain-a-string/) | `LeetCode` | `Medium` | `movePiecesToObtainAString.js` | Key algorithmic application from Day 2026-11-11. |
| [Minimum Operations to Make a Uni-Value Grid](https://leetcode.com/problems/minimum-operations-to-make-a-uni-value-grid/) | `LeetCode` | `Medium` | `minimumOperationsToMakeAUniValueGrid.js` | Key algorithmic application from Day 2026-11-11. |
| [Count Nodes With the Highest Score](https://leetcode.com/problems/count-nodes-with-the-highest-score/) | `LeetCode` | `Medium` | `countNodesWithTheHighestScore.js` | Key algorithmic application from Day 2026-11-11. |
| [Minimum Consecutive Cards to Pick Up](https://leetcode.com/problems/minimum-consecutive-cards-to-pick-up/) | `LeetCode` | `Medium` | `minimumConsecutiveCardsToPickUp.js` | Key algorithmic application from Day 2026-11-11. |
| [Number of Ways to Reach a Position After Exactly k Steps](https://leetcode.com/problems/number-of-ways-to-reach-a-position-after-exactly-k-steps/) | `LeetCode` | `Medium` | `numberOfWaysToReachAPositionAfterExactlyKSteps.js` | Key algorithmic application from Day 2026-11-11. |
| [Design Front Middle Back Queue](https://leetcode.com/problems/design-front-middle-back-queue/) | `LeetCode` | `Medium` | `designFrontMiddleBackQueue.js` | Key algorithmic application from Day 2026-11-11. |
| [Closest Dessert Cost](https://leetcode.com/problems/closest-dessert-cost/) | `LeetCode` | `Medium` | `closestDessertCost.js` | Key algorithmic application from Day 2026-11-11. |
| [Largest Time for Given Digits](https://leetcode.com/problems/largest-time-for-given-digits/) | `LeetCode` | `Medium` | `largestTimeForGivenDigits.js` | Key algorithmic application from Day 2026-11-11. |
| [Range Frequency Queries](https://leetcode.com/problems/range-frequency-queries/) | `LeetCode` | `Medium` | `rangeFrequencyQueries.js` | Key algorithmic application from Day 2026-11-11. |
| [Minimum Speed to Arrive on Time](https://leetcode.com/problems/minimum-speed-to-arrive-on-time/) | `LeetCode` | `Medium` | `minimumSpeedToArriveOnTime.js` | Key algorithmic application from Day 2026-11-11. |
| [Subdomain Visit Count](https://leetcode.com/problems/subdomain-visit-count/) | `LeetCode` | `Medium` | `subdomainVisitCount.js` | Key algorithmic application from Day 2026-11-11. |
| [Minimum Path Cost in a Grid](https://leetcode.com/problems/minimum-path-cost-in-a-grid/) | `LeetCode` | `Medium` | `minimumPathCostInAGrid.js` | Key algorithmic application from Day 2026-11-11. |
| [Cyclically Rotating a Grid](https://leetcode.com/problems/cyclically-rotating-a-grid/) | `LeetCode` | `Medium` | `cyclicallyRotatingAGrid.js` | Key algorithmic application from Day 2026-11-11. |
| [Finding Pairs With a Certain Sum](https://leetcode.com/problems/finding-pairs-with-a-certain-sum/) | `LeetCode` | `Medium` | `findingPairsWithACertainSum.js` | Key algorithmic application from Day 2026-11-11. |
| [Count Number of Bad Pairs](https://leetcode.com/problems/count-number-of-bad-pairs/) | `LeetCode` | `Medium` | `countNumberOfBadPairs.js` | Key algorithmic application from Day 2026-11-11. |
| [Longest Arithmetic Subsequence of Given Difference](https://leetcode.com/problems/longest-arithmetic-subsequence-of-given-difference/) | `LeetCode` | `Medium` | `longestArithmeticSubsequenceOfGivenDifference.js` | Key algorithmic application from Day 2026-11-11. |
| [Ciel Numbers II](https://www.codechef.com/problems/CIELNUM2) | `CodeChef` | `1593` | `cielNumbersII.js` | Key algorithmic application from Day 2026-11-11. |
| [Set Size](https://www.codechef.com/problems/SETSZ) | `CodeChef` | `1583` | `setSize.js` | Key algorithmic application from Day 2026-11-11. |
| [K-Closeness](https://www.codechef.com/problems/KCLOSE) | `CodeChef` | `1558` | `kCloseness.js` | Key algorithmic application from Day 2026-11-11. |
| [Serialize and deserialize Binary Tree](https://www.codechef.com/problems/SERIALANDDES) | `CodeChef` | `1450` | `serializeAndDeserializeBinaryTree.js` | Key algorithmic application from Day 2026-11-11. |
| [Recipe Reconstruction](https://www.codechef.com/problems/RRECIPE) | `CodeChef` | `1521` | `recipeReconstruction.js` | Key algorithmic application from Day 2026-11-11. |
| [Adjacency Love](https://www.codechef.com/problems/ADJLOVE) | `CodeChef` | `1592` | `adjacencyLove.js` | Key algorithmic application from Day 2026-11-11. |
| [Space Arrays](https://www.codechef.com/problems/SPACEARR) | `CodeChef` | `1511` | `spaceArrays.js` | Key algorithmic application from Day 2026-11-11. |
| [Kisses & Hugs](https://www.codechef.com/problems/CKISSHUG) | `CodeChef` | `1597` | `kissesHugs.js` | Key algorithmic application from Day 2026-11-11. |
| [Yet Another Constructive Problem](https://www.codechef.com/problems/ORANDCON) | `CodeChef` | `1580` | `yetAnotherConstructiveProblem.js` | Key algorithmic application from Day 2026-11-11. |
| [Binary Love](https://www.codechef.com/problems/P5209) | `CodeChef` | `1536` | `binaryLove.js` | Key algorithmic application from Day 2026-11-11. |
| [Stupid Machine](https://www.codechef.com/problems/STUPMACH) | `CodeChef` | `1591` | `stupidMachine.js` | Key algorithmic application from Day 2026-11-11. |
| [Restore Sequence](https://www.codechef.com/problems/RESTORE) | `CodeChef` | `1513` | `restoreSequence.js` | Key algorithmic application from Day 2026-11-11. |
| [Cycle and Add](https://www.codechef.com/problems/CYCADEQ) | `CodeChef` | `1597` | `cycleAndAdd.js` | Key algorithmic application from Day 2026-11-11. |
| [The Wave](https://www.codechef.com/problems/WAV2) | `CodeChef` | `1518` | `theWave.js` | Key algorithmic application from Day 2026-11-11. |
| [Divisible by A_i](https://www.codechef.com/problems/DIVISIBLEBY) | `CodeChef` | `1569` | `divisibleByAI.js` | Key algorithmic application from Day 2026-11-11. |
| [Security Lines](https://www.codechef.com/problems/SECLN) | `CodeChef` | `1416` | `securityLines.js` | Key algorithmic application from Day 2026-11-11. |
| [Palindrome Pain](https://www.codechef.com/problems/PALINPAIN) | `CodeChef` | `1506` | `palindromePain.js` | Key algorithmic application from Day 2026-11-11. |
| [Lottery Tickets](https://www.codechef.com/problems/LOTTERYTICK) | `CodeChef` | `1520` | `lotteryTickets.js` | Key algorithmic application from Day 2026-11-11. |
| [Stable Array](https://www.codechef.com/problems/STABARR) | `CodeChef` | `1597` | `stableArray.js` | Key algorithmic application from Day 2026-11-11. |
| [Sereja and Votes](https://www.codechef.com/problems/SEAVOTE) | `CodeChef` | `1586` | `serejaAndVotes.js` | Key algorithmic application from Day 2026-11-11. |
| [Compress the List](https://www.codechef.com/problems/CMPRSS) | `CodeChef` | `1519` | `compressTheList.js` | Key algorithmic application from Day 2026-11-11. |
| [Cyclic Shift Minimization](https://www.codechef.com/problems/CYCLICMIN) | `CodeChef` | `1571` | `cyclicShiftMinimization.js` | Key algorithmic application from Day 2026-11-11. |
| [Chef and Magical Jars](https://www.codechef.com/problems/MAGICJAR) | `CodeChef` | `1502` | `chefAndMagicalJars.js` | Key algorithmic application from Day 2026-11-11. |
| [Subarray with k distinct number](https://www.codechef.com/problems/KSUBARRAYS) | `CodeChef` | `1550` | `subarrayWithKDistinctNumber.js` | Key algorithmic application from Day 2026-11-11. |
| [Bus full of passengers](https://www.codechef.com/problems/BUS) | `CodeChef` | `1553` | `busFullOfPassengers.js` | Key algorithmic application from Day 2026-11-11. |
| [Anti Palindrome](https://www.codechef.com/problems/ANTIPALINDR) | `CodeChef` | `1488` | `antiPalindrome.js` | Key algorithmic application from Day 2026-11-11. |
| [Yet Another Palindrome Problem](https://www.codechef.com/problems/ARRPAL) | `CodeChef` | `1594` | `yetAnotherPalindromeProblem.js` | Key algorithmic application from Day 2026-11-11. |
| [Doof on Cartesian](https://www.codechef.com/problems/CLPNT) | `CodeChef` | `1549` | `doofOnCartesian.js` | Key algorithmic application from Day 2026-11-11. |
| [Strong Elements](https://www.codechef.com/problems/STRNG) | `CodeChef` | `1507` | `strongElements.js` | Key algorithmic application from Day 2026-11-11. |
| [Chef and Inequality](https://www.codechef.com/problems/LTM40AB) | `CodeChef` | `1550` | `chefAndInequality.js` | Key algorithmic application from Day 2026-11-11. |
| [Chef and Replication](https://www.codechef.com/problems/CREP) | `CodeChef` | `1509` | `chefAndReplication.js` | Key algorithmic application from Day 2026-11-11. |
| [MEX Game (Easy)](https://www.codechef.com/problems/MEXGAME1) | `CodeChef` | `1549` | `mEXGameEasy.js` | Key algorithmic application from Day 2026-11-11. |
| [Skier](https://codeforces.com/problemset/problem/1351/C) | `Codeforces` | `1400` | `skier.js` | Key algorithmic application from Day 2026-11-12. |
| [Mishap in Club](https://codeforces.com/problemset/problem/245/E) | `Codeforces` | `1400` | `mishapInClub.js` | Key algorithmic application from Day 2026-11-12. |
| [File List](https://codeforces.com/problemset/problem/174/B) | `Codeforces` | `1400` | `fileList.js` | Key algorithmic application from Day 2026-11-12. |
| [Sonya and Robots](https://codeforces.com/problemset/problem/1004/C) | `Codeforces` | `1400` | `sonyaAndRobots.js` | Key algorithmic application from Day 2026-11-12. |
| [Draw!](https://codeforces.com/problemset/problem/1131/B) | `Codeforces` | `1400` | `draw.js` | Key algorithmic application from Day 2026-11-12. |
| [Hyperset](https://codeforces.com/problemset/problem/1287/B) | `Codeforces` | `1500` | `hyperset.js` | Key algorithmic application from Day 2026-11-12. |
| [Air Conditioners](https://codeforces.com/problemset/problem/1547/E) | `Codeforces` | `1500` | `airConditioners.js` | Key algorithmic application from Day 2026-11-12. |
| [Maximum Profit of Operating a Centennial Wheel](https://leetcode.com/problems/maximum-profit-of-operating-a-centennial-wheel/) | `LeetCode` | `Medium` | `maximumProfitOfOperatingACentennialWheel.js` | Key algorithmic application from Day 2026-11-12. |
| [Ambiguous Coordinates](https://leetcode.com/problems/ambiguous-coordinates/) | `LeetCode` | `Medium` | `ambiguousCoordinates.js` | Key algorithmic application from Day 2026-11-12. |
| [Binary String With Substrings Representing 1 To N](https://leetcode.com/problems/binary-string-with-substrings-representing-1-to-n/) | `LeetCode` | `Medium` | `binaryStringWithSubstringsRepresenting1ToN.js` | Key algorithmic application from Day 2026-11-12. |
| [Check if Word Can Be Placed In Crossword](https://leetcode.com/problems/check-if-word-can-be-placed-in-crossword/) | `LeetCode` | `Medium` | `checkIfWordCanBePlacedInCrossword.js` | Key algorithmic application from Day 2026-11-12. |
| [Count Sorted Vowel Strings](https://leetcode.com/problems/count-sorted-vowel-strings/) | `LeetCode` | `Medium` | `countSortedVowelStrings.js` | Key algorithmic application from Day 2026-11-12. |
| [Merge Nodes in Between Zeros](https://leetcode.com/problems/merge-nodes-in-between-zeros/) | `LeetCode` | `Medium` | `mergeNodesInBetweenZeros.js` | Key algorithmic application from Day 2026-11-12. |
| [Minimize the Maximum Difference of Pairs](https://leetcode.com/problems/minimize-the-maximum-difference-of-pairs/) | `LeetCode` | `Medium` | `minimizeTheMaximumDifferenceOfPairs.js` | Key algorithmic application from Day 2026-11-12. |
| [The Latest Time to Catch a Bus](https://leetcode.com/problems/the-latest-time-to-catch-a-bus/) | `LeetCode` | `Medium` | `theLatestTimeToCatchABus.js` | Key algorithmic application from Day 2026-11-12. |
| [Find the Maximum Number of Marked Indices](https://leetcode.com/problems/find-the-maximum-number-of-marked-indices/) | `LeetCode` | `Medium` | `findTheMaximumNumberOfMarkedIndices.js` | Key algorithmic application from Day 2026-11-12. |
| [Apply Bitwise Operations to Make Strings Equal](https://leetcode.com/problems/apply-bitwise-operations-to-make-strings-equal/) | `LeetCode` | `Medium` | `applyBitwiseOperationsToMakeStringsEqual.js` | Key algorithmic application from Day 2026-11-12. |
| [Interval List Intersections](https://leetcode.com/problems/interval-list-intersections/) | `LeetCode` | `Medium` | `intervalListIntersections.js` | Key algorithmic application from Day 2026-11-12. |
| [Maximum Sum of an Hourglass](https://leetcode.com/problems/maximum-sum-of-an-hourglass/) | `LeetCode` | `Medium` | `maximumSumOfAnHourglass.js` | Key algorithmic application from Day 2026-11-12. |
| [Reorder Routes to Make All Paths Lead to the City Zero](https://leetcode.com/problems/reorder-routes-to-make-all-paths-lead-to-the-city-zero/) | `LeetCode` | `Medium` | `reorderRoutesToMakeAllPathsLeadToTheCityZero.js` | Key algorithmic application from Day 2026-11-12. |
| [Car Pooling](https://leetcode.com/problems/car-pooling/) | `LeetCode` | `Medium` | `carPooling.js` | Key algorithmic application from Day 2026-11-12. |
| [Maximize Number of Subsequences in a String](https://leetcode.com/problems/maximize-number-of-subsequences-in-a-string/) | `LeetCode` | `Medium` | `maximizeNumberOfSubsequencesInAString.js` | Key algorithmic application from Day 2026-11-12. |
| [Find Latest Group of Size M](https://leetcode.com/problems/find-latest-group-of-size-m/) | `LeetCode` | `Medium` | `findLatestGroupOfSizeM.js` | Key algorithmic application from Day 2026-11-12. |
| [Minimum Score of a Path Between Two Cities](https://leetcode.com/problems/minimum-score-of-a-path-between-two-cities/) | `LeetCode` | `Medium` | `minimumScoreOfAPathBetweenTwoCities.js` | Key algorithmic application from Day 2026-11-12. |
| [Strictly Palindromic Number](https://leetcode.com/problems/strictly-palindromic-number/) | `LeetCode` | `Medium` | `strictlyPalindromicNumber.js` | Key algorithmic application from Day 2026-11-12. |
| [Destroy Sequential Targets](https://leetcode.com/problems/destroy-sequential-targets/) | `LeetCode` | `Medium` | `destroySequentialTargets.js` | Key algorithmic application from Day 2026-11-12. |
| [Minimum Penalty for a Shop](https://leetcode.com/problems/minimum-penalty-for-a-shop/) | `LeetCode` | `Medium` | `minimumPenaltyForAShop.js` | Key algorithmic application from Day 2026-11-12. |
| [Minimum Sum of Squared Difference](https://leetcode.com/problems/minimum-sum-of-squared-difference/) | `LeetCode` | `Medium` | `minimumSumOfSquaredDifference.js` | Key algorithmic application from Day 2026-11-12. |
| [Find The Original Array of Prefix Xor](https://leetcode.com/problems/find-the-original-array-of-prefix-xor/) | `LeetCode` | `Medium` | `findTheOriginalArrayOfPrefixXor.js` | Key algorithmic application from Day 2026-11-12. |
| [Cinema Seat Allocation](https://leetcode.com/problems/cinema-seat-allocation/) | `LeetCode` | `Medium` | `cinemaSeatAllocation.js` | Key algorithmic application from Day 2026-11-12. |
| [Prime Subtraction Operation](https://leetcode.com/problems/prime-subtraction-operation/) | `LeetCode` | `Medium` | `primeSubtractionOperation.js` | Key algorithmic application from Day 2026-11-12. |
| [Maximum Total Importance of Roads](https://leetcode.com/problems/maximum-total-importance-of-roads/) | `LeetCode` | `Medium` | `maximumTotalImportanceOfRoads.js` | Key algorithmic application from Day 2026-11-12. |
| [Queens That Can Attack the King](https://leetcode.com/problems/queens-that-can-attack-the-king/) | `LeetCode` | `Medium` | `queensThatCanAttackTheKing.js` | Key algorithmic application from Day 2026-11-12. |
| [The Number of Beautiful Subsets](https://leetcode.com/problems/the-number-of-beautiful-subsets/) | `LeetCode` | `Medium` | `theNumberOfBeautifulSubsets.js` | Key algorithmic application from Day 2026-11-12. |
| [Longest Nice Subarray](https://leetcode.com/problems/longest-nice-subarray/) | `LeetCode` | `Medium` | `longestNiceSubarray.js` | Key algorithmic application from Day 2026-11-12. |
| [Take K of Each Character From Left and Right](https://leetcode.com/problems/take-k-of-each-character-from-left-and-right/) | `LeetCode` | `Medium` | `takeKOfEachCharacterFromLeftAndRight.js` | Key algorithmic application from Day 2026-11-12. |
| [Maximize Greatness of an Array](https://leetcode.com/problems/maximize-greatness-of-an-array/) | `LeetCode` | `Medium` | `maximizeGreatnessOfAnArray.js` | Key algorithmic application from Day 2026-11-12. |
| [Maximal Score After Applying K Operations](https://leetcode.com/problems/maximal-score-after-applying-k-operations/) | `LeetCode` | `Medium` | `maximalScoreAfterApplyingKOperations.js` | Key algorithmic application from Day 2026-11-12. |
| [Smallest KMP](https://www.codechef.com/problems/SKMP) | `CodeChef` | `1538` | `smallestKMP.js` | Key algorithmic application from Day 2026-11-12. |
| [Smart Strategy](https://www.codechef.com/problems/SMRSTR) | `CodeChef` | `1583` | `smartStrategy.js` | Key algorithmic application from Day 2026-11-12. |
| [Make the Sum Even](https://www.codechef.com/problems/MKSMEVN) | `CodeChef` | `1560` | `makeTheSumEven.js` | Key algorithmic application from Day 2026-11-12. |
| [Catch the Thief](https://www.codechef.com/problems/CATHIEF) | `CodeChef` | `1550` | `catchTheThief.js` | Key algorithmic application from Day 2026-11-12. |
| [Random NIM](https://www.codechef.com/problems/RNIM) | `CodeChef` | `1475` | `randomNIM.js` | Key algorithmic application from Day 2026-11-12. |
| [Boring String](https://www.codechef.com/problems/BORSTR) | `CodeChef` | `1566` | `boringString.js` | Key algorithmic application from Day 2026-11-12. |
| [Mex and Max](https://www.codechef.com/problems/MEXMAX7) | `CodeChef` | `1583` | `mexAndMax.js` | Key algorithmic application from Day 2026-11-12. |
| [3 Paths ](https://www.codechef.com/problems/PATH3) | `CodeChef` | `1527` | `p3Paths.js` | Key algorithmic application from Day 2026-11-12. |
| [Non-Overlapping Prefix-Suffix](https://www.codechef.com/problems/NONOVER) | `CodeChef` | `1450` | `nonOverlappingPrefixSuffix.js` | Key algorithmic application from Day 2026-11-12. |
| [Bit Play](https://www.codechef.com/problems/BITPLAY) | `CodeChef` | `1537` | `bitPlay.js` | Key algorithmic application from Day 2026-11-12. |
| [Longest AND Subarray](https://www.codechef.com/problems/ANDSUBAR) | `CodeChef` | `1502` | `longestANDSubarray.js` | Key algorithmic application from Day 2026-11-12. |
| [Positive or Negative Subarrays](https://www.codechef.com/problems/POSITNEG) | `CodeChef` | `1526` | `positiveOrNegativeSubarrays.js` | Key algorithmic application from Day 2026-11-12. |
| [Chef and Ridges](https://www.codechef.com/problems/PRDRG) | `CodeChef` | `1505` | `chefAndRidges.js` | Key algorithmic application from Day 2026-11-12. |
| [Concat Palindrome](https://www.codechef.com/problems/CONCATPAL) | `CodeChef` | `1520` | `concatPalindrome.js` | Key algorithmic application from Day 2026-11-12. |
| [Sereja and Array and Subtracting](https://www.codechef.com/problems/SEAARASU) | `CodeChef` | `1559` | `serejaAndArrayAndSubtracting.js` | Key algorithmic application from Day 2026-11-12. |
| [Palindrome by Splitting](https://www.codechef.com/problems/SPLITPAL) | `CodeChef` | `1540` | `palindromeBySplitting.js` | Key algorithmic application from Day 2026-11-12. |
| [Chef and Dynamo](https://www.codechef.com/problems/DYNAMO) | `CodeChef` | `1541` | `chefAndDynamo.js` | Key algorithmic application from Day 2026-11-12. |
| [Chef and calculation](https://www.codechef.com/problems/RESCALC) | `CodeChef` | `1571` | `chefAndCalculation.js` | Key algorithmic application from Day 2026-11-12. |
| [Hello Hello](https://www.codechef.com/problems/HELLO) | `CodeChef` | `1517` | `helloHello.js` | Key algorithmic application from Day 2026-11-12. |
| [Equate S and T](https://www.codechef.com/problems/EQUATEST) | `CodeChef` | `1587` | `equateSAndT.js` | Key algorithmic application from Day 2026-11-12. |
| [Compilers and Parsers](https://www.codechef.com/problems/COMPILER) | `CodeChef` | `1588` | `compilersAndParsers.js` | Key algorithmic application from Day 2026-11-12. |
| [Phantasialand](https://www.codechef.com/problems/P1Z2S) | `CodeChef` | `1556` | `phantasialand.js` | Key algorithmic application from Day 2026-11-12. |
| [Missing Numbers](https://www.codechef.com/problems/MISS_NUM) | `CodeChef` | `1594` | `missingNumbers.js` | Key algorithmic application from Day 2026-11-12. |
| [When to take medicine](https://www.codechef.com/problems/MEDIC) | `CodeChef` | `1522` | `whenToTakeMedicine.js` | Key algorithmic application from Day 2026-11-12. |
| [Admins and Shopping](https://www.codechef.com/problems/ADMINSHOP) | `CodeChef` | `1529` | `adminsAndShopping.js` | Key algorithmic application from Day 2026-11-12. |
| [The two numbers](https://www.codechef.com/problems/TWONUMBERS) | `CodeChef` | `1546` | `theTwoNumbers.js` | Key algorithmic application from Day 2026-11-12. |
| [OR What](https://www.codechef.com/problems/PORX) | `CodeChef` | `1546` | `oRWhat.js` | Key algorithmic application from Day 2026-11-12. |
| [Chef and a Beautiful Digit](https://www.codechef.com/problems/CHDIGER) | `CodeChef` | `1574` | `chefAndABeautifulDigit.js` | Key algorithmic application from Day 2026-11-12. |
| [Maximize Difference](https://www.codechef.com/problems/DIF_GCD) | `CodeChef` | `1540` | `maximizeDifference.js` | Key algorithmic application from Day 2026-11-12. |
| [Beautiful Pairs](https://www.codechef.com/problems/BUTYPAIR) | `CodeChef` | `1548` | `beautifulPairs.js` | Key algorithmic application from Day 2026-11-12. |
| [Paying up](https://www.codechef.com/problems/A1) | `CodeChef` | `1539` | `payingUp.js` | Key algorithmic application from Day 2026-11-12. |
| [Killjoy](https://codeforces.com/problemset/problem/1419/C) | `Codeforces` | `1500` | `killjoy.js` | Key algorithmic application from Day 2026-11-13. |
| [The Child and Set](https://codeforces.com/problemset/problem/437/B) | `Codeforces` | `1500` | `theChildAndSet.js` | Key algorithmic application from Day 2026-11-13. |
| [Bracket Sequences Concatenation Problem](https://codeforces.com/problemset/problem/990/C) | `Codeforces` | `1500` | `bracketSequencesConcatenationProblem.js` | Key algorithmic application from Day 2026-11-13. |
| [Ramesses and Corner Inversion](https://codeforces.com/problemset/problem/1119/C) | `Codeforces` | `1500` | `ramessesAndCornerInversion.js` | Key algorithmic application from Day 2026-11-13. |
| [Jury Size](https://codeforces.com/problemset/problem/254/B) | `Codeforces` | `1500` | `jurySize.js` | Key algorithmic application from Day 2026-11-13. |
| [Alternating String](https://codeforces.com/problemset/problem/2008/E) | `Codeforces` | `1500` | `alternatingString.js` | Key algorithmic application from Day 2026-11-13. |
| [Maximum Sum on Even Positions](https://codeforces.com/problemset/problem/1373/D) | `Codeforces` | `1600` | `maximumSumOnEvenPositions.js` | Key algorithmic application from Day 2026-11-13. |
| [New Year Book Reading](https://codeforces.com/problemset/problem/500/C) | `Codeforces` | `1600` | `newYearBookReading.js` | Key algorithmic application from Day 2026-11-13. |
| [Zero-Sum Prefixes](https://codeforces.com/problemset/problem/1748/C) | `Codeforces` | `1600` | `zeroSumPrefixes.js` | Key algorithmic application from Day 2026-11-13. |
| [Cousins in Binary Tree II](https://leetcode.com/problems/cousins-in-binary-tree-ii/) | `LeetCode` | `Medium` | `cousinsInBinaryTreeII.js` | Key algorithmic application from Day 2026-11-13. |
| [Lexicographically Smallest String After Applying Operations](https://leetcode.com/problems/lexicographically-smallest-string-after-applying-operations/) | `LeetCode` | `Medium` | `lexicographicallySmallestStringAfterApplyingOperations.js` | Key algorithmic application from Day 2026-11-13. |
| [Maximum Number of Coins You Can Get](https://leetcode.com/problems/maximum-number-of-coins-you-can-get/) | `LeetCode` | `Medium` | `maximumNumberOfCoinsYouCanGet.js` | Key algorithmic application from Day 2026-11-13. |
| [The Number of Weak Characters in the Game](https://leetcode.com/problems/the-number-of-weak-characters-in-the-game/) | `LeetCode` | `Medium` | `theNumberOfWeakCharactersInTheGame.js` | Key algorithmic application from Day 2026-11-13. |
| [Make Number of Distinct Characters Equal](https://leetcode.com/problems/make-number-of-distinct-characters-equal/) | `LeetCode` | `Medium` | `makeNumberOfDistinctCharactersEqual.js` | Key algorithmic application from Day 2026-11-13. |
| [Maximum Number of Non-Overlapping Subarrays With Sum Equals Target](https://leetcode.com/problems/maximum-number-of-non-overlapping-subarrays-with-sum-equals-target/) | `LeetCode` | `Medium` | `maximumNumberOfNonOverlappingSubarraysWithSumEqualsTarget.js` | Key algorithmic application from Day 2026-11-13. |
| [Reordered Power of 2](https://leetcode.com/problems/reordered-power-of-2/) | `LeetCode` | `Medium` | `reorderedPowerOf2.js` | Key algorithmic application from Day 2026-11-13. |
| [Next Greater Numerically Balanced Number](https://leetcode.com/problems/next-greater-numerically-balanced-number/) | `LeetCode` | `Medium` | `nextGreaterNumericallyBalancedNumber.js` | Key algorithmic application from Day 2026-11-13. |
| [Maximum Number of Points with Cost](https://leetcode.com/problems/maximum-number-of-points-with-cost/) | `LeetCode` | `Medium` | `maximumNumberOfPointsWithCost.js` | Key algorithmic application from Day 2026-11-13. |
| [Minimum Area Rectangle II](https://leetcode.com/problems/minimum-area-rectangle-ii/) | `LeetCode` | `Medium` | `minimumAreaRectangleII.js` | Key algorithmic application from Day 2026-11-13. |
| [Minimum Rounds to Complete All Tasks](https://leetcode.com/problems/minimum-rounds-to-complete-all-tasks/) | `LeetCode` | `Medium` | `minimumRoundsToCompleteAllTasks.js` | Key algorithmic application from Day 2026-11-13. |
| [Minimize the Maximum of Two Arrays](https://leetcode.com/problems/minimize-the-maximum-of-two-arrays/) | `LeetCode` | `Medium` | `minimizeTheMaximumOfTwoArrays.js` | Key algorithmic application from Day 2026-11-13. |
| [Next Greater Node In Linked List](https://leetcode.com/problems/next-greater-node-in-linked-list/) | `LeetCode` | `Medium` | `nextGreaterNodeInLinkedList.js` | Key algorithmic application from Day 2026-11-13. |
| [Reward Top K Students](https://leetcode.com/problems/reward-top-k-students/) | `LeetCode` | `Medium` | `rewardTopKStudents.js` | Key algorithmic application from Day 2026-11-13. |
| [Check if There is a Valid Partition For The Array](https://leetcode.com/problems/check-if-there-is-a-valid-partition-for-the-array/) | `LeetCode` | `Medium` | `checkIfThereIsAValidPartitionForTheArray.js` | Key algorithmic application from Day 2026-11-13. |
| [Maximum Length of Subarray With Positive Product](https://leetcode.com/problems/maximum-length-of-subarray-with-positive-product/) | `LeetCode` | `Medium` | `maximumLengthOfSubarrayWithPositiveProduct.js` | Key algorithmic application from Day 2026-11-13. |
| [Reverse Odd Levels of Binary Tree](https://leetcode.com/problems/reverse-odd-levels-of-binary-tree/) | `LeetCode` | `Medium` | `reverseOddLevelsOfBinaryTree.js` | Key algorithmic application from Day 2026-11-13. |
| [Find Triangular Sum of an Array](https://leetcode.com/problems/find-triangular-sum-of-an-array/) | `LeetCode` | `Medium` | `findTriangularSumOfAnArray.js` | Key algorithmic application from Day 2026-11-13. |
| [Number of Substrings With Only 1s](https://leetcode.com/problems/number-of-substrings-with-only-1s/) | `LeetCode` | `Medium` | `numberOfSubstringsWithOnly1s.js` | Key algorithmic application from Day 2026-11-13. |
| [Number of Orders in the Backlog](https://leetcode.com/problems/number-of-orders-in-the-backlog/) | `LeetCode` | `Medium` | `numberOfOrdersInTheBacklog.js` | Key algorithmic application from Day 2026-11-13. |
| [Flower Planting With No Adjacent](https://leetcode.com/problems/flower-planting-with-no-adjacent/) | `LeetCode` | `Medium` | `flowerPlantingWithNoAdjacent.js` | Key algorithmic application from Day 2026-11-13. |
| [Count Unhappy Friends](https://leetcode.com/problems/count-unhappy-friends/) | `LeetCode` | `Medium` | `countUnhappyFriends.js` | Key algorithmic application from Day 2026-11-13. |
| [Maximum Number of Groups Entering a Competition](https://leetcode.com/problems/maximum-number-of-groups-entering-a-competition/) | `LeetCode` | `Medium` | `maximumNumberOfGroupsEnteringACompetition.js` | Key algorithmic application from Day 2026-11-13. |
| [Maximum Number of Vowels in a Substring of Given Length](https://leetcode.com/problems/maximum-number-of-vowels-in-a-substring-of-given-length/) | `LeetCode` | `Medium` | `maximumNumberOfVowelsInASubstringOfGivenLength.js` | Key algorithmic application from Day 2026-11-13. |
| [Maximum Sum of Distinct Subarrays With Length K](https://leetcode.com/problems/maximum-sum-of-distinct-subarrays-with-length-k/) | `LeetCode` | `Medium` | `maximumSumOfDistinctSubarraysWithLengthK.js` | Key algorithmic application from Day 2026-11-13. |
| [Kth Largest Sum in a Binary Tree](https://leetcode.com/problems/kth-largest-sum-in-a-binary-tree/) | `LeetCode` | `Medium` | `kthLargestSumInABinaryTree.js` | Key algorithmic application from Day 2026-11-13. |
| [Length of the Longest Alphabetical Continuous Substring](https://leetcode.com/problems/length-of-the-longest-alphabetical-continuous-substring/) | `LeetCode` | `Medium` | `lengthOfTheLongestAlphabeticalContinuousSubstring.js` | Key algorithmic application from Day 2026-11-13. |
| [Number of Ways to Select Buildings](https://leetcode.com/problems/number-of-ways-to-select-buildings/) | `LeetCode` | `Medium` | `numberOfWaysToSelectBuildings.js` | Key algorithmic application from Day 2026-11-13. |
| [Design SQL](https://leetcode.com/problems/design-sql/) | `LeetCode` | `Medium` | `designSQL.js` | Key algorithmic application from Day 2026-11-13. |
| [Divide Intervals Into Minimum Number of Groups](https://leetcode.com/problems/divide-intervals-into-minimum-number-of-groups/) | `LeetCode` | `Medium` | `divideIntervalsIntoMinimumNumberOfGroups.js` | Key algorithmic application from Day 2026-11-13. |
| [Minimum Operations to Make All Array Elements Equal](https://leetcode.com/problems/minimum-operations-to-make-all-array-elements-equal/) | `LeetCode` | `Medium` | `minimumOperationsToMakeAllArrayElementsEqual.js` | Key algorithmic application from Day 2026-11-13. |
| [Frog Jump II](https://leetcode.com/problems/frog-jump-ii/) | `LeetCode` | `Medium` | `frogJumpII.js` | Key algorithmic application from Day 2026-11-13. |
| [Huge Grid (Easy Version)](https://www.codechef.com/problems/HUGE_GRID_EZ) | `CodeChef` | `1455` | `hugeGridEasyVersion.js` | Key algorithmic application from Day 2026-11-13. |
| [The Army](https://www.codechef.com/problems/ANUARM) | `CodeChef` | `1600` | `theArmy.js` | Key algorithmic application from Day 2026-11-13. |
| [Off by One](https://www.codechef.com/problems/OFFBYONE) | `CodeChef` | `1586` | `offByOne.js` | Key algorithmic application from Day 2026-11-13. |
| [Chef Drinks Coke](https://www.codechef.com/problems/COKE) | `CodeChef` | `1511` | `chefDrinksCoke.js` | Key algorithmic application from Day 2026-11-13. |
| [Chef And The Patents](https://www.codechef.com/problems/CHEFPTNT) | `CodeChef` | `1517` | `chefAndThePatents.js` | Key algorithmic application from Day 2026-11-13. |
| [Chef of the Year](https://www.codechef.com/problems/CVOTE) | `CodeChef` | `1516` | `chefOfTheYear.js` | Key algorithmic application from Day 2026-11-13. |
| [maximize the sum](https://www.codechef.com/problems/MAXISUM) | `CodeChef` | `1539` | `maximizeTheSum.js` | Key algorithmic application from Day 2026-11-13. |
| [Spliting Balls](https://www.codechef.com/problems/SPBALL) | `CodeChef` | `1435` | `splitingBalls.js` | Key algorithmic application from Day 2026-11-13. |
| [Parry It! (Easy)](https://www.codechef.com/problems/MXPARREZ) | `CodeChef` | `1568` | `parryItEasy.js` | Key algorithmic application from Day 2026-11-13. |
| [Bandwidth of a matrix](https://www.codechef.com/problems/BANDMATR) | `CodeChef` | `1574` | `bandwidthOfAMatrix.js` | Key algorithmic application from Day 2026-11-13. |
| [Possible or Not](https://www.codechef.com/problems/CS2023_PON) | `CodeChef` | `1578` | `possibleOrNot.js` | Key algorithmic application from Day 2026-11-13. |
| [Chef and Meetings](https://www.codechef.com/problems/MEET) | `CodeChef` | `1546` | `chefAndMeetings.js` | Key algorithmic application from Day 2026-11-13. |
| [Frog Sort](https://www.codechef.com/problems/FROGS) | `CodeChef` | `1588` | `frogSort.js` | Key algorithmic application from Day 2026-11-13. |
| [Three Different Numbers](https://www.codechef.com/problems/THREEDIF) | `CodeChef` | `1537` | `threeDifferentNumbers.js` | Key algorithmic application from Day 2026-11-13. |
| [Smoothen](https://www.codechef.com/problems/MKSMT) | `CodeChef` | `1587` | `smoothen.js` | Key algorithmic application from Day 2026-11-13. |
| [The New Scheme](https://www.codechef.com/problems/NEWSCH) | `CodeChef` | `1555` | `theNewScheme.js` | Key algorithmic application from Day 2026-11-13. |
| [Sufficiently different string](https://www.codechef.com/problems/SDIFFSTR) | `CodeChef` | `1520` | `sufficientlyDifferentString.js` | Key algorithmic application from Day 2026-11-13. |
| [Help Watson Escape](https://www.codechef.com/problems/BIPIN3) | `CodeChef` | `1574` | `helpWatsonEscape.js` | Key algorithmic application from Day 2026-11-13. |
| [One Stone or Two Stones](https://www.codechef.com/problems/ONEORTWO) | `CodeChef` | `1504` | `oneStoneOrTwoStones.js` | Key algorithmic application from Day 2026-11-13. |
| [Binary Minimal](https://www.codechef.com/problems/BILM) | `CodeChef` | `1519` | `binaryMinimal.js` | Key algorithmic application from Day 2026-11-13. |
| [Tri-Hexagonal Puzzle](https://www.codechef.com/problems/N4) | `CodeChef` | `1559` | `triHexagonalPuzzle.js` | Key algorithmic application from Day 2026-11-13. |
| [A Small Array](https://www.codechef.com/problems/SMALLARR) | `CodeChef` | `1597` | `aSmallArray.js` | Key algorithmic application from Day 2026-11-13. |
| [Permutation Subsequence](https://www.codechef.com/problems/PERMSUBSEQ) | `CodeChef` | `1519` | `permutationSubsequence.js` | Key algorithmic application from Day 2026-11-13. |
| [The Leaking Robot](https://www.codechef.com/problems/CRAWA) | `CodeChef` | `1559` | `theLeakingRobot.js` | Key algorithmic application from Day 2026-11-13. |
| [Subarray Removal](https://www.codechef.com/problems/SUBARRAYREM) | `CodeChef` | `1505` | `subarrayRemoval.js` | Key algorithmic application from Day 2026-11-13. |
| [Collision in Space](https://www.codechef.com/problems/COLLIDE) | `CodeChef` | `1586` | `collisionInSpace.js` | Key algorithmic application from Day 2026-11-13. |
| [AB plus C](https://www.codechef.com/problems/ABPLUSC) | `CodeChef` | `1569` | `aBPlusC.js` | Key algorithmic application from Day 2026-11-13. |
| [Bread](https://www.codechef.com/problems/EGBOBRD) | `CodeChef` | `1549` | `bread.js` | Key algorithmic application from Day 2026-11-13. |
| [Copy and Push Back](https://www.codechef.com/problems/COPYPUSH) | `CodeChef` | `1595` | `copyAndPushBack.js` | Key algorithmic application from Day 2026-11-13. |
| [Xor Permutation](https://www.codechef.com/problems/XORPERM) | `CodeChef` | `1483` | `xorPermutation.js` | Key algorithmic application from Day 2026-11-13. |
| [Guddu on a Date](https://www.codechef.com/problems/KS2) | `CodeChef` | `1525` | `gudduOnADate.js` | Key algorithmic application from Day 2026-11-13. |
| [Buckets Full of Candies](https://www.codechef.com/problems/BFOC) | `CodeChef` | `1583` | `bucketsFullOfCandies.js` | Key algorithmic application from Day 2026-11-13. |
| [Lucy and the Number Game](https://www.codechef.com/problems/NUMBERS) | `CodeChef` | `1585` | `lucyAndTheNumberGame.js` | Key algorithmic application from Day 2026-11-13. |
| [Santa Claus and Keyboard Check](https://codeforces.com/problemset/problem/748/B) | `Codeforces` | `1500` | `santaClausAndKeyboardCheck.js` | Key algorithmic application from Day 2026-11-14. |
| [Vasya and Multisets](https://codeforces.com/problemset/problem/1051/C) | `Codeforces` | `1500` | `vasyaAndMultisets.js` | Key algorithmic application from Day 2026-11-14. |
| [Tea Tasting](https://codeforces.com/problemset/problem/1795/C) | `Codeforces` | `1500` | `teaTasting.js` | Key algorithmic application from Day 2026-11-14. |
| [Beautiful Sets of Points](https://codeforces.com/problemset/problem/268/C) | `Codeforces` | `1500` | `beautifulSetsOfPoints.js` | Key algorithmic application from Day 2026-11-14. |
| [New Year and Domino](https://codeforces.com/problemset/problem/611/C) | `Codeforces` | `1500` | `newYearAndDomino.js` | Key algorithmic application from Day 2026-11-14. |
| [Glass Carving](https://codeforces.com/problemset/problem/527/C) | `Codeforces` | `1500` | `glassCarving.js` | Key algorithmic application from Day 2026-11-14. |
| [Luba And The Ticket](https://codeforces.com/problemset/problem/845/B) | `Codeforces` | `1600` | `lubaAndTheTicket.js` | Key algorithmic application from Day 2026-11-14. |
| [Constellation](https://codeforces.com/problemset/problem/618/C) | `Codeforces` | `1600` | `constellation.js` | Key algorithmic application from Day 2026-11-14. |
| [Prime Palindrome](https://leetcode.com/problems/prime-palindrome/) | `LeetCode` | `Medium` | `primePalindrome.js` | Key algorithmic application from Day 2026-11-14. |
| [Minimum Addition to Make Integer Beautiful](https://leetcode.com/problems/minimum-addition-to-make-integer-beautiful/) | `LeetCode` | `Medium` | `minimumAdditionToMakeIntegerBeautiful.js` | Key algorithmic application from Day 2026-11-14. |
| [Minimum Time to Repair Cars](https://leetcode.com/problems/minimum-time-to-repair-cars/) | `LeetCode` | `Medium` | `minimumTimeToRepairCars.js` | Key algorithmic application from Day 2026-11-14. |
| [Minimum Number of Vertices to Reach All Nodes](https://leetcode.com/problems/minimum-number-of-vertices-to-reach-all-nodes/) | `LeetCode` | `Medium` | `minimumNumberOfVerticesToReachAllNodes.js` | Key algorithmic application from Day 2026-11-14. |
| [Steps to Make Array Non-decreasing](https://leetcode.com/problems/steps-to-make-array-non-decreasing/) | `LeetCode` | `Medium` | `stepsToMakeArrayNonDecreasing.js` | Key algorithmic application from Day 2026-11-14. |
| [Visit Array Positions to Maximize Score](https://leetcode.com/problems/visit-array-positions-to-maximize-score/) | `LeetCode` | `Medium` | `visitArrayPositionsToMaximizeScore.js` | Key algorithmic application from Day 2026-11-14. |
| [Loud and Rich](https://leetcode.com/problems/loud-and-rich/) | `LeetCode` | `Medium` | `loudAndRich.js` | Key algorithmic application from Day 2026-11-14. |
| [The kth Factor of n](https://leetcode.com/problems/the-kth-factor-of-n/) | `LeetCode` | `Medium` | `theKthFactorOfN.js` | Key algorithmic application from Day 2026-11-14. |
| [Find Consecutive Integers from a Data Stream](https://leetcode.com/problems/find-consecutive-integers-from-a-data-stream/) | `LeetCode` | `Medium` | `findConsecutiveIntegersFromADataStream.js` | Key algorithmic application from Day 2026-11-14. |
| [Minimum Number of Steps to Make Two Strings Anagram II](https://leetcode.com/problems/minimum-number-of-steps-to-make-two-strings-anagram-ii/) | `LeetCode` | `Medium` | `minimumNumberOfStepsToMakeTwoStringsAnagramII.js` | Key algorithmic application from Day 2026-11-14. |
| [Partition Array According to Given Pivot](https://leetcode.com/problems/partition-array-according-to-given-pivot/) | `LeetCode` | `Medium` | `partitionArrayAccordingToGivenPivot.js` | Key algorithmic application from Day 2026-11-14. |
| [Merge Triplets to Form Target Triplet](https://leetcode.com/problems/merge-triplets-to-form-target-triplet/) | `LeetCode` | `Medium` | `mergeTripletsToFormTargetTriplet.js` | Key algorithmic application from Day 2026-11-14. |
| [Two Best Non-Overlapping Events](https://leetcode.com/problems/two-best-non-overlapping-events/) | `LeetCode` | `Medium` | `twoBestNonOverlappingEvents.js` | Key algorithmic application from Day 2026-11-14. |
| [Minimum Processing Time](https://leetcode.com/problems/minimum-processing-time/) | `LeetCode` | `Medium` | `minimumProcessingTime.js` | Key algorithmic application from Day 2026-11-14. |
| [Number of Sub-arrays With Odd Sum](https://leetcode.com/problems/number-of-sub-arrays-with-odd-sum/) | `LeetCode` | `Medium` | `numberOfSubArraysWithOddSum.js` | Key algorithmic application from Day 2026-11-14. |
| [Difference of Number of Distinct Values on Diagonals](https://leetcode.com/problems/difference-of-number-of-distinct-values-on-diagonals/) | `LeetCode` | `Medium` | `differenceOfNumberOfDistinctValuesOnDiagonals.js` | Key algorithmic application from Day 2026-11-14. |
| [Rotting Oranges](https://leetcode.com/problems/rotting-oranges/) | `LeetCode` | `Medium` | `rottingOranges.js` | Key algorithmic application from Day 2026-11-14. |
| [Check If Word Is Valid After Substitutions](https://leetcode.com/problems/check-if-word-is-valid-after-substitutions/) | `LeetCode` | `Medium` | `checkIfWordIsValidAfterSubstitutions.js` | Key algorithmic application from Day 2026-11-14. |
| [Count the Number of Square-Free Subsets](https://leetcode.com/problems/count-the-number-of-square-free-subsets/) | `LeetCode` | `Medium` | `countTheNumberOfSquareFreeSubsets.js` | Key algorithmic application from Day 2026-11-14. |
| [Maximum Binary Tree II](https://leetcode.com/problems/maximum-binary-tree-ii/) | `LeetCode` | `Medium` | `maximumBinaryTreeII.js` | Key algorithmic application from Day 2026-11-14. |
| [Maximum Value of an Ordered Triplet II](https://leetcode.com/problems/maximum-value-of-an-ordered-triplet-ii/) | `LeetCode` | `Medium` | `maximumValueOfAnOrderedTripletII.js` | Key algorithmic application from Day 2026-11-14. |
| [Number of Wonderful Substrings](https://leetcode.com/problems/number-of-wonderful-substrings/) | `LeetCode` | `Medium` | `numberOfWonderfulSubstrings.js` | Key algorithmic application from Day 2026-11-14. |
| [Numbers With Same Consecutive Differences](https://leetcode.com/problems/numbers-with-same-consecutive-differences/) | `LeetCode` | `Medium` | `numbersWithSameConsecutiveDifferences.js` | Key algorithmic application from Day 2026-11-14. |
| [Maximize Win From Two Segments](https://leetcode.com/problems/maximize-win-from-two-segments/) | `LeetCode` | `Medium` | `maximizeWinFromTwoSegments.js` | Key algorithmic application from Day 2026-11-14. |
| [Destroying Asteroids](https://leetcode.com/problems/destroying-asteroids/) | `LeetCode` | `Medium` | `destroyingAsteroids.js` | Key algorithmic application from Day 2026-11-14. |
| [Reduction Operations to Make the Array Elements Equal](https://leetcode.com/problems/reduction-operations-to-make-the-array-elements-equal/) | `LeetCode` | `Medium` | `reductionOperationsToMakeTheArrayElementsEqual.js` | Key algorithmic application from Day 2026-11-14. |
| [Maximum Number of Jumps to Reach the Last Index](https://leetcode.com/problems/maximum-number-of-jumps-to-reach-the-last-index/) | `LeetCode` | `Medium` | `maximumNumberOfJumpsToReachTheLastIndex.js` | Key algorithmic application from Day 2026-11-14. |
| [Number of Ways Where Square of Number Is Equal to Product of Two Numbers](https://leetcode.com/problems/number-of-ways-where-square-of-number-is-equal-to-product-of-two-numbers/) | `LeetCode` | `Medium` | `numberOfWaysWhereSquareOfNumberIsEqualToProductOfTwoNumbers.js` | Key algorithmic application from Day 2026-11-14. |
| [Online Election](https://leetcode.com/problems/online-election/) | `LeetCode` | `Medium` | `onlineElection.js` | Key algorithmic application from Day 2026-11-14. |
| [Longest Ideal Subsequence](https://leetcode.com/problems/longest-ideal-subsequence/) | `LeetCode` | `Medium` | `longestIdealSubsequence.js` | Key algorithmic application from Day 2026-11-14. |
| [Minimize Maximum of Array](https://leetcode.com/problems/minimize-maximum-of-array/) | `LeetCode` | `Medium` | `minimizeMaximumOfArray.js` | Key algorithmic application from Day 2026-11-14. |
| [Insufficient Nodes in Root to Leaf Paths](https://leetcode.com/problems/insufficient-nodes-in-root-to-leaf-paths/) | `LeetCode` | `Medium` | `insufficientNodesInRootToLeafPaths.js` | Key algorithmic application from Day 2026-11-14. |
| [Stable Sequence](https://www.codechef.com/problems/STBARR) | `CodeChef` | `1543` | `stableSequence.js` | Key algorithmic application from Day 2026-11-14. |
| [A Numbers Game](https://www.codechef.com/problems/ICODER1) | `CodeChef` | `1510` | `aNumbersGame.js` | Key algorithmic application from Day 2026-11-14. |
| [XOR N-bonacci Sequence](https://www.codechef.com/problems/NBONACCI) | `CodeChef` | `1552` | `xORNBonacciSequence.js` | Key algorithmic application from Day 2026-11-14. |
| [Chef and Weird Queries](https://www.codechef.com/problems/CK87QUER) | `CodeChef` | `1597` | `chefAndWeirdQueries.js` | Key algorithmic application from Day 2026-11-14. |
| [Sell Upto 2](https://www.codechef.com/problems/SELL2) | `CodeChef` | `1560` | `sellUpto2.js` | Key algorithmic application from Day 2026-11-14. |
| [FIXFIX](https://www.codechef.com/problems/FIXFIX) | `CodeChef` | `1536` | `fIXFIX.js` | Key algorithmic application from Day 2026-11-14. |
| [Chef and the Cake I](https://www.codechef.com/problems/CAKE1AM) | `CodeChef` | `1508` | `chefAndTheCakeI.js` | Key algorithmic application from Day 2026-11-14. |
| [Shuffle (Easy)](https://www.codechef.com/problems/SHUFFLEEZ) | `CodeChef` | `1480` | `shuffleEasy.js` | Key algorithmic application from Day 2026-11-14. |
| [Check Adjacent Sum](https://www.codechef.com/problems/CHECKADJSUM) | `CodeChef` | `1564` | `checkAdjacentSum.js` | Key algorithmic application from Day 2026-11-14. |
| [Distance Coloring](https://www.codechef.com/problems/DISTANCECOLO) | `CodeChef` | `1513` | `distanceColoring.js` | Key algorithmic application from Day 2026-11-14. |
| [Crying Colours](https://www.codechef.com/problems/CRYCOLR) | `CodeChef` | `1533` | `cryingColours.js` | Key algorithmic application from Day 2026-11-14. |
| [Domination](https://www.codechef.com/problems/DOM3) | `CodeChef` | `1579` | `domination.js` | Key algorithmic application from Day 2026-11-14. |
| [Plagiarism](https://www.codechef.com/problems/QUIZPLAG) | `CodeChef` | `1524` | `plagiarism.js` | Key algorithmic application from Day 2026-11-14. |
| [Greg and Grid](https://www.codechef.com/problems/GREG) | `CodeChef` | `1519` | `gregAndGrid.js` | Key algorithmic application from Day 2026-11-14. |
| [Colorful Tree (Easy Version)](https://www.codechef.com/problems/CTRE) | `CodeChef` | `1568` | `colorfulTreeEasyVersion.js` | Key algorithmic application from Day 2026-11-14. |
| [Signal Propagation](https://www.codechef.com/problems/CLNAR) | `CodeChef` | `1597` | `signalPropagation.js` | Key algorithmic application from Day 2026-11-14. |
| [Sets Diff by K](https://www.codechef.com/problems/SETSK) | `CodeChef` | `1474` | `setsDiffByK.js` | Key algorithmic application from Day 2026-11-14. |
| [Balsa For The Three](https://www.codechef.com/problems/BFTT) | `CodeChef` | `1572` | `balsaForTheThree.js` | Key algorithmic application from Day 2026-11-14. |
| [No Doubling](https://www.codechef.com/problems/NODOUB) | `CodeChef` | `1540` | `noDoubling.js` | Key algorithmic application from Day 2026-11-14. |
| [Three Player Game](https://www.codechef.com/problems/THREEGAME) | `CodeChef` | `1558` | `threePlayerGame.js` | Key algorithmic application from Day 2026-11-14. |
| [XOR Equal Subtract](https://www.codechef.com/problems/XORSUB7) | `CodeChef` | `1570` | `xOREqualSubtract.js` | Key algorithmic application from Day 2026-11-14. |
| [The One On The Last Night](https://www.codechef.com/problems/S06E06) | `CodeChef` | `1596` | `theOneOnTheLastNight.js` | Key algorithmic application from Day 2026-11-14. |
| [Median Minimization](https://www.codechef.com/problems/MEDMIN) | `CodeChef` | `1575` | `medianMinimization.js` | Key algorithmic application from Day 2026-11-14. |
| [Two Cards](https://www.codechef.com/problems/TWOCARD) | `CodeChef` | `1553` | `twoCards.js` | Key algorithmic application from Day 2026-11-14. |
| [Target Temperature](https://www.codechef.com/problems/RESETZ) | `CodeChef` | `1495` | `targetTemperature.js` | Key algorithmic application from Day 2026-11-14. |
| [Split Sums](https://www.codechef.com/problems/SPSUM) | `CodeChef` | `1524` | `splitSums.js` | Key algorithmic application from Day 2026-11-14. |
| [Predictopus](https://www.codechef.com/problems/PREDICT) | `CodeChef` | `1510` | `predictopus.js` | Key algorithmic application from Day 2026-11-14. |
| [Find Outside Array](https://www.codechef.com/problems/FINDOUT) | `CodeChef` | `1405` | `findOutsideArray.js` | Key algorithmic application from Day 2026-11-14. |
| [K Boxes](https://www.codechef.com/problems/KBOXES) | `CodeChef` | `1506` | `kBoxes.js` | Key algorithmic application from Day 2026-11-14. |
| [Ela and Crickets](https://codeforces.com/problemset/problem/1737/C) | `Codeforces` | `1500` | `elaAndCrickets.js` | Key algorithmic application from Day 2026-11-14. |
| [Cat Party (Easy Edition)](https://codeforces.com/problemset/problem/1163/B1) | `Codeforces` | `1500` | `catPartyEasyEdition.js` | Key algorithmic application from Day 2026-11-14. |
| [Curriculum Vitae](https://codeforces.com/problemset/problem/846/A) | `Codeforces` | `1500` | `curriculumVitae.js` | Key algorithmic application from Day 2026-11-14. |
| [Split a Number](https://codeforces.com/problemset/problem/1181/B) | `Codeforces` | `1500` | `splitANumber.js` | Key algorithmic application from Day 2026-11-14. |
| [Curiosity Has No Limits](https://codeforces.com/problemset/problem/1031/B) | `Codeforces` | `1500` | `curiosityHasNoLimits.js` | Key algorithmic application from Day 2026-11-14. |
| [Spongebob and Joke](https://codeforces.com/problemset/problem/599/B) | `Codeforces` | `1500` | `spongebobAndJoke.js` | Key algorithmic application from Day 2026-11-14. |
| [Inna and Huge Candy Matrix](https://codeforces.com/problemset/problem/400/C) | `Codeforces` | `1500` | `innaAndHugeCandyMatrix.js` | Key algorithmic application from Day 2026-11-14. |
| [Beautiful Regional Contest](https://codeforces.com/problemset/problem/1264/A) | `Codeforces` | `1500` | `beautifulRegionalContest.js` | Key algorithmic application from Day 2026-11-14. |
| [The Morning Star](https://codeforces.com/problemset/problem/1850/G) | `Codeforces` | `1500` | `theMorningStar.js` | Key algorithmic application from Day 2026-11-14. |
| [Queries for the Array](https://codeforces.com/problemset/problem/1861/C) | `Codeforces` | `1600` | `queriesForTheArray.js` | Key algorithmic application from Day 2026-11-14. |
| [Greatest Sum Divisible by Three](https://leetcode.com/problems/greatest-sum-divisible-by-three/) | `LeetCode` | `Medium` | `greatestSumDivisibleByThree.js` | Key algorithmic application from Day 2026-11-14. |
| [Maximum Number of Fish in a Grid](https://leetcode.com/problems/maximum-number-of-fish-in-a-grid/) | `LeetCode` | `Medium` | `maximumNumberOfFishInAGrid.js` | Key algorithmic application from Day 2026-11-14. |
| [Minimum Number of People to Teach](https://leetcode.com/problems/minimum-number-of-people-to-teach/) | `LeetCode` | `Medium` | `minimumNumberOfPeopleToTeach.js` | Key algorithmic application from Day 2026-11-14. |
| [Alert Using Same Key-Card Three or More Times in a One Hour Period](https://leetcode.com/problems/alert-using-same-key-card-three-or-more-times-in-a-one-hour-period/) | `LeetCode` | `Medium` | `alertUsingSameKeyCardThreeOrMoreTimesInAOneHourPeriod.js` | Key algorithmic application from Day 2026-11-14. |
| [Sentence Similarity III](https://leetcode.com/problems/sentence-similarity-iii/) | `LeetCode` | `Medium` | `sentenceSimilarityIII.js` | Key algorithmic application from Day 2026-11-14. |
| [Find Kth Largest XOR Coordinate Value](https://leetcode.com/problems/find-kth-largest-xor-coordinate-value/) | `LeetCode` | `Medium` | `findKthLargestXORCoordinateValue.js` | Key algorithmic application from Day 2026-11-14. |
| [Count Number of Distinct Integers After Reverse Operations](https://leetcode.com/problems/count-number-of-distinct-integers-after-reverse-operations/) | `LeetCode` | `Medium` | `countNumberOfDistinctIntegersAfterReverseOperations.js` | Key algorithmic application from Day 2026-11-14. |
| [Find Three Consecutive Integers That Sum to a Given Number](https://leetcode.com/problems/find-three-consecutive-integers-that-sum-to-a-given-number/) | `LeetCode` | `Medium` | `findThreeConsecutiveIntegersThatSumToAGivenNumber.js` | Key algorithmic application from Day 2026-11-14. |
| [Maximum Bags With Full Capacity of Rocks](https://leetcode.com/problems/maximum-bags-with-full-capacity-of-rocks/) | `LeetCode` | `Medium` | `maximumBagsWithFullCapacityOfRocks.js` | Key algorithmic application from Day 2026-11-14. |
| [Minimum Impossible OR](https://leetcode.com/problems/minimum-impossible-or/) | `LeetCode` | `Medium` | `minimumImpossibleOR.js` | Key algorithmic application from Day 2026-11-14. |
| [Minimum Absolute Difference Queries](https://leetcode.com/problems/minimum-absolute-difference-queries/) | `LeetCode` | `Medium` | `minimumAbsoluteDifferenceQueries.js` | Key algorithmic application from Day 2026-11-14. |
| [Number of Ways to Split Array](https://leetcode.com/problems/number-of-ways-to-split-array/) | `LeetCode` | `Medium` | `numberOfWaysToSplitArray.js` | Key algorithmic application from Day 2026-11-14. |
| [Decode the Slanted Ciphertext](https://leetcode.com/problems/decode-the-slanted-ciphertext/) | `LeetCode` | `Medium` | `decodeTheSlantedCiphertext.js` | Key algorithmic application from Day 2026-11-14. |
| [K Highest Ranked Items Within a Price Range](https://leetcode.com/problems/k-highest-ranked-items-within-a-price-range/) | `LeetCode` | `Medium` | `kHighestRankedItemsWithinAPriceRange.js` | Key algorithmic application from Day 2026-11-14. |
| [Sum of Matrix After Queries](https://leetcode.com/problems/sum-of-matrix-after-queries/) | `LeetCode` | `Medium` | `sumOfMatrixAfterQueries.js` | Key algorithmic application from Day 2026-11-14. |
| [Circle and Rectangle Overlapping](https://leetcode.com/problems/circle-and-rectangle-overlapping/) | `LeetCode` | `Medium` | `circleAndRectangleOverlapping.js` | Key algorithmic application from Day 2026-11-14. |
| [Previous Permutation With One Swap](https://leetcode.com/problems/previous-permutation-with-one-swap/) | `LeetCode` | `Medium` | `previousPermutationWithOneSwap.js` | Key algorithmic application from Day 2026-11-14. |
| [Minimum Array Length After Pair Removals](https://leetcode.com/problems/minimum-array-length-after-pair-removals/) | `LeetCode` | `Medium` | `minimumArrayLengthAfterPairRemovals.js` | Key algorithmic application from Day 2026-11-14. |
| [Remove Stones to Minimize the Total](https://leetcode.com/problems/remove-stones-to-minimize-the-total/) | `LeetCode` | `Medium` | `removeStonesToMinimizeTheTotal.js` | Key algorithmic application from Day 2026-11-14. |
| [Minimum Domino Rotations For Equal Row](https://leetcode.com/problems/minimum-domino-rotations-for-equal-row/) | `LeetCode` | `Medium` | `minimumDominoRotationsForEqualRow.js` | Key algorithmic application from Day 2026-11-14. |
| [Maximum Number of Weeks for Which You Can Work](https://leetcode.com/problems/maximum-number-of-weeks-for-which-you-can-work/) | `LeetCode` | `Medium` | `maximumNumberOfWeeksForWhichYouCanWork.js` | Key algorithmic application from Day 2026-11-14. |
| [Complete Binary Tree Inserter](https://leetcode.com/problems/complete-binary-tree-inserter/) | `LeetCode` | `Medium` | `completeBinaryTreeInserter.js` | Key algorithmic application from Day 2026-11-14. |
| [Range Product Queries of Powers](https://leetcode.com/problems/range-product-queries-of-powers/) | `LeetCode` | `Medium` | `rangeProductQueriesOfPowers.js` | Key algorithmic application from Day 2026-11-14. |
| [Find the Winner of the Circular Game](https://leetcode.com/problems/find-the-winner-of-the-circular-game/) | `LeetCode` | `Medium` | `findTheWinnerOfTheCircularGame.js` | Key algorithmic application from Day 2026-11-14. |
| [Remove All Occurrences of a Substring](https://leetcode.com/problems/remove-all-occurrences-of-a-substring/) | `LeetCode` | `Medium` | `removeAllOccurrencesOfASubstring.js` | Key algorithmic application from Day 2026-11-14. |
| [Ways to Express an Integer as Sum of Powers](https://leetcode.com/problems/ways-to-express-an-integer-as-sum-of-powers/) | `LeetCode` | `Medium` | `waysToExpressAnIntegerAsSumOfPowers.js` | Key algorithmic application from Day 2026-11-14. |
| [Count Nice Pairs in an Array](https://leetcode.com/problems/count-nice-pairs-in-an-array/) | `LeetCode` | `Medium` | `countNicePairsInAnArray.js` | Key algorithmic application from Day 2026-11-14. |
| [Find the Score of All Prefixes of an Array](https://leetcode.com/problems/find-the-score-of-all-prefixes-of-an-array/) | `LeetCode` | `Medium` | `findTheScoreOfAllPrefixesOfAnArray.js` | Key algorithmic application from Day 2026-11-14. |
| [Masking Personal Information](https://leetcode.com/problems/masking-personal-information/) | `LeetCode` | `Medium` | `maskingPersonalInformation.js` | Key algorithmic application from Day 2026-11-14. |
| [Prime Xor](https://www.codechef.com/problems/PRIME_XOR) | `CodeChef` | `1519` | `primeXor.js` | Key algorithmic application from Day 2026-11-14. |
| [Flip Sorting](https://www.codechef.com/problems/FLIPSORT) | `CodeChef` | `1585` | `flipSorting.js` | Key algorithmic application from Day 2026-11-14. |
| [Nick and Array](https://codeforces.com/problemset/problem/1180/B) | `Codeforces` | `1500` | `nickAndArray.js` | Key algorithmic application from Day 2026-11-15. |
| [Bear and Colors](https://codeforces.com/problemset/problem/643/A) | `Codeforces` | `1500` | `bearAndColors.js` | Key algorithmic application from Day 2026-11-15. |
| [Union of Doubly Linked Lists](https://codeforces.com/problemset/problem/847/A) | `Codeforces` | `1500` | `unionOfDoublyLinkedLists.js` | Key algorithmic application from Day 2026-11-15. |
| [Fault-tolerant Network](https://codeforces.com/problemset/problem/1651/C) | `Codeforces` | `1500` | `faultTolerantNetwork.js` | Key algorithmic application from Day 2026-11-15. |
| [Do you want a date?](https://codeforces.com/problemset/problem/809/A) | `Codeforces` | `1500` | `doYouWantADate.js` | Key algorithmic application from Day 2026-11-15. |
| [Load Balancing](https://codeforces.com/problemset/problem/609/C) | `Codeforces` | `1500` | `loadBalancing.js` | Key algorithmic application from Day 2026-11-15. |
| [Valeriy and Deque](https://codeforces.com/problemset/problem/1179/A) | `Codeforces` | `1500` | `valeriyAndDeque.js` | Key algorithmic application from Day 2026-11-15. |
| [Maximum Product Strikes Back](https://codeforces.com/problemset/problem/1660/D) | `Codeforces` | `1600` | `maximumProductStrikesBack.js` | Key algorithmic application from Day 2026-11-15. |
| [Maximum Sum of Products](https://codeforces.com/problemset/problem/1519/D) | `Codeforces` | `1600` | `maximumSumOfProducts.js` | Key algorithmic application from Day 2026-11-15. |
| [Watering Flowers](https://codeforces.com/problemset/problem/617/C) | `Codeforces` | `1600` | `wateringFlowers.js` | Key algorithmic application from Day 2026-11-15. |
| [Minimum Garden Perimeter to Collect Enough Apples](https://leetcode.com/problems/minimum-garden-perimeter-to-collect-enough-apples/) | `LeetCode` | `Medium` | `minimumGardenPerimeterToCollectEnoughApples.js` | Key algorithmic application from Day 2026-11-15. |
| [Maximum Value after Insertion](https://leetcode.com/problems/maximum-value-after-insertion/) | `LeetCode` | `Medium` | `maximumValueAfterInsertion.js` | Key algorithmic application from Day 2026-11-15. |
| [Process Tasks Using Servers](https://leetcode.com/problems/process-tasks-using-servers/) | `LeetCode` | `Medium` | `processTasksUsingServers.js` | Key algorithmic application from Day 2026-11-15. |
| [Valid Tic-Tac-Toe State](https://leetcode.com/problems/valid-tic-tac-toe-state/) | `LeetCode` | `Medium` | `validTicTacToeState.js` | Key algorithmic application from Day 2026-11-15. |
| [Number of Black Blocks](https://leetcode.com/problems/number-of-black-blocks/) | `LeetCode` | `Medium` | `numberOfBlackBlocks.js` | Key algorithmic application from Day 2026-11-15. |
| [Sum of Number and Its Reverse](https://leetcode.com/problems/sum-of-number-and-its-reverse/) | `LeetCode` | `Medium` | `sumOfNumberAndItsReverse.js` | Key algorithmic application from Day 2026-11-15. |
| [Longest Well-Performing Interval](https://leetcode.com/problems/longest-well-performing-interval/) | `LeetCode` | `Medium` | `longestWellPerformingInterval.js` | Key algorithmic application from Day 2026-11-15. |
| [Divide Players Into Teams of Equal Skill](https://leetcode.com/problems/divide-players-into-teams-of-equal-skill/) | `LeetCode` | `Medium` | `dividePlayersIntoTeamsOfEqualSkill.js` | Key algorithmic application from Day 2026-11-15. |
| [Happy Students](https://leetcode.com/problems/happy-students/) | `LeetCode` | `Medium` | `happyStudents.js` | Key algorithmic application from Day 2026-11-15. |
| [Neighboring Bitwise XOR](https://leetcode.com/problems/neighboring-bitwise-xor/) | `LeetCode` | `Medium` | `neighboringBitwiseXOR.js` | Key algorithmic application from Day 2026-11-15. |
| [Maximum Product of the Length of Two Palindromic Subsequences](https://leetcode.com/problems/maximum-product-of-the-length-of-two-palindromic-subsequences/) | `LeetCode` | `Medium` | `maximumProductOfTheLengthOfTwoPalindromicSubsequences.js` | Key algorithmic application from Day 2026-11-15. |
| [Number of Pairs of Interchangeable Rectangles](https://leetcode.com/problems/number-of-pairs-of-interchangeable-rectangles/) | `LeetCode` | `Medium` | `numberOfPairsOfInterchangeableRectangles.js` | Key algorithmic application from Day 2026-11-15. |
| [Find the Longest Semi-Repetitive Substring](https://leetcode.com/problems/find-the-longest-semi-repetitive-substring/) | `LeetCode` | `Medium` | `findTheLongestSemiRepetitiveSubstring.js` | Key algorithmic application from Day 2026-11-15. |
| [Number of Adjacent Elements With the Same Color](https://leetcode.com/problems/number-of-adjacent-elements-with-the-same-color/) | `LeetCode` | `Medium` | `numberOfAdjacentElementsWithTheSameColor.js` | Key algorithmic application from Day 2026-11-15. |
| [Number of Subarrays With LCM Equal to K](https://leetcode.com/problems/number-of-subarrays-with-lcm-equal-to-k/) | `LeetCode` | `Medium` | `numberOfSubarraysWithLCMEqualToK.js` | Key algorithmic application from Day 2026-11-15. |
| [Ways to Split Array Into Three Subarrays](https://leetcode.com/problems/ways-to-split-array-into-three-subarrays/) | `LeetCode` | `Medium` | `waysToSplitArrayIntoThreeSubarrays.js` | Key algorithmic application from Day 2026-11-15. |
| [Apply Operations to Make Two Strings Equal](https://leetcode.com/problems/apply-operations-to-make-two-strings-equal/) | `LeetCode` | `Medium` | `applyOperationsToMakeTwoStringsEqual.js` | Key algorithmic application from Day 2026-11-15. |
| [Smallest Value of the Rearranged Number](https://leetcode.com/problems/smallest-value-of-the-rearranged-number/) | `LeetCode` | `Medium` | `smallestValueOfTheRearrangedNumber.js` | Key algorithmic application from Day 2026-11-15. |
| [Check if Number is a Sum of Powers of Three](https://leetcode.com/problems/check-if-number-is-a-sum-of-powers-of-three/) | `LeetCode` | `Medium` | `checkIfNumberIsASumOfPowersOfThree.js` | Key algorithmic application from Day 2026-11-15. |
| [Change Minimum Characters to Satisfy One of Three Conditions](https://leetcode.com/problems/change-minimum-characters-to-satisfy-one-of-three-conditions/) | `LeetCode` | `Medium` | `changeMinimumCharactersToSatisfyOneOfThreeConditions.js` | Key algorithmic application from Day 2026-11-15. |
| [Minimum Number of Work Sessions to Finish the Tasks](https://leetcode.com/problems/minimum-number-of-work-sessions-to-finish-the-tasks/) | `LeetCode` | `Medium` | `minimumNumberOfWorkSessionsToFinishTheTasks.js` | Key algorithmic application from Day 2026-11-15. |
| [Decremental String Concatenation](https://leetcode.com/problems/decremental-string-concatenation/) | `LeetCode` | `Medium` | `decrementalStringConcatenation.js` | Key algorithmic application from Day 2026-11-15. |
| [Shortest String That Contains Three Strings](https://leetcode.com/problems/shortest-string-that-contains-three-strings/) | `LeetCode` | `Medium` | `shortestStringThatContainsThreeStrings.js` | Key algorithmic application from Day 2026-11-15. |
| [Maximum Number of Integers to Choose From a Range I](https://leetcode.com/problems/maximum-number-of-integers-to-choose-from-a-range-i/) | `LeetCode` | `Medium` | `maximumNumberOfIntegersToChooseFromARangeI.js` | Key algorithmic application from Day 2026-11-15. |
| [Count Ways To Build Good Strings](https://leetcode.com/problems/count-ways-to-build-good-strings/) | `LeetCode` | `Medium` | `countWaysToBuildGoodStrings.js` | Key algorithmic application from Day 2026-11-15. |
| [Fair Distribution of Cookies](https://leetcode.com/problems/fair-distribution-of-cookies/) | `LeetCode` | `Medium` | `fairDistributionOfCookies.js` | Key algorithmic application from Day 2026-11-15. |
| [Delete Columns to Make Sorted II](https://leetcode.com/problems/delete-columns-to-make-sorted-ii/) | `LeetCode` | `Medium` | `deleteColumnsToMakeSortedII.js` | Key algorithmic application from Day 2026-11-15. |
| [Discrete Acceleration](https://codeforces.com/problemset/problem/1408/C) | `Codeforces` | `1500` | `discreteAcceleration.js` | Key algorithmic application from Day 2026-11-15. |
| [Field of Wonders](https://codeforces.com/problemset/problem/883/E) | `Codeforces` | `1500` | `fieldOfWonders.js` | Key algorithmic application from Day 2026-11-15. |
| [Anagram Search](https://codeforces.com/problemset/problem/144/C) | `Codeforces` | `1500` | `anagramSearch.js` | Key algorithmic application from Day 2026-11-15. |
| [Representative Edges](https://codeforces.com/problemset/problem/1616/C) | `Codeforces` | `1500` | `representativeEdges.js` | Key algorithmic application from Day 2026-11-15. |
| [BerOS File Suggestion](https://codeforces.com/problemset/problem/1070/H) | `Codeforces` | `1500` | `berOSFileSuggestion.js` | Key algorithmic application from Day 2026-11-15. |
| [Dasha and Password](https://codeforces.com/problemset/problem/761/C) | `Codeforces` | `1500` | `dashaAndPassword.js` | Key algorithmic application from Day 2026-11-15. |
| [Rearrange Array to Maximize Prefix Score](https://leetcode.com/problems/rearrange-array-to-maximize-prefix-score/) | `LeetCode` | `Medium` | `rearrangeArrayToMaximizePrefixScore.js` | Key algorithmic application from Day 2026-11-15. |
| [Minimum Operations to Make the Array Alternating](https://leetcode.com/problems/minimum-operations-to-make-the-array-alternating/) | `LeetCode` | `Medium` | `minimumOperationsToMakeTheArrayAlternating.js` | Key algorithmic application from Day 2026-11-15. |
| [Airplane Seat Assignment Probability](https://leetcode.com/problems/airplane-seat-assignment-probability/) | `LeetCode` | `Medium` | `airplaneSeatAssignmentProbability.js` | Key algorithmic application from Day 2026-11-15. |
| [Binary Search Tree to Greater Sum Tree](https://leetcode.com/problems/binary-search-tree-to-greater-sum-tree/) | `LeetCode` | `Medium` | `binarySearchTreeToGreaterSumTree.js` | Key algorithmic application from Day 2026-11-15. |
| [Maximum Beauty of an Array After Applying Operation](https://leetcode.com/problems/maximum-beauty-of-an-array-after-applying-operation/) | `LeetCode` | `Medium` | `maximumBeautyOfAnArrayAfterApplyingOperation.js` | Key algorithmic application from Day 2026-11-15. |
| [Find the Divisibility Array of a String](https://leetcode.com/problems/find-the-divisibility-array-of-a-string/) | `LeetCode` | `Medium` | `findTheDivisibilityArrayOfAString.js` | Key algorithmic application from Day 2026-11-15. |
| [Maximum of Absolute Value Expression](https://leetcode.com/problems/maximum-of-absolute-value-expression/) | `LeetCode` | `Medium` | `maximumOfAbsoluteValueExpression.js` | Key algorithmic application from Day 2026-11-15. |
| [Unique Length-3 Palindromic Subsequences](https://leetcode.com/problems/unique-length-3-palindromic-subsequences/) | `LeetCode` | `Medium` | `uniqueLength3PalindromicSubsequences.js` | Key algorithmic application from Day 2026-11-15. |
| [Alphabet Board Path](https://leetcode.com/problems/alphabet-board-path/) | `LeetCode` | `Medium` | `alphabetBoardPath.js` | Key algorithmic application from Day 2026-11-15. |
| [Check if it is Possible to Split Array](https://leetcode.com/problems/check-if-it-is-possible-to-split-array/) | `LeetCode` | `Medium` | `checkIfItIsPossibleToSplitArray.js` | Key algorithmic application from Day 2026-11-15. |
| [Partition String Into Minimum Beautiful Substrings](https://leetcode.com/problems/partition-string-into-minimum-beautiful-substrings/) | `LeetCode` | `Medium` | `partitionStringIntoMinimumBeautifulSubstrings.js` | Key algorithmic application from Day 2026-11-15. |
| [Course Schedule IV](https://leetcode.com/problems/course-schedule-iv/) | `LeetCode` | `Medium` | `courseScheduleIV.js` | Key algorithmic application from Day 2026-11-15. |
| [Minimum Additions to Make Valid String](https://leetcode.com/problems/minimum-additions-to-make-valid-string/) | `LeetCode` | `Medium` | `minimumAdditionsToMakeValidString.js` | Key algorithmic application from Day 2026-11-15. |
| [Partition Labels](https://leetcode.com/problems/partition-labels/) | `LeetCode` | `Medium` | `partitionLabels.js` | Key algorithmic application from Day 2026-11-15. |
| [Design a Food Rating System](https://leetcode.com/problems/design-a-food-rating-system/) | `LeetCode` | `Medium` | `designAFoodRatingSystem.js` | Key algorithmic application from Day 2026-11-15. |
| [Friends Of Appropriate Ages](https://leetcode.com/problems/friends-of-appropriate-ages/) | `LeetCode` | `Medium` | `friendsOfAppropriateAges.js` | Key algorithmic application from Day 2026-11-15. |
| [Maximum Product After K Increments](https://leetcode.com/problems/maximum-product-after-k-increments/) | `LeetCode` | `Medium` | `maximumProductAfterKIncrements.js` | Key algorithmic application from Day 2026-11-15. |
| [Minimum Number of Changes to Make Binary String Beautiful](https://leetcode.com/problems/minimum-number-of-changes-to-make-binary-string-beautiful/) | `LeetCode` | `Medium` | `minimumNumberOfChangesToMakeBinaryStringBeautiful.js` | Key algorithmic application from Day 2026-11-15. |
| [Minimum Absolute Difference Between Elements With Constraint](https://leetcode.com/problems/minimum-absolute-difference-between-elements-with-constraint/) | `LeetCode` | `Medium` | `minimumAbsoluteDifferenceBetweenElementsWithConstraint.js` | Key algorithmic application from Day 2026-11-15. |
| [Minimum Absolute Sum Difference](https://leetcode.com/problems/minimum-absolute-sum-difference/) | `LeetCode` | `Medium` | `minimumAbsoluteSumDifference.js` | Key algorithmic application from Day 2026-11-15. |
| [Solving Questions With Brainpower](https://leetcode.com/problems/solving-questions-with-brainpower/) | `LeetCode` | `Medium` | `solvingQuestionsWithBrainpower.js` | Key algorithmic application from Day 2026-11-15. |
| [Amount of Time for Binary Tree to Be Infected](https://leetcode.com/problems/amount-of-time-for-binary-tree-to-be-infected/) | `LeetCode` | `Medium` | `amountOfTimeForBinaryTreeToBeInfected.js` | Key algorithmic application from Day 2026-11-15. |
| [Mice and Cheese](https://leetcode.com/problems/mice-and-cheese/) | `LeetCode` | `Medium` | `miceAndCheese.js` | Key algorithmic application from Day 2026-11-15. |
| [Make Costs of Paths Equal in a Binary Tree](https://leetcode.com/problems/make-costs-of-paths-equal-in-a-binary-tree/) | `LeetCode` | `Medium` | `makeCostsOfPathsEqualInABinaryTree.js` | Key algorithmic application from Day 2026-11-15. |
| [Merge In Between Linked Lists](https://leetcode.com/problems/merge-in-between-linked-lists/) | `LeetCode` | `Medium` | `mergeInBetweenLinkedLists.js` | Key algorithmic application from Day 2026-11-15. |
| [Replace Elements in an Array](https://leetcode.com/problems/replace-elements-in-an-array/) | `LeetCode` | `Medium` | `replaceElementsInAnArray.js` | Key algorithmic application from Day 2026-11-15. |
| [Minimum Number of Swaps to Make the Binary String Alternating](https://leetcode.com/problems/minimum-number-of-swaps-to-make-the-binary-string-alternating/) | `LeetCode` | `Medium` | `minimumNumberOfSwapsToMakeTheBinaryStringAlternating.js` | Key algorithmic application from Day 2026-11-15. |
| [Sebi and the highway](https://www.codechef.com/problems/SEBIHWY) | `CodeChef` | `1621` | `sebiAndTheHighway.js` | Key algorithmic application from Day 2026-11-15. |
| [Team Formation](https://www.codechef.com/problems/TEAMFOR) | `CodeChef` | `1715` | `teamFormation.js` | Key algorithmic application from Day 2026-11-15. |
| [S to T](https://www.codechef.com/problems/STOT) | `CodeChef` | `1640` | `sToT.js` | Key algorithmic application from Day 2026-11-15. |
| [Group Formation](https://www.codechef.com/problems/CONN01) | `CodeChef` | `1671` | `groupFormation.js` | Key algorithmic application from Day 2026-11-15. |
| [Christmas Factor](https://www.codechef.com/problems/CFACTOR) | `CodeChef` | `1720` | `christmasFactor.js` | Key algorithmic application from Day 2026-11-15. |
| [Buying Order (Easy)](https://www.codechef.com/problems/BUYORDEREZ) | `CodeChef` | `1718` | `buyingOrderEasy.js` | Key algorithmic application from Day 2026-11-15. |
| [Chef and Football Match](https://www.codechef.com/problems/WATCHFB) | `CodeChef` | `1700` | `chefAndFootballMatch.js` | Key algorithmic application from Day 2026-11-15. |
| [Doraemon](https://www.codechef.com/problems/CHFDORA) | `CodeChef` | `1682` | `doraemon.js` | Key algorithmic application from Day 2026-11-15. |
| [Funny Marbles](https://www.codechef.com/problems/MARBLEGF) | `CodeChef` | `1742` | `funnyMarbles.js` | Key algorithmic application from Day 2026-11-15. |
| [MaxEdges](https://www.codechef.com/problems/MAXEDGES) | `CodeChef` | `1618` | `maxEdges.js` | Key algorithmic application from Day 2026-11-15. |
| [Real obtuse](https://www.codechef.com/problems/OBTTRNGL) | `CodeChef` | `1647` | `realObtuse.js` | Key algorithmic application from Day 2026-11-15. |
| [Problem Sort](https://www.codechef.com/problems/PROBLEMS) | `CodeChef` | `1601` | `problemSort.js` | Key algorithmic application from Day 2026-11-15. |
| [Birthday Gifts](https://www.codechef.com/problems/TWINGFT) | `CodeChef` | `1613` | `birthdayGifts.js` | Key algorithmic application from Day 2026-11-15. |
| [Deleting Adjacent (Easy)](https://www.codechef.com/problems/DELADJ) | `CodeChef` | `1698` | `deletingAdjacentEasy.js` | Key algorithmic application from Day 2026-11-15. |
| [Triple Xor](https://www.codechef.com/problems/ABCXOR) | `CodeChef` | `1626` | `tripleXor.js` | Key algorithmic application from Day 2026-11-15. |
| [Difference Sorting](https://www.codechef.com/problems/DIFST) | `CodeChef` | `1660` | `differenceSorting.js` | Key algorithmic application from Day 2026-11-15. |
| [Magical Girl and Colored Liquid Potions](https://www.codechef.com/problems/PRPOTION) | `CodeChef` | `1609` | `magicalGirlAndColoredLiquidPotions.js` | Key algorithmic application from Day 2026-11-15. |
| [Binary Construction](https://www.codechef.com/problems/BINCON) | `CodeChef` | `1623` | `binaryConstruction.js` | Key algorithmic application from Day 2026-11-15. |
| [Zombie and the Caves](https://www.codechef.com/problems/ZOMCAV) | `CodeChef` | `1661` | `zombieAndTheCaves.js` | Key algorithmic application from Day 2026-11-15. |
| [Houses and Restaurants](https://www.codechef.com/problems/RHOUSE) | `CodeChef` | `1741` | `housesAndRestaurants.js` | Key algorithmic application from Day 2026-11-15. |
| [Fixed Weight](https://www.codechef.com/problems/FIXWEIGHT) | `CodeChef` | `1686` | `fixedWeight.js` | Key algorithmic application from Day 2026-11-15. |
| [Salesman Travels](https://www.codechef.com/problems/SLMNTRV) | `CodeChef` | `1668` | `salesmanTravels.js` | Key algorithmic application from Day 2026-11-15. |
| [Break Free](https://www.codechef.com/problems/REMOSET) | `CodeChef` | `1612` | `breakFree.js` | Key algorithmic application from Day 2026-11-15. |
| [Weird Subarrays](https://www.codechef.com/problems/WEIRDSUBARR) | `CodeChef` | `1739` | `weirdSubarrays.js` | Key algorithmic application from Day 2026-11-15. |
| [Mixi Game](https://www.codechef.com/problems/MIXGA) | `CodeChef` | `1637` | `mixiGame.js` | Key algorithmic application from Day 2026-11-15. |
| [The Optimal Pairs](https://www.codechef.com/problems/OPTPAIRS) | `CodeChef` | `1666` | `theOptimalPairs.js` | Key algorithmic application from Day 2026-11-15. |
| [Meet In The Median](https://www.codechef.com/problems/SUBMEDIA) | `CodeChef` | `1750` | `meetInTheMedian.js` | Key algorithmic application from Day 2026-11-15. |
| [Ada Bishop 2](https://www.codechef.com/problems/ADASHOP2) | `CodeChef` | `1671` | `adaBishop2.js` | Key algorithmic application from Day 2026-11-15. |
| [Team Name](https://www.codechef.com/problems/TEAMNAME) | `CodeChef` | `1748` | `teamName.js` | Key algorithmic application from Day 2026-11-15. |
| [Encrypt Value](https://www.codechef.com/problems/ENV) | `CodeChef` | `1633` | `encryptValue.js` | Key algorithmic application from Day 2026-11-15. |
| [Let us construct palindrome](https://www.codechef.com/problems/PRPALN) | `CodeChef` | `1620` | `letUsConstructPalindrome.js` | Key algorithmic application from Day 2026-11-15. |
| [Cinema Cashier](https://codeforces.com/problemset/problem/10/B) | `Codeforces` | `1500` | `cinemaCashier.js` | Key algorithmic application from Day 2026-11-16. |
| [Magic Powder - 2](https://codeforces.com/problemset/problem/670/D2) | `Codeforces` | `1500` | `magicPowder2.js` | Key algorithmic application from Day 2026-11-16. |
| [Restoring the Permutation](https://codeforces.com/problemset/problem/1506/E) | `Codeforces` | `1500` | `restoringThePermutation.js` | Key algorithmic application from Day 2026-11-16. |
| [Valera and Tubes ](https://codeforces.com/problemset/problem/441/C) | `Codeforces` | `1500` | `valeraAndTubes.js` | Key algorithmic application from Day 2026-11-16. |
| [Robot Breakout](https://codeforces.com/problemset/problem/1196/C) | `Codeforces` | `1500` | `robotBreakout.js` | Key algorithmic application from Day 2026-11-16. |
| [Music](https://codeforces.com/problemset/problem/569/A) | `Codeforces` | `1500` | `music.js` | Key algorithmic application from Day 2026-11-16. |
| [Integers Shop](https://codeforces.com/problemset/problem/1621/B) | `Codeforces` | `1500` | `integersShop.js` | Key algorithmic application from Day 2026-11-16. |
| [Removing Columns](https://codeforces.com/problemset/problem/496/C) | `Codeforces` | `1500` | `removingColumns.js` | Key algorithmic application from Day 2026-11-16. |
| [Cellular Network](https://codeforces.com/problemset/problem/702/C) | `Codeforces` | `1500` | `cellularNetwork.js` | Key algorithmic application from Day 2026-11-16. |
| [Multitasking](https://codeforces.com/problemset/problem/384/B) | `Codeforces` | `1500` | `multitasking.js` | Key algorithmic application from Day 2026-11-16. |
| [K-Complete Word](https://codeforces.com/problemset/problem/1332/C) | `Codeforces` | `1500` | `kCompleteWord.js` | Key algorithmic application from Day 2026-11-16. |
| [Maximum Submatrix 2](https://codeforces.com/problemset/problem/375/B) | `Codeforces` | `1600` | `maximumSubmatrix2.js` | Key algorithmic application from Day 2026-11-16. |
| [Basic Diplomacy](https://codeforces.com/problemset/problem/1482/C) | `Codeforces` | `1600` | `basicDiplomacy.js` | Key algorithmic application from Day 2026-11-16. |
| [Sum of Distances](https://leetcode.com/problems/sum-of-distances/) | `LeetCode` | `Medium` | `sumOfDistances.js` | Key algorithmic application from Day 2026-11-16. |
| [Binary Tree Coloring Game](https://leetcode.com/problems/binary-tree-coloring-game/) | `LeetCode` | `Medium` | `binaryTreeColoringGame.js` | Key algorithmic application from Day 2026-11-16. |
| [Append K Integers With Minimal Sum](https://leetcode.com/problems/append-k-integers-with-minimal-sum/) | `LeetCode` | `Medium` | `appendKIntegersWithMinimalSum.js` | Key algorithmic application from Day 2026-11-16. |
| [Determine the Minimum Sum of a k-avoiding Array](https://leetcode.com/problems/determine-the-minimum-sum-of-a-k-avoiding-array/) | `LeetCode` | `Medium` | `determineTheMinimumSumOfAKAvoidingArray.js` | Key algorithmic application from Day 2026-11-16. |
| [Maximum Strength of a Group](https://leetcode.com/problems/maximum-strength-of-a-group/) | `LeetCode` | `Medium` | `maximumStrengthOfAGroup.js` | Key algorithmic application from Day 2026-11-16. |
| [Largest 1-Bordered Square](https://leetcode.com/problems/largest-1-bordered-square/) | `LeetCode` | `Medium` | `largest1BorderedSquare.js` | Key algorithmic application from Day 2026-11-16. |
| [Pseudo-Palindromic Paths in a Binary Tree](https://leetcode.com/problems/pseudo-palindromic-paths-in-a-binary-tree/) | `LeetCode` | `Medium` | `pseudoPalindromicPathsInABinaryTree.js` | Key algorithmic application from Day 2026-11-16. |
| [Sum Game](https://leetcode.com/problems/sum-game/) | `LeetCode` | `Medium` | `sumGame.js` | Key algorithmic application from Day 2026-11-16. |
| [Coloring A Border](https://leetcode.com/problems/coloring-a-border/) | `LeetCode` | `Medium` | `coloringABorder.js` | Key algorithmic application from Day 2026-11-16. |
| [Rotating the Box](https://leetcode.com/problems/rotating-the-box/) | `LeetCode` | `Medium` | `rotatingTheBox.js` | Key algorithmic application from Day 2026-11-16. |
| [Smallest Subsequence of Distinct Characters](https://leetcode.com/problems/smallest-subsequence-of-distinct-characters/) | `LeetCode` | `Medium` | `smallestSubsequenceOfDistinctCharacters.js` | Key algorithmic application from Day 2026-11-16. |
| [Maximum Width Ramp](https://leetcode.com/problems/maximum-width-ramp/) | `LeetCode` | `Medium` | `maximumWidthRamp.js` | Key algorithmic application from Day 2026-11-16. |
| [Minimum Seconds to Equalize a Circular Array](https://leetcode.com/problems/minimum-seconds-to-equalize-a-circular-array/) | `LeetCode` | `Medium` | `minimumSecondsToEqualizeACircularArray.js` | Key algorithmic application from Day 2026-11-16. |
| [Prime Pairs With Target Sum](https://leetcode.com/problems/prime-pairs-with-target-sum/) | `LeetCode` | `Medium` | `primePairsWithTargetSum.js` | Key algorithmic application from Day 2026-11-16. |
| [Minimum Number of Operations to Make All Array Elements Equal to 1](https://leetcode.com/problems/minimum-number-of-operations-to-make-all-array-elements-equal-to-1/) | `LeetCode` | `Medium` | `minimumNumberOfOperationsToMakeAllArrayElementsEqualTo1.js` | Key algorithmic application from Day 2026-11-16. |
| [Count Lattice Points Inside a Circle](https://leetcode.com/problems/count-lattice-points-inside-a-circle/) | `LeetCode` | `Medium` | `countLatticePointsInsideACircle.js` | Key algorithmic application from Day 2026-11-16. |
| [Count Number of Ways to Place Houses](https://leetcode.com/problems/count-number-of-ways-to-place-houses/) | `LeetCode` | `Medium` | `countNumberOfWaysToPlaceHouses.js` | Key algorithmic application from Day 2026-11-16. |
| [Find Score of an Array After Marking All Elements](https://leetcode.com/problems/find-score-of-an-array-after-marking-all-elements/) | `LeetCode` | `Medium` | `findScoreOfAnArrayAfterMarkingAllElements.js` | Key algorithmic application from Day 2026-11-16. |
| [Maximize the Topmost Element After K Moves](https://leetcode.com/problems/maximize-the-topmost-element-after-k-moves/) | `LeetCode` | `Medium` | `maximizeTheTopmostElementAfterKMoves.js` | Key algorithmic application from Day 2026-11-16. |
| [Find the Prefix Common Array of Two Arrays](https://leetcode.com/problems/find-the-prefix-common-array-of-two-arrays/) | `LeetCode` | `Medium` | `findThePrefixCommonArrayOfTwoArrays.js` | Key algorithmic application from Day 2026-11-16. |
| [Count of Interesting Subarrays](https://leetcode.com/problems/count-of-interesting-subarrays/) | `LeetCode` | `Medium` | `countOfInterestingSubarrays.js` | Key algorithmic application from Day 2026-11-16. |
| [Partition String Into Substrings With Values at Most K](https://leetcode.com/problems/partition-string-into-substrings-with-values-at-most-k/) | `LeetCode` | `Medium` | `partitionStringIntoSubstringsWithValuesAtMostK.js` | Key algorithmic application from Day 2026-11-16. |
| [Count Total Number of Colored Cells](https://leetcode.com/problems/count-total-number-of-colored-cells/) | `LeetCode` | `Medium` | `countTotalNumberOfColoredCells.js` | Key algorithmic application from Day 2026-11-16. |
| [Count the Number of Fair Pairs](https://leetcode.com/problems/count-the-number-of-fair-pairs/) | `LeetCode` | `Medium` | `countTheNumberOfFairPairs.js` | Key algorithmic application from Day 2026-11-16. |
| [Minimum Fuel Cost to Report to the Capital](https://leetcode.com/problems/minimum-fuel-cost-to-report-to-the-capital/) | `LeetCode` | `Medium` | `minimumFuelCostToReportToTheCapital.js` | Key algorithmic application from Day 2026-11-16. |
| [Length of Longest Fibonacci Subsequence](https://leetcode.com/problems/length-of-longest-fibonacci-subsequence/) | `LeetCode` | `Medium` | `lengthOfLongestFibonacciSubsequence.js` | Key algorithmic application from Day 2026-11-16. |
| [Best Team With No Conflicts](https://leetcode.com/problems/best-team-with-no-conflicts/) | `LeetCode` | `Medium` | `bestTeamWithNoConflicts.js` | Key algorithmic application from Day 2026-11-16. |
| [3-Blast Palindrome](https://www.codechef.com/problems/BLAST3) | `CodeChef` | `1699` | `p3BlastPalindrome.js` | Key algorithmic application from Day 2026-11-16. |
| [Bitwise Tuples](https://www.codechef.com/problems/BITTUP) | `CodeChef` | `1634` | `bitwiseTuples.js` | Key algorithmic application from Day 2026-11-16. |
| [Event Organizer](https://www.codechef.com/problems/MAXCOMP) | `CodeChef` | `1611` | `eventOrganizer.js` | Key algorithmic application from Day 2026-11-16. |
| [Consecutive Xor](https://www.codechef.com/problems/XOR2) | `CodeChef` | `1611` | `consecutiveXor.js` | Key algorithmic application from Day 2026-11-16. |
| [Word Counting](https://www.codechef.com/problems/WCOUNT) | `CodeChef` | `1640` | `wordCounting.js` | Key algorithmic application from Day 2026-11-16. |
| [Greatest Difference ](https://www.codechef.com/problems/MAXDIFF3) | `CodeChef` | `1620` | `greatestDifference.js` | Key algorithmic application from Day 2026-11-16. |
| [Zebra Crossing](https://www.codechef.com/problems/ZEBRA) | `CodeChef` | `1626` | `zebraCrossing.js` | Key algorithmic application from Day 2026-11-16. |
| [Fake Swaps](https://www.codechef.com/problems/FAKESWAP) | `CodeChef` | `1695` | `fakeSwaps.js` | Key algorithmic application from Day 2026-11-16. |
| [Puppy and game](https://www.codechef.com/problems/PUPPYGM) | `CodeChef` | `1666` | `puppyAndGame.js` | Key algorithmic application from Day 2026-11-16. |
| [Almost Sorted Permutation](https://www.codechef.com/problems/ASP) | `CodeChef` | `1686` | `almostSortedPermutation.js` | Key algorithmic application from Day 2026-11-16. |
| [Guess the Number](https://www.codechef.com/problems/GUESSIT) | `CodeChef` | `1660` | `guessTheNumber.js` | Key algorithmic application from Day 2026-11-16. |
| [Chef and Bipartite Graphs](https://www.codechef.com/problems/ICPC16F) | `CodeChef` | `1650` | `chefAndBipartiteGraphs.js` | Key algorithmic application from Day 2026-11-16. |
| [Palindrome Counter](https://www.codechef.com/problems/PRCO) | `CodeChef` | `1650` | `palindromeCounter.js` | Key algorithmic application from Day 2026-11-16. |
| [Sridhar Likes Travelling](https://www.codechef.com/problems/TOURMAP) | `CodeChef` | `1656` | `sridharLikesTravelling.js` | Key algorithmic application from Day 2026-11-16. |
| [A Prime Conjecture](https://www.codechef.com/problems/PRIMES2) | `CodeChef` | `1619` | `aPrimeConjecture.js` | Key algorithmic application from Day 2026-11-16. |
| [Bear and Row 01](https://www.codechef.com/problems/ROWSOLD) | `CodeChef` | `1638` | `bearAndRow01.js` | Key algorithmic application from Day 2026-11-16. |
| [Same And](https://www.codechef.com/problems/SAME_AND) | `CodeChef` | `1677` | `sameAnd.js` | Key algorithmic application from Day 2026-11-16. |
| [Distinct Pairs](https://www.codechef.com/problems/DPAIRS) | `CodeChef` | `1699` | `distinctPairs.js` | Key algorithmic application from Day 2026-11-16. |
| [Charges](https://www.codechef.com/problems/CHARGES) | `CodeChef` | `1645` | `charges.js` | Key algorithmic application from Day 2026-11-16. |
| [Chef and Bulb Invention](https://www.codechef.com/problems/CHFINVNT) | `CodeChef` | `1607` | `chefAndBulbInvention.js` | Key algorithmic application from Day 2026-11-16. |
| [Just a Graph](https://www.codechef.com/problems/JAG) | `CodeChef` | `1659` | `justAGraph.js` | Key algorithmic application from Day 2026-11-16. |
| [Count Number of Peaks](https://www.codechef.com/problems/CNTPEAK) | `CodeChef` | `1628` | `countNumberOfPeaks.js` | Key algorithmic application from Day 2026-11-16. |
| [Little Elephant and Cards](https://www.codechef.com/problems/LECARDS) | `CodeChef` | `1689` | `littleElephantAndCards.js` | Key algorithmic application from Day 2026-11-16. |
| [Johnny and the Beanstalk](https://www.codechef.com/problems/A2) | `CodeChef` | `1616` | `johnnyAndTheBeanstalk.js` | Key algorithmic application from Day 2026-11-16. |
| [Recover the Sequence](https://www.codechef.com/problems/RECVSEQ) | `CodeChef` | `1694` | `recoverTheSequence.js` | Key algorithmic application from Day 2026-11-16. |
| [Subarray GCD](https://www.codechef.com/problems/SUBGCD) | `CodeChef` | `1630` | `subarrayGCD.js` | Key algorithmic application from Day 2026-11-16. |
| [Chef and Segment Game](https://www.codechef.com/problems/CHEFSEG) | `CodeChef` | `1632` | `chefAndSegmentGame.js` | Key algorithmic application from Day 2026-11-16. |
| [Chef and Piano Scales](https://www.codechef.com/problems/PIANO1) | `CodeChef` | `1606` | `chefAndPianoScales.js` | Key algorithmic application from Day 2026-11-16. |
| [Maximum Median Matching](https://www.codechef.com/problems/MEDMAXMATCH) | `CodeChef` | `1647` | `maximumMedianMatching.js` | Key algorithmic application from Day 2026-11-16. |
| [Dima and Staircase](https://codeforces.com/problemset/problem/272/C) | `Codeforces` | `1500` | `dimaAndStaircase.js` | Key algorithmic application from Day 2026-11-17. |
| [Acacius and String](https://codeforces.com/problemset/problem/1379/A) | `Codeforces` | `1500` | `acaciusAndString.js` | Key algorithmic application from Day 2026-11-17. |
| [The Party and Sweets](https://codeforces.com/problemset/problem/1158/A) | `Codeforces` | `1500` | `thePartyAndSweets.js` | Key algorithmic application from Day 2026-11-17. |
| [Solution for Cube](https://codeforces.com/problemset/problem/887/C) | `Codeforces` | `1500` | `solutionForCube.js` | Key algorithmic application from Day 2026-11-17. |
| [Convert to Ones](https://codeforces.com/problemset/problem/997/A) | `Codeforces` | `1500` | `convertToOnes.js` | Key algorithmic application from Day 2026-11-17. |
| [Easy Tape Programming](https://codeforces.com/problemset/problem/239/B) | `Codeforces` | `1500` | `easyTapeProgramming.js` | Key algorithmic application from Day 2026-11-17. |
| [The Robot](https://codeforces.com/problemset/problem/1468/K) | `Codeforces` | `1600` | `theRobot.js` | Key algorithmic application from Day 2026-11-17. |
| [Job Interview](https://codeforces.com/problemset/problem/1976/C) | `Codeforces` | `1600` | `jobInterview.js` | Key algorithmic application from Day 2026-11-17. |
| [Seating Arrangements (hard version) ](https://codeforces.com/problemset/problem/1566/D2) | `Codeforces` | `1600` | `seatingArrangementsHardVersion.js` | Key algorithmic application from Day 2026-11-17. |
| [Polycarp's phone book](https://codeforces.com/problemset/problem/858/D) | `Codeforces` | `1600` | `polycarpSPhoneBook.js` | Key algorithmic application from Day 2026-11-17. |
| [Find Champion II](https://leetcode.com/problems/find-champion-ii/) | `LeetCode` | `Medium` | `findChampionII.js` | Key algorithmic application from Day 2026-11-17. |
| [Most Profitable Path in a Tree](https://leetcode.com/problems/most-profitable-path-in-a-tree/) | `LeetCode` | `Medium` | `mostProfitablePathInATree.js` | Key algorithmic application from Day 2026-11-17. |
| [Minimum Time to Complete Trips](https://leetcode.com/problems/minimum-time-to-complete-trips/) | `LeetCode` | `Medium` | `minimumTimeToCompleteTrips.js` | Key algorithmic application from Day 2026-11-17. |
| [Shortest and Lexicographically Smallest Beautiful String](https://leetcode.com/problems/shortest-and-lexicographically-smallest-beautiful-string/) | `LeetCode` | `Medium` | `shortestAndLexicographicallySmallestBeautifulString.js` | Key algorithmic application from Day 2026-11-17. |
| [Minimum Number of Operations to Sort a Binary Tree by Level](https://leetcode.com/problems/minimum-number-of-operations-to-sort-a-binary-tree-by-level/) | `LeetCode` | `Medium` | `minimumNumberOfOperationsToSortABinaryTreeByLevel.js` | Key algorithmic application from Day 2026-11-17. |
| [Queries on Number of Points Inside a Circle](https://leetcode.com/problems/queries-on-number-of-points-inside-a-circle/) | `LeetCode` | `Medium` | `queriesOnNumberOfPointsInsideACircle.js` | Key algorithmic application from Day 2026-11-17. |
| [Find the Safest Path in a Grid](https://leetcode.com/problems/find-the-safest-path-in-a-grid/) | `LeetCode` | `Medium` | `findTheSafestPathInAGrid.js` | Key algorithmic application from Day 2026-11-17. |
| [Construct the Longest New String](https://leetcode.com/problems/construct-the-longest-new-string/) | `LeetCode` | `Medium` | `constructTheLongestNewString.js` | Key algorithmic application from Day 2026-11-17. |
| [Break a Palindrome](https://leetcode.com/problems/break-a-palindrome/) | `LeetCode` | `Medium` | `breakAPalindrome.js` | Key algorithmic application from Day 2026-11-17. |
| [Maximum Product of Splitted Binary Tree](https://leetcode.com/problems/maximum-product-of-splitted-binary-tree/) | `LeetCode` | `Medium` | `maximumProductOfSplittedBinaryTree.js` | Key algorithmic application from Day 2026-11-17. |
| [Ways to Split Array Into Good Subarrays](https://leetcode.com/problems/ways-to-split-array-into-good-subarrays/) | `LeetCode` | `Medium` | `waysToSplitArrayIntoGoodSubarrays.js` | Key algorithmic application from Day 2026-11-17. |
| [Count the Number of Beautiful Subarrays](https://leetcode.com/problems/count-the-number-of-beautiful-subarrays/) | `LeetCode` | `Medium` | `countTheNumberOfBeautifulSubarrays.js` | Key algorithmic application from Day 2026-11-17. |
| [Shifting Letters II](https://leetcode.com/problems/shifting-letters-ii/) | `LeetCode` | `Medium` | `shiftingLettersII.js` | Key algorithmic application from Day 2026-11-17. |
| [Distribute Candies Among Children II](https://leetcode.com/problems/distribute-candies-among-children-ii/) | `LeetCode` | `Medium` | `distributeCandiesAmongChildrenII.js` | Key algorithmic application from Day 2026-11-17. |
| [Design a Stack With Increment Operation](https://leetcode.com/problems/design-a-stack-with-increment-operation/) | `LeetCode` | `Medium` | `designAStackWithIncrementOperation.js` | Key algorithmic application from Day 2026-11-17. |
| [Design Browser History](https://leetcode.com/problems/design-browser-history/) | `LeetCode` | `Medium` | `designBrowserHistory.js` | Key algorithmic application from Day 2026-11-17. |
| [Count Unguarded Cells in the Grid](https://leetcode.com/problems/count-unguarded-cells-in-the-grid/) | `LeetCode` | `Medium` | `countUnguardedCellsInTheGrid.js` | Key algorithmic application from Day 2026-11-17. |
| [Path In Zigzag Labelled Binary Tree](https://leetcode.com/problems/path-in-zigzag-labelled-binary-tree/) | `LeetCode` | `Medium` | `pathInZigzagLabelledBinaryTree.js` | Key algorithmic application from Day 2026-11-17. |
| [First Completely Painted Row or Column](https://leetcode.com/problems/first-completely-painted-row-or-column/) | `LeetCode` | `Medium` | `firstCompletelyPaintedRowOrColumn.js` | Key algorithmic application from Day 2026-11-17. |
| [Detonate the Maximum Bombs](https://leetcode.com/problems/detonate-the-maximum-bombs/) | `LeetCode` | `Medium` | `detonateTheMaximumBombs.js` | Key algorithmic application from Day 2026-11-17. |
| [Minimum Number of Operations to Make Word K-Periodic](https://leetcode.com/problems/minimum-number-of-operations-to-make-word-k-periodic/) | `LeetCode` | `Medium` | `minimumNumberOfOperationsToMakeWordKPeriodic.js` | Key algorithmic application from Day 2026-11-17. |
| [Minimum Deletions to Make String Balanced](https://leetcode.com/problems/minimum-deletions-to-make-string-balanced/) | `LeetCode` | `Medium` | `minimumDeletionsToMakeStringBalanced.js` | Key algorithmic application from Day 2026-11-17. |
| [Pancake Sorting](https://leetcode.com/problems/pancake-sorting/) | `LeetCode` | `Medium` | `pancakeSorting.js` | Key algorithmic application from Day 2026-11-17. |
| [Smallest Range II](https://leetcode.com/problems/smallest-range-ii/) | `LeetCode` | `Medium` | `smallestRangeII.js` | Key algorithmic application from Day 2026-11-17. |
| [Divide Array in Sets of K Consecutive Numbers](https://leetcode.com/problems/divide-array-in-sets-of-k-consecutive-numbers/) | `LeetCode` | `Medium` | `divideArrayInSetsOfKConsecutiveNumbers.js` | Key algorithmic application from Day 2026-11-17. |
| [Maximum Absolute Sum of Any Subarray](https://leetcode.com/problems/maximum-absolute-sum-of-any-subarray/) | `LeetCode` | `Medium` | `maximumAbsoluteSumOfAnySubarray.js` | Key algorithmic application from Day 2026-11-17. |
| [Count Pairs of Connectable Servers in a Weighted Tree Network](https://leetcode.com/problems/count-pairs-of-connectable-servers-in-a-weighted-tree-network/) | `LeetCode` | `Medium` | `countPairsOfConnectableServersInAWeightedTreeNetwork.js` | Key algorithmic application from Day 2026-11-17. |
| [Statistics Construction](https://www.codechef.com/problems/LIKECS02) | `CodeChef` | `1666` | `statisticsConstruction.js` | Key algorithmic application from Day 2026-11-17. |
| [Planting Trees](https://www.codechef.com/problems/DEADEND) | `CodeChef` | `1656` | `plantingTrees.js` | Key algorithmic application from Day 2026-11-17. |
| [Fire Escape Routes](https://www.codechef.com/problems/FIRESC) | `CodeChef` | `1671` | `fireEscapeRoutes.js` | Key algorithmic application from Day 2026-11-17. |
| [Max Adds](https://www.codechef.com/problems/MAXADD) | `CodeChef` | `1690` | `maxAdds.js` | Key algorithmic application from Day 2026-11-17. |
| [Chef Product](https://www.codechef.com/problems/CHEFPRODUCT) | `CodeChef` | `1658` | `chefProduct.js` | Key algorithmic application from Day 2026-11-17. |
| [Chef and the XORed Number ](https://www.codechef.com/problems/XORNUBER) | `CodeChef` | `1661` | `chefAndTheXORedNumber.js` | Key algorithmic application from Day 2026-11-17. |
| [Weekend Events](https://www.codechef.com/problems/WEEKEV) | `CodeChef` | `1611` | `weekendEvents.js` | Key algorithmic application from Day 2026-11-17. |
| [Concat Sort](https://www.codechef.com/problems/CONCATSORT) | `CodeChef` | `1637` | `concatSort.js` | Key algorithmic application from Day 2026-11-17. |
| [Anti-Palindrome Queries](https://www.codechef.com/problems/ANTIPALQ) | `CodeChef` | `1688` | `antiPalindromeQueries.js` | Key algorithmic application from Day 2026-11-17. |
| [Valleys and Hills](https://www.codechef.com/problems/VANDH) | `CodeChef` | `1635` | `valleysAndHills.js` | Key algorithmic application from Day 2026-11-17. |
| [Delivery Boy](https://www.codechef.com/problems/HOMDEL) | `CodeChef` | `1616` | `deliveryBoy.js` | Key algorithmic application from Day 2026-11-17. |
| [Chef And The Hiring Event](https://www.codechef.com/problems/CHEARMY) | `CodeChef` | `1613` | `chefAndTheHiringEvent.js` | Key algorithmic application from Day 2026-11-17. |
| [Min-Max Deque (Easy)](https://www.codechef.com/problems/DEQMNMXEZ) | `CodeChef` | `1663` | `minMaxDequeEasy.js` | Key algorithmic application from Day 2026-11-17. |
| [ALIEN-OR](https://www.codechef.com/problems/ALIENOR) | `CodeChef` | `1639` | `aLIENOR.js` | Key algorithmic application from Day 2026-11-17. |
| [Bitwise Equation](https://www.codechef.com/problems/BITEQU) | `CodeChef` | `1679` | `bitwiseEquation.js` | Key algorithmic application from Day 2026-11-17. |
| [Chef and Polygons](https://www.codechef.com/problems/CHPLGNS) | `CodeChef` | `1691` | `chefAndPolygons.js` | Key algorithmic application from Day 2026-11-17. |
| [Max Out](https://www.codechef.com/problems/IOPC17C) | `CodeChef` | `1621` | `maxOut.js` | Key algorithmic application from Day 2026-11-17. |
| [Gritty Grid](https://www.codechef.com/problems/GRITGRID) | `CodeChef` | `1691` | `grittyGrid.js` | Key algorithmic application from Day 2026-11-17. |
| [OR-thodox Distinction](https://www.codechef.com/problems/ORTHODOX) | `CodeChef` | `1658` | `oRThodoxDistinction.js` | Key algorithmic application from Day 2026-11-17. |
| [Dinner by Candlelight](https://www.codechef.com/problems/DATE1) | `CodeChef` | `1647` | `dinnerByCandlelight.js` | Key algorithmic application from Day 2026-11-17. |
| [Romantic Reversals](https://www.codechef.com/problems/RMNTREV) | `CodeChef` | `1646` | `romanticReversals.js` | Key algorithmic application from Day 2026-11-17. |
| [Robot Movings](https://www.codechef.com/problems/MOVES) | `CodeChef` | `1668` | `robotMovings.js` | Key algorithmic application from Day 2026-11-17. |
| [Flip or Reverse](https://www.codechef.com/problems/FLIPREV) | `CodeChef` | `1669` | `flipOrReverse.js` | Key algorithmic application from Day 2026-11-17. |
| [Maximum MST](https://www.codechef.com/problems/MAXMST7) | `CodeChef` | `1620` | `maximumMST.js` | Key algorithmic application from Day 2026-11-17. |
| [Smart Swap](https://www.codechef.com/problems/SMSWP) | `CodeChef` | `1650` | `smartSwap.js` | Key algorithmic application from Day 2026-11-17. |
| [Construct Array](https://www.codechef.com/problems/CONSTRRAY) | `CodeChef` | `1624` | `constructArray.js` | Key algorithmic application from Day 2026-11-17. |
| [Bodybuilder](https://www.codechef.com/problems/BUILDB) | `CodeChef` | `1674` | `bodybuilder.js` | Key algorithmic application from Day 2026-11-17. |
| [XOR with smallest element](https://www.codechef.com/problems/SMALLXOR) | `CodeChef` | `1635` | `xORWithSmallestElement.js` | Key algorithmic application from Day 2026-11-17. |
| [LCA of two nodes](https://www.codechef.com/problems/TREELCA) | `CodeChef` | `1650` | `lCAOfTwoNodes.js` | Key algorithmic application from Day 2026-11-17. |
| [Different String](https://www.codechef.com/problems/DIFSTR) | `CodeChef` | `1612` | `differentString.js` | Key algorithmic application from Day 2026-11-17. |
| [Binary Table (Easy Version)](https://codeforces.com/problemset/problem/1439/A1) | `Codeforces` | `1500` | `binaryTableEasyVersion.js` | Key algorithmic application from Day 2026-11-18. |
| [Pipes](https://codeforces.com/problemset/problem/1234/C) | `Codeforces` | `1500` | `pipes.js` | Key algorithmic application from Day 2026-11-18. |
| [Turtle vs. Rabbit Race: Optimal Trainings](https://codeforces.com/problemset/problem/1933/E) | `Codeforces` | `1500` | `turtleVsRabbitRaceOptimalTrainings.js` | Key algorithmic application from Day 2026-11-18. |
| [Vanya and Label](https://codeforces.com/problemset/problem/677/C) | `Codeforces` | `1500` | `vanyaAndLabel.js` | Key algorithmic application from Day 2026-11-18. |
| [Little Girl and Maximum Sum](https://codeforces.com/problemset/problem/276/C) | `Codeforces` | `1500` | `littleGirlAndMaximumSum.js` | Key algorithmic application from Day 2026-11-18. |
| [F1 Champions](https://codeforces.com/problemset/problem/24/B) | `Codeforces` | `1500` | `f1Champions.js` | Key algorithmic application from Day 2026-11-18. |
| [Burning Midnight Oil](https://codeforces.com/problemset/problem/165/B) | `Codeforces` | `1500` | `burningMidnightOil.js` | Key algorithmic application from Day 2026-11-18. |
| [Binary String To Subsequences](https://codeforces.com/problemset/problem/1399/D) | `Codeforces` | `1500` | `binaryStringToSubsequences.js` | Key algorithmic application from Day 2026-11-18. |
| [Line Empire](https://codeforces.com/problemset/problem/1659/C) | `Codeforces` | `1500` | `lineEmpire.js` | Key algorithmic application from Day 2026-11-18. |
| [Square and Rectangles](https://codeforces.com/problemset/problem/325/A) | `Codeforces` | `1500` | `squareAndRectangles.js` | Key algorithmic application from Day 2026-11-18. |
| [Vasya and Basketball](https://codeforces.com/problemset/problem/493/C) | `Codeforces` | `1600` | `vasyaAndBasketball.js` | Key algorithmic application from Day 2026-11-18. |
| [Minimum Cost to Make Array Equalindromic](https://leetcode.com/problems/minimum-cost-to-make-array-equalindromic/) | `LeetCode` | `Medium` | `minimumCostToMakeArrayEqualindromic.js` | Key algorithmic application from Day 2026-11-18. |
| [Minimum Operations to Make Array Equal II](https://leetcode.com/problems/minimum-operations-to-make-array-equal-ii/) | `LeetCode` | `Medium` | `minimumOperationsToMakeArrayEqualII.js` | Key algorithmic application from Day 2026-11-18. |
| [Right Triangles](https://leetcode.com/problems/right-triangles/) | `LeetCode` | `Medium` | `rightTriangles.js` | Key algorithmic application from Day 2026-11-18. |
| [Find the Value of the Partition](https://leetcode.com/problems/find-the-value-of-the-partition/) | `LeetCode` | `Medium` | `findTheValueOfThePartition.js` | Key algorithmic application from Day 2026-11-18. |
| [Minimum Operations to Exceed Threshold Value II](https://leetcode.com/problems/minimum-operations-to-exceed-threshold-value-ii/) | `LeetCode` | `Medium` | `minimumOperationsToExceedThresholdValueII.js` | Key algorithmic application from Day 2026-11-18. |
| [Minimize Hamming Distance After Swap Operations](https://leetcode.com/problems/minimize-hamming-distance-after-swap-operations/) | `LeetCode` | `Medium` | `minimizeHammingDistanceAfterSwapOperations.js` | Key algorithmic application from Day 2026-11-18. |
| [Difference Between Ones and Zeros in Row and Column](https://leetcode.com/problems/difference-between-ones-and-zeros-in-row-and-column/) | `LeetCode` | `Medium` | `differenceBetweenOnesAndZerosInRowAndColumn.js` | Key algorithmic application from Day 2026-11-18. |
| [High-Access Employees](https://leetcode.com/problems/high-access-employees/) | `LeetCode` | `Medium` | `highAccessEmployees.js` | Key algorithmic application from Day 2026-11-18. |
| [Sum of Absolute Differences in a Sorted Array](https://leetcode.com/problems/sum-of-absolute-differences-in-a-sorted-array/) | `LeetCode` | `Medium` | `sumOfAbsoluteDifferencesInASortedArray.js` | Key algorithmic application from Day 2026-11-18. |
| [Maximum Number of Moves in a Grid](https://leetcode.com/problems/maximum-number-of-moves-in-a-grid/) | `LeetCode` | `Medium` | `maximumNumberOfMovesInAGrid.js` | Key algorithmic application from Day 2026-11-18. |
| [Maximum Score After Applying Operations on a Tree](https://leetcode.com/problems/maximum-score-after-applying-operations-on-a-tree/) | `LeetCode` | `Medium` | `maximumScoreAfterApplyingOperationsOnATree.js` | Key algorithmic application from Day 2026-11-18. |
| [Water Bottles II](https://leetcode.com/problems/water-bottles-ii/) | `LeetCode` | `Medium` | `waterBottlesII.js` | Key algorithmic application from Day 2026-11-18. |
| [Add Minimum Number of Rungs](https://leetcode.com/problems/add-minimum-number-of-rungs/) | `LeetCode` | `Medium` | `addMinimumNumberOfRungs.js` | Key algorithmic application from Day 2026-11-18. |
| [Minimum Jumps to Reach Home](https://leetcode.com/problems/minimum-jumps-to-reach-home/) | `LeetCode` | `Medium` | `minimumJumpsToReachHome.js` | Key algorithmic application from Day 2026-11-18. |
| [Minimum Number of Coins for Fruits](https://leetcode.com/problems/minimum-number-of-coins-for-fruits/) | `LeetCode` | `Medium` | `minimumNumberOfCoinsForFruits.js` | Key algorithmic application from Day 2026-11-18. |
| [Minimum Score by Changing Two Elements](https://leetcode.com/problems/minimum-score-by-changing-two-elements/) | `LeetCode` | `Medium` | `minimumScoreByChangingTwoElements.js` | Key algorithmic application from Day 2026-11-18. |
| [Maximize Area of Square Hole in Grid](https://leetcode.com/problems/maximize-area-of-square-hole-in-grid/) | `LeetCode` | `Medium` | `maximizeAreaOfSquareHoleInGrid.js` | Key algorithmic application from Day 2026-11-18. |
| [Maximum Points Inside the Square](https://leetcode.com/problems/maximum-points-inside-the-square/) | `LeetCode` | `Medium` | `maximumPointsInsideTheSquare.js` | Key algorithmic application from Day 2026-11-18. |
| [Largest Palindromic Number](https://leetcode.com/problems/largest-palindromic-number/) | `LeetCode` | `Medium` | `largestPalindromicNumber.js` | Key algorithmic application from Day 2026-11-18. |
| [Maximum Number of Removable Characters](https://leetcode.com/problems/maximum-number-of-removable-characters/) | `LeetCode` | `Medium` | `maximumNumberOfRemovableCharacters.js` | Key algorithmic application from Day 2026-11-18. |
| [Find the Number of Ways to Place People I](https://leetcode.com/problems/find-the-number-of-ways-to-place-people-i/) | `LeetCode` | `Medium` | `findTheNumberOfWaysToPlacePeopleI.js` | Key algorithmic application from Day 2026-11-18. |
| [Count Number of Rectangles Containing Each Point](https://leetcode.com/problems/count-number-of-rectangles-containing-each-point/) | `LeetCode` | `Medium` | `countNumberOfRectanglesContainingEachPoint.js` | Key algorithmic application from Day 2026-11-18. |
| [Where Will the Ball Fall](https://leetcode.com/problems/where-will-the-ball-fall/) | `LeetCode` | `Medium` | `whereWillTheBallFall.js` | Key algorithmic application from Day 2026-11-18. |
| [Find Beautiful Indices in the Given Array I](https://leetcode.com/problems/find-beautiful-indices-in-the-given-array-i/) | `LeetCode` | `Medium` | `findBeautifulIndicesInTheGivenArrayI.js` | Key algorithmic application from Day 2026-11-18. |
| [Minimum Sum of Mountain Triplets II](https://leetcode.com/problems/minimum-sum-of-mountain-triplets-ii/) | `LeetCode` | `Medium` | `minimumSumOfMountainTripletsII.js` | Key algorithmic application from Day 2026-11-18. |
| [All Possible Full Binary Trees](https://leetcode.com/problems/all-possible-full-binary-trees/) | `LeetCode` | `Medium` | `allPossibleFullBinaryTrees.js` | Key algorithmic application from Day 2026-11-18. |
| [Count the Number of Special Characters II](https://leetcode.com/problems/count-the-number-of-special-characters-ii/) | `LeetCode` | `Medium` | `countTheNumberOfSpecialCharactersII.js` | Key algorithmic application from Day 2026-11-18. |
| [Maximum Square Area by Removing Fences From a Field](https://leetcode.com/problems/maximum-square-area-by-removing-fences-from-a-field/) | `LeetCode` | `Medium` | `maximumSquareAreaByRemovingFencesFromAField.js` | Key algorithmic application from Day 2026-11-18. |
| [Am I a Fibonacci Number](https://www.codechef.com/problems/AMIFIB) | `CodeChef` | `1663` | `amIAFibonacciNumber.js` | Key algorithmic application from Day 2026-11-18. |
| [Fair Flipping (Easy)](https://www.codechef.com/problems/FLIP2K) | `CodeChef` | `1608` | `fairFlippingEasy.js` | Key algorithmic application from Day 2026-11-18. |
| [Even Subarray XOR](https://www.codechef.com/problems/ESUBXOR) | `CodeChef` | `1620` | `evenSubarrayXOR.js` | Key algorithmic application from Day 2026-11-18. |
| [Max And Operations](https://www.codechef.com/problems/BOP4) | `CodeChef` | `1685` | `maxAndOperations.js` | Key algorithmic application from Day 2026-11-18. |
| [Transform String](https://www.codechef.com/problems/P4_172) | `CodeChef` | `1665` | `transformString.js` | Key algorithmic application from Day 2026-11-18. |
| [Chef and Mover](https://www.codechef.com/problems/CHEFMOVR) | `CodeChef` | `1674` | `chefAndMover.js` | Key algorithmic application from Day 2026-11-18. |
| [Chef and Integers ](https://www.codechef.com/problems/INTEG) | `CodeChef` | `1642` | `chefAndIntegers.js` | Key algorithmic application from Day 2026-11-18. |
| [Permutation and Palindrome](https://www.codechef.com/problems/PERMPAL) | `CodeChef` | `1651` | `permutationAndPalindrome.js` | Key algorithmic application from Day 2026-11-18. |
| [Building Towers](https://www.codechef.com/problems/TOWERTOP) | `CodeChef` | `1693` | `buildingTowers.js` | Key algorithmic application from Day 2026-11-18. |
| [Stamps 100](https://www.codechef.com/problems/S100) | `CodeChef` | `1631` | `stamps100.js` | Key algorithmic application from Day 2026-11-18. |
| [Reservior](https://www.codechef.com/problems/RESERVOI) | `CodeChef` | `1677` | `reservior.js` | Key algorithmic application from Day 2026-11-18. |
| [UEFA Champions League](https://www.codechef.com/problems/UCL) | `CodeChef` | `1633` | `uEFAChampionsLeague.js` | Key algorithmic application from Day 2026-11-18. |
| [Chef and the Feast](https://www.codechef.com/problems/NEO01) | `CodeChef` | `1633` | `chefAndTheFeast.js` | Key algorithmic application from Day 2026-11-18. |
| [MEX-OR](https://www.codechef.com/problems/MEXOR) | `CodeChef` | `1650` | `mEXOR.js` | Key algorithmic application from Day 2026-11-18. |
| [Suffix Sort](https://www.codechef.com/problems/ICM0001) | `CodeChef` | `1692` | `suffixSort.js` | Key algorithmic application from Day 2026-11-18. |
| [Advitiya Coin](https://www.codechef.com/problems/ADC) | `CodeChef` | `1682` | `advitiyaCoin.js` | Key algorithmic application from Day 2026-11-18. |
| [Lost Primes](https://www.codechef.com/problems/L3) | `CodeChef` | `1662` | `lostPrimes.js` | Key algorithmic application from Day 2026-11-18. |
| [K Odd Sum](https://www.codechef.com/problems/ADVITIYA5) | `CodeChef` | `1614` | `kOddSum.js` | Key algorithmic application from Day 2026-11-18. |
| [Frequency Array Retrieval](https://www.codechef.com/problems/FREQARRRET) | `CodeChef` | `1654` | `frequencyArrayRetrieval.js` | Key algorithmic application from Day 2026-11-18. |
| [Valley Flattening](https://www.codechef.com/problems/VALLFLAT) | `CodeChef` | `1694` | `valleyFlattening.js` | Key algorithmic application from Day 2026-11-18. |
| [Bench Press](https://www.codechef.com/problems/BENCHP) | `CodeChef` | `1611` | `benchPress.js` | Key algorithmic application from Day 2026-11-18. |
| [Make it Divisible](https://www.codechef.com/problems/ALLDIV3) | `CodeChef` | `1689` | `makeItDivisible.js` | Key algorithmic application from Day 2026-11-18. |
| [Chef and Interesting Subsequences ](https://www.codechef.com/problems/CHEFINSQ) | `CodeChef` | `1646` | `chefAndInterestingSubsequences.js` | Key algorithmic application from Day 2026-11-18. |
| [Operations on a Matrix](https://www.codechef.com/problems/SAKTAN) | `CodeChef` | `1614` | `operationsOnAMatrix.js` | Key algorithmic application from Day 2026-11-18. |
| [SnackUp](https://www.codechef.com/problems/SNACKUP) | `CodeChef` | `1628` | `snackUp.js` | Key algorithmic application from Day 2026-11-18. |
| [Array Operations](https://www.codechef.com/problems/OPAR) | `CodeChef` | `1620` | `arrayOperations.js` | Key algorithmic application from Day 2026-11-18. |
| [No 3 Please!](https://www.codechef.com/problems/NO3P) | `CodeChef` | `1620` | `no3Please.js` | Key algorithmic application from Day 2026-11-18. |
| [Exam Cheating](https://www.codechef.com/problems/EXAMCHT) | `CodeChef` | `1639` | `examCheating.js` | Key algorithmic application from Day 2026-11-18. |
| [Uniqueness](https://codeforces.com/problemset/problem/1208/B) | `Codeforces` | `1500` | `uniqueness.js` | Key algorithmic application from Day 2026-11-19. |
| [MEX Cycle](https://codeforces.com/problemset/problem/2049/C) | `Codeforces` | `1500` | `mEXCycle.js` | Key algorithmic application from Day 2026-11-19. |
| [Special Elements](https://codeforces.com/problemset/problem/1352/E) | `Codeforces` | `1500` | `specialElements.js` | Key algorithmic application from Day 2026-11-19. |
| [New Year and Curling](https://codeforces.com/problemset/problem/908/C) | `Codeforces` | `1500` | `newYearAndCurling.js` | Key algorithmic application from Day 2026-11-19. |
| [Masha and two friends](https://codeforces.com/problemset/problem/1080/C) | `Codeforces` | `1500` | `mashaAndTwoFriends.js` | Key algorithmic application from Day 2026-11-19. |
| [Pyramid of Glasses](https://codeforces.com/problemset/problem/676/B) | `Codeforces` | `1500` | `pyramidOfGlasses.js` | Key algorithmic application from Day 2026-11-19. |
| [Five-In-a-Row](https://codeforces.com/problemset/problem/825/B) | `Codeforces` | `1600` | `fiveInARow.js` | Key algorithmic application from Day 2026-11-19. |
| [Minimum Operations to Make Binary Array Elements Equal to One II](https://leetcode.com/problems/minimum-operations-to-make-binary-array-elements-equal-to-one-ii/) | `LeetCode` | `Medium` | `minimumOperationsToMakeBinaryArrayElementsEqualToOneII.js` | Key algorithmic application from Day 2026-11-19. |
| [Find the Number of Distinct Colors Among the Balls](https://leetcode.com/problems/find-the-number-of-distinct-colors-among-the-balls/) | `LeetCode` | `Medium` | `findTheNumberOfDistinctColorsAmongTheBalls.js` | Key algorithmic application from Day 2026-11-19. |
| [Remove Zero Sum Consecutive Nodes from Linked List](https://leetcode.com/problems/remove-zero-sum-consecutive-nodes-from-linked-list/) | `LeetCode` | `Medium` | `removeZeroSumConsecutiveNodesFromLinkedList.js` | Key algorithmic application from Day 2026-11-19. |
| [All Divisions With the Highest Score of a Binary Array](https://leetcode.com/problems/all-divisions-with-the-highest-score-of-a-binary-array/) | `LeetCode` | `Medium` | `allDivisionsWithTheHighestScoreOfABinaryArray.js` | Key algorithmic application from Day 2026-11-19. |
| [Find Minimum Time to Reach Last Room I](https://leetcode.com/problems/find-minimum-time-to-reach-last-room-i/) | `LeetCode` | `Medium` | `findMinimumTimeToReachLastRoomI.js` | Key algorithmic application from Day 2026-11-19. |
| [Maximize the Number of Target Nodes After Connecting Trees I](https://leetcode.com/problems/maximize-the-number-of-target-nodes-after-connecting-trees-i/) | `LeetCode` | `Medium` | `maximizeTheNumberOfTargetNodesAfterConnectingTreesI.js` | Key algorithmic application from Day 2026-11-19. |
| [Maximum Total Reward Using Operations I](https://leetcode.com/problems/maximum-total-reward-using-operations-i/) | `LeetCode` | `Medium` | `maximumTotalRewardUsingOperationsI.js` | Key algorithmic application from Day 2026-11-19. |
| [Minimize Length of Array Using Operations](https://leetcode.com/problems/minimize-length-of-array-using-operations/) | `LeetCode` | `Medium` | `minimizeLengthOfArrayUsingOperations.js` | Key algorithmic application from Day 2026-11-19. |
| [The Number of Full Rounds You Have Played](https://leetcode.com/problems/the-number-of-full-rounds-you-have-played/) | `LeetCode` | `Medium` | `theNumberOfFullRoundsYouHavePlayed.js` | Key algorithmic application from Day 2026-11-19. |
| [Double a Number Represented as a Linked List](https://leetcode.com/problems/double-a-number-represented-as-a-linked-list/) | `LeetCode` | `Medium` | `doubleANumberRepresentedAsALinkedList.js` | Key algorithmic application from Day 2026-11-19. |
| [Egg Drop With 2 Eggs and N Floors](https://leetcode.com/problems/egg-drop-with-2-eggs-and-n-floors/) | `LeetCode` | `Medium` | `eggDropWith2EggsAndNFloors.js` | Key algorithmic application from Day 2026-11-19. |
| [Minimized Maximum of Products Distributed to Any Store](https://leetcode.com/problems/minimized-maximum-of-products-distributed-to-any-store/) | `LeetCode` | `Medium` | `minimizedMaximumOfProductsDistributedToAnyStore.js` | Key algorithmic application from Day 2026-11-19. |
| [Minimum Time to Revert Word to Initial State I](https://leetcode.com/problems/minimum-time-to-revert-word-to-initial-state-i/) | `LeetCode` | `Medium` | `minimumTimeToRevertWordToInitialStateI.js` | Key algorithmic application from Day 2026-11-19. |
| [Design an ATM Machine](https://leetcode.com/problems/design-an-atm-machine/) | `LeetCode` | `Medium` | `designAnATMMachine.js` | Key algorithmic application from Day 2026-11-19. |
| [Reachable Nodes With Restrictions](https://leetcode.com/problems/reachable-nodes-with-restrictions/) | `LeetCode` | `Medium` | `reachableNodesWithRestrictions.js` | Key algorithmic application from Day 2026-11-19. |
| [Maximum Number That Sum of the Prices Is Less Than or Equal to K](https://leetcode.com/problems/maximum-number-that-sum-of-the-prices-is-less-than-or-equal-to-k/) | `LeetCode` | `Medium` | `maximumNumberThatSumOfThePricesIsLessThanOrEqualToK.js` | Key algorithmic application from Day 2026-11-19. |
| [Corporate Flight Bookings](https://leetcode.com/problems/corporate-flight-bookings/) | `LeetCode` | `Medium` | `corporateFlightBookings.js` | Key algorithmic application from Day 2026-11-19. |
| [Most Beautiful Item for Each Query](https://leetcode.com/problems/most-beautiful-item-for-each-query/) | `LeetCode` | `Medium` | `mostBeautifulItemForEachQuery.js` | Key algorithmic application from Day 2026-11-19. |
| [Shortest Subarray With OR at Least K II](https://leetcode.com/problems/shortest-subarray-with-or-at-least-k-ii/) | `LeetCode` | `Medium` | `shortestSubarrayWithORAtLeastKII.js` | Key algorithmic application from Day 2026-11-19. |
| [Find Palindrome With Fixed Length](https://leetcode.com/problems/find-palindrome-with-fixed-length/) | `LeetCode` | `Medium` | `findPalindromeWithFixedLength.js` | Key algorithmic application from Day 2026-11-19. |
| [Maximum Difference Score in a Grid](https://leetcode.com/problems/maximum-difference-score-in-a-grid/) | `LeetCode` | `Medium` | `maximumDifferenceScoreInAGrid.js` | Key algorithmic application from Day 2026-11-19. |
| [Minimum Number of Operations to Make Array Empty](https://leetcode.com/problems/minimum-number-of-operations-to-make-array-empty/) | `LeetCode` | `Medium` | `minimumNumberOfOperationsToMakeArrayEmpty.js` | Key algorithmic application from Day 2026-11-19. |
| [Minimum Length of Anagram Concatenation](https://leetcode.com/problems/minimum-length-of-anagram-concatenation/) | `LeetCode` | `Medium` | `minimumLengthOfAnagramConcatenation.js` | Key algorithmic application from Day 2026-11-19. |
| [Find Occurrences of an Element in an Array](https://leetcode.com/problems/find-occurrences-of-an-element-in-an-array/) | `LeetCode` | `Medium` | `findOccurrencesOfAnElementInAnArray.js` | Key algorithmic application from Day 2026-11-19. |
| [Removing Minimum and Maximum From Array](https://leetcode.com/problems/removing-minimum-and-maximum-from-array/) | `LeetCode` | `Medium` | `removingMinimumAndMaximumFromArray.js` | Key algorithmic application from Day 2026-11-19. |
| [Count Ways to Group Overlapping Ranges](https://leetcode.com/problems/count-ways-to-group-overlapping-ranges/) | `LeetCode` | `Medium` | `countWaysToGroupOverlappingRanges.js` | Key algorithmic application from Day 2026-11-19. |
| [Sum of Nodes with Even-Valued Grandparent](https://leetcode.com/problems/sum-of-nodes-with-even-valued-grandparent/) | `LeetCode` | `Medium` | `sumOfNodesWithEvenValuedGrandparent.js` | Key algorithmic application from Day 2026-11-19. |
| [Count Pairs That Form a Complete Day II](https://leetcode.com/problems/count-pairs-that-form-a-complete-day-ii/) | `LeetCode` | `Medium` | `countPairsThatFormACompleteDayII.js` | Key algorithmic application from Day 2026-11-19. |
| [Maximum Energy Boost From Two Drinks](https://leetcode.com/problems/maximum-energy-boost-from-two-drinks/) | `LeetCode` | `Medium` | `maximumEnergyBoostFromTwoDrinks.js` | Key algorithmic application from Day 2026-11-19. |
| [Find The First Player to win K Games in a Row](https://leetcode.com/problems/find-the-first-player-to-win-k-games-in-a-row/) | `LeetCode` | `Medium` | `findTheFirstPlayerToWinKGamesInARow.js` | Key algorithmic application from Day 2026-11-19. |
| [Self-Destructing Strings](https://www.codechef.com/problems/SDSTRING) | `CodeChef` | `1648` | `selfDestructingStrings.js` | Key algorithmic application from Day 2026-11-19. |
| [XOR and AND](https://www.codechef.com/problems/XORAND) | `CodeChef` | `1625` | `xORAndAND.js` | Key algorithmic application from Day 2026-11-19. |
| [Minimum Incompatibility Partition](https://www.codechef.com/problems/MINP) | `CodeChef` | `1650` | `minimumIncompatibilityPartition.js` | Key algorithmic application from Day 2026-11-19. |
| [Survive in ChocoLand](https://www.codechef.com/problems/SURVIVE) | `CodeChef` | `1616` | `surviveInChocoLand.js` | Key algorithmic application from Day 2026-11-19. |
| [Chef and Water Car](https://www.codechef.com/problems/CHEFCAR) | `CodeChef` | `1683` | `chefAndWaterCar.js` | Key algorithmic application from Day 2026-11-19. |
| [Maximum Scoring Position](https://www.codechef.com/problems/MAXSCRAB) | `CodeChef` | `1675` | `maximumScoringPosition.js` | Key algorithmic application from Day 2026-11-19. |
| [Shift And Sort](https://www.codechef.com/problems/SHFSRT) | `CodeChef` | `1689` | `shiftAndSort.js` | Key algorithmic application from Day 2026-11-19. |
| [The Vowel Matrix](https://www.codechef.com/problems/VOWMTRX) | `CodeChef` | `1694` | `theVowelMatrix.js` | Key algorithmic application from Day 2026-11-19. |
| [Weirwood Trees](https://www.codechef.com/problems/MIRTREE) | `CodeChef` | `1678` | `weirwoodTrees.js` | Key algorithmic application from Day 2026-11-19. |
| [Perfect Permutation](https://www.codechef.com/problems/PERFPERM) | `CodeChef` | `1696` | `perfectPermutation.js` | Key algorithmic application from Day 2026-11-19. |
| [Chef and Balls](https://www.codechef.com/problems/CHBLLS) | `CodeChef` | `1641` | `chefAndBalls.js` | Key algorithmic application from Day 2026-11-19. |
| [Change A to B](https://www.codechef.com/problems/CHANGEXY) | `CodeChef` | `1629` | `changeAToB.js` | Key algorithmic application from Day 2026-11-19. |
| [Pairwise Xors](https://www.codechef.com/problems/XORABC) | `CodeChef` | `1609` | `pairwiseXors.js` | Key algorithmic application from Day 2026-11-19. |
| [Chef And Adjacent Sums](https://www.codechef.com/problems/CHFADJSUM) | `CodeChef` | `1604` | `chefAndAdjacentSums.js` | Key algorithmic application from Day 2026-11-19. |
| [Charlie and Prime Numbers](https://www.codechef.com/problems/CDQU1) | `CodeChef` | `1620` | `charlieAndPrimeNumbers.js` | Key algorithmic application from Day 2026-11-19. |
| [Sums in a cuboid](https://www.codechef.com/problems/CUBESUM) | `CodeChef` | `1610` | `sumsInACuboid.js` | Key algorithmic application from Day 2026-11-19. |
| [DevuLand, Dinosaurs and Laddus](https://www.codechef.com/problems/PRLADDU) | `CodeChef` | `1683` | `devuLandDinosaursAndLaddus.js` | Key algorithmic application from Day 2026-11-19. |
| [Frog Messages](https://www.codechef.com/problems/FRGMSG) | `CodeChef` | `1668` | `frogMessages.js` | Key algorithmic application from Day 2026-11-19. |
| [Product Sum Arrays (Easy)](https://www.codechef.com/problems/PRSUMARR) | `CodeChef` | `1603` | `productSumArraysEasy.js` | Key algorithmic application from Day 2026-11-19. |
| [Black&White Ring Game](https://www.codechef.com/problems/RING_GAME) | `CodeChef` | `1666` | `blackWhiteRingGame.js` | Key algorithmic application from Day 2026-11-19. |
| [Aditi and Magic Trick](https://www.codechef.com/problems/ADMAG) | `CodeChef` | `1658` | `aditiAndMagicTrick.js` | Key algorithmic application from Day 2026-11-19. |
| [Chef and Rainbow Array - 2](https://www.codechef.com/problems/RAINBOWB) | `CodeChef` | `1672` | `chefAndRainbowArray2.js` | Key algorithmic application from Day 2026-11-19. |
| [Rupsa and the Game](https://www.codechef.com/problems/RGAME) | `CodeChef` | `1692` | `rupsaAndTheGame.js` | Key algorithmic application from Day 2026-11-19. |
| [Tactical Conversion](https://www.codechef.com/problems/P4209) | `CodeChef` | `1626` | `tacticalConversion.js` | Key algorithmic application from Day 2026-11-19. |
| [Count Permutations](https://www.codechef.com/problems/CPERM) | `CodeChef` | `1650` | `countPermutations.js` | Key algorithmic application from Day 2026-11-19. |
| [Chef and Digits](https://www.codechef.com/problems/ADIGIT) | `CodeChef` | `1614` | `chefAndDigits.js` | Key algorithmic application from Day 2026-11-19. |
| [Tree Product](https://www.codechef.com/problems/TPRODUCT) | `CodeChef` | `1648` | `treeProduct.js` | Key algorithmic application from Day 2026-11-19. |
| [Paint the Wall](https://www.codechef.com/problems/PNTWLL) | `CodeChef` | `1662` | `paintTheWall.js` | Key algorithmic application from Day 2026-11-19. |
| [Find eX](https://www.codechef.com/problems/FIND_X) | `CodeChef` | `1651` | `findEX.js` | Key algorithmic application from Day 2026-11-19. |
| [Largest Rectangle in Histogram](https://www.codechef.com/problems/PREP22) | `CodeChef` | `1700` | `largestRectangleInHistogram.js` | Key algorithmic application from Day 2026-11-19. |
| [Powered Parameters](https://www.codechef.com/problems/POWPM) | `CodeChef` | `1673` | `poweredParameters.js` | Key algorithmic application from Day 2026-11-19. |
| [s-palindrome](https://codeforces.com/problemset/problem/691/B) | `Codeforces` | `1600` | `sPalindrome.js` | Key algorithmic application from Day 2026-11-20. |
| [Ancient Prophesy](https://codeforces.com/problemset/problem/260/B) | `Codeforces` | `1600` | `ancientProphesy.js` | Key algorithmic application from Day 2026-11-20. |
| [Buses Between Cities](https://codeforces.com/problemset/problem/665/A) | `Codeforces` | `1600` | `busesBetweenCities.js` | Key algorithmic application from Day 2026-11-20. |
| [Erase and Extend (Easy Version)](https://codeforces.com/problemset/problem/1537/E1) | `Codeforces` | `1600` | `eraseAndExtendEasyVersion.js` | Key algorithmic application from Day 2026-11-20. |
| [Strange Addition](https://codeforces.com/problemset/problem/305/A) | `Codeforces` | `1600` | `strangeAddition.js` | Key algorithmic application from Day 2026-11-20. |
| [Flag of Berland](https://codeforces.com/problemset/problem/837/B) | `Codeforces` | `1600` | `flagOfBerland.js` | Key algorithmic application from Day 2026-11-20. |
| [Timofey and a tree](https://codeforces.com/problemset/problem/763/A) | `Codeforces` | `1600` | `timofeyAndATree.js` | Key algorithmic application from Day 2026-11-20. |
| [Count Alternating Subarrays](https://leetcode.com/problems/count-alternating-subarrays/) | `LeetCode` | `Medium` | `countAlternatingSubarrays.js` | Key algorithmic application from Day 2026-11-20. |
| [Number of Subarrays With GCD Equal to K](https://leetcode.com/problems/number-of-subarrays-with-gcd-equal-to-k/) | `LeetCode` | `Medium` | `numberOfSubarraysWithGCDEqualToK.js` | Key algorithmic application from Day 2026-11-20. |
| [Minimum Operations to Make a Special Number](https://leetcode.com/problems/minimum-operations-to-make-a-special-number/) | `LeetCode` | `Medium` | `minimumOperationsToMakeASpecialNumber.js` | Key algorithmic application from Day 2026-11-20. |
| [Design a Number Container System](https://leetcode.com/problems/design-a-number-container-system/) | `LeetCode` | `Medium` | `designANumberContainerSystem.js` | Key algorithmic application from Day 2026-11-20. |
| [String Compression III](https://leetcode.com/problems/string-compression-iii/) | `LeetCode` | `Medium` | `stringCompressionIII.js` | Key algorithmic application from Day 2026-11-20. |
| [Maximum Good Subarray Sum](https://leetcode.com/problems/maximum-good-subarray-sum/) | `LeetCode` | `Medium` | `maximumGoodSubarraySum.js` | Key algorithmic application from Day 2026-11-20. |
| [Shortest Distance After Road Addition Queries I](https://leetcode.com/problems/shortest-distance-after-road-addition-queries-i/) | `LeetCode` | `Medium` | `shortestDistanceAfterRoadAdditionQueriesI.js` | Key algorithmic application from Day 2026-11-20. |
| [Swap Adjacent in LR String](https://leetcode.com/problems/swap-adjacent-in-lr-string/) | `LeetCode` | `Medium` | `swapAdjacentInLRString.js` | Key algorithmic application from Day 2026-11-20. |
| [Maximize Amount After Two Days of Conversions](https://leetcode.com/problems/maximize-amount-after-two-days-of-conversions/) | `LeetCode` | `Medium` | `maximizeAmountAfterTwoDaysOfConversions.js` | Key algorithmic application from Day 2026-11-20. |
| [Extra Characters in a String](https://leetcode.com/problems/extra-characters-in-a-string/) | `LeetCode` | `Medium` | `extraCharactersInAString.js` | Key algorithmic application from Day 2026-11-20. |
| [Construct the Lexicographically Largest Valid Sequence](https://leetcode.com/problems/construct-the-lexicographically-largest-valid-sequence/) | `LeetCode` | `Medium` | `constructTheLexicographicallyLargestValidSequence.js` | Key algorithmic application from Day 2026-11-20. |
| [Sliding Subarray Beauty](https://leetcode.com/problems/sliding-subarray-beauty/) | `LeetCode` | `Medium` | `slidingSubarrayBeauty.js` | Key algorithmic application from Day 2026-11-20. |
| [Find All Groups of Farmland](https://leetcode.com/problems/find-all-groups-of-farmland/) | `LeetCode` | `Medium` | `findAllGroupsOfFarmland.js` | Key algorithmic application from Day 2026-11-20. |
| [Minimum Levels to Gain More Points](https://leetcode.com/problems/minimum-levels-to-gain-more-points/) | `LeetCode` | `Medium` | `minimumLevelsToGainMorePoints.js` | Key algorithmic application from Day 2026-11-20. |
| [Longest String Chain](https://leetcode.com/problems/longest-string-chain/) | `LeetCode` | `Medium` | `longestStringChain.js` | Key algorithmic application from Day 2026-11-20. |
| [Check If a String Contains All Binary Codes of Size K](https://leetcode.com/problems/check-if-a-string-contains-all-binary-codes-of-size-k/) | `LeetCode` | `Medium` | `checkIfAStringContainsAllBinaryCodesOfSizeK.js` | Key algorithmic application from Day 2026-11-20. |
| [Find the Maximum Length of Valid Subsequence I](https://leetcode.com/problems/find-the-maximum-length-of-valid-subsequence-i/) | `LeetCode` | `Medium` | `findTheMaximumLengthOfValidSubsequenceI.js` | Key algorithmic application from Day 2026-11-20. |
| [Count Submatrices with Top-Left Element and Sum Less Than k](https://leetcode.com/problems/count-submatrices-with-top-left-element-and-sum-less-than-k/) | `LeetCode` | `Medium` | `countSubmatricesWithTopLeftElementAndSumLessThanK.js` | Key algorithmic application from Day 2026-11-20. |
| [Find the Largest Area of Square Inside Two Rectangles](https://leetcode.com/problems/find-the-largest-area-of-square-inside-two-rectangles/) | `LeetCode` | `Medium` | `findTheLargestAreaOfSquareInsideTwoRectangles.js` | Key algorithmic application from Day 2026-11-20. |
| [Find Xor-Beauty of Array](https://leetcode.com/problems/find-xor-beauty-of-array/) | `LeetCode` | `Medium` | `findXorBeautyOfArray.js` | Key algorithmic application from Day 2026-11-20. |
| [Balance a Binary Search Tree](https://leetcode.com/problems/balance-a-binary-search-tree/) | `LeetCode` | `Medium` | `balanceABinarySearchTree.js` | Key algorithmic application from Day 2026-11-20. |
| [Collecting Chocolates](https://leetcode.com/problems/collecting-chocolates/) | `LeetCode` | `Medium` | `collectingChocolates.js` | Key algorithmic application from Day 2026-11-20. |
| [Find the Substring With Maximum Cost](https://leetcode.com/problems/find-the-substring-with-maximum-cost/) | `LeetCode` | `Medium` | `findTheSubstringWithMaximumCost.js` | Key algorithmic application from Day 2026-11-20. |
| [Describe the Painting](https://leetcode.com/problems/describe-the-painting/) | `LeetCode` | `Medium` | `describeThePainting.js` | Key algorithmic application from Day 2026-11-20. |
| [Find a Safe Walk Through a Grid](https://leetcode.com/problems/find-a-safe-walk-through-a-grid/) | `LeetCode` | `Medium` | `findASafeWalkThroughAGrid.js` | Key algorithmic application from Day 2026-11-20. |
| [Minimum Number of Valid Strings to Form Target I](https://leetcode.com/problems/minimum-number-of-valid-strings-to-form-target-i/) | `LeetCode` | `Medium` | `minimumNumberOfValidStringsToFormTargetI.js` | Key algorithmic application from Day 2026-11-20. |
| [Lexicographically Minimum String After Removing Stars](https://leetcode.com/problems/lexicographically-minimum-string-after-removing-stars/) | `LeetCode` | `Medium` | `lexicographicallyMinimumStringAfterRemovingStars.js` | Key algorithmic application from Day 2026-11-20. |
| [Continuous Subarrays](https://leetcode.com/problems/continuous-subarrays/) | `LeetCode` | `Medium` | `continuousSubarrays.js` | Key algorithmic application from Day 2026-11-20. |
| [Minimum Array Changes to Make Differences Equal](https://leetcode.com/problems/minimum-array-changes-to-make-differences-equal/) | `LeetCode` | `Medium` | `minimumArrayChangesToMakeDifferencesEqual.js` | Key algorithmic application from Day 2026-11-20. |
| [Zero Array Transformation III](https://leetcode.com/problems/zero-array-transformation-iii/) | `LeetCode` | `Medium` | `zeroArrayTransformationIII.js` | Key algorithmic application from Day 2026-11-20. |
| [Adding Spaces to a String](https://leetcode.com/problems/adding-spaces-to-a-string/) | `LeetCode` | `Medium` | `addingSpacesToAString.js` | Key algorithmic application from Day 2026-11-20. |
| [Minimum Cost to Convert String I](https://leetcode.com/problems/minimum-cost-to-convert-string-i/) | `LeetCode` | `Medium` | `minimumCostToConvertStringI.js` | Key algorithmic application from Day 2026-11-20. |
| [Anti-Triangle](https://www.codechef.com/problems/ANTITRI) | `CodeChef` | `1627` | `antiTriangle.js` | Key algorithmic application from Day 2026-11-20. |
| [Array Rotation](https://www.codechef.com/problems/ARRROT) | `CodeChef` | `1615` | `arrayRotation.js` | Key algorithmic application from Day 2026-11-20. |
| [Beautiful Garland](https://www.codechef.com/problems/BEAUTGAR) | `CodeChef` | `1601` | `beautifulGarland.js` | Key algorithmic application from Day 2026-11-20. |
| [Coprime Range](https://www.codechef.com/problems/COPRIMEX) | `CodeChef` | `1631` | `coprimeRange.js` | Key algorithmic application from Day 2026-11-20. |
| [GCD of Prefixes](https://www.codechef.com/problems/GCDPRF) | `CodeChef` | `1617` | `gCDOfPrefixes.js` | Key algorithmic application from Day 2026-11-20. |
| [The Siruseri Sports Stadium](https://www.codechef.com/problems/STADIUM) | `CodeChef` | `1620` | `theSiruseriSportsStadium.js` | Key algorithmic application from Day 2026-11-20. |
| [Plus-Minus Split](https://www.codechef.com/problems/PSAS) | `CodeChef` | `1684` | `plusMinusSplit.js` | Key algorithmic application from Day 2026-11-20. |
| [Number Hunt](https://www.codechef.com/problems/NUMHUNT) | `CodeChef` | `1638` | `numberHunt.js` | Key algorithmic application from Day 2026-11-20. |
| [Non-Divisor Array](https://www.codechef.com/problems/DIVCOL) | `CodeChef` | `1623` | `nonDivisorArray.js` | Key algorithmic application from Day 2026-11-20. |
| [Binary Substituition](https://www.codechef.com/problems/BINARYSUB) | `CodeChef` | `1630` | `binarySubstituition.js` | Key algorithmic application from Day 2026-11-20. |
| [GCD and XOR](https://www.codechef.com/problems/GCDXOR) | `CodeChef` | `1660` | `gCDAndXOR.js` | Key algorithmic application from Day 2026-11-20. |
| [AND OR Conversion 1](https://www.codechef.com/problems/ANDOR1) | `CodeChef` | `1678` | `aNDORConversion1.js` | Key algorithmic application from Day 2026-11-20. |
| [Subarrays with length](https://www.codechef.com/problems/SUBARRAYLEN) | `CodeChef` | `1691` | `subarraysWithLength.js` | Key algorithmic application from Day 2026-11-20. |
| [Front or Back](https://www.codechef.com/problems/FRONTBACK) | `CodeChef` | `1622` | `frontOrBack.js` | Key algorithmic application from Day 2026-11-20. |
| [Sherlock and the Grid](https://www.codechef.com/problems/GRID) | `CodeChef` | `1693` | `sherlockAndTheGrid.js` | Key algorithmic application from Day 2026-11-20. |
| [Car Wash](https://www.codechef.com/problems/CARWASH) | `CodeChef` | `1513` | `carWash.js` | Key algorithmic application from Day 2026-11-20. |
| [Append Average](https://www.codechef.com/problems/AVGAPP) | `CodeChef` | `1604` | `appendAverage.js` | Key algorithmic application from Day 2026-11-20. |
| [Count Relations](https://www.codechef.com/problems/COUNTREL) | `CodeChef` | `1609` | `countRelations.js` | Key algorithmic application from Day 2026-11-20. |
| [K-Subarrays](https://www.codechef.com/problems/KSUB) | `CodeChef` | `1663` | `kSubarrays.js` | Key algorithmic application from Day 2026-11-20. |
| [Array Modification](https://www.codechef.com/problems/MARM) | `CodeChef` | `1624` | `arrayModification.js` | Key algorithmic application from Day 2026-11-20. |
| [Chef and cakes](https://www.codechef.com/problems/EGRCAKE) | `CodeChef` | `1602` | `chefAndCakes.js` | Key algorithmic application from Day 2026-11-20. |
| [Distinct Power](https://www.codechef.com/problems/DPOWER) | `CodeChef` | `1699` | `distinctPower.js` | Key algorithmic application from Day 2026-11-20. |
| [Make Him Happy](https://www.codechef.com/problems/TWODOGS) | `CodeChef` | `1659` | `makeHimHappy.js` | Key algorithmic application from Day 2026-11-20. |
| [Chain of Doughnuts](https://www.codechef.com/problems/DONUTS) | `CodeChef` | `1611` | `chainOfDoughnuts.js` | Key algorithmic application from Day 2026-11-20. |
| [Balance Zeroes and Ones](https://www.codechef.com/problems/BAL01) | `CodeChef` | `1639` | `balanceZeroesAndOnes.js` | Key algorithmic application from Day 2026-11-20. |
| [Weight of Numbers](https://www.codechef.com/problems/WGHTNUM) | `CodeChef` | `1682` | `weightOfNumbers.js` | Key algorithmic application from Day 2026-11-20. |
| [Even Path](https://codeforces.com/problemset/problem/1252/C) | `Codeforces` | `1600` | `evenPath.js` | Key algorithmic application from Day 2026-11-21. |
| [Grammar Lessons](https://codeforces.com/problemset/problem/113/A) | `Codeforces` | `1600` | `grammarLessons.js` | Key algorithmic application from Day 2026-11-21. |
| [Igor and his way to work](https://codeforces.com/problemset/problem/793/B) | `Codeforces` | `1600` | `igorAndHisWayToWork.js` | Key algorithmic application from Day 2026-11-21. |
| [Wallpaper](https://codeforces.com/problemset/problem/139/B) | `Codeforces` | `1600` | `wallpaper.js` | Key algorithmic application from Day 2026-11-21. |
| [Extract Numbers](https://codeforces.com/problemset/problem/600/A) | `Codeforces` | `1600` | `extractNumbers.js` | Key algorithmic application from Day 2026-11-21. |
| [Suspects](https://codeforces.com/problemset/problem/156/B) | `Codeforces` | `1600` | `suspects.js` | Key algorithmic application from Day 2026-11-21. |
| [Divide and Summarize](https://codeforces.com/problemset/problem/1461/D) | `Codeforces` | `1600` | `divideAndSummarize.js` | Key algorithmic application from Day 2026-11-21. |
| [System Testing](https://codeforces.com/problemset/problem/1121/C) | `Codeforces` | `1600` | `systemTesting.js` | Key algorithmic application from Day 2026-11-21. |
| [Find Indices With Index and Value Difference II](https://leetcode.com/problems/find-indices-with-index-and-value-difference-ii/) | `LeetCode` | `Medium` | `findIndicesWithIndexAndValueDifferenceII.js` | Key algorithmic application from Day 2026-11-21. |
| [Operations on Tree](https://leetcode.com/problems/operations-on-tree/) | `LeetCode` | `Medium` | `operationsOnTree.js` | Key algorithmic application from Day 2026-11-21. |
| [Maximum Multiplication Score](https://leetcode.com/problems/maximum-multiplication-score/) | `LeetCode` | `Medium` | `maximumMultiplicationScore.js` | Key algorithmic application from Day 2026-11-21. |
| [Max Consecutive Ones III](https://leetcode.com/problems/max-consecutive-ones-iii/) | `LeetCode` | `Medium` | `maxConsecutiveOnesIII.js` | Key algorithmic application from Day 2026-11-21. |
| [Count of Substrings Containing Every Vowel and K Consonants I](https://leetcode.com/problems/count-of-substrings-containing-every-vowel-and-k-consonants-i/) | `LeetCode` | `Medium` | `countOfSubstringsContainingEveryVowelAndKConsonantsI.js` | Key algorithmic application from Day 2026-11-21. |
| [Query Kth Smallest Trimmed Number](https://leetcode.com/problems/query-kth-smallest-trimmed-number/) | `LeetCode` | `Medium` | `queryKthSmallestTrimmedNumber.js` | Key algorithmic application from Day 2026-11-21. |
| [Movement of Robots](https://leetcode.com/problems/movement-of-robots/) | `LeetCode` | `Medium` | `movementOfRobots.js` | Key algorithmic application from Day 2026-11-21. |
| [Sum of Numbers With Units Digit K](https://leetcode.com/problems/sum-of-numbers-with-units-digit-k/) | `LeetCode` | `Medium` | `sumOfNumbersWithUnitsDigitK.js` | Key algorithmic application from Day 2026-11-21. |
| [Count Complete Subarrays in an Array](https://leetcode.com/problems/count-complete-subarrays-in-an-array/) | `LeetCode` | `Medium` | `countCompleteSubarraysInAnArray.js` | Key algorithmic application from Day 2026-11-21. |
| [Minimum Deletions to Make Array Beautiful](https://leetcode.com/problems/minimum-deletions-to-make-array-beautiful/) | `LeetCode` | `Medium` | `minimumDeletionsToMakeArrayBeautiful.js` | Key algorithmic application from Day 2026-11-21. |
| [Minimum Size Subarray in Infinite Array](https://leetcode.com/problems/minimum-size-subarray-in-infinite-array/) | `LeetCode` | `Medium` | `minimumSizeSubarrayInInfiniteArray.js` | Key algorithmic application from Day 2026-11-21. |
| [Regions Cut By Slashes](https://leetcode.com/problems/regions-cut-by-slashes/) | `LeetCode` | `Medium` | `regionsCutBySlashes.js` | Key algorithmic application from Day 2026-11-21. |
| [Make K-Subarray Sums Equal](https://leetcode.com/problems/make-k-subarray-sums-equal/) | `LeetCode` | `Medium` | `makeKSubarraySumsEqual.js` | Key algorithmic application from Day 2026-11-21. |
| [Minimum Moves to Spread Stones Over Grid](https://leetcode.com/problems/minimum-moves-to-spread-stones-over-grid/) | `LeetCode` | `Medium` | `minimumMovesToSpreadStonesOverGrid.js` | Key algorithmic application from Day 2026-11-21. |
| [Restore the Array From Adjacent Pairs](https://leetcode.com/problems/restore-the-array-from-adjacent-pairs/) | `LeetCode` | `Medium` | `restoreTheArrayFromAdjacentPairs.js` | Key algorithmic application from Day 2026-11-21. |
| [New 21 Game](https://leetcode.com/problems/new-21-game/) | `LeetCode` | `Medium` | `new21Game.js` | Key algorithmic application from Day 2026-11-21. |
| [Sum in a Matrix](https://leetcode.com/problems/sum-in-a-matrix/) | `LeetCode` | `Medium` | `sumInAMatrix.js` | Key algorithmic application from Day 2026-11-21. |
| [Alternating Groups II](https://leetcode.com/problems/alternating-groups-ii/) | `LeetCode` | `Medium` | `alternatingGroupsII.js` | Key algorithmic application from Day 2026-11-21. |
| [House Robber IV](https://leetcode.com/problems/house-robber-iv/) | `LeetCode` | `Medium` | `houseRobberIV.js` | Key algorithmic application from Day 2026-11-21. |
| [Minimum Operations to Reduce an Integer to 0](https://leetcode.com/problems/minimum-operations-to-reduce-an-integer-to-0/) | `LeetCode` | `Medium` | `minimumOperationsToReduceAnIntegerTo0.js` | Key algorithmic application from Day 2026-11-21. |
| [Smallest Missing Non-negative Integer After Operations](https://leetcode.com/problems/smallest-missing-non-negative-integer-after-operations/) | `LeetCode` | `Medium` | `smallestMissingNonNegativeIntegerAfterOperations.js` | Key algorithmic application from Day 2026-11-21. |
| [Maximum Subarray Sum With Length Divisible by K](https://leetcode.com/problems/maximum-subarray-sum-with-length-divisible-by-k/) | `LeetCode` | `Medium` | `maximumSubarraySumWithLengthDivisibleByK.js` | Key algorithmic application from Day 2026-11-21. |
| [Ugly Number III](https://leetcode.com/problems/ugly-number-iii/) | `LeetCode` | `Medium` | `uglyNumberIII.js` | Key algorithmic application from Day 2026-11-21. |
| [Task Scheduler II](https://leetcode.com/problems/task-scheduler-ii/) | `LeetCode` | `Medium` | `taskSchedulerII.js` | Key algorithmic application from Day 2026-11-21. |
| [Number of Good Ways to Split a String](https://leetcode.com/problems/number-of-good-ways-to-split-a-string/) | `LeetCode` | `Medium` | `numberOfGoodWaysToSplitAString.js` | Key algorithmic application from Day 2026-11-21. |
| [Greedy Candidates](https://www.codechef.com/problems/GCAC) | `CodeChef` | `1678` | `greedyCandidates.js` | Key algorithmic application from Day 2026-11-21. |
| [Mirror Swaps](https://www.codechef.com/problems/MIRRORSWAP) | `CodeChef` | `1699` | `mirrorSwaps.js` | Key algorithmic application from Day 2026-11-21. |
| [Pogo Stick Competition](https://www.codechef.com/problems/POGOSTCK) | `CodeChef` | `1685` | `pogoStickCompetition.js` | Key algorithmic application from Day 2026-11-21. |
| [Can you reach](https://www.codechef.com/problems/FRMN) | `CodeChef` | `1697` | `canYouReach.js` | Key algorithmic application from Day 2026-11-21. |
| [Forgot Password](https://www.codechef.com/problems/FORGETPW) | `CodeChef` | `1686` | `forgotPassword.js` | Key algorithmic application from Day 2026-11-21. |
| [OR Matrix](https://www.codechef.com/problems/ORMATRIX) | `CodeChef` | `1656` | `oRMatrix.js` | Key algorithmic application from Day 2026-11-21. |
| [Array Swaps](https://www.codechef.com/problems/UWCOI21B) | `CodeChef` | `1619` | `arraySwaps.js` | Key algorithmic application from Day 2026-11-21. |
| [Decomposition Reaction](https://www.codechef.com/problems/DCP) | `CodeChef` | `1632` | `decompositionReaction.js` | Key algorithmic application from Day 2026-11-21. |
| [Range Assign, Number of Distinct Elements Minimize](https://www.codechef.com/problems/RANGEASSIGN) | `CodeChef` | `1648` | `rangeAssignNumberOfDistinctElementsMinimize.js` | Key algorithmic application from Day 2026-11-21. |
| [College Life 5](https://www.codechef.com/problems/COLGLF5) | `CodeChef` | `1651` | `collegeLife5.js` | Key algorithmic application from Day 2026-11-21. |
| [Penalty Shoot-out](https://www.codechef.com/problems/CPLAY) | `CodeChef` | `1609` | `penaltyShootOut.js` | Key algorithmic application from Day 2026-11-21. |
| [Array sorting](https://www.codechef.com/problems/ARRSORT) | `CodeChef` | `1681` | `arraySorting.js` | Key algorithmic application from Day 2026-11-21. |
| [Minimise Maximum Subarray Sum](https://www.codechef.com/problems/MINIMISEMAX) | `CodeChef` | `1649` | `minimiseMaximumSubarraySum.js` | Key algorithmic application from Day 2026-11-21. |
| [Stacking Pancakes](https://www.codechef.com/problems/PANSTACK) | `CodeChef` | `1679` | `stackingPancakes.js` | Key algorithmic application from Day 2026-11-21. |
| [GCD Summation](https://www.codechef.com/problems/ADJG) | `CodeChef` | `1639` | `gCDSummation.js` | Key algorithmic application from Day 2026-11-21. |
| [Nice Quadrangles](https://www.codechef.com/problems/NICEQUAD) | `CodeChef` | `1680` | `niceQuadrangles.js` | Key algorithmic application from Day 2026-11-21. |
| [Help Martha](https://www.codechef.com/problems/CENS20G) | `CodeChef` | `1676` | `helpMartha.js` | Key algorithmic application from Day 2026-11-21. |
| [Divisible By 8](https://www.codechef.com/problems/DIVISIBLEBY8) | `CodeChef` | `1660` | `divisibleBy8.js` | Key algorithmic application from Day 2026-11-21. |
| [Tap Tap](https://www.codechef.com/problems/TAPTAP) | `CodeChef` | `1596` | `tapTap.js` | Key algorithmic application from Day 2026-11-21. |
| [Coloring the Grid](https://www.codechef.com/problems/CLORGIRD) | `CodeChef` | `1674` | `coloringTheGrid.js` | Key algorithmic application from Day 2026-11-21. |
| [Increasing Windows](https://www.codechef.com/problems/INCWINDOW) | `CodeChef` | `1681` | `increasingWindows.js` | Key algorithmic application from Day 2026-11-21. |
| [Team Split](https://www.codechef.com/problems/TMSLT) | `CodeChef` | `1670` | `teamSplit.js` | Key algorithmic application from Day 2026-11-21. |
| [Crazy Jumping Frogs](https://www.codechef.com/problems/FROGS_JUMP) | `CodeChef` | `1680` | `crazyJumpingFrogs.js` | Key algorithmic application from Day 2026-11-21. |
| [Reversal Maximize](https://www.codechef.com/problems/REVMX) | `CodeChef` | `1619` | `reversalMaximize.js` | Key algorithmic application from Day 2026-11-21. |
| [Multi-core Processor](https://codeforces.com/problemset/problem/411/B) | `Codeforces` | `1600` | `multiCoreProcessor.js` | Key algorithmic application from Day 2026-11-22. |
| [Decreasing String](https://codeforces.com/problemset/problem/1886/C) | `Codeforces` | `1600` | `decreasingString.js` | Key algorithmic application from Day 2026-11-22. |
| [Hits Different](https://codeforces.com/problemset/problem/1829/G) | `Codeforces` | `1600` | `hitsDifferent.js` | Key algorithmic application from Day 2026-11-22. |
| [Robot on the Board 1](https://codeforces.com/problemset/problem/1607/E) | `Codeforces` | `1600` | `robotOnTheBoard1.js` | Key algorithmic application from Day 2026-11-22. |
| [Sequence Pair Weight](https://codeforces.com/problemset/problem/1527/C) | `Codeforces` | `1600` | `sequencePairWeight.js` | Key algorithmic application from Day 2026-11-22. |
| [The Beaver's Problem - 3](https://codeforces.com/problemset/problem/207/D5) | `Codeforces` | `1600` | `theBeaverSProblem3.js` | Key algorithmic application from Day 2026-11-22. |
| [Character Blocking](https://codeforces.com/problemset/problem/1840/E) | `Codeforces` | `1600` | `characterBlocking.js` | Key algorithmic application from Day 2026-11-22. |
| [Permutation of Rows and Columns](https://codeforces.com/problemset/problem/1980/E) | `Codeforces` | `1600` | `permutationOfRowsAndColumns.js` | Key algorithmic application from Day 2026-11-22. |
| [PriceFixed](https://codeforces.com/problemset/problem/1539/D) | `Codeforces` | `1600` | `priceFixed.js` | Key algorithmic application from Day 2026-11-22. |
| [Doremy's IQ](https://codeforces.com/problemset/problem/1707/A) | `Codeforces` | `1600` | `doremySIQ.js` | Key algorithmic application from Day 2026-11-22. |
| [Longest Palindrome After Substring Concatenation I](https://leetcode.com/problems/longest-palindrome-after-substring-concatenation-i/) | `LeetCode` | `Medium` | `longestPalindromeAfterSubstringConcatenationI.js` | Key algorithmic application from Day 2026-11-22. |
| [Number of Pairs of Strings With Concatenation Equal to Target](https://leetcode.com/problems/number-of-pairs-of-strings-with-concatenation-equal-to-target/) | `LeetCode` | `Medium` | `numberOfPairsOfStringsWithConcatenationEqualToTarget.js` | Key algorithmic application from Day 2026-11-22. |
| [Count Days Without Meetings](https://leetcode.com/problems/count-days-without-meetings/) | `LeetCode` | `Medium` | `countDaysWithoutMeetings.js` | Key algorithmic application from Day 2026-11-22. |
| [Best Time to Buy and Sell Stock V](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-v/) | `LeetCode` | `Medium` | `bestTimeToBuyAndSellStockV.js` | Key algorithmic application from Day 2026-11-22. |
| [Determine if Two Strings Are Close](https://leetcode.com/problems/determine-if-two-strings-are-close/) | `LeetCode` | `Medium` | `determineIfTwoStringsAreClose.js` | Key algorithmic application from Day 2026-11-22. |
| [Maximize Active Section with Trade I](https://leetcode.com/problems/maximize-active-section-with-trade-i/) | `LeetCode` | `Medium` | `maximizeActiveSectionWithTradeI.js` | Key algorithmic application from Day 2026-11-22. |
| [Walking Robot Simulation II](https://leetcode.com/problems/walking-robot-simulation-ii/) | `LeetCode` | `Medium` | `walkingRobotSimulationII.js` | Key algorithmic application from Day 2026-11-22. |
| [Equal Sum Grid Partition I](https://leetcode.com/problems/equal-sum-grid-partition-i/) | `LeetCode` | `Medium` | `equalSumGridPartitionI.js` | Key algorithmic application from Day 2026-11-22. |
| [Find Mirror Score of a String](https://leetcode.com/problems/find-mirror-score-of-a-string/) | `LeetCode` | `Medium` | `findMirrorScoreOfAString.js` | Key algorithmic application from Day 2026-11-22. |
| [Minimum Index of a Valid Split](https://leetcode.com/problems/minimum-index-of-a-valid-split/) | `LeetCode` | `Medium` | `minimumIndexOfAValidSplit.js` | Key algorithmic application from Day 2026-11-22. |
| [Implement Router](https://leetcode.com/problems/implement-router/) | `LeetCode` | `Medium` | `implementRouter.js` | Key algorithmic application from Day 2026-11-22. |
| [Maximum Number of Alloys](https://leetcode.com/problems/maximum-number-of-alloys/) | `LeetCode` | `Medium` | `maximumNumberOfAlloys.js` | Key algorithmic application from Day 2026-11-22. |
| [Shortest Bridge](https://leetcode.com/problems/shortest-bridge/) | `LeetCode` | `Medium` | `shortestBridge.js` | Key algorithmic application from Day 2026-11-22. |
| [Find Polygon With the Largest Perimeter](https://leetcode.com/problems/find-polygon-with-the-largest-perimeter/) | `LeetCode` | `Medium` | `findPolygonWithTheLargestPerimeter.js` | Key algorithmic application from Day 2026-11-22. |
| [Minimum Number of Operations to Make Array XOR Equal to K](https://leetcode.com/problems/minimum-number-of-operations-to-make-array-xor-equal-to-k/) | `LeetCode` | `Medium` | `minimumNumberOfOperationsToMakeArrayXOREqualToK.js` | Key algorithmic application from Day 2026-11-22. |
| [Find And Replace in String](https://leetcode.com/problems/find-and-replace-in-string/) | `LeetCode` | `Medium` | `findAndReplaceInString.js` | Key algorithmic application from Day 2026-11-22. |
| [Largest Element in an Array after Merge Operations](https://leetcode.com/problems/largest-element-in-an-array-after-merge-operations/) | `LeetCode` | `Medium` | `largestElementInAnArrayAfterMergeOperations.js` | Key algorithmic application from Day 2026-11-22. |
| [Check if Strings Can be Made Equal With Operations II](https://leetcode.com/problems/check-if-strings-can-be-made-equal-with-operations-ii/) | `LeetCode` | `Medium` | `checkIfStringsCanBeMadeEqualWithOperationsII.js` | Key algorithmic application from Day 2026-11-22. |
| [Minimum Cost of a Path With Special Roads](https://leetcode.com/problems/minimum-cost-of-a-path-with-special-roads/) | `LeetCode` | `Medium` | `minimumCostOfAPathWithSpecialRoads.js` | Key algorithmic application from Day 2026-11-22. |
| [Number of Unique XOR Triplets II](https://leetcode.com/problems/number-of-unique-xor-triplets-ii/) | `LeetCode` | `Medium` | `numberOfUniqueXORTripletsII.js` | Key algorithmic application from Day 2026-11-22. |
| [Find the Maximum Number of Elements in Subset](https://leetcode.com/problems/find-the-maximum-number-of-elements-in-subset/) | `LeetCode` | `Medium` | `findTheMaximumNumberOfElementsInSubset.js` | Key algorithmic application from Day 2026-11-22. |
| [Minimum Length of String After Operations](https://leetcode.com/problems/minimum-length-of-string-after-operations/) | `LeetCode` | `Medium` | `minimumLengthOfStringAfterOperations.js` | Key algorithmic application from Day 2026-11-22. |
| [Find Minimum Cost to Remove Array Elements](https://leetcode.com/problems/find-minimum-cost-to-remove-array-elements/) | `LeetCode` | `Medium` | `findMinimumCostToRemoveArrayElements.js` | Key algorithmic application from Day 2026-11-22. |
| [Hash Divided String](https://leetcode.com/problems/hash-divided-string/) | `LeetCode` | `Medium` | `hashDividedString.js` | Key algorithmic application from Day 2026-11-22. |
| [Maximum Palindromes After Operations](https://leetcode.com/problems/maximum-palindromes-after-operations/) | `LeetCode` | `Medium` | `maximumPalindromesAfterOperations.js` | Key algorithmic application from Day 2026-11-22. |
| [Longest Turbulent Subarray](https://leetcode.com/problems/longest-turbulent-subarray/) | `LeetCode` | `Medium` | `longestTurbulentSubarray.js` | Key algorithmic application from Day 2026-11-22. |
| [Maximum Prime Difference](https://leetcode.com/problems/maximum-prime-difference/) | `LeetCode` | `Medium` | `maximumPrimeDifference.js` | Key algorithmic application from Day 2026-11-22. |
| [Uncrossed Lines](https://leetcode.com/problems/uncrossed-lines/) | `LeetCode` | `Medium` | `uncrossedLines.js` | Key algorithmic application from Day 2026-11-22. |
| [Find All Possible Stable Binary Arrays I](https://leetcode.com/problems/find-all-possible-stable-binary-arrays-i/) | `LeetCode` | `Medium` | `findAllPossibleStableBinaryArraysI.js` | Key algorithmic application from Day 2026-11-22. |
| [Count Covered Buildings](https://leetcode.com/problems/count-covered-buildings/) | `LeetCode` | `Medium` | `countCoveredBuildings.js` | Key algorithmic application from Day 2026-11-22. |
| [Minimum Increment Operations to Make Array Beautiful](https://leetcode.com/problems/minimum-increment-operations-to-make-array-beautiful/) | `LeetCode` | `Medium` | `minimumIncrementOperationsToMakeArrayBeautiful.js` | Key algorithmic application from Day 2026-11-22. |
| [Merging (Hard)](https://www.codechef.com/problems/MERGEHD) | `CodeChef` | `1847` | `mergingHard.js` | Key algorithmic application from Day 2026-11-22. |
| [Binary Mismatch](https://www.codechef.com/problems/BINMIS) | `CodeChef` | `1836` | `binaryMismatch.js` | Key algorithmic application from Day 2026-11-22. |
| [Rectangular Queries](https://www.codechef.com/problems/RECTQUER) | `CodeChef` | `1778` | `rectangularQueries.js` | Key algorithmic application from Day 2026-11-22. |
| [Cities Colours](https://www.codechef.com/problems/CITCOL) | `CodeChef` | `1787` | `citiesColours.js` | Key algorithmic application from Day 2026-11-22. |
| [Binary Shuffle](https://www.codechef.com/problems/BINSHFFL) | `CodeChef` | `1747` | `binaryShuffle.js` | Key algorithmic application from Day 2026-11-22. |
| [W String](https://www.codechef.com/problems/WSTRING) | `CodeChef` | `1809` | `wString.js` | Key algorithmic application from Day 2026-11-22. |
| [Witua and Math](https://www.codechef.com/problems/WITMATH) | `CodeChef` | `1804` | `wituaAndMath.js` | Key algorithmic application from Day 2026-11-22. |
| [Vaccine Drive](https://www.codechef.com/problems/VACCINE3) | `CodeChef` | `1731` | `vaccineDrive.js` | Key algorithmic application from Day 2026-11-22. |
| [Colored Array](https://www.codechef.com/problems/COLARR) | `CodeChef` | `1786` | `coloredArray.js` | Key algorithmic application from Day 2026-11-22. |
| [Lunchtime](https://www.codechef.com/problems/LUNCHTIM) | `CodeChef` | `1773` | `lunchtime.js` | Key algorithmic application from Day 2026-11-22. |
| [Shopping and Coins](https://www.codechef.com/problems/GTRAIN) | `CodeChef` | `1620` | `shoppingAndCoins.js` | Key algorithmic application from Day 2026-11-22. |
| [Stingy Strings](https://www.codechef.com/problems/ICL1802) | `CodeChef` | `1769` | `stingyStrings.js` | Key algorithmic application from Day 2026-11-22. |
| [Garden Game](https://www.codechef.com/problems/SGARDEN) | `CodeChef` | `1811` | `gardenGame.js` | Key algorithmic application from Day 2026-11-22. |
| [Binary Split](https://www.codechef.com/problems/BINSPLT) | `CodeChef` | `1630` | `binarySplit.js` | Key algorithmic application from Day 2026-11-22. |
| [My Fair Coins](https://www.codechef.com/problems/CSUMD) | `CodeChef` | `1744` | `myFairCoins.js` | Key algorithmic application from Day 2026-11-22. |
| [Easy Subsequence Selection](https://www.codechef.com/problems/SUBSPLAY) | `CodeChef` | `1732` | `easySubsequenceSelection.js` | Key algorithmic application from Day 2026-11-22. |
| [Resistance](https://www.codechef.com/problems/RESIST) | `CodeChef` | `1761` | `resistance.js` | Key algorithmic application from Day 2026-11-22. |
| [Adding Fractions](https://www.codechef.com/problems/ADDFRAC) | `CodeChef` | `1834` | `addingFractions.js` | Key algorithmic application from Day 2026-11-22. |
| [K-Concatenation](https://www.codechef.com/problems/KCON) | `CodeChef` | `1780` | `kConcatenation.js` | Key algorithmic application from Day 2026-11-22. |
| [Set Difference ](https://www.codechef.com/problems/SETDIFF) | `CodeChef` | `1729` | `setDifference.js` | Key algorithmic application from Day 2026-11-22. |
| [Positive array](https://www.codechef.com/problems/CIREQ) | `CodeChef` | `1620` | `positiveArray.js` | Key algorithmic application from Day 2026-11-22. |
| [Palindromic Game](https://www.codechef.com/problems/PALINGAM) | `CodeChef` | `1747` | `palindromicGame.js` | Key algorithmic application from Day 2026-11-22. |
| [Critics Special](https://www.codechef.com/problems/CRTCS) | `CodeChef` | `1780` | `criticsSpecial.js` | Key algorithmic application from Day 2026-11-22. |
| [Volcanic Eruption](https://www.codechef.com/problems/VOLCANO) | `CodeChef` | `1793` | `volcanicEruption.js` | Key algorithmic application from Day 2026-11-22. |
| [Cyclic XOR](https://www.codechef.com/problems/CYCLICXOR7) | `CodeChef` | `1663` | `cyclicXOR.js` | Key algorithmic application from Day 2026-11-22. |
| [Digit Removal](https://www.codechef.com/problems/DIGITREM) | `CodeChef` | `1754` | `digitRemoval.js` | Key algorithmic application from Day 2026-11-22. |
| [War of XORs](https://www.codechef.com/problems/XORIER) | `CodeChef` | `1713` | `warOfXORs.js` | Key algorithmic application from Day 2026-11-22. |
| [Binod](https://www.codechef.com/problems/BIN_OD) | `CodeChef` | `1776` | `binod.js` | Key algorithmic application from Day 2026-11-22. |
| [Mod Equality](https://www.codechef.com/problems/MODEQUAL) | `CodeChef` | `1842` | `modEquality.js` | Key algorithmic application from Day 2026-11-22. |
| [Subsegment Divisibility ](https://www.codechef.com/problems/SEGDIV) | `CodeChef` | `1806` | `subsegmentDivisibility.js` | Key algorithmic application from Day 2026-11-22. |
| [Door Frames](https://codeforces.com/problemset/problem/910/B) | `Codeforces` | `1600` | `doorFrames.js` | Key algorithmic application from Day 2026-11-23. |
| [Compression and Expansion](https://codeforces.com/problemset/problem/1523/C) | `Codeforces` | `1600` | `compressionAndExpansion.js` | Key algorithmic application from Day 2026-11-23. |
| [Heidi and the Turing Test (Easy)](https://codeforces.com/problemset/problem/1184/C1) | `Codeforces` | `1600` | `heidiAndTheTuringTestEasy.js` | Key algorithmic application from Day 2026-11-23. |
| [Wizards and Trolleybuses](https://codeforces.com/problemset/problem/167/A) | `Codeforces` | `1600` | `wizardsAndTrolleybuses.js` | Key algorithmic application from Day 2026-11-23. |
| [Connect Three](https://codeforces.com/problemset/problem/1085/C) | `Codeforces` | `1600` | `connectThree.js` | Key algorithmic application from Day 2026-11-23. |
| [Interactive Bulls and Cows (Easy)](https://codeforces.com/problemset/problem/753/B) | `Codeforces` | `1600` | `interactiveBullsAndCowsEasy.js` | Key algorithmic application from Day 2026-11-23. |
| [Bender Problem](https://codeforces.com/problemset/problem/28/A) | `Codeforces` | `1600` | `benderProblem.js` | Key algorithmic application from Day 2026-11-23. |
| [Shockers](https://codeforces.com/problemset/problem/906/A) | `Codeforces` | `1600` | `shockers.js` | Key algorithmic application from Day 2026-11-23. |
| [Cards Partition](https://codeforces.com/problemset/problem/2018/A) | `Codeforces` | `1600` | `cardsPartition.js` | Key algorithmic application from Day 2026-11-23. |
| [Cows and Sequence](https://codeforces.com/problemset/problem/283/A) | `Codeforces` | `1600` | `cowsAndSequence.js` | Key algorithmic application from Day 2026-11-23. |
| [Unit Conversion I](https://leetcode.com/problems/unit-conversion-i/) | `LeetCode` | `Medium` | `unitConversionI.js` | Key algorithmic application from Day 2026-11-23. |
| [Fruits Into Baskets III](https://leetcode.com/problems/fruits-into-baskets-iii/) | `LeetCode` | `Medium` | `fruitsIntoBasketsIII.js` | Key algorithmic application from Day 2026-11-23. |
| [Reduce Array Size to The Half](https://leetcode.com/problems/reduce-array-size-to-the-half/) | `LeetCode` | `Medium` | `reduceArraySizeToTheHalf.js` | Key algorithmic application from Day 2026-11-23. |
| [Maximum Matching of Players With Trainers](https://leetcode.com/problems/maximum-matching-of-players-with-trainers/) | `LeetCode` | `Medium` | `maximumMatchingOfPlayersWithTrainers.js` | Key algorithmic application from Day 2026-11-23. |
| [Count Special Subsequences](https://leetcode.com/problems/count-special-subsequences/) | `LeetCode` | `Medium` | `countSpecialSubsequences.js` | Key algorithmic application from Day 2026-11-23. |
| [Find the Number of Copy Arrays](https://leetcode.com/problems/find-the-number-of-copy-arrays/) | `LeetCode` | `Medium` | `findTheNumberOfCopyArrays.js` | Key algorithmic application from Day 2026-11-23. |
| [Minimum Division Operations to Make Array Non Decreasing](https://leetcode.com/problems/minimum-division-operations-to-make-array-non-decreasing/) | `LeetCode` | `Medium` | `minimumDivisionOperationsToMakeArrayNonDecreasing.js` | Key algorithmic application from Day 2026-11-23. |
| [Distinct Prime Factors of Product of Array](https://leetcode.com/problems/distinct-prime-factors-of-product-of-array/) | `LeetCode` | `Medium` | `distinctPrimeFactorsOfProductOfArray.js` | Key algorithmic application from Day 2026-11-23. |
| [Minimum Number of Flips to Make Binary Grid Palindromic II](https://leetcode.com/problems/minimum-number-of-flips-to-make-binary-grid-palindromic-ii/) | `LeetCode` | `Medium` | `minimumNumberOfFlipsToMakeBinaryGridPalindromicII.js` | Key algorithmic application from Day 2026-11-23. |
| [Find the Winner of an Array Game](https://leetcode.com/problems/find-the-winner-of-an-array-game/) | `LeetCode` | `Medium` | `findTheWinnerOfAnArrayGame.js` | Key algorithmic application from Day 2026-11-23. |
| [Find the Grid of Region Average](https://leetcode.com/problems/find-the-grid-of-region-average/) | `LeetCode` | `Medium` | `findTheGridOfRegionAverage.js` | Key algorithmic application from Day 2026-11-23. |
| [Sort the Matrix Diagonally](https://leetcode.com/problems/sort-the-matrix-diagonally/) | `LeetCode` | `Medium` | `sortTheMatrixDiagonally.js` | Key algorithmic application from Day 2026-11-23. |
| [Maximum Coins From K Consecutive Bags](https://leetcode.com/problems/maximum-coins-from-k-consecutive-bags/) | `LeetCode` | `Medium` | `maximumCoinsFromKConsecutiveBags.js` | Key algorithmic application from Day 2026-11-23. |
| [Count the Number of Houses at a Certain Distance I](https://leetcode.com/problems/count-the-number-of-houses-at-a-certain-distance-i/) | `LeetCode` | `Medium` | `countTheNumberOfHousesAtACertainDistanceI.js` | Key algorithmic application from Day 2026-11-23. |
| [Maximize the Profit as the Salesman](https://leetcode.com/problems/maximize-the-profit-as-the-salesman/) | `LeetCode` | `Medium` | `maximizeTheProfitAsTheSalesman.js` | Key algorithmic application from Day 2026-11-23. |
| [Minimum Operations to Write the Letter Y on a Grid](https://leetcode.com/problems/minimum-operations-to-write-the-letter-y-on-a-grid/) | `LeetCode` | `Medium` | `minimumOperationsToWriteTheLetterYOnAGrid.js` | Key algorithmic application from Day 2026-11-23. |
| [Largest Magic Square](https://leetcode.com/problems/largest-magic-square/) | `LeetCode` | `Medium` | `largestMagicSquare.js` | Key algorithmic application from Day 2026-11-23. |
| [Minimum Substring Partition of Equal Character Frequency](https://leetcode.com/problems/minimum-substring-partition-of-equal-character-frequency/) | `LeetCode` | `Medium` | `minimumSubstringPartitionOfEqualCharacterFrequency.js` | Key algorithmic application from Day 2026-11-23. |
| [Make Lexicographically Smallest Array by Swapping Elements](https://leetcode.com/problems/make-lexicographically-smallest-array-by-swapping-elements/) | `LeetCode` | `Medium` | `makeLexicographicallySmallestArrayBySwappingElements.js` | Key algorithmic application from Day 2026-11-23. |
| [Find the Power of K-Size Subarrays II](https://leetcode.com/problems/find-the-power-of-k-size-subarrays-ii/) | `LeetCode` | `Medium` | `findThePowerOfKSizeSubarraysII.js` | Key algorithmic application from Day 2026-11-23. |
| [Most Frequent IDs](https://leetcode.com/problems/most-frequent-ids/) | `LeetCode` | `Medium` | `mostFrequentIDs.js` | Key algorithmic application from Day 2026-11-23. |
| [Exam Room](https://leetcode.com/problems/exam-room/) | `LeetCode` | `Medium` | `examRoom.js` | Key algorithmic application from Day 2026-11-23. |
| [Number of Smooth Descent Periods of a Stock](https://leetcode.com/problems/number-of-smooth-descent-periods-of-a-stock/) | `LeetCode` | `Medium` | `numberOfSmoothDescentPeriodsOfAStock.js` | Key algorithmic application from Day 2026-11-23. |
| [Smallest String Starting From Leaf](https://leetcode.com/problems/smallest-string-starting-from-leaf/) | `LeetCode` | `Medium` | `smallestStringStartingFromLeaf.js` | Key algorithmic application from Day 2026-11-23. |
| [Distant Barcodes](https://leetcode.com/problems/distant-barcodes/) | `LeetCode` | `Medium` | `distantBarcodes.js` | Key algorithmic application from Day 2026-11-23. |
| [Shortest Uncommon Substring in an Array](https://leetcode.com/problems/shortest-uncommon-substring-in-an-array/) | `LeetCode` | `Medium` | `shortestUncommonSubstringInAnArray.js` | Key algorithmic application from Day 2026-11-23. |
| [Sort Matrix by Diagonals](https://leetcode.com/problems/sort-matrix-by-diagonals/) | `LeetCode` | `Medium` | `sortMatrixByDiagonals.js` | Key algorithmic application from Day 2026-11-23. |
| [Reschedule Meetings for Maximum Free Time I](https://leetcode.com/problems/reschedule-meetings-for-maximum-free-time-i/) | `LeetCode` | `Medium` | `rescheduleMeetingsForMaximumFreeTimeI.js` | Key algorithmic application from Day 2026-11-23. |
| [Partition Array to Minimize XOR](https://leetcode.com/problems/partition-array-to-minimize-xor/) | `LeetCode` | `Medium` | `partitionArrayToMinimizeXOR.js` | Key algorithmic application from Day 2026-11-23. |
| [Count Cells in Overlapping Horizontal and Vertical Substrings](https://leetcode.com/problems/count-cells-in-overlapping-horizontal-and-vertical-substrings/) | `LeetCode` | `Medium` | `countCellsInOverlappingHorizontalAndVerticalSubstrings.js` | Key algorithmic application from Day 2026-11-23. |
| [Amphibian Escape](https://www.codechef.com/problems/WELLLEFT) | `CodeChef` | `1778` | `amphibianEscape.js` | Key algorithmic application from Day 2026-11-23. |
| [Binary Nim](https://www.codechef.com/problems/BINIM) | `CodeChef` | `1727` | `binaryNim.js` | Key algorithmic application from Day 2026-11-23. |
| [Chef Loves Beautiful Strings (Easy Version)](https://www.codechef.com/problems/ZXC) | `CodeChef` | `1789` | `chefLovesBeautifulStringsEasyVersion.js` | Key algorithmic application from Day 2026-11-23. |
| [Count Good Prefixes](https://www.codechef.com/problems/GOODPREF) | `CodeChef` | `1758` | `countGoodPrefixes.js` | Key algorithmic application from Day 2026-11-23. |
| [Lumpy - The Bus Driver](https://www.codechef.com/problems/LUMPYBUS) | `CodeChef` | `1708` | `lumpyTheBusDriver.js` | Key algorithmic application from Day 2026-11-23. |
| [Too Many Candies](https://www.codechef.com/problems/ICL1903) | `CodeChef` | `1754` | `tooManyCandies.js` | Key algorithmic application from Day 2026-11-23. |
| [Online Chess](https://www.codechef.com/problems/ONCHESS) | `CodeChef` | `1778` | `onlineChess.js` | Key algorithmic application from Day 2026-11-23. |
| [Counting Inversions Revisited](https://www.codechef.com/problems/INVYCNT) | `CodeChef` | `1607` | `countingInversionsRevisited.js` | Key algorithmic application from Day 2026-11-23. |
| [Minimize Error](https://www.codechef.com/problems/MNERROR) | `CodeChef` | `1673` | `minimizeError.js` | Key algorithmic application from Day 2026-11-23. |
| [Little Elephant and Bamboo](https://www.codechef.com/problems/LEBAMBOO) | `CodeChef` | `1761` | `littleElephantAndBamboo.js` | Key algorithmic application from Day 2026-11-23. |
| [Car-pal Tunnel](https://www.codechef.com/problems/CARPTUN) | `CodeChef` | `1714` | `carPalTunnel.js` | Key algorithmic application from Day 2026-11-23. |
| [Telephone](https://www.codechef.com/problems/TELEPHN) | `CodeChef` | `1742` | `telephone.js` | Key algorithmic application from Day 2026-11-23. |
| [Snake Snaky](https://www.codechef.com/problems/SNAKY) | `CodeChef` | `1777` | `snakeSnaky.js` | Key algorithmic application from Day 2026-11-23. |
| [A Plus B Again!](https://www.codechef.com/problems/TAAPLUSB) | `CodeChef` | `1796` | `aPlusBAgain.js` | Key algorithmic application from Day 2026-11-23. |
| [Amazing Auction](https://www.codechef.com/problems/AMAZAUC) | `CodeChef` | `1715` | `amazingAuction.js` | Key algorithmic application from Day 2026-11-23. |
| [Chef and Red Black Tree](https://www.codechef.com/problems/RBTREE) | `CodeChef` | `1741` | `chefAndRedBlackTree.js` | Key algorithmic application from Day 2026-11-23. |
| [Prefix Zeros](https://www.codechef.com/problems/PREZ) | `CodeChef` | `1790` | `prefixZeros.js` | Key algorithmic application from Day 2026-11-23. |
| [Xorry 2](https://www.codechef.com/problems/XORRY2) | `CodeChef` | `1788` | `xorry2.js` | Key algorithmic application from Day 2026-11-23. |
| [Codechef Copy](https://www.codechef.com/problems/CC_COPY) | `CodeChef` | `1718` | `codechefCopy.js` | Key algorithmic application from Day 2026-11-23. |
| [Games of Wasseypur](https://www.codechef.com/problems/GAMEW) | `CodeChef` | `1741` | `gamesOfWasseypur.js` | Key algorithmic application from Day 2026-11-23. |
| [Sum of Second Max](https://www.codechef.com/problems/SUMTWOMAX) | `CodeChef` | `1711` | `sumOfSecondMax.js` | Key algorithmic application from Day 2026-11-23. |
| [Prefix Suffix Inequality](https://www.codechef.com/problems/PREFSUFF) | `CodeChef` | `1714` | `prefixSuffixInequality.js` | Key algorithmic application from Day 2026-11-23. |
| [Max Mex](https://www.codechef.com/problems/MAXMEX) | `CodeChef` | `1714` | `maxMex.js` | Key algorithmic application from Day 2026-11-23. |
| [Chefs new Pet](https://www.codechef.com/problems/HAREJUMP) | `CodeChef` | `1751` | `chefsNewPet.js` | Key algorithmic application from Day 2026-11-23. |
| [Resonance Silhouette](https://www.codechef.com/problems/RESOSIL) | `CodeChef` | `1795` | `resonanceSilhouette.js` | Key algorithmic application from Day 2026-11-23. |
| [Game on a Strip](https://www.codechef.com/problems/ARRGAME) | `CodeChef` | `1705` | `gameOnAStrip.js` | Key algorithmic application from Day 2026-11-23. |
| [Chef&#39;s Dream](https://www.codechef.com/problems/DREAM) | `CodeChef` | `1761` | `chef39SDream.js` | Key algorithmic application from Day 2026-11-23. |
| [Transformation Cost](https://www.codechef.com/problems/TRANCST) | `CodeChef` | `1723` | `transformationCost.js` | Key algorithmic application from Day 2026-11-23. |
| [Circular Dance](https://codeforces.com/problemset/problem/1095/D) | `Codeforces` | `1600` | `circularDance.js` | Key algorithmic application from Day 2026-11-24. |
| [Unusual Product](https://codeforces.com/problemset/problem/405/C) | `Codeforces` | `1600` | `unusualProduct.js` | Key algorithmic application from Day 2026-11-24. |
| [Catch Overflow!](https://codeforces.com/problemset/problem/1175/B) | `Codeforces` | `1600` | `catchOverflow.js` | Key algorithmic application from Day 2026-11-24. |
| [Permutation Game](https://codeforces.com/problemset/problem/818/B) | `Codeforces` | `1600` | `permutationGame.js` | Key algorithmic application from Day 2026-11-24. |
| [Anya and Smartphone](https://codeforces.com/problemset/problem/518/C) | `Codeforces` | `1600` | `anyaAndSmartphone.js` | Key algorithmic application from Day 2026-11-24. |
| [Perfect Keyboard](https://codeforces.com/problemset/problem/1303/C) | `Codeforces` | `1600` | `perfectKeyboard.js` | Key algorithmic application from Day 2026-11-24. |
| [Gardener and Tree](https://codeforces.com/problemset/problem/1593/E) | `Codeforces` | `1600` | `gardenerAndTree.js` | Key algorithmic application from Day 2026-11-24. |
| [Tree Cutting](https://codeforces.com/problemset/problem/1946/C) | `Codeforces` | `1600` | `treeCutting.js` | Key algorithmic application from Day 2026-11-24. |
| [Find Maximum](https://codeforces.com/problemset/problem/353/C) | `Codeforces` | `1600` | `findMaximum.js` | Key algorithmic application from Day 2026-11-24. |
| [Joty and Chocolate](https://codeforces.com/problemset/problem/678/C) | `Codeforces` | `1600` | `jotyAndChocolate.js` | Key algorithmic application from Day 2026-11-24. |
| [Darius' Wisdom](https://codeforces.com/problemset/problem/2034/D) | `Codeforces` | `1600` | `dariusWisdom.js` | Key algorithmic application from Day 2026-11-24. |
| [Max Minus Min](https://www.codechef.com/problems/MAXMIN6) | `CodeChef` | `1738` | `maxMinusMin.js` | Key algorithmic application from Day 2026-11-24. |
| [Misinterpretation](https://www.codechef.com/problems/MISINTER) | `CodeChef` | `1632` | `misinterpretation.js` | Key algorithmic application from Day 2026-11-24. |
| [Little Elephant and Order](https://www.codechef.com/problems/LUCKY10) | `CodeChef` | `1722` | `littleElephantAndOrder.js` | Key algorithmic application from Day 2026-11-24. |
| [Many Chefs](https://www.codechef.com/problems/MANYCHEF) | `CodeChef` | `1740` | `manyChefs.js` | Key algorithmic application from Day 2026-11-24. |
| [Moving Coins](https://www.codechef.com/problems/MVCOIN) | `CodeChef` | `1733` | `movingCoins.js` | Key algorithmic application from Day 2026-11-24. |
| [Find Permutation ](https://www.codechef.com/problems/FINDPERM343) | `CodeChef` | `1765` | `findPermutation.js` | Key algorithmic application from Day 2026-11-24. |
| [One Dimensional Kingdoms](https://www.codechef.com/problems/ONEKING) | `CodeChef` | `1743` | `oneDimensionalKingdoms.js` | Key algorithmic application from Day 2026-11-24. |
| [Strange Function](https://www.codechef.com/problems/ABX01) | `CodeChef` | `1789` | `strangeFunction.js` | Key algorithmic application from Day 2026-11-24. |
| [Munchys Modulo](https://www.codechef.com/problems/MUNCHMOD) | `CodeChef` | `1665` | `munchysModulo.js` | Key algorithmic application from Day 2026-11-24. |
| [Books in Library](https://www.codechef.com/problems/BILBRA) | `CodeChef` | `1720` | `booksInLibrary.js` | Key algorithmic application from Day 2026-11-24. |
| [Disjoint Non-Decreasing Array](https://www.codechef.com/problems/DISJOINTSUB) | `CodeChef` | `1754` | `disjointNonDecreasingArray.js` | Key algorithmic application from Day 2026-11-24. |
| [Minimum Cost Walk](https://www.codechef.com/problems/MINWALK) | `CodeChef` | `1750` | `minimumCostWalk.js` | Key algorithmic application from Day 2026-11-24. |
| [Average of Pairs](https://www.codechef.com/problems/AVGPR) | `CodeChef` | `1776` | `averageOfPairs.js` | Key algorithmic application from Day 2026-11-24. |
| [Minimum Platforms](https://www.codechef.com/problems/NUTANIX10) | `CodeChef` | `1620` | `minimumPlatforms.js` | Key algorithmic application from Day 2026-11-24. |
| [Permutation Mod K](https://www.codechef.com/problems/PERMMODK) | `CodeChef` | `1760` | `permutationModK.js` | Key algorithmic application from Day 2026-11-24. |
| [Chef and Codes](https://www.codechef.com/problems/CHODE) | `CodeChef` | `1703` | `chefAndCodes.js` | Key algorithmic application from Day 2026-11-24. |
| [Buying Sweets](https://www.codechef.com/problems/BUYSWEET) | `CodeChef` | `1706` | `buyingSweets.js` | Key algorithmic application from Day 2026-11-24. |
| [Monochrome Cut](https://www.codechef.com/problems/CIRCUT) | `CodeChef` | `1755` | `monochromeCut.js` | Key algorithmic application from Day 2026-11-24. |
| [Compare those strings](https://www.codechef.com/problems/STRCOMPARE) | `CodeChef` | `1756` | `compareThoseStrings.js` | Key algorithmic application from Day 2026-11-24. |
| [Art of Balance](https://www.codechef.com/problems/ARTBALAN) | `CodeChef` | `1788` | `artOfBalance.js` | Key algorithmic application from Day 2026-11-24. |
| [Vote for the Noodle Soup](https://www.codechef.com/problems/NDLVOTE) | `CodeChef` | `1766` | `voteForTheNoodleSoup.js` | Key algorithmic application from Day 2026-11-24. |
| [Sum and GCD](https://www.codechef.com/problems/SUMAGCD) | `CodeChef` | `1798` | `sumAndGCD.js` | Key algorithmic application from Day 2026-11-24. |
| [Sum of Modes](https://www.codechef.com/problems/SUMMODE) | `CodeChef` | `1734` | `sumOfModes.js` | Key algorithmic application from Day 2026-11-24. |
| [Capital Movement](https://www.codechef.com/problems/CAPIMOVE) | `CodeChef` | `1780` | `capitalMovement.js` | Key algorithmic application from Day 2026-11-24. |
| [Substring Minimum Function](https://www.codechef.com/problems/SUBMIMX) | `CodeChef` | `1778` | `substringMinimumFunction.js` | Key algorithmic application from Day 2026-11-24. |
| [The Last Problem](https://www.codechef.com/problems/TLAPM) | `CodeChef` | `1788` | `theLastProblem.js` | Key algorithmic application from Day 2026-11-24. |
| [Breaking Into Atoms](https://www.codechef.com/problems/ATOMS) | `CodeChef` | `1762` | `breakingIntoAtoms.js` | Key algorithmic application from Day 2026-11-24. |
| [Broken Life](https://www.codechef.com/problems/BRKNLIFE) | `CodeChef` | `1772` | `brokenLife.js` | Key algorithmic application from Day 2026-11-24. |
| [Hail XOR](https://www.codechef.com/problems/HXOR) | `CodeChef` | `1786` | `hailXOR.js` | Key algorithmic application from Day 2026-11-24. |
| [Beautiful Towers II](https://leetcode.com/problems/beautiful-towers-ii/) | `LeetCode` | `Medium` | `beautifulTowersII.js` | Key algorithmic application from Day 2026-11-24. |
| [Construct Smallest Number From DI String](https://leetcode.com/problems/construct-smallest-number-from-di-string/) | `LeetCode` | `Medium` | `constructSmallestNumberFromDIString.js` | Key algorithmic application from Day 2026-11-24. |
| [Find the Integer Added to Array II](https://leetcode.com/problems/find-the-integer-added-to-array-ii/) | `LeetCode` | `Medium` | `findTheIntegerAddedToArrayII.js` | Key algorithmic application from Day 2026-11-24. |
| [Most Frequent Prime](https://leetcode.com/problems/most-frequent-prime/) | `LeetCode` | `Medium` | `mostFrequentPrime.js` | Key algorithmic application from Day 2026-11-24. |
| [Divide Array Into Arrays With Max Difference](https://leetcode.com/problems/divide-array-into-arrays-with-max-difference/) | `LeetCode` | `Medium` | `divideArrayIntoArraysWithMaxDifference.js` | Key algorithmic application from Day 2026-11-24. |
| [Count Collisions of Monkeys on a Polygon](https://leetcode.com/problems/count-collisions-of-monkeys-on-a-polygon/) | `LeetCode` | `Medium` | `countCollisionsOfMonkeysOnAPolygon.js` | Key algorithmic application from Day 2026-11-24. |
| [Number of Ways to Buy Pens and Pencils](https://leetcode.com/problems/number-of-ways-to-buy-pens-and-pencils/) | `LeetCode` | `Medium` | `numberOfWaysToBuyPensAndPencils.js` | Key algorithmic application from Day 2026-11-24. |
| [Decode XORed Permutation](https://leetcode.com/problems/decode-xored-permutation/) | `LeetCode` | `Medium` | `decodeXORedPermutation.js` | Key algorithmic application from Day 2026-11-24. |
| [Special Permutations](https://leetcode.com/problems/special-permutations/) | `LeetCode` | `Medium` | `specialPermutations.js` | Key algorithmic application from Day 2026-11-24. |
| [Find Longest Special Substring That Occurs Thrice I](https://leetcode.com/problems/find-longest-special-substring-that-occurs-thrice-i/) | `LeetCode` | `Medium` | `findLongestSpecialSubstringThatOccursThriceI.js` | Key algorithmic application from Day 2026-11-24. |
| [Time Needed to Rearrange a Binary String](https://leetcode.com/problems/time-needed-to-rearrange-a-binary-string/) | `LeetCode` | `Medium` | `timeNeededToRearrangeABinaryString.js` | Key algorithmic application from Day 2026-11-24. |
| [Longest Happy String](https://leetcode.com/problems/longest-happy-string/) | `LeetCode` | `Medium` | `longestHappyString.js` | Key algorithmic application from Day 2026-11-24. |
| [Sort Vowels in a String](https://leetcode.com/problems/sort-vowels-in-a-string/) | `LeetCode` | `Medium` | `sortVowelsInAString.js` | Key algorithmic application from Day 2026-11-24. |
| [Check If Array Pairs Are Divisible by k](https://leetcode.com/problems/check-if-array-pairs-are-divisible-by-k/) | `LeetCode` | `Medium` | `checkIfArrayPairsAreDivisibleByK.js` | Key algorithmic application from Day 2026-11-24. |
| [Frequency of the Most Frequent Element](https://leetcode.com/problems/frequency-of-the-most-frequent-element/) | `LeetCode` | `Medium` | `frequencyOfTheMostFrequentElement.js` | Key algorithmic application from Day 2026-11-24. |
| [Alice and Bob Playing Flower Game](https://leetcode.com/problems/alice-and-bob-playing-flower-game/) | `LeetCode` | `Medium` | `aliceAndBobPlayingFlowerGame.js` | Key algorithmic application from Day 2026-11-24. |
| [Maximum Tastiness of Candy Basket](https://leetcode.com/problems/maximum-tastiness-of-candy-basket/) | `LeetCode` | `Medium` | `maximumTastinessOfCandyBasket.js` | Key algorithmic application from Day 2026-11-24. |
| [Smallest Value After Replacing With Sum of Prime Factors](https://leetcode.com/problems/smallest-value-after-replacing-with-sum-of-prime-factors/) | `LeetCode` | `Medium` | `smallestValueAfterReplacingWithSumOfPrimeFactors.js` | Key algorithmic application from Day 2026-11-24. |
| [Count Collisions on a Road](https://leetcode.com/problems/count-collisions-on-a-road/) | `LeetCode` | `Medium` | `countCollisionsOnARoad.js` | Key algorithmic application from Day 2026-11-24. |
| [Maximum Subsequence Score](https://leetcode.com/problems/maximum-subsequence-score/) | `LeetCode` | `Medium` | `maximumSubsequenceScore.js` | Key algorithmic application from Day 2026-11-24. |
| [Sort the Students by Their Kth Score](https://leetcode.com/problems/sort-the-students-by-their-kth-score/) | `LeetCode` | `Medium` | `sortTheStudentsByTheirKthScore.js` | Key algorithmic application from Day 2026-11-24. |
| [Find Good Days to Rob the Bank](https://leetcode.com/problems/find-good-days-to-rob-the-bank/) | `LeetCode` | `Medium` | `findGoodDaysToRobTheBank.js` | Key algorithmic application from Day 2026-11-24. |
| [Minimum Cost to Set Cooking Time](https://leetcode.com/problems/minimum-cost-to-set-cooking-time/) | `LeetCode` | `Medium` | `minimumCostToSetCookingTime.js` | Key algorithmic application from Day 2026-11-24. |
| [Count Number of Texts](https://leetcode.com/problems/count-number-of-texts/) | `LeetCode` | `Medium` | `countNumberOfTexts.js` | Key algorithmic application from Day 2026-11-24. |
| [Maximum Xor Product](https://leetcode.com/problems/maximum-xor-product/) | `LeetCode` | `Medium` | `maximumXorProduct.js` | Key algorithmic application from Day 2026-11-24. |
| [Most Popular Video Creator](https://leetcode.com/problems/most-popular-video-creator/) | `LeetCode` | `Medium` | `mostPopularVideoCreator.js` | Key algorithmic application from Day 2026-11-24. |
| [Execution of All Suffix Instructions Staying in a Grid](https://leetcode.com/problems/execution-of-all-suffix-instructions-staying-in-a-grid/) | `LeetCode` | `Medium` | `executionOfAllSuffixInstructionsStayingInAGrid.js` | Key algorithmic application from Day 2026-11-24. |
| [Stone Game VII](https://leetcode.com/problems/stone-game-vii/) | `LeetCode` | `Medium` | `stoneGameVII.js` | Key algorithmic application from Day 2026-11-24. |
| [Minimum Remove to Make Valid Parentheses](https://leetcode.com/problems/minimum-remove-to-make-valid-parentheses/) | `LeetCode` | `Medium` | `minimumRemoveToMakeValidParentheses.js` | Key algorithmic application from Day 2026-11-24. |
| [Literature Lesson](https://codeforces.com/problemset/problem/138/A) | `Codeforces` | `1600` | `literatureLesson.js` | Key algorithmic application from Day 2026-11-25. |
| [Petya and Exam](https://codeforces.com/problemset/problem/832/B) | `Codeforces` | `1600` | `petyaAndExam.js` | Key algorithmic application from Day 2026-11-25. |
| [Social Network](https://codeforces.com/problemset/problem/1609/D) | `Codeforces` | `1600` | `socialNetwork.js` | Key algorithmic application from Day 2026-11-25. |
| [Hockey](https://codeforces.com/problemset/problem/95/A) | `Codeforces` | `1600` | `hockey.js` | Key algorithmic application from Day 2026-11-25. |
| [Martian Clock](https://codeforces.com/problemset/problem/149/B) | `Codeforces` | `1600` | `martianClock.js` | Key algorithmic application from Day 2026-11-25. |
| [Colored Portals](https://codeforces.com/problemset/problem/2004/D) | `Codeforces` | `1600` | `coloredPortals.js` | Key algorithmic application from Day 2026-11-25. |
| [Greedy Merchants](https://codeforces.com/problemset/problem/178/B2) | `Codeforces` | `1600` | `greedyMerchants.js` | Key algorithmic application from Day 2026-11-25. |
| [Final Countdown](https://codeforces.com/problemset/problem/1932/E) | `Codeforces` | `1600` | `finalCountdown.js` | Key algorithmic application from Day 2026-11-25. |
| [Cat Party (Hard Edition)](https://codeforces.com/problemset/problem/1163/B2) | `Codeforces` | `1600` | `catPartyHardEdition.js` | Key algorithmic application from Day 2026-11-25. |
| [DZY Loves Sequences](https://codeforces.com/problemset/problem/446/A) | `Codeforces` | `1600` | `dZYLovesSequences.js` | Key algorithmic application from Day 2026-11-25. |
| [The Same Calendar](https://codeforces.com/problemset/problem/678/B) | `Codeforces` | `1600` | `theSameCalendar.js` | Key algorithmic application from Day 2026-11-25. |
| [Umka and a Long Flight](https://codeforces.com/problemset/problem/1811/D) | `Codeforces` | `1600` | `umkaAndALongFlight.js` | Key algorithmic application from Day 2026-11-25. |
| [Long Path](https://codeforces.com/problemset/problem/407/B) | `Codeforces` | `1600` | `longPath.js` | Key algorithmic application from Day 2026-11-25. |
| [Sasha and a Bit of Relax](https://codeforces.com/problemset/problem/1109/A) | `Codeforces` | `1600` | `sashaAndABitOfRelax.js` | Key algorithmic application from Day 2026-11-25. |
| [Car Repair Shop](https://codeforces.com/problemset/problem/730/G) | `Codeforces` | `1600` | `carRepairShop.js` | Key algorithmic application from Day 2026-11-25. |
| [Minimum Subarray Length With Distinct Sum At Least K](https://leetcode.com/problems/minimum-subarray-length-with-distinct-sum-at-least-k/) | `LeetCode` | `Medium` | `minimumSubarrayLengthWithDistinctSumAtLeastK.js` | Key algorithmic application from Day 2026-11-25. |
| [Earliest Second to Mark Indices I](https://leetcode.com/problems/earliest-second-to-mark-indices-i/) | `LeetCode` | `Medium` | `earliestSecondToMarkIndicesI.js` | Key algorithmic application from Day 2026-11-25. |
| [Maximum Points After Enemy Battles](https://leetcode.com/problems/maximum-points-after-enemy-battles/) | `LeetCode` | `Medium` | `maximumPointsAfterEnemyBattles.js` | Key algorithmic application from Day 2026-11-25. |
| [Maximize Score of Numbers in Ranges](https://leetcode.com/problems/maximize-score-of-numbers-in-ranges/) | `LeetCode` | `Medium` | `maximizeScoreOfNumbersInRanges.js` | Key algorithmic application from Day 2026-11-25. |
| [Minimum Array Sum](https://leetcode.com/problems/minimum-array-sum/) | `LeetCode` | `Medium` | `minimumArraySum.js` | Key algorithmic application from Day 2026-11-25. |
| [Find Maximum Area of a Triangle](https://leetcode.com/problems/find-maximum-area-of-a-triangle/) | `LeetCode` | `Medium` | `findMaximumAreaOfATriangle.js` | Key algorithmic application from Day 2026-11-25. |
| [Find the Minimum Amount of Time to Brew Potions](https://leetcode.com/problems/find-the-minimum-amount-of-time-to-brew-potions/) | `LeetCode` | `Medium` | `findTheMinimumAmountOfTimeToBrewPotions.js` | Key algorithmic application from Day 2026-11-25. |
| [Power Grid Maintenance](https://leetcode.com/problems/power-grid-maintenance/) | `LeetCode` | `Medium` | `powerGridMaintenance.js` | Key algorithmic application from Day 2026-11-25. |
| [XOR After Range Multiplication Queries I](https://leetcode.com/problems/xor-after-range-multiplication-queries-i/) | `LeetCode` | `Medium` | `xORAfterRangeMultiplicationQueriesI.js` | Key algorithmic application from Day 2026-11-25. |
| [Split Array Into Maximum Number of Subarrays](https://leetcode.com/problems/split-array-into-maximum-number-of-subarrays/) | `LeetCode` | `Medium` | `splitArrayIntoMaximumNumberOfSubarrays.js` | Key algorithmic application from Day 2026-11-25. |
| [Identify the Largest Outlier in an Array](https://leetcode.com/problems/identify-the-largest-outlier-in-an-array/) | `LeetCode` | `Medium` | `identifyTheLargestOutlierInAnArray.js` | Key algorithmic application from Day 2026-11-25. |
| [Check if Grid can be Cut into Sections](https://leetcode.com/problems/check-if-grid-can-be-cut-into-sections/) | `LeetCode` | `Medium` | `checkIfGridCanBeCutIntoSections.js` | Key algorithmic application from Day 2026-11-25. |
| [Find the Maximum Length of a Good Subsequence I](https://leetcode.com/problems/find-the-maximum-length-of-a-good-subsequence-i/) | `LeetCode` | `Medium` | `findTheMaximumLengthOfAGoodSubsequenceI.js` | Key algorithmic application from Day 2026-11-25. |
| [Minimum Operations to Transform String](https://leetcode.com/problems/minimum-operations-to-transform-string/) | `LeetCode` | `Medium` | `minimumOperationsToTransformString.js` | Key algorithmic application from Day 2026-11-25. |
| [K-Concatenation Maximum Sum](https://leetcode.com/problems/k-concatenation-maximum-sum/) | `LeetCode` | `Medium` | `kConcatenationMaximumSum.js` | Key algorithmic application from Day 2026-11-25. |
| [Minimize the Difference Between Target and Chosen Elements](https://leetcode.com/problems/minimize-the-difference-between-target-and-chosen-elements/) | `LeetCode` | `Medium` | `minimizeTheDifferenceBetweenTargetAndChosenElements.js` | Key algorithmic application from Day 2026-11-25. |
| [Partition Array Into K-Distinct Groups](https://leetcode.com/problems/partition-array-into-k-distinct-groups/) | `LeetCode` | `Medium` | `partitionArrayIntoKDistinctGroups.js` | Key algorithmic application from Day 2026-11-25. |
| [Maximize Total Cost of Alternating Subarrays](https://leetcode.com/problems/maximize-total-cost-of-alternating-subarrays/) | `LeetCode` | `Medium` | `maximizeTotalCostOfAlternatingSubarrays.js` | Key algorithmic application from Day 2026-11-25. |
| [Longest Non-decreasing Subarray From Two Arrays](https://leetcode.com/problems/longest-non-decreasing-subarray-from-two-arrays/) | `LeetCode` | `Medium` | `longestNonDecreasingSubarrayFromTwoArrays.js` | Key algorithmic application from Day 2026-11-25. |
| [K-th Largest Perfect Subtree Size in Binary Tree](https://leetcode.com/problems/k-th-largest-perfect-subtree-size-in-binary-tree/) | `LeetCode` | `Medium` | `kThLargestPerfectSubtreeSizeInBinaryTree.js` | Key algorithmic application from Day 2026-11-25. |
| [Maximum Sum of Three Numbers Divisible by Three](https://leetcode.com/problems/maximum-sum-of-three-numbers-divisible-by-three/) | `LeetCode` | `Medium` | `maximumSumOfThreeNumbersDivisibleByThree.js` | Key algorithmic application from Day 2026-11-25. |
| [Count of Substrings Containing Every Vowel and K Consonants II](https://leetcode.com/problems/count-of-substrings-containing-every-vowel-and-k-consonants-ii/) | `LeetCode` | `Medium` | `countOfSubstringsContainingEveryVowelAndKConsonantsII.js` | Key algorithmic application from Day 2026-11-25. |
| [Process String with Special Operations I](https://leetcode.com/problems/process-string-with-special-operations-i/) | `LeetCode` | `Medium` | `processStringWithSpecialOperationsI.js` | Key algorithmic application from Day 2026-11-25. |
| [Maximum White Tiles Covered by a Carpet](https://leetcode.com/problems/maximum-white-tiles-covered-by-a-carpet/) | `LeetCode` | `Medium` | `maximumWhiteTilesCoveredByACarpet.js` | Key algorithmic application from Day 2026-11-25. |
| [Minimum Cost Homecoming of a Robot in a Grid](https://leetcode.com/problems/minimum-cost-homecoming-of-a-robot-in-a-grid/) | `LeetCode` | `Medium` | `minimumCostHomecomingOfARobotInAGrid.js` | Key algorithmic application from Day 2026-11-25. |
| [Separate Black and White Balls](https://leetcode.com/problems/separate-black-and-white-balls/) | `LeetCode` | `Medium` | `separateBlackAndWhiteBalls.js` | Key algorithmic application from Day 2026-11-25. |
| [Max Chunks To Make Sorted](https://leetcode.com/problems/max-chunks-to-make-sorted/) | `LeetCode` | `Medium` | `maxChunksToMakeSorted.js` | Key algorithmic application from Day 2026-11-25. |
| [Golf course](https://www.codechef.com/problems/F1) | `CodeChef` | `1748` | `golfCourse.js` | Key algorithmic application from Day 2026-11-25. |
| [Chef and Polygon Cakes](https://www.codechef.com/problems/PCJ18C) | `CodeChef` | `1773` | `chefAndPolygonCakes.js` | Key algorithmic application from Day 2026-11-25. |
| [Time measure](https://www.codechef.com/problems/TIMEASR) | `CodeChef` | `1753` | `timeMeasure.js` | Key algorithmic application from Day 2026-11-25. |
| [Chef Restores a Matrix](https://www.codechef.com/problems/CO92MATR) | `CodeChef` | `1763` | `chefRestoresAMatrix.js` | Key algorithmic application from Day 2026-11-25. |
| [Swap and Unite](https://www.codechef.com/problems/SWAPUNITE) | `CodeChef` | `1731` | `swapAndUnite.js` | Key algorithmic application from Day 2026-11-25. |
| [String Reverse](https://www.codechef.com/problems/STR_REVERSE) | `CodeChef` | `1792` | `stringReverse.js` | Key algorithmic application from Day 2026-11-25. |
| [Hill Sequence](https://www.codechef.com/problems/HILLSEQ) | `CodeChef` | `1743` | `hillSequence.js` | Key algorithmic application from Day 2026-11-25. |
| [MCQ Game](https://www.codechef.com/problems/T24) | `CodeChef` | `1720` | `mCQGame.js` | Key algorithmic application from Day 2026-11-25. |
| [Finding All](https://www.codechef.com/problems/FINDALL) | `CodeChef` | `1721` | `findingAll.js` | Key algorithmic application from Day 2026-11-25. |
| [Coronavirus Spread 2](https://www.codechef.com/problems/COVID19B) | `CodeChef` | `1780` | `coronavirusSpread2.js` | Key algorithmic application from Day 2026-11-25. |
| [Far Swapping (Ver 2)](https://www.codechef.com/problems/FARSWAP) | `CodeChef` | `1703` | `farSwappingVer2.js` | Key algorithmic application from Day 2026-11-25. |
| [Sorted Groups](https://www.codechef.com/problems/P4235) | `CodeChef` | `1786` | `sortedGroups.js` | Key algorithmic application from Day 2026-11-25. |
| [Subarray Maximums](https://www.codechef.com/problems/MXPERST) | `CodeChef` | `1745` | `subarrayMaximums.js` | Key algorithmic application from Day 2026-11-25. |
| [K-Foldable String](https://www.codechef.com/problems/KFOLD) | `CodeChef` | `1742` | `kFoldableString.js` | Key algorithmic application from Day 2026-11-25. |
| [And Or Union](https://www.codechef.com/problems/ANDORUNI) | `CodeChef` | `1728` | `andOrUnion.js` | Key algorithmic application from Day 2026-11-25. |
| [Bon Appetit](https://www.codechef.com/problems/FGFS) | `CodeChef` | `1734` | `bonAppetit.js` | Key algorithmic application from Day 2026-11-25. |
| [Max and Electrical Panel](https://www.codechef.com/problems/MAXEP) | `CodeChef` | `1783` | `maxAndElectricalPanel.js` | Key algorithmic application from Day 2026-11-25. |
| [Mystical Numbers](https://www.codechef.com/problems/XORGAND) | `CodeChef` | `1702` | `mysticalNumbers.js` | Key algorithmic application from Day 2026-11-25. |
| [The Best Matrix](https://www.codechef.com/problems/GOODMATRIX) | `CodeChef` | `1710` | `theBestMatrix.js` | Key algorithmic application from Day 2026-11-25. |
| [Add to Subsequence](https://www.codechef.com/problems/SUBSEQDIST) | `CodeChef` | `1737` | `addToSubsequence.js` | Key algorithmic application from Day 2026-11-25. |
| [Mean Difference (Easy)](https://www.codechef.com/problems/MEANDIFF) | `CodeChef` | `1792` | `meanDifferenceEasy.js` | Key algorithmic application from Day 2026-11-25. |
| [Army Training](https://www.codechef.com/problems/ARMTRN) | `CodeChef` | `1742` | `armyTraining.js` | Key algorithmic application from Day 2026-11-25. |
| [Bear and AB](https://www.codechef.com/problems/ABREPEAT) | `CodeChef` | `1754` | `bearAndAB.js` | Key algorithmic application from Day 2026-11-25. |
| [Ceiling Sum](https://www.codechef.com/problems/CEILSUM) | `CodeChef` | `1712` | `ceilingSum.js` | Key algorithmic application from Day 2026-11-25. |
| [D - Curio Packing](https://www.codechef.com/problems/IC26CB) | `CodeChef` | `1750` | `dCurioPacking.js` | Key algorithmic application from Day 2026-11-25. |
| [Monotone Median](https://www.codechef.com/problems/MONMED) | `CodeChef` | `1768` | `monotoneMedian.js` | Key algorithmic application from Day 2026-11-25. |
| [Multiply 2 to Minimize](https://www.codechef.com/problems/MUL2) | `CodeChef` | `1785` | `multiply2ToMinimize.js` | Key algorithmic application from Day 2026-11-25. |
| [Shortest Palindrome](https://www.codechef.com/problems/SHORTPALINDR) | `CodeChef` | `1750` | `shortestPalindrome.js` | Key algorithmic application from Day 2026-11-25. |
| [Another Birthday Present!](https://www.codechef.com/problems/SHUFFLE) | `CodeChef` | `1757` | `anotherBirthdayPresent.js` | Key algorithmic application from Day 2026-11-25. |
| [Alyona and Spreadsheet](https://codeforces.com/problemset/problem/777/C) | `Codeforces` | `1600` | `alyonaAndSpreadsheet.js` | Key algorithmic application from Day 2026-11-26. |
| [Skyscrapers](https://codeforces.com/problemset/problem/1137/A) | `Codeforces` | `1600` | `skyscrapers.js` | Key algorithmic application from Day 2026-11-26. |
| [Geometry Horse](https://codeforces.com/problemset/problem/175/C) | `Codeforces` | `1600` | `geometryHorse.js` | Key algorithmic application from Day 2026-11-26. |
| [Meeting on the Line](https://codeforces.com/problemset/problem/1730/B) | `Codeforces` | `1600` | `meetingOnTheLine.js` | Key algorithmic application from Day 2026-11-26. |
| [Hacker, pack your bags!](https://codeforces.com/problemset/problem/822/C) | `Codeforces` | `1600` | `hackerPackYourBags.js` | Key algorithmic application from Day 2026-11-26. |
| [RGB Substring (hard version)](https://codeforces.com/problemset/problem/1196/D2) | `Codeforces` | `1600` | `rGBSubstringHardVersion.js` | Key algorithmic application from Day 2026-11-26. |
| [Thor](https://codeforces.com/problemset/problem/704/A) | `Codeforces` | `1600` | `thor.js` | Key algorithmic application from Day 2026-11-26. |
| [Minimum Number of Operations to Make X and Y Equal](https://leetcode.com/problems/minimum-number-of-operations-to-make-x-and-y-equal/) | `LeetCode` | `Medium` | `minimumNumberOfOperationsToMakeXAndYEqual.js` | Key algorithmic application from Day 2026-11-26. |
| [Two City Scheduling](https://leetcode.com/problems/two-city-scheduling/) | `LeetCode` | `Medium` | `twoCityScheduling.js` | Key algorithmic application from Day 2026-11-26. |
| [Minimum Cost for Cutting Cake I](https://leetcode.com/problems/minimum-cost-for-cutting-cake-i/) | `LeetCode` | `Medium` | `minimumCostForCuttingCakeI.js` | Key algorithmic application from Day 2026-11-26. |
| [Mirror Frequency Distance](https://leetcode.com/problems/mirror-frequency-distance/) | `LeetCode` | `Medium` | `mirrorFrequencyDistance.js` | Key algorithmic application from Day 2026-11-26. |
| [Most Profit Assigning Work](https://leetcode.com/problems/most-profit-assigning-work/) | `LeetCode` | `Medium` | `mostProfitAssigningWork.js` | Key algorithmic application from Day 2026-11-26. |
| [Minimum Number of Days to Make m Bouquets](https://leetcode.com/problems/minimum-number-of-days-to-make-m-bouquets/) | `LeetCode` | `Medium` | `minimumNumberOfDaysToMakeMBouquets.js` | Key algorithmic application from Day 2026-11-26. |
| [Count Distinct Integers After Removing Zeros](https://leetcode.com/problems/count-distinct-integers-after-removing-zeros/) | `LeetCode` | `Medium` | `countDistinctIntegersAfterRemovingZeros.js` | Key algorithmic application from Day 2026-11-26. |
| [Minimum Operations to Make Array Non Decreasing](https://leetcode.com/problems/minimum-operations-to-make-array-non-decreasing/) | `LeetCode` | `Medium` | `minimumOperationsToMakeArrayNonDecreasing.js` | Key algorithmic application from Day 2026-11-26. |
| [Count Almost Equal Pairs I](https://leetcode.com/problems/count-almost-equal-pairs-i/) | `LeetCode` | `Medium` | `countAlmostEqualPairsI.js` | Key algorithmic application from Day 2026-11-26. |
| [Smallest Stable Index II](https://leetcode.com/problems/smallest-stable-index-ii/) | `LeetCode` | `Medium` | `smallestStableIndexII.js` | Key algorithmic application from Day 2026-11-26. |
| [Longest Unequal Adjacent Groups Subsequence II](https://leetcode.com/problems/longest-unequal-adjacent-groups-subsequence-ii/) | `LeetCode` | `Medium` | `longestUnequalAdjacentGroupsSubsequenceII.js` | Key algorithmic application from Day 2026-11-26. |
| [Count the Number of Complete Components](https://leetcode.com/problems/count-the-number-of-complete-components/) | `LeetCode` | `Medium` | `countTheNumberOfCompleteComponents.js` | Key algorithmic application from Day 2026-11-26. |
| [Complete Prime Number](https://leetcode.com/problems/complete-prime-number/) | `LeetCode` | `Medium` | `completePrimeNumber.js` | Key algorithmic application from Day 2026-11-26. |
| [Check if a Parentheses String Can Be Valid](https://leetcode.com/problems/check-if-a-parentheses-string-can-be-valid/) | `LeetCode` | `Medium` | `checkIfAParenthesesStringCanBeValid.js` | Key algorithmic application from Day 2026-11-26. |
| [Valid Subarrays With Matching Sum Digits I](https://leetcode.com/problems/valid-subarrays-with-matching-sum-digits-i/) | `LeetCode` | `Medium` | `validSubarraysWithMatchingSumDigitsI.js` | Key algorithmic application from Day 2026-11-26. |
| [Longest Balanced Substring I](https://leetcode.com/problems/longest-balanced-substring-i/) | `LeetCode` | `Medium` | `longestBalancedSubstringI.js` | Key algorithmic application from Day 2026-11-26. |
| [Inverse Coin Change](https://leetcode.com/problems/inverse-coin-change/) | `LeetCode` | `Medium` | `inverseCoinChange.js` | Key algorithmic application from Day 2026-11-26. |
| [Find the N-th Value After K Seconds](https://leetcode.com/problems/find-the-n-th-value-after-k-seconds/) | `LeetCode` | `Medium` | `findTheNThValueAfterKSeconds.js` | Key algorithmic application from Day 2026-11-26. |
| [Maximize the Total Height of Unique Towers](https://leetcode.com/problems/maximize-the-total-height-of-unique-towers/) | `LeetCode` | `Medium` | `maximizeTheTotalHeightOfUniqueTowers.js` | Key algorithmic application from Day 2026-11-26. |
| [Number of Prefix Connected Groups](https://leetcode.com/problems/number-of-prefix-connected-groups/) | `LeetCode` | `Medium` | `numberOfPrefixConnectedGroups.js` | Key algorithmic application from Day 2026-11-26. |
| [Earliest Finish Time for Land and Water Rides II](https://leetcode.com/problems/earliest-finish-time-for-land-and-water-rides-ii/) | `LeetCode` | `Medium` | `earliestFinishTimeForLandAndWaterRidesII.js` | Key algorithmic application from Day 2026-11-26. |
| [Cheapest Flights Within K Stops](https://leetcode.com/problems/cheapest-flights-within-k-stops/) | `LeetCode` | `Medium` | `cheapestFlightsWithinKStops.js` | Key algorithmic application from Day 2026-11-26. |
| [Minimum Cost to Acquire Required Items](https://leetcode.com/problems/minimum-cost-to-acquire-required-items/) | `LeetCode` | `Medium` | `minimumCostToAcquireRequiredItems.js` | Key algorithmic application from Day 2026-11-26. |
| [Plates Between Candles](https://leetcode.com/problems/plates-between-candles/) | `LeetCode` | `Medium` | `platesBetweenCandles.js` | Key algorithmic application from Day 2026-11-26. |
| [Lexicographically Smallest String After Reverse](https://leetcode.com/problems/lexicographically-smallest-string-after-reverse/) | `LeetCode` | `Medium` | `lexicographicallySmallestStringAfterReverse.js` | Key algorithmic application from Day 2026-11-26. |
| [Count Square Submatrices with All Ones](https://leetcode.com/problems/count-square-submatrices-with-all-ones/) | `LeetCode` | `Medium` | `countSquareSubmatricesWithAllOnes.js` | Key algorithmic application from Day 2026-11-26. |
| [Count Mentions Per User](https://leetcode.com/problems/count-mentions-per-user/) | `LeetCode` | `Medium` | `countMentionsPerUser.js` | Key algorithmic application from Day 2026-11-26. |
| [Number of Good Leaf Nodes Pairs](https://leetcode.com/problems/number-of-good-leaf-nodes-pairs/) | `LeetCode` | `Medium` | `numberOfGoodLeafNodesPairs.js` | Key algorithmic application from Day 2026-11-26. |
| [Count Vowel Strings in Ranges](https://leetcode.com/problems/count-vowel-strings-in-ranges/) | `LeetCode` | `Medium` | `countVowelStringsInRanges.js` | Key algorithmic application from Day 2026-11-26. |
| [Find the Number of Good Pairs II](https://leetcode.com/problems/find-the-number-of-good-pairs-ii/) | `LeetCode` | `Medium` | `findTheNumberOfGoodPairsII.js` | Key algorithmic application from Day 2026-11-26. |
| [Minimum Bitwise OR From Grid](https://leetcode.com/problems/minimum-bitwise-or-from-grid/) | `LeetCode` | `Medium` | `minimumBitwiseORFromGrid.js` | Key algorithmic application from Day 2026-11-26. |
| [Maximize Points After Choosing K Tasks](https://leetcode.com/problems/maximize-points-after-choosing-k-tasks/) | `LeetCode` | `Medium` | `maximizePointsAfterChoosingKTasks.js` | Key algorithmic application from Day 2026-11-26. |
| [Find Maximum Value in a Constrained Sequence](https://leetcode.com/problems/find-maximum-value-in-a-constrained-sequence/) | `LeetCode` | `Medium` | `findMaximumValueInAConstrainedSequence.js` | Key algorithmic application from Day 2026-11-26. |
| [Double and Drop (Hard)](https://www.codechef.com/problems/DBLDROP2) | `CodeChef` | `1725` | `doubleAndDropHard.js` | Key algorithmic application from Day 2026-11-26. |
| [Normal is Good (Easy)](https://www.codechef.com/problems/NORMALEZ) | `CodeChef` | `1714` | `normalIsGoodEasy.js` | Key algorithmic application from Day 2026-11-26. |
| [Chef Anup](https://www.codechef.com/problems/CHEFANUP) | `CodeChef` | `1718` | `chefAnup.js` | Key algorithmic application from Day 2026-11-26. |
| [Costly Permutations](https://www.codechef.com/problems/COSTPERM) | `CodeChef` | `1782` | `costlyPermutations.js` | Key algorithmic application from Day 2026-11-26. |
| [Pairwise union of sets](https://www.codechef.com/problems/UNIONSET) | `CodeChef` | `1771` | `pairwiseUnionOfSets.js` | Key algorithmic application from Day 2026-11-26. |
| [Lucky Palin](https://www.codechef.com/problems/LUCKPAL) | `CodeChef` | `1744` | `luckyPalin.js` | Key algorithmic application from Day 2026-11-26. |
| [Find an integer](https://www.codechef.com/problems/SUMDIV2) | `CodeChef` | `1714` | `findAnInteger.js` | Key algorithmic application from Day 2026-11-26. |
| [Unpleasant Ones](https://www.codechef.com/problems/UNONE) | `CodeChef` | `1658` | `unpleasantOnes.js` | Key algorithmic application from Day 2026-11-26. |
| [Equal Pairs (Hard)](https://www.codechef.com/problems/MAXEQUAL) | `CodeChef` | `1754` | `equalPairsHard.js` | Key algorithmic application from Day 2026-11-26. |
| [Make K Most Frequent](https://www.codechef.com/problems/P3169) | `CodeChef` | `1637` | `makeKMostFrequent.js` | Key algorithmic application from Day 2026-11-26. |
| [Even Subset Xor](https://www.codechef.com/problems/EVENXOR) | `CodeChef` | `1714` | `evenSubsetXor.js` | Key algorithmic application from Day 2026-11-26. |
| [Chef and Prime Divisors](https://www.codechef.com/problems/CHAPD) | `CodeChef` | `1720` | `chefAndPrimeDivisors.js` | Key algorithmic application from Day 2026-11-26. |
| [What is the Cost of Reading](https://www.codechef.com/problems/READCOST) | `CodeChef` | `1720` | `whatIsTheCostOfReading.js` | Key algorithmic application from Day 2026-11-26. |
| [Digit Rotation](https://www.codechef.com/problems/DIGROT) | `CodeChef` | `1787` | `digitRotation.js` | Key algorithmic application from Day 2026-11-26. |
| [Cybalphabit](https://www.codechef.com/problems/CAB) | `CodeChef` | `1771` | `cybalphabit.js` | Key algorithmic application from Day 2026-11-26. |
| [Distribute idlis Equally](https://www.codechef.com/problems/EQIDLIS) | `CodeChef` | `1762` | `distributeIdlisEqually.js` | Key algorithmic application from Day 2026-11-26. |
| [Ciel and New Menu](https://www.codechef.com/problems/CIEL8STR) | `CodeChef` | `1784` | `cielAndNewMenu.js` | Key algorithmic application from Day 2026-11-26. |
| [Project Spoon](https://www.codechef.com/problems/SPOONS) | `CodeChef` | `1795` | `projectSpoon.js` | Key algorithmic application from Day 2026-11-26. |
| [Matches](https://www.codechef.com/problems/MATCHS) | `CodeChef` | `1769` | `matches.js` | Key algorithmic application from Day 2026-11-26. |
| [Maximum Array Xor](https://www.codechef.com/problems/MAXARXOR) | `CodeChef` | `1759` | `maximumArrayXor.js` | Key algorithmic application from Day 2026-11-26. |
| [Alternate It!](https://www.codechef.com/problems/P4_175) | `CodeChef` | `1789` | `alternateIt.js` | Key algorithmic application from Day 2026-11-26. |
| [Yet Another Alice Bob Game](https://www.codechef.com/problems/YETALICEBOB) | `CodeChef` | `1743` | `yetAnotherAliceBobGame.js` | Key algorithmic application from Day 2026-11-26. |
| [Fumigation](https://www.codechef.com/problems/FUMI) | `CodeChef` | `1700` | `fumigation.js` | Key algorithmic application from Day 2026-11-26. |
| [Iron, Magnet and Wall](https://www.codechef.com/problems/FEMA2) | `CodeChef` | `1725` | `ironMagnetAndWall.js` | Key algorithmic application from Day 2026-11-26. |
| [Delete Sorted Subsequence](https://www.codechef.com/problems/DELSORTSUB) | `CodeChef` | `1800` | `deleteSortedSubsequence.js` | Key algorithmic application from Day 2026-11-26. |
| [Eugene and function](https://www.codechef.com/problems/KFUNC) | `CodeChef` | `1746` | `eugeneAndFunction.js` | Key algorithmic application from Day 2026-11-26. |
| [Matrix Decomposition](https://www.codechef.com/problems/MATBREAK) | `CodeChef` | `1793` | `matrixDecomposition.js` | Key algorithmic application from Day 2026-11-26. |
| [Matrix and Shifts](https://codeforces.com/problemset/problem/1660/E) | `Codeforces` | `1600` | `matrixAndShifts.js` | Key algorithmic application from Day 2026-11-27. |
| [Alena And The Heater](https://codeforces.com/problemset/problem/940/D) | `Codeforces` | `1600` | `alenaAndTheHeater.js` | Key algorithmic application from Day 2026-11-27. |
| [Lakes in Berland](https://codeforces.com/problemset/problem/723/D) | `Codeforces` | `1600` | `lakesInBerland.js` | Key algorithmic application from Day 2026-11-27. |
| [Primes or Palindromes?](https://codeforces.com/problemset/problem/568/A) | `Codeforces` | `1600` | `primesOrPalindromes.js` | Key algorithmic application from Day 2026-11-27. |
| [Testing Robots](https://codeforces.com/problemset/problem/606/B) | `Codeforces` | `1600` | `testingRobots.js` | Key algorithmic application from Day 2026-11-27. |
| [Bill Total Value](https://codeforces.com/problemset/problem/727/B) | `Codeforces` | `1600` | `billTotalValue.js` | Key algorithmic application from Day 2026-11-27. |
| [Tourist Problem](https://codeforces.com/problemset/problem/340/C) | `Codeforces` | `1600` | `touristProblem.js` | Key algorithmic application from Day 2026-11-27. |
| [Minimum Deletions to Make String K-Special](https://leetcode.com/problems/minimum-deletions-to-make-string-k-special/) | `LeetCode` | `Medium` | `minimumDeletionsToMakeStringKSpecial.js` | Key algorithmic application from Day 2026-11-27. |
| [Count Valid Word Occurrences](https://leetcode.com/problems/count-valid-word-occurrences/) | `LeetCode` | `Medium` | `countValidWordOccurrences.js` | Key algorithmic application from Day 2026-11-27. |
| [Multi Source Flood Fill](https://leetcode.com/problems/multi-source-flood-fill/) | `LeetCode` | `Medium` | `multiSourceFloodFill.js` | Key algorithmic application from Day 2026-11-27. |
| [Minimum Moves to Balance Circular Array](https://leetcode.com/problems/minimum-moves-to-balance-circular-array/) | `LeetCode` | `Medium` | `minimumMovesToBalanceCircularArray.js` | Key algorithmic application from Day 2026-11-27. |
| [Count Digit Appearances](https://leetcode.com/problems/count-digit-appearances/) | `LeetCode` | `Medium` | `countDigitAppearances.js` | Key algorithmic application from Day 2026-11-27. |
| [Minimize Array Sum Using Divisible Replacements](https://leetcode.com/problems/minimize-array-sum-using-divisible-replacements/) | `LeetCode` | `Medium` | `minimizeArraySumUsingDivisibleReplacements.js` | Key algorithmic application from Day 2026-11-27. |
| [Find Longest Special Substring That Occurs Thrice II](https://leetcode.com/problems/find-longest-special-substring-that-occurs-thrice-ii/) | `LeetCode` | `Medium` | `findLongestSpecialSubstringThatOccursThriceII.js` | Key algorithmic application from Day 2026-11-27. |
| [Longest Palindromic Subsequence After at Most K Operations](https://leetcode.com/problems/longest-palindromic-subsequence-after-at-most-k-operations/) | `LeetCode` | `Medium` | `longestPalindromicSubsequenceAfterAtMostKOperations.js` | Key algorithmic application from Day 2026-11-27. |
| [Number of Strings Which Can Be Rearranged to Contain Substring](https://leetcode.com/problems/number-of-strings-which-can-be-rearranged-to-contain-substring/) | `LeetCode` | `Medium` | `numberOfStringsWhichCanBeRearrangedToContainSubstring.js` | Key algorithmic application from Day 2026-11-27. |
| [Minimum Cost to Move Between Indices](https://leetcode.com/problems/minimum-cost-to-move-between-indices/) | `LeetCode` | `Medium` | `minimumCostToMoveBetweenIndices.js` | Key algorithmic application from Day 2026-11-27. |
| [Maximum Total from Optimal Activation Order](https://leetcode.com/problems/maximum-total-from-optimal-activation-order/) | `LeetCode` | `Medium` | `maximumTotalFromOptimalActivationOrder.js` | Key algorithmic application from Day 2026-11-27. |
| [Merge Adjacent Equal Elements](https://leetcode.com/problems/merge-adjacent-equal-elements/) | `LeetCode` | `Medium` | `mergeAdjacentEqualElements.js` | Key algorithmic application from Day 2026-11-27. |
| [Construct Product Matrix](https://leetcode.com/problems/construct-product-matrix/) | `LeetCode` | `Medium` | `constructProductMatrix.js` | Key algorithmic application from Day 2026-11-27. |
| [Find the Count of Numbers Which Are Not Special](https://leetcode.com/problems/find-the-count-of-numbers-which-are-not-special/) | `LeetCode` | `Medium` | `findTheCountOfNumbersWhichAreNotSpecial.js` | Key algorithmic application from Day 2026-11-27. |
| [Maximum Frequency After Subarray Operation](https://leetcode.com/problems/maximum-frequency-after-subarray-operation/) | `LeetCode` | `Medium` | `maximumFrequencyAfterSubarrayOperation.js` | Key algorithmic application from Day 2026-11-27. |
| [Count Commas in Range II](https://leetcode.com/problems/count-commas-in-range-ii/) | `LeetCode` | `Medium` | `countCommasInRangeII.js` | Key algorithmic application from Day 2026-11-27. |
| [Subsequence After One Replacement](https://leetcode.com/problems/subsequence-after-one-replacement/) | `LeetCode` | `Medium` | `subsequenceAfterOneReplacement.js` | Key algorithmic application from Day 2026-11-27. |
| [Count Substrings Starting and Ending with Given Character](https://leetcode.com/problems/count-substrings-starting-and-ending-with-given-character/) | `LeetCode` | `Medium` | `countSubstringsStartingAndEndingWithGivenCharacter.js` | Key algorithmic application from Day 2026-11-27. |
| [Maximum Possible Number by Binary Concatenation](https://leetcode.com/problems/maximum-possible-number-by-binary-concatenation/) | `LeetCode` | `Medium` | `maximumPossibleNumberByBinaryConcatenation.js` | Key algorithmic application from Day 2026-11-27. |
| [Minimum Operations to Make Median of Array Equal to K](https://leetcode.com/problems/minimum-operations-to-make-median-of-array-equal-to-k/) | `LeetCode` | `Medium` | `minimumOperationsToMakeMedianOfArrayEqualToK.js` | Key algorithmic application from Day 2026-11-27. |
| [Minimum Operations to Sort a Permutation](https://leetcode.com/problems/minimum-operations-to-sort-a-permutation/) | `LeetCode` | `Medium` | `minimumOperationsToSortAPermutation.js` | Key algorithmic application from Day 2026-11-27. |
| [Filter Occupied Intervals](https://leetcode.com/problems/filter-occupied-intervals/) | `LeetCode` | `Medium` | `filterOccupiedIntervals.js` | Key algorithmic application from Day 2026-11-27. |
| [Length of the Longest Subsequence That Sums to Target](https://leetcode.com/problems/length-of-the-longest-subsequence-that-sums-to-target/) | `LeetCode` | `Medium` | `lengthOfTheLongestSubsequenceThatSumsToTarget.js` | Key algorithmic application from Day 2026-11-27. |
| [Minimum Increments to Equalize Leaf Paths](https://leetcode.com/problems/minimum-increments-to-equalize-leaf-paths/) | `LeetCode` | `Medium` | `minimumIncrementsToEqualizeLeafPaths.js` | Key algorithmic application from Day 2026-11-27. |
| [Count Number of Trapezoids I](https://leetcode.com/problems/count-number-of-trapezoids-i/) | `LeetCode` | `Medium` | `countNumberOfTrapezoidsI.js` | Key algorithmic application from Day 2026-11-27. |
| [Integers With Multiple Sum of Two Cubes](https://leetcode.com/problems/integers-with-multiple-sum-of-two-cubes/) | `LeetCode` | `Medium` | `integersWithMultipleSumOfTwoCubes.js` | Key algorithmic application from Day 2026-11-27. |
| [Maximum Score of a Split](https://leetcode.com/problems/maximum-score-of-a-split/) | `LeetCode` | `Medium` | `maximumScoreOfASplit.js` | Key algorithmic application from Day 2026-11-27. |
| [Final Element After Subarray Deletions](https://leetcode.com/problems/final-element-after-subarray-deletions/) | `LeetCode` | `Medium` | `finalElementAfterSubarrayDeletions.js` | Key algorithmic application from Day 2026-11-27. |
| [Minimum Add to Make Parentheses Valid](https://leetcode.com/problems/minimum-add-to-make-parentheses-valid/) | `LeetCode` | `Medium` | `minimumAddToMakeParenthesesValid.js` | Key algorithmic application from Day 2026-11-27. |
| [Minimum Deletion Cost to Make All Characters Equal](https://leetcode.com/problems/minimum-deletion-cost-to-make-all-characters-equal/) | `LeetCode` | `Medium` | `minimumDeletionCostToMakeAllCharactersEqual.js` | Key algorithmic application from Day 2026-11-27. |
| [Minimum Total Cost to Process All Elements](https://leetcode.com/problems/minimum-total-cost-to-process-all-elements/) | `LeetCode` | `Medium` | `minimumTotalCostToProcessAllElements.js` | Key algorithmic application from Day 2026-11-27. |
| [Maximum Frequency of an Element After Performing Operations I](https://leetcode.com/problems/maximum-frequency-of-an-element-after-performing-operations-i/) | `LeetCode` | `Medium` | `maximumFrequencyOfAnElementAfterPerformingOperationsI.js` | Key algorithmic application from Day 2026-11-27. |
| [Chef and Maximum Star Value](https://www.codechef.com/problems/MSV) | `CodeChef` | `1738` | `chefAndMaximumStarValue.js` | Key algorithmic application from Day 2026-11-27. |
| [Modify and Subtract](https://www.codechef.com/problems/MODSUB) | `CodeChef` | `1757` | `modifyAndSubtract.js` | Key algorithmic application from Day 2026-11-27. |
| [The Next Palindrome](https://www.codechef.com/problems/PALIN) | `CodeChef` | `1720` | `theNextPalindrome.js` | Key algorithmic application from Day 2026-11-27. |
| [The One Who Knocks!](https://www.codechef.com/problems/EOOPR) | `CodeChef` | `1749` | `theOneWhoKnocks.js` | Key algorithmic application from Day 2026-11-27. |
| [Maximum Unique Segment](https://www.codechef.com/problems/MAXSEGM) | `CodeChef` | `1791` | `maximumUniqueSegment.js` | Key algorithmic application from Day 2026-11-27. |
| [Age Calculator](https://www.codechef.com/problems/AGECAL) | `CodeChef` | `1724` | `ageCalculator.js` | Key algorithmic application from Day 2026-11-27. |
| [Counting 01 and 10](https://www.codechef.com/problems/COUNT0110) | `CodeChef` | `1776` | `counting01And10.js` | Key algorithmic application from Day 2026-11-27. |
| [Sum Product Segments](https://www.codechef.com/problems/SUMPRODSEG) | `CodeChef` | `1713` | `sumProductSegments.js` | Key algorithmic application from Day 2026-11-27. |
| [Recurrence Reachability](https://www.codechef.com/problems/SUPSKIP) | `CodeChef` | `1759` | `recurrenceReachability.js` | Key algorithmic application from Day 2026-11-27. |
| [Modular GCD](https://www.codechef.com/problems/GCDMOD) | `CodeChef` | `1741` | `modularGCD.js` | Key algorithmic application from Day 2026-11-27. |
| [XOR Folding](https://www.codechef.com/problems/XORFOLD) | `CodeChef` | `1796` | `xORFolding.js` | Key algorithmic application from Day 2026-11-27. |
| [Greed Island Bomber](https://www.codechef.com/problems/GENTHRU) | `CodeChef` | `1650` | `greedIslandBomber.js` | Key algorithmic application from Day 2026-11-27. |
| [Digit Operation](https://www.codechef.com/problems/DIGITOP) | `CodeChef` | `1798` | `digitOperation.js` | Key algorithmic application from Day 2026-11-27. |
| [Crossing Blocks](https://www.codechef.com/problems/CROSBLK) | `CodeChef` | `1762` | `crossingBlocks.js` | Key algorithmic application from Day 2026-11-27. |
| [Reduce to zero](https://www.codechef.com/problems/RED0) | `CodeChef` | `1627` | `reduceToZero.js` | Key algorithmic application from Day 2026-11-27. |
| [Prefixing](https://www.codechef.com/problems/FIX) | `CodeChef` | `1736` | `prefixing.js` | Key algorithmic application from Day 2026-11-27. |
| [Copycat](https://www.codechef.com/problems/COPYCAT) | `CodeChef` | `1714` | `copycat.js` | Key algorithmic application from Day 2026-11-27. |
| [Generalized Arithmetic Progression Free Sequence](https://www.codechef.com/problems/GENARSEQ) | `CodeChef` | `1792` | `generalizedArithmeticProgressionFreeSequence.js` | Key algorithmic application from Day 2026-11-27. |
| [Special Game](https://www.codechef.com/problems/CRCKT) | `CodeChef` | `1720` | `specialGame.js` | Key algorithmic application from Day 2026-11-27. |
| [Positive-Negative](https://www.codechef.com/problems/PONEG) | `CodeChef` | `1770` | `positiveNegative.js` | Key algorithmic application from Day 2026-11-27. |
| [Younger Brother](https://www.codechef.com/problems/CHEFBRO) | `CodeChef` | `1689` | `youngerBrother.js` | Key algorithmic application from Day 2026-11-27. |
| [Chef and Time Machine](https://www.codechef.com/problems/CHEFTMA) | `CodeChef` | `1717` | `chefAndTimeMachine.js` | Key algorithmic application from Day 2026-11-27. |
| [Make Distinct](https://www.codechef.com/problems/MAKEDISTK) | `CodeChef` | `1702` | `makeDistinct.js` | Key algorithmic application from Day 2026-11-27. |
| [Freedom](https://www.codechef.com/problems/TRIO) | `CodeChef` | `1783` | `freedom.js` | Key algorithmic application from Day 2026-11-27. |
| [Penalty Shoot-Out II](https://www.codechef.com/problems/PSHOT) | `CodeChef` | `1735` | `penaltyShootOutII.js` | Key algorithmic application from Day 2026-11-27. |
| [qUiRkY qUesTs (Easy)](https://www.codechef.com/problems/N3AL_) | `CodeChef` | `1759` | `qUiRkYQUesTsEasy.js` | Key algorithmic application from Day 2026-11-27. |
| [Remy paints the fence](https://www.codechef.com/problems/FATCHEF) | `CodeChef` | `1793` | `remyPaintsTheFence.js` | Key algorithmic application from Day 2026-11-27. |
| [Crushed Apples and a Balance Scale](https://www.codechef.com/problems/APP_BAL_SCA) | `CodeChef` | `1736` | `crushedApplesAndABalanceScale.js` | Key algorithmic application from Day 2026-11-27. |
| [Remove the Substring (easy version)](https://codeforces.com/problemset/problem/1203/D1) | `Codeforces` | `1600` | `removeTheSubstringEasyVersion.js` | Key algorithmic application from Day 2026-11-28. |
| [Banh-mi](https://codeforces.com/problemset/problem/1062/C) | `Codeforces` | `1600` | `banhMi.js` | Key algorithmic application from Day 2026-11-28. |
| [Smart Beaver and Resolving Collisions](https://codeforces.com/problemset/problem/178/C1) | `Codeforces` | `1600` | `smartBeaverAndResolvingCollisions.js` | Key algorithmic application from Day 2026-11-28. |
| [Pho Restaurant](https://codeforces.com/problemset/problem/1938/H) | `Codeforces` | `1600` | `phoRestaurant.js` | Key algorithmic application from Day 2026-11-28. |
| [Making Sequences is Fun](https://codeforces.com/problemset/problem/373/B) | `Codeforces` | `1600` | `makingSequencesIsFun.js` | Key algorithmic application from Day 2026-11-28. |
| [Champions' League](https://codeforces.com/problemset/problem/234/E) | `Codeforces` | `1600` | `championsLeague.js` | Key algorithmic application from Day 2026-11-28. |
| [Choose Place](https://codeforces.com/problemset/problem/926/D) | `Codeforces` | `1600` | `choosePlace.js` | Key algorithmic application from Day 2026-11-28. |
| [Circle Perimeter](https://codeforces.com/problemset/problem/1971/F) | `Codeforces` | `1600` | `circlePerimeter.js` | Key algorithmic application from Day 2026-11-28. |
| [Minimum Absolute Distance Between Mirror Pairs](https://leetcode.com/problems/minimum-absolute-distance-between-mirror-pairs/) | `LeetCode` | `Medium` | `minimumAbsoluteDistanceBetweenMirrorPairs.js` | Key algorithmic application from Day 2026-11-28. |
| [Longest Fibonacci Subarray](https://leetcode.com/problems/longest-fibonacci-subarray/) | `LeetCode` | `Medium` | `longestFibonacciSubarray.js` | Key algorithmic application from Day 2026-11-28. |
| [Design Memory Allocator](https://leetcode.com/problems/design-memory-allocator/) | `LeetCode` | `Medium` | `designMemoryAllocator.js` | Key algorithmic application from Day 2026-11-28. |
| [Choose K Elements With Maximum Sum](https://leetcode.com/problems/choose-k-elements-with-maximum-sum/) | `LeetCode` | `Medium` | `chooseKElementsWithMaximumSum.js` | Key algorithmic application from Day 2026-11-28. |
| [Minimum Time for K Connected Components](https://leetcode.com/problems/minimum-time-for-k-connected-components/) | `LeetCode` | `Medium` | `minimumTimeForKConnectedComponents.js` | Key algorithmic application from Day 2026-11-28. |
| [Minimum String Length After Balanced Removals](https://leetcode.com/problems/minimum-string-length-after-balanced-removals/) | `LeetCode` | `Medium` | `minimumStringLengthAfterBalancedRemovals.js` | Key algorithmic application from Day 2026-11-28. |
| [Coordinate With Maximum Network Quality](https://leetcode.com/problems/coordinate-with-maximum-network-quality/) | `LeetCode` | `Medium` | `coordinateWithMaximumNetworkQuality.js` | Key algorithmic application from Day 2026-11-28. |
| [Split and Merge Array Transformation](https://leetcode.com/problems/split-and-merge-array-transformation/) | `LeetCode` | `Medium` | `splitAndMergeArrayTransformation.js` | Key algorithmic application from Day 2026-11-28. |
| [Find the Minimum Number of Fibonacci Numbers Whose Sum Is K](https://leetcode.com/problems/find-the-minimum-number-of-fibonacci-numbers-whose-sum-is-k/) | `LeetCode` | `Medium` | `findTheMinimumNumberOfFibonacciNumbersWhoseSumIsK.js` | Key algorithmic application from Day 2026-11-28. |
| [Maximum Number of Items From Sale I](https://leetcode.com/problems/maximum-number-of-items-from-sale-i/) | `LeetCode` | `Medium` | `maximumNumberOfItemsFromSaleI.js` | Key algorithmic application from Day 2026-11-28. |
| [Concatenate Non-Zero Digits and Multiply by Sum II](https://leetcode.com/problems/concatenate-non-zero-digits-and-multiply-by-sum-ii/) | `LeetCode` | `Medium` | `concatenateNonZeroDigitsAndMultiplyBySumII.js` | Key algorithmic application from Day 2026-11-28. |
| [Disconnect Path in a Binary Matrix by at Most One Flip](https://leetcode.com/problems/disconnect-path-in-a-binary-matrix-by-at-most-one-flip/) | `LeetCode` | `Medium` | `disconnectPathInABinaryMatrixByAtMostOneFlip.js` | Key algorithmic application from Day 2026-11-28. |
| [Minimum Equal Sum of Two Arrays After Replacing Zeros](https://leetcode.com/problems/minimum-equal-sum-of-two-arrays-after-replacing-zeros/) | `LeetCode` | `Medium` | `minimumEqualSumOfTwoArraysAfterReplacingZeros.js` | Key algorithmic application from Day 2026-11-28. |
| [Maximum Number of Items From Sale II](https://leetcode.com/problems/maximum-number-of-items-from-sale-ii/) | `LeetCode` | `Medium` | `maximumNumberOfItemsFromSaleII.js` | Key algorithmic application from Day 2026-11-28. |
| [Split a String Into the Max Number of Unique Substrings](https://leetcode.com/problems/split-a-string-into-the-max-number-of-unique-substrings/) | `LeetCode` | `Medium` | `splitAStringIntoTheMaxNumberOfUniqueSubstrings.js` | Key algorithmic application from Day 2026-11-28. |
| [Display Table of Food Orders in a Restaurant](https://leetcode.com/problems/display-table-of-food-orders-in-a-restaurant/) | `LeetCode` | `Medium` | `displayTableOfFoodOrdersInARestaurant.js` | Key algorithmic application from Day 2026-11-28. |
| [Minimum Numbers of Function Calls to Make Target Array](https://leetcode.com/problems/minimum-numbers-of-function-calls-to-make-target-array/) | `LeetCode` | `Medium` | `minimumNumbersOfFunctionCallsToMakeTargetArray.js` | Key algorithmic application from Day 2026-11-28. |
| [Climbing Stairs II](https://leetcode.com/problems/climbing-stairs-ii/) | `LeetCode` | `Medium` | `climbingStairsII.js` | Key algorithmic application from Day 2026-11-28. |
| [Longest Mountain in Array](https://leetcode.com/problems/longest-mountain-in-array/) | `LeetCode` | `Medium` | `longestMountainInArray.js` | Key algorithmic application from Day 2026-11-28. |
| [Construct Uniform Parity Array II](https://leetcode.com/problems/construct-uniform-parity-array-ii/) | `LeetCode` | `Medium` | `constructUniformParityArrayII.js` | Key algorithmic application from Day 2026-11-28. |
| [Minimize the Maximum Edge Weight of Graph](https://leetcode.com/problems/minimize-the-maximum-edge-weight-of-graph/) | `LeetCode` | `Medium` | `minimizeTheMaximumEdgeWeightOfGraph.js` | Key algorithmic application from Day 2026-11-28. |
| [Fill a Special Grid](https://leetcode.com/problems/fill-a-special-grid/) | `LeetCode` | `Medium` | `fillASpecialGrid.js` | Key algorithmic application from Day 2026-11-28. |
| [Minimum Cost Path with Alternating Directions II](https://leetcode.com/problems/minimum-cost-path-with-alternating-directions-ii/) | `LeetCode` | `Medium` | `minimumCostPathWithAlternatingDirectionsII.js` | Key algorithmic application from Day 2026-11-28. |
| [Minimum Moves to Capture The Queen](https://leetcode.com/problems/minimum-moves-to-capture-the-queen/) | `LeetCode` | `Medium` | `minimumMovesToCaptureTheQueen.js` | Key algorithmic application from Day 2026-11-28. |
| [Calculate Score After Performing Instructions](https://leetcode.com/problems/calculate-score-after-performing-instructions/) | `LeetCode` | `Medium` | `calculateScoreAfterPerformingInstructions.js` | Key algorithmic application from Day 2026-11-28. |
| [Replace Question Marks in String to Minimize Its Value](https://leetcode.com/problems/replace-question-marks-in-string-to-minimize-its-value/) | `LeetCode` | `Medium` | `replaceQuestionMarksInStringToMinimizeItsValue.js` | Key algorithmic application from Day 2026-11-28. |
| [Maximum Number of Subsequences After One Inserting](https://leetcode.com/problems/maximum-number-of-subsequences-after-one-inserting/) | `LeetCode` | `Medium` | `maximumNumberOfSubsequencesAfterOneInserting.js` | Key algorithmic application from Day 2026-11-28. |
| [Minimum Number of Pushes to Type Word II](https://leetcode.com/problems/minimum-number-of-pushes-to-type-word-ii/) | `LeetCode` | `Medium` | `minimumNumberOfPushesToTypeWordII.js` | Key algorithmic application from Day 2026-11-28. |
| [Maximum and Minimum Sums of at Most Size K Subsequences](https://leetcode.com/problems/maximum-and-minimum-sums-of-at-most-size-k-subsequences/) | `LeetCode` | `Medium` | `maximumAndMinimumSumsOfAtMostSizeKSubsequences.js` | Key algorithmic application from Day 2026-11-28. |
| [Count K-th Roots in a Range](https://leetcode.com/problems/count-k-th-roots-in-a-range/) | `LeetCode` | `Medium` | `countKThRootsInARange.js` | Key algorithmic application from Day 2026-11-28. |
| [Play on Words](https://www.codechef.com/problems/WORDS1) | `CodeChef` | `1750` | `playOnWords.js` | Key algorithmic application from Day 2026-11-28. |
| [Same Parity Swaps in Binary Strings](https://www.codechef.com/problems/MAX01EVSWP) | `CodeChef` | `1747` | `sameParitySwapsInBinaryStrings.js` | Key algorithmic application from Day 2026-11-28. |
| [The Probability Of Winning](https://www.codechef.com/problems/PROB) | `CodeChef` | `1771` | `theProbabilityOfWinning.js` | Key algorithmic application from Day 2026-11-28. |
| [Pouring water](https://www.codechef.com/problems/POUR1) | `CodeChef` | `1720` | `pouringWater.js` | Key algorithmic application from Day 2026-11-28. |
| [Chef and Closure](https://www.codechef.com/problems/CLOSCHEF) | `CodeChef` | `1777` | `chefAndClosure.js` | Key algorithmic application from Day 2026-11-28. |
| [XOR Sorting](https://www.codechef.com/problems/XORSRT) | `CodeChef` | `1770` | `xORSorting.js` | Key algorithmic application from Day 2026-11-28. |
| [Summary Power](https://www.codechef.com/problems/SUMPOWER) | `CodeChef` | `1709` | `summaryPower.js` | Key algorithmic application from Day 2026-11-28. |
| [Greatest Dumpling Fight](https://www.codechef.com/problems/DUMPLING) | `CodeChef` | `1738` | `greatestDumplingFight.js` | Key algorithmic application from Day 2026-11-28. |
| [Pokemon Battles](https://www.codechef.com/problems/PBATTLE) | `CodeChef` | `1739` | `pokemonBattles.js` | Key algorithmic application from Day 2026-11-28. |
| [Exun Photo](https://www.codechef.com/problems/EXPHOTO) | `CodeChef` | `1738` | `exunPhoto.js` | Key algorithmic application from Day 2026-11-28. |
| [OR Tuples](https://www.codechef.com/problems/ORTUPLES) | `CodeChef` | `1703` | `oRTuples.js` | Key algorithmic application from Day 2026-11-28. |
| [Placing Rooks](https://www.codechef.com/problems/PLACEROOKS) | `CodeChef` | `1631` | `placingRooks.js` | Key algorithmic application from Day 2026-11-28. |
| [Server Trouble](https://www.codechef.com/problems/SVRT) | `CodeChef` | `1791` | `serverTrouble.js` | Key algorithmic application from Day 2026-11-28. |
| [E - Side Hustle](https://www.codechef.com/problems/IC26SH) | `CodeChef` | `1750` | `eSideHustle.js` | Key algorithmic application from Day 2026-11-28. |
| [Minimum Coloring](https://www.codechef.com/problems/MINCOLOR) | `CodeChef` | `1713` | `minimumColoring.js` | Key algorithmic application from Day 2026-11-28. |
| [Subsequence 1](https://www.codechef.com/problems/SUB1) | `CodeChef` | `1749` | `subsequence1.js` | Key algorithmic application from Day 2026-11-28. |
| [Spreading Charges](https://www.codechef.com/problems/CHRGES) | `CodeChef` | `1708` | `spreadingCharges.js` | Key algorithmic application from Day 2026-11-28. |
| [Median Updates](https://www.codechef.com/problems/MEDUPD) | `CodeChef` | `1775` | `medianUpdates.js` | Key algorithmic application from Day 2026-11-28. |
| [The Theatre Problem](https://www.codechef.com/problems/THEATRE) | `CodeChef` | `1719` | `theTheatreProblem.js` | Key algorithmic application from Day 2026-11-28. |
| [01 Subsequence](https://www.codechef.com/problems/ZEROONE) | `CodeChef` | `1781` | `p01Subsequence.js` | Key algorithmic application from Day 2026-11-28. |
| [Construct Permutation](https://www.codechef.com/problems/CONSPERM) | `CodeChef` | `1797` | `constructPermutation.js` | Key algorithmic application from Day 2026-11-28. |
| [Thief and Police](https://www.codechef.com/problems/TANDP) | `CodeChef` | `1747` | `thiefAndPolice.js` | Key algorithmic application from Day 2026-11-28. |
| [Again XOR problem](https://www.codechef.com/problems/KLXOR) | `CodeChef` | `1786` | `againXORProblem.js` | Key algorithmic application from Day 2026-11-28. |
| [Reverse and Alternate](https://www.codechef.com/problems/REVALT) | `CodeChef` | `1746` | `reverseAndAlternate.js` | Key algorithmic application from Day 2026-11-28. |
| [Chef and Shop](https://www.codechef.com/problems/CHRL1) | `CodeChef` | `1771` | `chefAndShop.js` | Key algorithmic application from Day 2026-11-28. |
| [Friendly Binary Strings](https://www.codechef.com/problems/MSATP) | `CodeChef` | `1772` | `friendlyBinaryStrings.js` | Key algorithmic application from Day 2026-11-28. |
| [Chefland and Electricity](https://www.codechef.com/problems/CHEFELEC) | `CodeChef` | `1767` | `cheflandAndElectricity.js` | Key algorithmic application from Day 2026-11-28. |
| [Booking System](https://codeforces.com/problemset/problem/416/C) | `Codeforces` | `1600` | `bookingSystem.js` | Key algorithmic application from Day 2026-11-30. |
| [Cardiogram](https://codeforces.com/problemset/problem/435/C) | `Codeforces` | `1600` | `cardiogram.js` | Key algorithmic application from Day 2026-11-30. |
| [Hidden Word](https://codeforces.com/problemset/problem/725/C) | `Codeforces` | `1600` | `hiddenWord.js` | Key algorithmic application from Day 2026-11-30. |
| [Two Squares](https://codeforces.com/problemset/problem/993/A) | `Codeforces` | `1600` | `twoSquares.js` | Key algorithmic application from Day 2026-11-30. |
| [Balancer](https://codeforces.com/problemset/problem/440/B) | `Codeforces` | `1600` | `balancer.js` | Key algorithmic application from Day 2026-11-30. |
| [Military Trainings](https://codeforces.com/problemset/problem/207/B1) | `Codeforces` | `1600` | `militaryTrainings.js` | Key algorithmic application from Day 2026-11-30. |
| [Tourist's Notes](https://codeforces.com/problemset/problem/538/C) | `Codeforces` | `1600` | `touristSNotes.js` | Key algorithmic application from Day 2026-11-30. |
| [k-Tree](https://codeforces.com/problemset/problem/431/C) | `Codeforces` | `1600` | `kTree.js` | Key algorithmic application from Day 2026-11-30. |
| [Parallel Universes (Easy)](https://codeforces.com/problemset/problem/1184/D1) | `Codeforces` | `1600` | `parallelUniversesEasy.js` | Key algorithmic application from Day 2026-11-30. |
| [Plasticine zebra](https://codeforces.com/problemset/problem/1025/C) | `Codeforces` | `1600` | `plasticineZebra.js` | Key algorithmic application from Day 2026-11-30. |
| [Eat Pizzas!](https://leetcode.com/problems/eat-pizzas/) | `LeetCode` | `Medium` | `eatPizzas.js` | Key algorithmic application from Day 2026-11-30. |
| [Minimum Number of Coins to be Added](https://leetcode.com/problems/minimum-number-of-coins-to-be-added/) | `LeetCode` | `Medium` | `minimumNumberOfCoinsToBeAdded.js` | Key algorithmic application from Day 2026-11-30. |
| [Maximum Area of Two Non-Overlapping Square Submatrices](https://leetcode.com/problems/maximum-area-of-two-non-overlapping-square-submatrices/) | `LeetCode` | `Medium` | `maximumAreaOfTwoNonOverlappingSquareSubmatrices.js` | Key algorithmic application from Day 2026-11-30. |
| [Maximum Billboard Revenue](https://leetcode.com/problems/maximum-billboard-revenue/) | `LeetCode` | `Medium` | `maximumBillboardRevenue.js` | Key algorithmic application from Day 2026-11-30. |
| [Longest Subarray With Restricted Pair Sums](https://leetcode.com/problems/longest-subarray-with-restricted-pair-sums/) | `LeetCode` | `Medium` | `longestSubarrayWithRestrictedPairSums.js` | Key algorithmic application from Day 2026-11-30. |
| [Find the Punishment Number of an Integer](https://leetcode.com/problems/find-the-punishment-number-of-an-integer/) | `LeetCode` | `Medium` | `findThePunishmentNumberOfAnInteger.js` | Key algorithmic application from Day 2026-11-30. |
| [Find Closest Node to Given Two Nodes](https://leetcode.com/problems/find-closest-node-to-given-two-nodes/) | `LeetCode` | `Medium` | `findClosestNodeToGivenTwoNodes.js` | Key algorithmic application from Day 2026-11-30. |
| [Assign Elements to Groups with Constraints](https://leetcode.com/problems/assign-elements-to-groups-with-constraints/) | `LeetCode` | `Medium` | `assignElementsToGroupsWithConstraints.js` | Key algorithmic application from Day 2026-11-30. |
| [Substring XOR Queries](https://leetcode.com/problems/substring-xor-queries/) | `LeetCode` | `Medium` | `substringXORQueries.js` | Key algorithmic application from Day 2026-11-30. |
| [Minimum Cost to Make All Array Elements Equal](https://leetcode.com/problems/minimum-cost-to-make-all-array-elements-equal/) | `LeetCode` | `Medium` | `minimumCostToMakeAllArrayElementsEqual.js` | Key algorithmic application from Day 2026-11-30. |
| [Special Array II](https://leetcode.com/problems/special-array-ii/) | `LeetCode` | `Medium` | `specialArrayII.js` | Key algorithmic application from Day 2026-11-30. |
| [Maximum Star Sum of a Graph](https://leetcode.com/problems/maximum-star-sum-of-a-graph/) | `LeetCode` | `Medium` | `maximumStarSumOfAGraph.js` | Key algorithmic application from Day 2026-11-30. |
| [Smallest Number in Infinite Set](https://leetcode.com/problems/smallest-number-in-infinite-set/) | `LeetCode` | `Medium` | `smallestNumberInInfiniteSet.js` | Key algorithmic application from Day 2026-11-30. |
| [Weighted Sum of a Tree](https://leetcode.com/problems/weighted-sum-of-a-tree/) | `LeetCode` | `Medium` | `weightedSumOfATree.js` | Key algorithmic application from Day 2026-11-30. |
| [Minimum Operations to Sort With Locked Indices](https://leetcode.com/problems/minimum-operations-to-sort-with-locked-indices/) | `LeetCode` | `Medium` | `minimumOperationsToSortWithLockedIndices.js` | Key algorithmic application from Day 2026-11-30. |
| [Count Beautiful Splits in an Array](https://leetcode.com/problems/count-beautiful-splits-in-an-array/) | `LeetCode` | `Medium` | `countBeautifulSplitsInAnArray.js` | Key algorithmic application from Day 2026-11-30. |
| [Minimum Lights to Illuminate a Road](https://leetcode.com/problems/minimum-lights-to-illuminate-a-road/) | `LeetCode` | `Medium` | `minimumLightsToIlluminateARoad.js` | Key algorithmic application from Day 2026-11-30. |
| [Find Mismatched Segments Between Two Strings](https://leetcode.com/problems/find-mismatched-segments-between-two-strings/) | `LeetCode` | `Medium` | `findMismatchedSegmentsBetweenTwoStrings.js` | Key algorithmic application from Day 2026-11-30. |
| [Largest Local Values in a Matrix II](https://leetcode.com/problems/largest-local-values-in-a-matrix-ii/) | `LeetCode` | `Medium` | `largestLocalValuesInAMatrixII.js` | Key algorithmic application from Day 2026-11-30. |
| [Longest Arithmetic Sequence After Changing At Most One Element](https://leetcode.com/problems/longest-arithmetic-sequence-after-changing-at-most-one-element/) | `LeetCode` | `Medium` | `longestArithmeticSequenceAfterChangingAtMostOneElement.js` | Key algorithmic application from Day 2026-11-30. |
| [Largest Submatrix With Rearrangements](https://leetcode.com/problems/largest-submatrix-with-rearrangements/) | `LeetCode` | `Medium` | `largestSubmatrixWithRearrangements.js` | Key algorithmic application from Day 2026-11-30. |
| [Find the Lexicographically Smallest Valid Sequence](https://leetcode.com/problems/find-the-lexicographically-smallest-valid-sequence/) | `LeetCode` | `Medium` | `findTheLexicographicallySmallestValidSequence.js` | Key algorithmic application from Day 2026-11-30. |
| [Total Characters in String After Transformations I](https://leetcode.com/problems/total-characters-in-string-after-transformations-i/) | `LeetCode` | `Medium` | `totalCharactersInStringAfterTransformationsI.js` | Key algorithmic application from Day 2026-11-30. |
| [Count Subarrays With Cost Less Than or Equal to K](https://leetcode.com/problems/count-subarrays-with-cost-less-than-or-equal-to-k/) | `LeetCode` | `Medium` | `countSubarraysWithCostLessThanOrEqualToK.js` | Key algorithmic application from Day 2026-11-30. |
| [Minimum Distance Between Three Equal Elements II](https://leetcode.com/problems/minimum-distance-between-three-equal-elements-ii/) | `LeetCode` | `Medium` | `minimumDistanceBetweenThreeEqualElementsII.js` | Key algorithmic application from Day 2026-11-30. |
| [Count Bowl Subarrays](https://leetcode.com/problems/count-bowl-subarrays/) | `LeetCode` | `Medium` | `countBowlSubarrays.js` | Key algorithmic application from Day 2026-11-30. |
| [Count Unreachable Pairs of Nodes in an Undirected Graph](https://leetcode.com/problems/count-unreachable-pairs-of-nodes-in-an-undirected-graph/) | `LeetCode` | `Medium` | `countUnreachablePairsOfNodesInAnUndirectedGraph.js` | Key algorithmic application from Day 2026-11-30. |
| [Count Prime-Gap Balanced Subarrays](https://leetcode.com/problems/count-prime-gap-balanced-subarrays/) | `LeetCode` | `Medium` | `countPrimeGapBalancedSubarrays.js` | Key algorithmic application from Day 2026-11-30. |
| [Maximum Manhattan Distance After K Changes](https://leetcode.com/problems/maximum-manhattan-distance-after-k-changes/) | `LeetCode` | `Medium` | `maximumManhattanDistanceAfterKChanges.js` | Key algorithmic application from Day 2026-11-30. |
| [Find the Maximum Factor Score of Array](https://leetcode.com/problems/find-the-maximum-factor-score-of-array/) | `LeetCode` | `Medium` | `findTheMaximumFactorScoreOfArray.js` | Key algorithmic application from Day 2026-11-30. |
| [Chef got Recipes](https://www.codechef.com/problems/JAIN) | `CodeChef` | `1747` | `chefGotRecipes.js` | Key algorithmic application from Day 2026-11-30. |
| [Copy and Paste](https://www.codechef.com/problems/NCOPIES) | `CodeChef` | `1745` | `copyAndPaste.js` | Key algorithmic application from Day 2026-11-30. |
| [Average Gift](https://www.codechef.com/problems/AVGGIFT) | `CodeChef` | `1701` | `averageGift.js` | Key algorithmic application from Day 2026-11-30. |
| [Box of Chocolates](https://www.codechef.com/problems/CHCBOX) | `CodeChef` | `1730` | `boxOfChocolates.js` | Key algorithmic application from Day 2026-11-30. |
| [The Great Wall of Byteland](https://www.codechef.com/problems/BWALL) | `CodeChef` | `1796` | `theGreatWallOfByteland.js` | Key algorithmic application from Day 2026-11-30. |
| [Flip the Prefix](https://www.codechef.com/problems/PREFIXFLIP) | `CodeChef` | `1758` | `flipThePrefix.js` | Key algorithmic application from Day 2026-11-30. |
| [Polo the Penguin and the Numbers](https://www.codechef.com/problems/PPNUM) | `CodeChef` | `1718` | `poloThePenguinAndTheNumbers.js` | Key algorithmic application from Day 2026-11-30. |
| [Chef And Special Dishes](https://www.codechef.com/problems/CHEFSPL) | `CodeChef` | `1760` | `chefAndSpecialDishes.js` | Key algorithmic application from Day 2026-11-30. |
| [Chef and Patients](https://www.codechef.com/problems/CHEFPAT) | `CodeChef` | `1742` | `chefAndPatients.js` | Key algorithmic application from Day 2026-11-30. |
| [Counting LCM (Easy)](https://www.codechef.com/problems/LCMXE) | `CodeChef` | `1740` | `countingLCMEasy.js` | Key algorithmic application from Day 2026-11-30. |
| [Counting Matrices](https://www.codechef.com/problems/CNPIIM) | `CodeChef` | `1749` | `countingMatrices.js` | Key algorithmic application from Day 2026-11-30. |
| [Rectangles Counting](https://www.codechef.com/problems/RECTCNT) | `CodeChef` | `1770` | `rectanglesCounting.js` | Key algorithmic application from Day 2026-11-30. |
| [Planting Roses](https://www.codechef.com/problems/ROSEPL) | `CodeChef` | `1750` | `plantingRoses.js` | Key algorithmic application from Day 2026-11-30. |
| [Optimal Denomination](https://www.codechef.com/problems/MINNOTES) | `CodeChef` | `1759` | `optimalDenomination.js` | Key algorithmic application from Day 2026-11-30. |
| [Chef and Ingredients](https://www.codechef.com/problems/CHFING) | `CodeChef` | `1774` | `chefAndIngredients.js` | Key algorithmic application from Day 2026-11-30. |
| [Rearranging Cartons ](https://www.codechef.com/problems/REACAR) | `CodeChef` | `1750` | `rearrangingCartons.js` | Key algorithmic application from Day 2026-11-30. |
| [C - Furious Farming](https://www.codechef.com/problems/IC26MP) | `CodeChef` | `1720` | `cFuriousFarming.js` | Key algorithmic application from Day 2026-11-30. |
| [Distinct Fun](https://www.codechef.com/problems/P7BAR) | `CodeChef` | `1628` | `distinctFun.js` | Key algorithmic application from Day 2026-11-30. |
| [Oracle Devu and Longest Common Subsequence](https://www.codechef.com/problems/ORACLCS) | `CodeChef` | `1726` | `oracleDevuAndLongestCommonSubsequence.js` | Key algorithmic application from Day 2026-11-30. |
| [Collatz Conjecture (Easy)](https://www.codechef.com/problems/COLLATZEZ) | `CodeChef` | `1749` | `collatzConjectureEasy.js` | Key algorithmic application from Day 2026-11-30. |
| [Chefina and Swap](https://www.codechef.com/problems/CHFNSWAP) | `CodeChef` | `1735` | `chefinaAndSwap.js` | Key algorithmic application from Day 2026-11-30. |
| [Palpal Strings](https://www.codechef.com/problems/PALPALS) | `CodeChef` | `1776` | `palpalStrings.js` | Key algorithmic application from Day 2026-11-30. |
| [Ones and Zeroes II](https://www.codechef.com/problems/OZ) | `CodeChef` | `1776` | `onesAndZeroesII.js` | Key algorithmic application from Day 2026-11-30. |
| [Two Paths](https://www.codechef.com/problems/TWOPATH) | `CodeChef` | `1796` | `twoPaths.js` | Key algorithmic application from Day 2026-11-30. |
| [Compare and Connect](https://www.codechef.com/problems/COM_AND_CON) | `CodeChef` | `1719` | `compareAndConnect.js` | Key algorithmic application from Day 2026-11-30. |
| [Monks](https://www.codechef.com/problems/MONKS) | `CodeChef` | `1776` | `monks.js` | Key algorithmic application from Day 2026-11-30. |
| [Xor and Multiply](https://www.codechef.com/problems/XORMUL) | `CodeChef` | `1739` | `xorAndMultiply.js` | Key algorithmic application from Day 2026-11-30. |
| [Cards Sorting](https://codeforces.com/problemset/problem/830/B) | `Codeforces` | `1600` | `cardsSorting.js` | Key algorithmic application from Day 2026-11-29. |
| [Ivan and Powers of Two](https://codeforces.com/problemset/problem/305/C) | `Codeforces` | `1600` | `ivanAndPowersOfTwo.js` | Key algorithmic application from Day 2026-11-29. |
| [Equal Frequencies](https://codeforces.com/problemset/problem/1781/C) | `Codeforces` | `1600` | `equalFrequencies.js` | Key algorithmic application from Day 2026-11-29. |
| [Multi-judge Solving](https://codeforces.com/problemset/problem/825/C) | `Codeforces` | `1600` | `multiJudgeSolving.js` | Key algorithmic application from Day 2026-11-29. |
| [Apply Operations to Make String Empty](https://leetcode.com/problems/apply-operations-to-make-string-empty/) | `LeetCode` | `Medium` | `applyOperationsToMakeStringEmpty.js` | Key algorithmic application from Day 2026-11-29. |
| [Count Caesar Cipher Pairs](https://leetcode.com/problems/count-caesar-cipher-pairs/) | `LeetCode` | `Medium` | `countCaesarCipherPairs.js` | Key algorithmic application from Day 2026-11-29. |
| [Minimum Sensors to Cover Grid](https://leetcode.com/problems/minimum-sensors-to-cover-grid/) | `LeetCode` | `Medium` | `minimumSensorsToCoverGrid.js` | Key algorithmic application from Day 2026-11-29. |
| [Minimize Maximum Component Cost](https://leetcode.com/problems/minimize-maximum-component-cost/) | `LeetCode` | `Medium` | `minimizeMaximumComponentCost.js` | Key algorithmic application from Day 2026-11-29. |
| [Find the Lexicographically Largest String From the Box I](https://leetcode.com/problems/find-the-lexicographically-largest-string-from-the-box-i/) | `LeetCode` | `Medium` | `findTheLexicographicallyLargestStringFromTheBoxI.js` | Key algorithmic application from Day 2026-11-29. |
| [Minimum Total Space Wasted With K Resizing Operations](https://leetcode.com/problems/minimum-total-space-wasted-with-k-resizing-operations/) | `LeetCode` | `Medium` | `minimumTotalSpaceWastedWithKResizingOperations.js` | Key algorithmic application from Day 2026-11-29. |
| [Online Stock Span](https://leetcode.com/problems/online-stock-span/) | `LeetCode` | `Medium` | `onlineStockSpan.js` | Key algorithmic application from Day 2026-11-29. |
| [Minimum Cost to Make All Characters Equal](https://leetcode.com/problems/minimum-cost-to-make-all-characters-equal/) | `LeetCode` | `Medium` | `minimumCostToMakeAllCharactersEqual.js` | Key algorithmic application from Day 2026-11-29. |
| [Count Frequency Staircase Subarrays I](https://leetcode.com/problems/count-frequency-staircase-subarrays-i/) | `LeetCode` | `Medium` | `countFrequencyStaircaseSubarraysI.js` | Key algorithmic application from Day 2026-11-29. |
| [Maximum Ice Cream Bars](https://leetcode.com/problems/maximum-ice-cream-bars/) | `LeetCode` | `Medium` | `maximumIceCreamBars.js` | Key algorithmic application from Day 2026-11-29. |
| [Maximum Subarray Sum After Multiplier](https://leetcode.com/problems/maximum-subarray-sum-after-multiplier/) | `LeetCode` | `Medium` | `maximumSubarraySumAfterMultiplier.js` | Key algorithmic application from Day 2026-11-29. |
| [Minimum Operations to Transform Binary String](https://leetcode.com/problems/minimum-operations-to-transform-binary-string/) | `LeetCode` | `Medium` | `minimumOperationsToTransformBinaryString.js` | Key algorithmic application from Day 2026-11-29. |
| [Find if Array Can Be Sorted](https://leetcode.com/problems/find-if-array-can-be-sorted/) | `LeetCode` | `Medium` | `findIfArrayCanBeSorted.js` | Key algorithmic application from Day 2026-11-29. |
| [Maximum Twin Sum of a Linked List](https://leetcode.com/problems/maximum-twin-sum-of-a-linked-list/) | `LeetCode` | `Medium` | `maximumTwinSumOfALinkedList.js` | Key algorithmic application from Day 2026-11-29. |
| [Design Spreadsheet](https://leetcode.com/problems/design-spreadsheet/) | `LeetCode` | `Medium` | `designSpreadsheet.js` | Key algorithmic application from Day 2026-11-29. |
| [Minimum Energy to Maintain Brightness](https://leetcode.com/problems/minimum-energy-to-maintain-brightness/) | `LeetCode` | `Medium` | `minimumEnergyToMaintainBrightness.js` | Key algorithmic application from Day 2026-11-29. |
| [Longest Subarray Divisible by K with At Most One Negation I](https://leetcode.com/problems/longest-subarray-divisible-by-k-with-at-most-one-negation-i/) | `LeetCode` | `Medium` | `longestSubarrayDivisibleByKWithAtMostOneNegationI.js` | Key algorithmic application from Day 2026-11-29. |
| [Minimum Number of Groups to Create a Valid Assignment](https://leetcode.com/problems/minimum-number-of-groups-to-create-a-valid-assignment/) | `LeetCode` | `Medium` | `minimumNumberOfGroupsToCreateAValidAssignment.js` | Key algorithmic application from Day 2026-11-29. |
| [Shortest Path With At Most K Consecutive Identical Characters](https://leetcode.com/problems/shortest-path-with-at-most-k-consecutive-identical-characters/) | `LeetCode` | `Medium` | `shortestPathWithAtMostKConsecutiveIdenticalCharacters.js` | Key algorithmic application from Day 2026-11-29. |
| [Adjacent Increasing Subarrays Detection II](https://leetcode.com/problems/adjacent-increasing-subarrays-detection-ii/) | `LeetCode` | `Medium` | `adjacentIncreasingSubarraysDetectionII.js` | Key algorithmic application from Day 2026-11-29. |
| [Count Special Triplets](https://leetcode.com/problems/count-special-triplets/) | `LeetCode` | `Medium` | `countSpecialTriplets.js` | Key algorithmic application from Day 2026-11-29. |
| [Minimum Bishop Moves to Reach Target](https://leetcode.com/problems/minimum-bishop-moves-to-reach-target/) | `LeetCode` | `Medium` | `minimumBishopMovesToReachTarget.js` | Key algorithmic application from Day 2026-11-29. |
| [Longest Subsequence With Decreasing Adjacent Difference](https://leetcode.com/problems/longest-subsequence-with-decreasing-adjacent-difference/) | `LeetCode` | `Medium` | `longestSubsequenceWithDecreasingAdjacentDifference.js` | Key algorithmic application from Day 2026-11-29. |
| [Number of Alternating XOR Partitions](https://leetcode.com/problems/number-of-alternating-xor-partitions/) | `LeetCode` | `Medium` | `numberOfAlternatingXORPartitions.js` | Key algorithmic application from Day 2026-11-29. |
| [Minimum Number of Operations to Have Distinct Elements](https://leetcode.com/problems/minimum-number-of-operations-to-have-distinct-elements/) | `LeetCode` | `Medium` | `minimumNumberOfOperationsToHaveDistinctElements.js` | Key algorithmic application from Day 2026-11-29. |
| [Longest Resilient Subarray I](https://leetcode.com/problems/longest-resilient-subarray-i/) | `LeetCode` | `Medium` | `longestResilientSubarrayI.js` | Key algorithmic application from Day 2026-11-29. |
| [Decoded String at Index](https://leetcode.com/problems/decoded-string-at-index/) | `LeetCode` | `Medium` | `decodedStringAtIndex.js` | Key algorithmic application from Day 2026-11-29. |
| [Lexicographically Smallest Negated Permutation that Sums to Target](https://leetcode.com/problems/lexicographically-smallest-negated-permutation-that-sums-to-target/) | `LeetCode` | `Medium` | `lexicographicallySmallestNegatedPermutationThatSumsToTarget.js` | Key algorithmic application from Day 2026-11-29. |
| [Count Valid Substrings I](https://leetcode.com/problems/count-valid-substrings-i/) | `LeetCode` | `Medium` | `countValidSubstringsI.js` | Key algorithmic application from Day 2026-11-29. |
| [Generate Schedule](https://leetcode.com/problems/generate-schedule/) | `LeetCode` | `Medium` | `generateSchedule.js` | Key algorithmic application from Day 2026-11-29. |
| [Grid-00100](https://codeforces.com/problemset/problem/1371/D) | `Codeforces` | `1600` | `grid00100.js` | Key algorithmic application from Day 2026-12-01. |
| [Star sky](https://codeforces.com/problemset/problem/835/C) | `Codeforces` | `1600` | `starSky.js` | Key algorithmic application from Day 2026-12-01. |
| [Mind Control](https://codeforces.com/problemset/problem/1290/A) | `Codeforces` | `1600` | `mindControl.js` | Key algorithmic application from Day 2026-12-01. |
| [MEX maximizing](https://codeforces.com/problemset/problem/1294/D) | `Codeforces` | `1600` | `mEXMaximizing.js` | Key algorithmic application from Day 2026-12-01. |
| [Martian Architecture](https://codeforces.com/problemset/problem/57/B) | `Codeforces` | `1600` | `martianArchitecture.js` | Key algorithmic application from Day 2026-12-01. |
| [Game with String](https://codeforces.com/problemset/problem/930/B) | `Codeforces` | `1600` | `gameWithString.js` | Key algorithmic application from Day 2026-12-01. |
| [Same Count One](https://codeforces.com/problemset/problem/1774/D) | `Codeforces` | `1600` | `sameCountOne.js` | Key algorithmic application from Day 2026-12-01. |
| [Merge Equals](https://codeforces.com/problemset/problem/962/D) | `Codeforces` | `1600` | `mergeEquals.js` | Key algorithmic application from Day 2026-12-01. |
| [Memory Manager](https://codeforces.com/problemset/problem/7/B) | `Codeforces` | `1600` | `memoryManager.js` | Key algorithmic application from Day 2026-12-01. |
| [Find All People With Secret](https://leetcode.com/problems/find-all-people-with-secret/) | `LeetCode` | `Hard` | `findAllPeopleWithSecret.js` | Key algorithmic application from Day 2026-12-01. |
| [Number of Visible People in a Queue](https://leetcode.com/problems/number-of-visible-people-in-a-queue/) | `LeetCode` | `Hard` | `numberOfVisiblePeopleInAQueue.js` | Key algorithmic application from Day 2026-12-01. |
| [Longest Subsequence Repeated k Times](https://leetcode.com/problems/longest-subsequence-repeated-k-times/) | `LeetCode` | `Hard` | `longestSubsequenceRepeatedKTimes.js` | Key algorithmic application from Day 2026-12-01. |
| [Minimum Space Wasted From Packaging](https://leetcode.com/problems/minimum-space-wasted-from-packaging/) | `LeetCode` | `Hard` | `minimumSpaceWastedFromPackaging.js` | Key algorithmic application from Day 2026-12-01. |
| [Online Majority Element In Subarray](https://leetcode.com/problems/online-majority-element-in-subarray/) | `LeetCode` | `Hard` | `onlineMajorityElementInSubarray.js` | Key algorithmic application from Day 2026-12-01. |
| [Minimum Falling Path Sum II](https://leetcode.com/problems/minimum-falling-path-sum-ii/) | `LeetCode` | `Hard` | `minimumFallingPathSumII.js` | Key algorithmic application from Day 2026-12-01. |
| [Maximum Sum of 3 Non-Overlapping Subarrays](https://leetcode.com/problems/maximum-sum-of-3-non-overlapping-subarrays/) | `LeetCode` | `Hard` | `maximumSumOf3NonOverlappingSubarrays.js` | Key algorithmic application from Day 2026-12-01. |
| [Maximum Number of Ways to Partition an Array](https://leetcode.com/problems/maximum-number-of-ways-to-partition-an-array/) | `LeetCode` | `Hard` | `maximumNumberOfWaysToPartitionAnArray.js` | Key algorithmic application from Day 2026-12-01. |
| [Vertical Order Traversal of a Binary Tree](https://leetcode.com/problems/vertical-order-traversal-of-a-binary-tree/) | `LeetCode` | `Hard` | `verticalOrderTraversalOfABinaryTree.js` | Key algorithmic application from Day 2026-12-01. |
| [Number of Music Playlists](https://leetcode.com/problems/number-of-music-playlists/) | `LeetCode` | `Hard` | `numberOfMusicPlaylists.js` | Key algorithmic application from Day 2026-12-01. |
| [Minimum Distance to Type a Word Using Two Fingers](https://leetcode.com/problems/minimum-distance-to-type-a-word-using-two-fingers/) | `LeetCode` | `Hard` | `minimumDistanceToTypeAWordUsingTwoFingers.js` | Key algorithmic application from Day 2026-12-01. |
| [Strong Password Checker](https://leetcode.com/problems/strong-password-checker/) | `LeetCode` | `Hard` | `strongPasswordChecker.js` | Key algorithmic application from Day 2026-12-01. |
| [Delete Duplicate Folders in System](https://leetcode.com/problems/delete-duplicate-folders-in-system/) | `LeetCode` | `Hard` | `deleteDuplicateFoldersInSystem.js` | Key algorithmic application from Day 2026-12-01. |
| [Number of Excellent Pairs](https://leetcode.com/problems/number-of-excellent-pairs/) | `LeetCode` | `Hard` | `numberOfExcellentPairs.js` | Key algorithmic application from Day 2026-12-01. |
| [Checking Existence of Edge Length Limited Paths](https://leetcode.com/problems/checking-existence-of-edge-length-limited-paths/) | `LeetCode` | `Hard` | `checkingExistenceOfEdgeLengthLimitedPaths.js` | Key algorithmic application from Day 2026-12-01. |
| [Maximum Score Words Formed by Letters](https://leetcode.com/problems/maximum-score-words-formed-by-letters/) | `LeetCode` | `Hard` | `maximumScoreWordsFormedByLetters.js` | Key algorithmic application from Day 2026-12-01. |
| [Last Substring in Lexicographical Order](https://leetcode.com/problems/last-substring-in-lexicographical-order/) | `LeetCode` | `Hard` | `lastSubstringInLexicographicalOrder.js` | Key algorithmic application from Day 2026-12-01. |
| [Expression Add Operators](https://leetcode.com/problems/expression-add-operators/) | `LeetCode` | `Hard` | `expressionAddOperators.js` | Key algorithmic application from Day 2026-12-01. |
| [Number of Ways of Cutting a Pizza](https://leetcode.com/problems/number-of-ways-of-cutting-a-pizza/) | `LeetCode` | `Hard` | `numberOfWaysOfCuttingAPizza.js` | Key algorithmic application from Day 2026-12-01. |
| [Maximum Good People Based on Statements](https://leetcode.com/problems/maximum-good-people-based-on-statements/) | `LeetCode` | `Hard` | `maximumGoodPeopleBasedOnStatements.js` | Key algorithmic application from Day 2026-12-01. |
| [Tree of Coprimes](https://leetcode.com/problems/tree-of-coprimes/) | `LeetCode` | `Hard` | `treeOfCoprimes.js` | Key algorithmic application from Day 2026-12-01. |
| [Integer to English Words](https://leetcode.com/problems/integer-to-english-words/) | `LeetCode` | `Hard` | `integerToEnglishWords.js` | Key algorithmic application from Day 2026-12-01. |
| [Sum of Total Strength of Wizards](https://leetcode.com/problems/sum-of-total-strength-of-wizards/) | `LeetCode` | `Hard` | `sumOfTotalStrengthOfWizards.js` | Key algorithmic application from Day 2026-12-01. |
| [Largest Palindrome Product](https://leetcode.com/problems/largest-palindrome-product/) | `LeetCode` | `Hard` | `largestPalindromeProduct.js` | Key algorithmic application from Day 2026-12-01. |
| [Maximum Genetic Difference Query](https://leetcode.com/problems/maximum-genetic-difference-query/) | `LeetCode` | `Hard` | `maximumGeneticDifferenceQuery.js` | Key algorithmic application from Day 2026-12-01. |
| [Maximum Score Of Spliced Array](https://leetcode.com/problems/maximum-score-of-spliced-array/) | `LeetCode` | `Hard` | `maximumScoreOfSplicedArray.js` | Key algorithmic application from Day 2026-12-01. |
| [Minimum Cost to Merge Stones](https://leetcode.com/problems/minimum-cost-to-merge-stones/) | `LeetCode` | `Hard` | `minimumCostToMergeStones.js` | Key algorithmic application from Day 2026-12-01. |
| [Least Operators to Express Number](https://leetcode.com/problems/least-operators-to-express-number/) | `LeetCode` | `Hard` | `leastOperatorsToExpressNumber.js` | Key algorithmic application from Day 2026-12-01. |
| [Second Minimum Time to Reach Destination](https://leetcode.com/problems/second-minimum-time-to-reach-destination/) | `LeetCode` | `Hard` | `secondMinimumTimeToReachDestination.js` | Key algorithmic application from Day 2026-12-01. |
| [Minimum Deletions to Make Array Divisible](https://leetcode.com/problems/minimum-deletions-to-make-array-divisible/) | `LeetCode` | `Hard` | `minimumDeletionsToMakeArrayDivisible.js` | Key algorithmic application from Day 2026-12-01. |
| [Decode Ways II](https://leetcode.com/problems/decode-ways-ii/) | `LeetCode` | `Hard` | `decodeWaysII.js` | Key algorithmic application from Day 2026-12-01. |
| [Minimize Malware Spread](https://leetcode.com/problems/minimize-malware-spread/) | `LeetCode` | `Hard` | `minimizeMalwareSpread.js` | Key algorithmic application from Day 2026-12-01. |
| [Path-etic Sums](https://www.codechef.com/problems/PATHSUMS) | `CodeChef` | `1838` | `pathEticSums.js` | Key algorithmic application from Day 2026-12-01. |
| [The Promised Land](https://www.codechef.com/problems/ISHVALA) | `CodeChef` | `1818` | `thePromisedLand.js` | Key algorithmic application from Day 2026-12-01. |
| [Plane Division](https://www.codechef.com/problems/PLANEDIV) | `CodeChef` | `1819` | `planeDivision.js` | Key algorithmic application from Day 2026-12-01. |
| [Halloween Array](https://www.codechef.com/problems/SPC2025Q5) | `CodeChef` | `1817` | `halloweenArray.js` | Key algorithmic application from Day 2026-12-01. |
| [Chef Finds Maximum Profit](https://www.codechef.com/problems/LXYQY01) | `CodeChef` | `1850` | `chefFindsMaximumProfit.js` | Key algorithmic application from Day 2026-12-01. |
| [Array Rotation Returns](https://www.codechef.com/problems/ARRT) | `CodeChef` | `1818` | `arrayRotationReturns.js` | Key algorithmic application from Day 2026-12-01. |
| [Chef and Big Soccer](https://www.codechef.com/problems/CHEFSOC2) | `CodeChef` | `1836` | `chefAndBigSoccer.js` | Key algorithmic application from Day 2026-12-01. |
| [Maximize Subarray Difference](https://www.codechef.com/problems/MXSBDF) | `CodeChef` | `1804` | `maximizeSubarrayDifference.js` | Key algorithmic application from Day 2026-12-01. |
| [Overwrite](https://www.codechef.com/problems/MINOVER) | `CodeChef` | `1849` | `overwrite.js` | Key algorithmic application from Day 2026-12-01. |
| [Divisors and Reciprocals](https://www.codechef.com/problems/DIVREC) | `CodeChef` | `1848` | `divisorsAndReciprocals.js` | Key algorithmic application from Day 2026-12-01. |
| [From Rational to Binary](https://www.codechef.com/problems/REALBIN) | `CodeChef` | `1845` | `fromRationalToBinary.js` | Key algorithmic application from Day 2026-12-01. |
| [Chef and Array and K](https://www.codechef.com/problems/CHEFARK) | `CodeChef` | `1843` | `chefAndArrayAndK.js` | Key algorithmic application from Day 2026-12-01. |
| [Dish Owner](https://www.codechef.com/problems/DISHOWN) | `CodeChef` | `1848` | `dishOwner.js` | Key algorithmic application from Day 2026-12-01. |
| [OR of ANDs](https://www.codechef.com/problems/OROFAND) | `CodeChef` | `1820` | `oROfANDs.js` | Key algorithmic application from Day 2026-12-01. |
| [Dazzling Even-Odd Challenge](https://www.codechef.com/problems/EANDO) | `CodeChef` | `1817` | `dazzlingEvenOddChallenge.js` | Key algorithmic application from Day 2026-12-01. |
| [Ultimate Fencing](https://www.codechef.com/problems/KEEPOUT) | `CodeChef` | `1830` | `ultimateFencing.js` | Key algorithmic application from Day 2026-12-01. |
| [Air Blimp](https://www.codechef.com/problems/BLIMP) | `CodeChef` | `1831` | `airBlimp.js` | Key algorithmic application from Day 2026-12-01. |
| [Huh, Easy](https://www.codechef.com/problems/HHEY) | `CodeChef` | `1820` | `huhEasy.js` | Key algorithmic application from Day 2026-12-01. |
| [XOR Product](https://www.codechef.com/problems/XORPROD) | `CodeChef` | `1845` | `xORProduct.js` | Key algorithmic application from Day 2026-12-01. |
| [Logan and his XOR debacle](https://www.codechef.com/problems/XORPRO) | `CodeChef` | `1816` | `loganAndHisXORDebacle.js` | Key algorithmic application from Day 2026-12-01. |
| [Sereja and Line](https://www.codechef.com/problems/SEALINE) | `CodeChef` | `1806` | `serejaAndLine.js` | Key algorithmic application from Day 2026-12-01. |
| [Military coding System](https://www.codechef.com/problems/EMA04) | `CodeChef` | `1850` | `militaryCodingSystem.js` | Key algorithmic application from Day 2026-12-01. |
| [Shuffle (Hard)](https://www.codechef.com/problems/SHUFFLEHD) | `CodeChef` | `1832` | `shuffleHard.js` | Key algorithmic application from Day 2026-12-01. |
| [Adjacent Xors](https://www.codechef.com/problems/ADJXOR2) | `CodeChef` | `1827` | `adjacentXors.js` | Key algorithmic application from Day 2026-12-01. |
| [Go Round](https://www.codechef.com/problems/RNDRND) | `CodeChef` | `1831` | `goRound.js` | Key algorithmic application from Day 2026-12-01. |
| [Largest Y](https://www.codechef.com/problems/LARGESTY) | `CodeChef` | `1823` | `largestY.js` | Key algorithmic application from Day 2026-12-01. |
| [Little Elephant and Exams](https://www.codechef.com/problems/LEEXAMS) | `CodeChef` | `1810` | `littleElephantAndExams.js` | Key algorithmic application from Day 2026-12-01. |
| [Number of island 2](https://www.codechef.com/problems/NUMISLAND2) | `CodeChef` | `1850` | `numberOfIsland2.js` | Key algorithmic application from Day 2026-12-01. |
| [Super Hero](https://www.codechef.com/problems/SUPER_HERO) | `CodeChef` | `1824` | `superHero.js` | Key algorithmic application from Day 2026-12-01. |
| [Double or Append ](https://www.codechef.com/problems/DOUBLEARR) | `CodeChef` | `1812` | `doubleOrAppend.js` | Key algorithmic application from Day 2026-12-01. |
| [Cursed Indices](https://www.codechef.com/problems/CURSED) | `CodeChef` | `1803` | `cursedIndices.js` | Key algorithmic application from Day 2026-12-01. |
| [Dessert Wizard](https://www.codechef.com/problems/DELISH) | `CodeChef` | `1804` | `dessertWizard.js` | Key algorithmic application from Day 2026-11-19. |
| [Rapid Re-Orderings](https://www.codechef.com/problems/RPDRDNG) | `CodeChef` | `1846` | `rapidReOrderings.js` | Key algorithmic application from Day 2026-11-19. |
| [A puzzle game](https://www.codechef.com/problems/H1) | `CodeChef` | `1848` | `aPuzzleGame.js` | Key algorithmic application from Day 2026-11-25. |
| [Subsequence Sort](https://www.codechef.com/problems/ORSUBSORT) | `CodeChef` | `1821` | `subsequenceSort.js` | Key algorithmic application from Day 2026-11-25. |
| [Counting Rectangles](https://codeforces.com/problemset/problem/1722/E) | `Codeforces` | `1600` | `countingRectangles.js` | Key algorithmic application from Day 2026-11-28. |
| [Expected Weight](https://www.codechef.com/problems/EXPWEI) | `CodeChef` | `1833` | `expectedWeight.js` | Key algorithmic application from Day 2026-11-29. |
| [GCD Arrays (Easy)](https://www.codechef.com/problems/GCDARR) | `CodeChef` | `1863` | `gCDArraysEasy.js` | Key algorithmic application from Day 2026-11-29. |
| [Watering an Array](https://codeforces.com/problemset/problem/1917/C) | `Codeforces` | `1600` | `wateringAnArray.js` | Key algorithmic application from Day 2026-11-30. |
| [Connecting Soldiers](https://www.codechef.com/problems/NOKIA) | `CodeChef` | `1831` | `connectingSoldiers.js` | Key algorithmic application from Day 2026-12-01. |
| [Sysadmin Bob](https://codeforces.com/problemset/problem/31/B) | `Codeforces` | `1500` | `sysadminBob.js` | Key algorithmic application from Day 2026-12-02. |
| [Count Subrectangles](https://codeforces.com/problemset/problem/1323/B) | `Codeforces` | `1500` | `countSubrectangles.js` | Key algorithmic application from Day 2026-12-02. |
| [Restore Modulo](https://codeforces.com/problemset/problem/1482/B) | `Codeforces` | `1500` | `restoreModulo.js` | Key algorithmic application from Day 2026-12-02. |
| [Did you mean...](https://codeforces.com/problemset/problem/858/C) | `Codeforces` | `1500` | `didYouMean.js` | Key algorithmic application from Day 2026-12-02. |
| [Balance (Easy version)](https://codeforces.com/problemset/problem/1732/D1) | `Codeforces` | `1500` | `balanceEasyVersion.js` | Key algorithmic application from Day 2026-12-02. |
| [Game with Chips](https://codeforces.com/problemset/problem/1327/C) | `Codeforces` | `1600` | `gameWithChips.js` | Key algorithmic application from Day 2026-12-02. |
| [Detect Squares](https://leetcode.com/problems/detect-squares/) | `LeetCode` | `Medium` | `detectSquares.js` | Key algorithmic application from Day 2026-12-02. |
| [Minimum Number of Operations to Satisfy Conditions](https://leetcode.com/problems/minimum-number-of-operations-to-satisfy-conditions/) | `LeetCode` | `Medium` | `minimumNumberOfOperationsToSatisfyConditions.js` | Key algorithmic application from Day 2026-12-02. |
| [Count Substrings With K-Frequency Characters I](https://leetcode.com/problems/count-substrings-with-k-frequency-characters-i/) | `LeetCode` | `Medium` | `countSubstringsWithKFrequencyCharactersI.js` | Key algorithmic application from Day 2026-12-02. |
| [Maximum K to Sort a Permutation](https://leetcode.com/problems/maximum-k-to-sort-a-permutation/) | `LeetCode` | `Medium` | `maximumKToSortAPermutation.js` | Key algorithmic application from Day 2026-12-02. |
| [Make Sum Divisible by P](https://leetcode.com/problems/make-sum-divisible-by-p/) | `LeetCode` | `Medium` | `makeSumDivisibleByP.js` | Key algorithmic application from Day 2026-12-02. |
| [Minimum Lines to Represent a Line Chart](https://leetcode.com/problems/minimum-lines-to-represent-a-line-chart/) | `LeetCode` | `Medium` | `minimumLinesToRepresentALineChart.js` | Key algorithmic application from Day 2026-12-02. |
| [Maximum Capacity Within Budget](https://leetcode.com/problems/maximum-capacity-within-budget/) | `LeetCode` | `Medium` | `maximumCapacityWithinBudget.js` | Key algorithmic application from Day 2026-12-02. |
| [Maximum Valid Split Positions I](https://leetcode.com/problems/maximum-valid-split-positions-i/) | `LeetCode` | `Medium` | `maximumValidSplitPositionsI.js` | Key algorithmic application from Day 2026-12-02. |
| [Stock Price Fluctuation ](https://leetcode.com/problems/stock-price-fluctuation/) | `LeetCode` | `Medium` | `stockPriceFluctuation.js` | Key algorithmic application from Day 2026-12-02. |
| [Maximum Alternating Sum of Squares](https://leetcode.com/problems/maximum-alternating-sum-of-squares/) | `LeetCode` | `Medium` | `maximumAlternatingSumOfSquares.js` | Key algorithmic application from Day 2026-12-02. |
| [Maximize the Confusion of an Exam](https://leetcode.com/problems/maximize-the-confusion-of-an-exam/) | `LeetCode` | `Medium` | `maximizeTheConfusionOfAnExam.js` | Key algorithmic application from Day 2026-12-02. |
| [Maximum Matrix Sum](https://leetcode.com/problems/maximum-matrix-sum/) | `LeetCode` | `Medium` | `maximumMatrixSum.js` | Key algorithmic application from Day 2026-12-02. |
| [Longest Non-Decreasing Subarray After Replacing at Most One Element](https://leetcode.com/problems/longest-non-decreasing-subarray-after-replacing-at-most-one-element/) | `LeetCode` | `Medium` | `longestNonDecreasingSubarrayAfterReplacingAtMostOneElement.js` | Key algorithmic application from Day 2026-12-02. |
| [Remove Adjacent Almost-Equal Characters](https://leetcode.com/problems/remove-adjacent-almost-equal-characters/) | `LeetCode` | `Medium` | `removeAdjacentAlmostEqualCharacters.js` | Key algorithmic application from Day 2026-12-02. |
| [Count of Unfinished Tasks After Each Shift](https://leetcode.com/problems/count-of-unfinished-tasks-after-each-shift/) | `LeetCode` | `Medium` | `countOfUnfinishedTasksAfterEachShift.js` | Key algorithmic application from Day 2026-12-02. |
| [Total Score of Dungeon Runs](https://leetcode.com/problems/total-score-of-dungeon-runs/) | `LeetCode` | `Medium` | `totalScoreOfDungeonRuns.js` | Key algorithmic application from Day 2026-12-02. |
| [Lexicographically Smallest String After Operations With Constraint](https://leetcode.com/problems/lexicographically-smallest-string-after-operations-with-constraint/) | `LeetCode` | `Medium` | `lexicographicallySmallestStringAfterOperationsWithConstraint.js` | Key algorithmic application from Day 2026-12-02. |
| [Minimum Initial Strength to Defeat All Monsters](https://leetcode.com/problems/minimum-initial-strength-to-defeat-all-monsters/) | `LeetCode` | `Medium` | `minimumInitialStrengthToDefeatAllMonsters.js` | Key algorithmic application from Day 2026-12-02. |
| [Closest Prime Numbers in Range](https://leetcode.com/problems/closest-prime-numbers-in-range/) | `LeetCode` | `Medium` | `closestPrimeNumbersInRange.js` | Key algorithmic application from Day 2026-12-02. |
| [Increment Submatrices by One](https://leetcode.com/problems/increment-submatrices-by-one/) | `LeetCode` | `Medium` | `incrementSubmatricesByOne.js` | Key algorithmic application from Day 2026-12-02. |
| [Find the Sequence of Strings Appeared on the Screen](https://leetcode.com/problems/find-the-sequence-of-strings-appeared-on-the-screen/) | `LeetCode` | `Medium` | `findTheSequenceOfStringsAppearedOnTheScreen.js` | Key algorithmic application from Day 2026-12-02. |
| [Find Minimum Time to Reach Last Room II](https://leetcode.com/problems/find-minimum-time-to-reach-last-room-ii/) | `LeetCode` | `Medium` | `findMinimumTimeToReachLastRoomII.js` | Key algorithmic application from Day 2026-12-02. |
| [House Robber V](https://leetcode.com/problems/house-robber-v/) | `LeetCode` | `Medium` | `houseRobberV.js` | Key algorithmic application from Day 2026-12-02. |
| [Minimum Flips to Make Binary String Coherent](https://leetcode.com/problems/minimum-flips-to-make-binary-string-coherent/) | `LeetCode` | `Medium` | `minimumFlipsToMakeBinaryStringCoherent.js` | Key algorithmic application from Day 2026-12-02. |
| [Lexicographically Smallest Permutation Greater Than Target](https://leetcode.com/problems/lexicographically-smallest-permutation-greater-than-target/) | `LeetCode` | `Medium` | `lexicographicallySmallestPermutationGreaterThanTarget.js` | Key algorithmic application from Day 2026-12-02. |
| [Maximum Value of an Alternating Sequence](https://leetcode.com/problems/maximum-value-of-an-alternating-sequence/) | `LeetCode` | `Medium` | `maximumValueOfAnAlternatingSequence.js` | Key algorithmic application from Day 2026-12-02. |
| [Minimum Operations to Make Binary Palindrome](https://leetcode.com/problems/minimum-operations-to-make-binary-palindrome/) | `LeetCode` | `Medium` | `minimumOperationsToMakeBinaryPalindrome.js` | Key algorithmic application from Day 2026-12-02. |
| [As Far from Land as Possible](https://leetcode.com/problems/as-far-from-land-as-possible/) | `LeetCode` | `Medium` | `asFarFromLandAsPossible.js` | Key algorithmic application from Day 2026-12-02. |
| [Largest Prime from Consecutive Prime Sum](https://leetcode.com/problems/largest-prime-from-consecutive-prime-sum/) | `LeetCode` | `Medium` | `largestPrimeFromConsecutivePrimeSum.js` | Key algorithmic application from Day 2026-12-02. |
| [Longest Subsequence With Non-Zero Bitwise XOR](https://leetcode.com/problems/longest-subsequence-with-non-zero-bitwise-xor/) | `LeetCode` | `Medium` | `longestSubsequenceWithNonZeroBitwiseXOR.js` | Key algorithmic application from Day 2026-12-02. |
| [Unpalindrome](https://www.codechef.com/problems/UNPALIN) | `CodeChef` | `1583` | `unpalindrome.js` | Key algorithmic application from Day 2026-12-02. |
| [Carrot Chopdown (Hard Version)](https://codeforces.com/problemset/problem/2258/B2) | `Codeforces` | `1600` | `carrotChopdownHardVersion.js` | Key algorithmic application from Day 2026-12-02. |
| [Chef and Wedding Arrangements](https://www.codechef.com/problems/CHEFWED) | `CodeChef` | `1841` | `chefAndWeddingArrangements.js` | Key algorithmic application from Day 2026-12-02. |
| [Worthy Matrix](https://www.codechef.com/problems/KAVGMAT) | `CodeChef` | `1817` | `worthyMatrix.js` | Key algorithmic application from Day 2026-12-02. |
| [Magnet Sort](https://www.codechef.com/problems/MAGNETSORT) | `CodeChef` | `1804` | `magnetSort.js` | Key algorithmic application from Day 2026-12-02. |
| [Equal LIS](https://www.codechef.com/problems/EQLIS) | `CodeChef` | `1848` | `equalLIS.js` | Key algorithmic application from Day 2026-12-02. |
| [Chef and Modulo Game](https://www.codechef.com/problems/MGAME) | `CodeChef` | `1813` | `chefAndModuloGame.js` | Key algorithmic application from Day 2026-12-02. |
| [The One with All the Candy](https://www.codechef.com/problems/S07E09) | `CodeChef` | `1804` | `theOneWithAllTheCandy.js` | Key algorithmic application from Day 2026-12-02. |
| [Alice vs Bob Faceoff](https://www.codechef.com/problems/ALBOFACE) | `CodeChef` | `1837` | `aliceVsBobFaceoff.js` | Key algorithmic application from Day 2026-12-02. |
| [Joker and Batman](https://www.codechef.com/problems/JOKRBTMN) | `CodeChef` | `1816` | `jokerAndBatman.js` | Key algorithmic application from Day 2026-12-02. |
| [Fibonacci String](https://www.codechef.com/problems/CLFIBD) | `CodeChef` | `1819` | `fibonacciString.js` | Key algorithmic application from Day 2026-12-02. |
| [Counter Test For CHEFSUM](https://www.codechef.com/problems/CHEFCOUN) | `CodeChef` | `1802` | `counterTestForCHEFSUM.js` | Key algorithmic application from Day 2026-12-02. |
| [Parity Again](https://www.codechef.com/problems/PRTAGN) | `CodeChef` | `1831` | `parityAgain.js` | Key algorithmic application from Day 2026-12-02. |
| [Chef Hates Palindromes](https://www.codechef.com/problems/CHEFHPAL) | `CodeChef` | `1804` | `chefHatesPalindromes.js` | Key algorithmic application from Day 2026-12-02. |
| [Chef and Pepperoni Pizza](https://www.codechef.com/problems/PEPPERON) | `CodeChef` | `1810` | `chefAndPepperoniPizza.js` | Key algorithmic application from Day 2026-12-02. |
| [Good Permutations](https://www.codechef.com/problems/GOODPERM) | `CodeChef` | `1823` | `goodPermutations.js` | Key algorithmic application from Day 2026-12-02. |
| [Maximize an Expression](https://www.codechef.com/problems/MAXEXPR) | `CodeChef` | `1809` | `maximizeAnExpression.js` | Key algorithmic application from Day 2026-12-02. |
| [A Weird Device](https://www.codechef.com/problems/ICL1901) | `CodeChef` | `1810` | `aWeirdDevice.js` | Key algorithmic application from Day 2026-12-02. |
| [XD Subsequences](https://www.codechef.com/problems/XDS) | `CodeChef` | `1813` | `xDSubsequences.js` | Key algorithmic application from Day 2026-12-02. |
| [Dish Battle](https://www.codechef.com/problems/DISBAT) | `CodeChef` | `1848` | `dishBattle.js` | Key algorithmic application from Day 2026-12-02. |
| [Gru is Handing Out Bananas](https://www.codechef.com/problems/GRUBAN) | `CodeChef` | `1837` | `gruIsHandingOutBananas.js` | Key algorithmic application from Day 2026-12-02. |
| [Bathwater](https://www.codechef.com/problems/CLBATH) | `CodeChef` | `1831` | `bathwater.js` | Key algorithmic application from Day 2026-12-02. |
| [Palindromic Numbers](https://www.codechef.com/problems/K2) | `CodeChef` | `1833` | `palindromicNumbers.js` | Key algorithmic application from Day 2026-12-02. |
| [Healthy dinner party](https://www.codechef.com/problems/C4) | `CodeChef` | `1841` | `healthyDinnerParty.js` | Key algorithmic application from Day 2026-12-02. |
| [Multiple of 3](https://www.codechef.com/problems/MULTHREE) | `CodeChef` | `1925` | `multipleOf3.js` | Key algorithmic application from Day 2026-12-02. |
| [College Life 4](https://www.codechef.com/problems/COLGLF4) | `CodeChef` | `1856` | `collegeLife4.js` | Key algorithmic application from Day 2026-12-02. |
| [Array Filling](https://www.codechef.com/problems/ARRFILL) | `CodeChef` | `1887` | `arrayFilling.js` | Key algorithmic application from Day 2026-12-02. |
| [Not All Flavours](https://www.codechef.com/problems/NOTALLFL) | `CodeChef` | `1856` | `notAllFlavours.js` | Key algorithmic application from Day 2026-12-02. |
| [Appy and Balloons ](https://www.codechef.com/problems/HMAPPY) | `CodeChef` | `1947` | `appyAndBalloons.js` | Key algorithmic application from Day 2026-12-02. |
| [Remove and Add](https://www.codechef.com/problems/REMOVEADD) | `CodeChef` | `1877` | `removeAndAdd.js` | Key algorithmic application from Day 2026-12-02. |
| [Total Components](https://www.codechef.com/problems/NUMCOMP1) | `CodeChef` | `1893` | `totalComponents.js` | Key algorithmic application from Day 2026-12-02. |
| [Chef vs Bharat](https://www.codechef.com/problems/CHEFORA) | `CodeChef` | `1866` | `chefVsBharat.js` | Key algorithmic application from Day 2026-12-02. |
| [Guddu and his Mother](https://www.codechef.com/problems/KS1) | `CodeChef` | `1913` | `gudduAndHisMother.js` | Key algorithmic application from Day 2026-12-02. |
| [Batch Sort](https://codeforces.com/problemset/problem/724/B) | `Codeforces` | `1500` | `batchSort.js` | Key algorithmic application from Day 2026-12-03. |
| [Large Bouquets](https://codeforces.com/problemset/problem/926/G) | `Codeforces` | `1500` | `largeBouquets.js` | Key algorithmic application from Day 2026-12-03. |
| [Mentors](https://codeforces.com/problemset/problem/978/F) | `Codeforces` | `1500` | `mentors.js` | Key algorithmic application from Day 2026-12-03. |
| [Equalizing by Division (easy version)](https://codeforces.com/problemset/problem/1213/D1) | `Codeforces` | `1500` | `equalizingByDivisionEasyVersion.js` | Key algorithmic application from Day 2026-12-03. |
| [Makes And The Product](https://codeforces.com/problemset/problem/817/B) | `Codeforces` | `1500` | `makesAndTheProduct.js` | Key algorithmic application from Day 2026-12-03. |
| [Photo of The Sky](https://codeforces.com/problemset/problem/1012/A) | `Codeforces` | `1500` | `photoOfTheSky.js` | Key algorithmic application from Day 2026-12-03. |
| [Ravioli Sort](https://codeforces.com/problemset/problem/952/C) | `Codeforces` | `1600` | `ravioliSort.js` | Key algorithmic application from Day 2026-12-03. |
| [Fractal](https://codeforces.com/problemset/problem/36/B) | `Codeforces` | `1600` | `fractal.js` | Key algorithmic application from Day 2026-12-03. |
| [Make String a Subsequence Using Cyclic Increments](https://leetcode.com/problems/make-string-a-subsequence-using-cyclic-increments/) | `LeetCode` | `Medium` | `makeStringASubsequenceUsingCyclicIncrements.js` | Key algorithmic application from Day 2026-12-03. |
| [Maximum Gap Between Stations](https://leetcode.com/problems/maximum-gap-between-stations/) | `LeetCode` | `Medium` | `maximumGapBetweenStations.js` | Key algorithmic application from Day 2026-12-03. |
| [Find the Minimum Area to Cover All Ones I](https://leetcode.com/problems/find-the-minimum-area-to-cover-all-ones-i/) | `LeetCode` | `Medium` | `findTheMinimumAreaToCoverAllOnesI.js` | Key algorithmic application from Day 2026-12-03. |
| [Find X Value of Array I](https://leetcode.com/problems/find-x-value-of-array-i/) | `LeetCode` | `Medium` | `findXValueOfArrayI.js` | Key algorithmic application from Day 2026-12-03. |
| [Minimum Operations to Reach Target Array](https://leetcode.com/problems/minimum-operations-to-reach-target-array/) | `LeetCode` | `Medium` | `minimumOperationsToReachTargetArray.js` | Key algorithmic application from Day 2026-12-03. |
| [Closest Equal Element Queries](https://leetcode.com/problems/closest-equal-element-queries/) | `LeetCode` | `Medium` | `closestEqualElementQueries.js` | Key algorithmic application from Day 2026-12-03. |
| [Apply Operations to Make Sum of Array Greater Than or Equal to k](https://leetcode.com/problems/apply-operations-to-make-sum-of-array-greater-than-or-equal-to-k/) | `LeetCode` | `Medium` | `applyOperationsToMakeSumOfArrayGreaterThanOrEqualToK.js` | Key algorithmic application from Day 2026-12-03. |
| [Largest Plus Sign](https://leetcode.com/problems/largest-plus-sign/) | `LeetCode` | `Medium` | `largestPlusSign.js` | Key algorithmic application from Day 2026-12-03. |
| [Find the Score Difference in a Game](https://leetcode.com/problems/find-the-score-difference-in-a-game/) | `LeetCode` | `Medium` | `findTheScoreDifferenceInAGame.js` | Key algorithmic application from Day 2026-12-03. |
| [Check Knight Tour Configuration](https://leetcode.com/problems/check-knight-tour-configuration/) | `LeetCode` | `Medium` | `checkKnightTourConfiguration.js` | Key algorithmic application from Day 2026-12-03. |
| [Maximum Total Subarray Value I](https://leetcode.com/problems/maximum-total-subarray-value-i/) | `LeetCode` | `Medium` | `maximumTotalSubarrayValueI.js` | Key algorithmic application from Day 2026-12-03. |
| [Maximum Balanced Shipments](https://leetcode.com/problems/maximum-balanced-shipments/) | `LeetCode` | `Medium` | `maximumBalancedShipments.js` | Key algorithmic application from Day 2026-12-03. |
| [Prime Subset Selection I](https://leetcode.com/problems/prime-subset-selection-i/) | `LeetCode` | `Medium` | `primeSubsetSelectionI.js` | Key algorithmic application from Day 2026-12-03. |
| [Maximum Product of Two Integers With No Common Bits](https://leetcode.com/problems/maximum-product-of-two-integers-with-no-common-bits/) | `LeetCode` | `Medium` | `maximumProductOfTwoIntegersWithNoCommonBits.js` | Key algorithmic application from Day 2026-12-03. |
| [Minimum Operations to Make Array Modulo Alternating I](https://leetcode.com/problems/minimum-operations-to-make-array-modulo-alternating-i/) | `LeetCode` | `Medium` | `minimumOperationsToMakeArrayModuloAlternatingI.js` | Key algorithmic application from Day 2026-12-03. |
| [Minimum Time to Break Locks I](https://leetcode.com/problems/minimum-time-to-break-locks-i/) | `LeetCode` | `Medium` | `minimumTimeToBreakLocksI.js` | Key algorithmic application from Day 2026-12-03. |
| [Minimum Moves to Clean the Classroom](https://leetcode.com/problems/minimum-moves-to-clean-the-classroom/) | `LeetCode` | `Medium` | `minimumMovesToCleanTheClassroom.js` | Key algorithmic application from Day 2026-12-03. |
| [Minimum Adjacent Swaps to Alternate Parity](https://leetcode.com/problems/minimum-adjacent-swaps-to-alternate-parity/) | `LeetCode` | `Medium` | `minimumAdjacentSwapsToAlternateParity.js` | Key algorithmic application from Day 2026-12-03. |
| [Minimum Operations to Form Subset Sum I](https://leetcode.com/problems/minimum-operations-to-form-subset-sum-i/) | `LeetCode` | `Medium` | `minimumOperationsToFormSubsetSumI.js` | Key algorithmic application from Day 2026-12-03. |
| [Minimum Cost Path with Edge Reversals](https://leetcode.com/problems/minimum-cost-path-with-edge-reversals/) | `LeetCode` | `Medium` | `minimumCostPathWithEdgeReversals.js` | Key algorithmic application from Day 2026-12-03. |
| [Find Maximum Balanced XOR Subarray Length](https://leetcode.com/problems/find-maximum-balanced-xor-subarray-length/) | `LeetCode` | `Medium` | `findMaximumBalancedXORSubarrayLength.js` | Key algorithmic application from Day 2026-12-03. |
| [Word Squares II](https://leetcode.com/problems/word-squares-ii/) | `LeetCode` | `Medium` | `wordSquaresII.js` | Key algorithmic application from Day 2026-12-03. |
| [Count the Number of Computer Unlocking Permutations](https://leetcode.com/problems/count-the-number-of-computer-unlocking-permutations/) | `LeetCode` | `Medium` | `countTheNumberOfComputerUnlockingPermutations.js` | Key algorithmic application from Day 2026-12-03. |
| [Apply Operations to Make All Array Elements Equal to Zero](https://leetcode.com/problems/apply-operations-to-make-all-array-elements-equal-to-zero/) | `LeetCode` | `Medium` | `applyOperationsToMakeAllArrayElementsEqualToZero.js` | Key algorithmic application from Day 2026-12-03. |
| [Maximum Number of Consecutive Values You Can Make](https://leetcode.com/problems/maximum-number-of-consecutive-values-you-can-make/) | `LeetCode` | `Medium` | `maximumNumberOfConsecutiveValuesYouCanMake.js` | Key algorithmic application from Day 2026-12-03. |
| [Longest Strictly Increasing Subsequence With Non-Zero Bitwise AND](https://leetcode.com/problems/longest-strictly-increasing-subsequence-with-non-zero-bitwise-and/) | `LeetCode` | `Medium` | `longestStrictlyIncreasingSubsequenceWithNonZeroBitwiseAND.js` | Key algorithmic application from Day 2026-12-03. |
| [Clumsy Factorial](https://leetcode.com/problems/clumsy-factorial/) | `LeetCode` | `Medium` | `clumsyFactorial.js` | Key algorithmic application from Day 2026-12-03. |
| [Maximize Score After Zeroing Subtrees](https://leetcode.com/problems/maximize-score-after-zeroing-subtrees/) | `LeetCode` | `Medium` | `maximizeScoreAfterZeroingSubtrees.js` | Key algorithmic application from Day 2026-12-03. |
| [K-th Nearest Obstacle Queries](https://leetcode.com/problems/k-th-nearest-obstacle-queries/) | `LeetCode` | `Medium` | `kThNearestObstacleQueries.js` | Key algorithmic application from Day 2026-12-03. |
| [Finish Time of Tasks I](https://leetcode.com/problems/finish-time-of-tasks-i/) | `LeetCode` | `Medium` | `finishTimeOfTasksI.js` | Key algorithmic application from Day 2026-12-03. |
| [Minimum Cost to Equalize Arrays Using Swaps](https://leetcode.com/problems/minimum-cost-to-equalize-arrays-using-swaps/) | `LeetCode` | `Medium` | `minimumCostToEqualizeArraysUsingSwaps.js` | Key algorithmic application from Day 2026-12-03. |
| [Articulation Points in an Undirected Graph](https://www.codechef.com/problems/KOSARAJUS) | `CodeChef` | `1750` | `articulationPointsInAnUndirectedGraph.js` | Key algorithmic application from Day 2026-12-03. |
| [Photoshoot](https://www.codechef.com/problems/PHOTOSHT) | `CodeChef` | `1712` | `photoshoot.js` | Key algorithmic application from Day 2026-12-03. |
| [Red-Green Tower](https://www.codechef.com/problems/RGTWR) | `CodeChef` | `1750` | `redGreenTower.js` | Key algorithmic application from Day 2026-12-03. |
| [Reverse to Match](https://www.codechef.com/problems/RVTM) | `CodeChef` | `1620` | `reverseToMatch.js` | Key algorithmic application from Day 2026-12-03. |
| [Minimum Smoke](https://www.codechef.com/problems/MISMO) | `CodeChef` | `1650` | `minimumSmoke.js` | Key algorithmic application from Day 2026-12-03. |
| [Channel Switching](https://www.codechef.com/problems/CHSWTCH) | `CodeChef` | `1651` | `channelSwitching.js` | Key algorithmic application from Day 2026-12-03. |
| [Street Food Festival](https://www.codechef.com/problems/SFFES) | `CodeChef` | `1692` | `streetFoodFestival.js` | Key algorithmic application from Day 2026-12-03. |
| [Minimum Potions](https://www.codechef.com/problems/MPTDE) | `CodeChef` | `1650` | `minimumPotions.js` | Key algorithmic application from Day 2026-12-03. |
| [GCD Duel](https://www.codechef.com/problems/GCDDUEL) | `CodeChef` | `1647` | `gCDDuel.js` | Key algorithmic application from Day 2026-12-03. |
| [Balance the Towers](https://www.codechef.com/problems/BTTOW) | `CodeChef` | `1450` | `balanceTheTowers.js` | Key algorithmic application from Day 2026-12-03. |
| [Sphere in a tetrahedron](https://www.codechef.com/problems/TETRA) | `CodeChef` | `1690` | `sphereInATetrahedron.js` | Key algorithmic application from Day 2026-12-03. |
| [Plane of Tanks: Pro](https://codeforces.com/problemset/problem/175/B) | `Codeforces` | `1400` | `planeOfTanksPro.js` | Key algorithmic application from Day 2026-12-04. |
| [Fly, freebies, fly!](https://codeforces.com/problemset/problem/386/B) | `Codeforces` | `1400` | `flyFreebiesFly.js` | Key algorithmic application from Day 2026-12-04. |
| [Suffix Operations](https://codeforces.com/problemset/problem/1453/B) | `Codeforces` | `1400` | `suffixOperations.js` | Key algorithmic application from Day 2026-12-04. |
| [Plug-in](https://codeforces.com/problemset/problem/81/A) | `Codeforces` | `1400` | `plugIn.js` | Key algorithmic application from Day 2026-12-04. |
| [Multithreading](https://codeforces.com/problemset/problem/270/B) | `Codeforces` | `1400` | `multithreading.js` | Key algorithmic application from Day 2026-12-04. |
| [awoo's Favorite Problem](https://codeforces.com/problemset/problem/1697/C) | `Codeforces` | `1400` | `awooSFavoriteProblem.js` | Key algorithmic application from Day 2026-12-04. |
| [Adding Digits](https://codeforces.com/problemset/problem/260/A) | `Codeforces` | `1400` | `addingDigits.js` | Key algorithmic application from Day 2026-12-04. |
| [Rooks Defenders](https://codeforces.com/problemset/problem/1679/C) | `Codeforces` | `1400` | `rooksDefenders.js` | Key algorithmic application from Day 2026-12-04. |
| [Candies Distribution](https://codeforces.com/problemset/problem/1054/C) | `Codeforces` | `1500` | `candiesDistribution.js` | Key algorithmic application from Day 2026-12-04. |
| [Young Table](https://codeforces.com/problemset/problem/237/B) | `Codeforces` | `1500` | `youngTable.js` | Key algorithmic application from Day 2026-12-04. |
| [Minimum Absolute Difference in Sliding Submatrix](https://leetcode.com/problems/minimum-absolute-difference-in-sliding-submatrix/) | `LeetCode` | `Medium` | `minimumAbsoluteDifferenceInSlidingSubmatrix.js` | Key algorithmic application from Day 2026-12-04. |
| [Find Maximum Removals From Source String](https://leetcode.com/problems/find-maximum-removals-from-source-string/) | `LeetCode` | `Medium` | `findMaximumRemovalsFromSourceString.js` | Key algorithmic application from Day 2026-12-04. |
| [Count Subarrays With Even Odd Ratio I](https://leetcode.com/problems/count-subarrays-with-even-odd-ratio-i/) | `LeetCode` | `Medium` | `countSubarraysWithEvenOddRatioI.js` | Key algorithmic application from Day 2026-12-04. |
| [Shortest Subarray to be Removed to Make Array Sorted](https://leetcode.com/problems/shortest-subarray-to-be-removed-to-make-array-sorted/) | `LeetCode` | `Medium` | `shortestSubarrayToBeRemovedToMakeArraySorted.js` | Key algorithmic application from Day 2026-12-04. |
| [Maximum Pulse Value After One Subarray Rotation](https://leetcode.com/problems/maximum-pulse-value-after-one-subarray-rotation/) | `LeetCode` | `Medium` | `maximumPulseValueAfterOneSubarrayRotation.js` | Key algorithmic application from Day 2026-12-04. |
| [Maximum Manhattan Distance After All Moves](https://leetcode.com/problems/maximum-manhattan-distance-after-all-moves/) | `LeetCode` | `Medium` | `maximumManhattanDistanceAfterAllMoves.js` | Key algorithmic application from Day 2026-12-04. |
| [Minimum Operations to Transform Array into Alternating Prime](https://leetcode.com/problems/minimum-operations-to-transform-array-into-alternating-prime/) | `LeetCode` | `Medium` | `minimumOperationsToTransformArrayIntoAlternatingPrime.js` | Key algorithmic application from Day 2026-12-04. |
| [Minimum Cost to Split into Ones](https://leetcode.com/problems/minimum-cost-to-split-into-ones/) | `LeetCode` | `Medium` | `minimumCostToSplitIntoOnes.js` | Key algorithmic application from Day 2026-12-04. |
| [Design Event Manager](https://leetcode.com/problems/design-event-manager/) | `LeetCode` | `Medium` | `designEventManager.js` | Key algorithmic application from Day 2026-12-04. |
| [Count Zero Request Servers](https://leetcode.com/problems/count-zero-request-servers/) | `LeetCode` | `Medium` | `countZeroRequestServers.js` | Key algorithmic application from Day 2026-12-04. |
| [Minimum Jumps to Reach End via Prime Teleportation](https://leetcode.com/problems/minimum-jumps-to-reach-end-via-prime-teleportation/) | `LeetCode` | `Medium` | `minimumJumpsToReachEndViaPrimeTeleportation.js` | Key algorithmic application from Day 2026-12-04. |
| [Aggregate Two Time Series](https://leetcode.com/problems/aggregate-two-time-series/) | `LeetCode` | `Medium` | `aggregateTwoTimeSeries.js` | Key algorithmic application from Day 2026-12-04. |
| [Best Reachable Tower](https://leetcode.com/problems/best-reachable-tower/) | `LeetCode` | `Medium` | `bestReachableTower.js` | Key algorithmic application from Day 2026-12-04. |
| [Compare Sums of Bitonic Parts](https://leetcode.com/problems/compare-sums-of-bitonic-parts/) | `LeetCode` | `Medium` | `compareSumsOfBitonicParts.js` | Key algorithmic application from Day 2026-12-04. |
| [Maximum Total Damage With Spell Casting](https://leetcode.com/problems/maximum-total-damage-with-spell-casting/) | `LeetCode` | `Medium` | `maximumTotalDamageWithSpellCasting.js` | Key algorithmic application from Day 2026-12-04. |
| [Count Valid Suffix Sorts I](https://leetcode.com/problems/count-valid-suffix-sorts-i/) | `LeetCode` | `Medium` | `countValidSuffixSortsI.js` | Key algorithmic application from Day 2026-12-04. |
| [Ways to Make a Fair Array](https://leetcode.com/problems/ways-to-make-a-fair-array/) | `LeetCode` | `Medium` | `waysToMakeAFairArray.js` | Key algorithmic application from Day 2026-12-04. |
| [Minimum Removals to Balance Array](https://leetcode.com/problems/minimum-removals-to-balance-array/) | `LeetCode` | `Medium` | `minimumRemovalsToBalanceArray.js` | Key algorithmic application from Day 2026-12-04. |
| [Split Array With Minimum Difference](https://leetcode.com/problems/split-array-with-minimum-difference/) | `LeetCode` | `Medium` | `splitArrayWithMinimumDifference.js` | Key algorithmic application from Day 2026-12-04. |
| [Maximum Total Sum of K Selected Elements](https://leetcode.com/problems/maximum-total-sum-of-k-selected-elements/) | `LeetCode` | `Medium` | `maximumTotalSumOfKSelectedElements.js` | Key algorithmic application from Day 2026-12-04. |
| [Print Words Vertically](https://leetcode.com/problems/print-words-vertically/) | `LeetCode` | `Medium` | `printWordsVertically.js` | Key algorithmic application from Day 2026-12-04. |
| [Count Partitions With Max-Min Difference at Most K](https://leetcode.com/problems/count-partitions-with-max-min-difference-at-most-k/) | `LeetCode` | `Medium` | `countPartitionsWithMaxMinDifferenceAtMostK.js` | Key algorithmic application from Day 2026-12-04. |
| [Minimum Prefix Removal to Make Array Strictly Increasing](https://leetcode.com/problems/minimum-prefix-removal-to-make-array-strictly-increasing/) | `LeetCode` | `Medium` | `minimumPrefixRemovalToMakeArrayStrictlyIncreasing.js` | Key algorithmic application from Day 2026-12-04. |
| [Rearrange K Substrings to Form Target String](https://leetcode.com/problems/rearrange-k-substrings-to-form-target-string/) | `LeetCode` | `Medium` | `rearrangeKSubstringsToFormTargetString.js` | Key algorithmic application from Day 2026-12-04. |
| [Remove K-Balanced Substrings](https://leetcode.com/problems/remove-k-balanced-substrings/) | `LeetCode` | `Medium` | `removeKBalancedSubstrings.js` | Key algorithmic application from Day 2026-12-04. |
| [Maximize Sum of Squares of Digits](https://leetcode.com/problems/maximize-sum-of-squares-of-digits/) | `LeetCode` | `Medium` | `maximizeSumOfSquaresOfDigits.js` | Key algorithmic application from Day 2026-12-04. |
| [Minimum Time to Complete All Deliveries](https://leetcode.com/problems/minimum-time-to-complete-all-deliveries/) | `LeetCode` | `Medium` | `minimumTimeToCompleteAllDeliveries.js` | Key algorithmic application from Day 2026-12-04. |
| [Stone Moving](https://www.codechef.com/problems/STONEMOV) | `CodeChef` | `1360` | `stoneMoving.js` | Key algorithmic application from Day 2026-12-04. |
| [Grid MEX](https://www.codechef.com/problems/GRIDMEX) | `CodeChef` | `1328` | `gridMEX.js` | Key algorithmic application from Day 2026-12-04. |
| [Equal Pairs (Easy)](https://www.codechef.com/problems/MAXEQEASY) | `CodeChef` | `1338` | `equalPairsEasy.js` | Key algorithmic application from Day 2026-12-04. |
| [Anagram Occurrences](https://www.codechef.com/problems/FAOCU) | `CodeChef` | `1350` | `anagramOccurrences.js` | Key algorithmic application from Day 2026-12-04. |
| [Distinct Arrays ](https://www.codechef.com/problems/DISTARR) | `CodeChef` | `1316` | `distinctArrays.js` | Key algorithmic application from Day 2026-12-04. |
| [Royal Tour](https://www.codechef.com/problems/ROYALTOUR) | `CodeChef` | `1333` | `royalTour.js` | Key algorithmic application from Day 2026-12-04. |
| [Largest Subsequence](https://www.codechef.com/problems/LARGESUB) | `CodeChef` | `1350` | `largestSubsequence.js` | Key algorithmic application from Day 2026-12-04. |
| [Sum of Product 1](https://www.codechef.com/problems/SUMOFPROD1) | `CodeChef` | `1340` | `sumOfProduct1.js` | Key algorithmic application from Day 2026-12-04. |
| [Trapped in the Witch's Labyrinth](https://codeforces.com/problemset/problem/2034/C) | `Codeforces` | `1400` | `trappedInTheWitchSLabyrinth.js` | Key algorithmic application from Day 2026-12-05. |
| [GCD-sequence](https://codeforces.com/problemset/problem/1980/D) | `Codeforces` | `1400` | `gCDSequence.js` | Key algorithmic application from Day 2026-12-05. |
| [Mike and Cellphone](https://codeforces.com/problemset/problem/689/A) | `Codeforces` | `1400` | `mikeAndCellphone.js` | Key algorithmic application from Day 2026-12-05. |
| [The Number of Products](https://codeforces.com/problemset/problem/1215/B) | `Codeforces` | `1400` | `theNumberOfProducts.js` | Key algorithmic application from Day 2026-12-05. |
| [Heroes](https://codeforces.com/problemset/problem/77/A) | `Codeforces` | `1400` | `heroes.js` | Key algorithmic application from Day 2026-12-05. |
| [New Year and Ascent Sequence](https://codeforces.com/problemset/problem/1284/B) | `Codeforces` | `1400` | `newYearAndAscentSequence.js` | Key algorithmic application from Day 2026-12-05. |
| [World Football Cup](https://codeforces.com/problemset/problem/19/A) | `Codeforces` | `1400` | `worldFootballCup.js` | Key algorithmic application from Day 2026-12-05. |
| [Dima and Sequence](https://codeforces.com/problemset/problem/272/B) | `Codeforces` | `1400` | `dimaAndSequence.js` | Key algorithmic application from Day 2026-12-05. |
| [Useful Decomposition](https://codeforces.com/problemset/problem/981/C) | `Codeforces` | `1400` | `usefulDecomposition.js` | Key algorithmic application from Day 2026-12-05. |
| [Have Your Cake and Eat It Too](https://codeforces.com/problemset/problem/1983/C) | `Codeforces` | `1400` | `haveYourCakeAndEatItToo.js` | Key algorithmic application from Day 2026-12-05. |
| [Sereja and Algorithm ](https://codeforces.com/problemset/problem/367/A) | `Codeforces` | `1500` | `serejaAndAlgorithm.js` | Key algorithmic application from Day 2026-12-05. |
| [Design Task Manager](https://leetcode.com/problems/design-task-manager/) | `LeetCode` | `Medium` | `designTaskManager.js` | Key algorithmic application from Day 2026-12-05. |
| [Maximum Size of a Set After Removals](https://leetcode.com/problems/maximum-size-of-a-set-after-removals/) | `LeetCode` | `Medium` | `maximumSizeOfASetAfterRemovals.js` | Key algorithmic application from Day 2026-12-05. |
| [Sorting Three Groups](https://leetcode.com/problems/sorting-three-groups/) | `LeetCode` | `Medium` | `sortingThreeGroups.js` | Key algorithmic application from Day 2026-12-05. |
| [Spiral Matrix IV](https://leetcode.com/problems/spiral-matrix-iv/) | `LeetCode` | `Medium` | `spiralMatrixIV.js` | Key algorithmic application from Day 2026-12-05. |
| [Reschedule Meetings for Maximum Free Time II](https://leetcode.com/problems/reschedule-meetings-for-maximum-free-time-ii/) | `LeetCode` | `Medium` | `rescheduleMeetingsForMaximumFreeTimeII.js` | Key algorithmic application from Day 2026-12-05. |
| [Maximum Weighted K-Edge Path](https://leetcode.com/problems/maximum-weighted-k-edge-path/) | `LeetCode` | `Medium` | `maximumWeightedKEdgePath.js` | Key algorithmic application from Day 2026-12-05. |
| [Satisfiability of Equality Equations](https://leetcode.com/problems/satisfiability-of-equality-equations/) | `LeetCode` | `Medium` | `satisfiabilityOfEqualityEquations.js` | Key algorithmic application from Day 2026-12-05. |
| [Escape The Ghosts](https://leetcode.com/problems/escape-the-ghosts/) | `LeetCode` | `Medium` | `escapeTheGhosts.js` | Key algorithmic application from Day 2026-12-05. |
| [Design Bus Seat Booking System](https://leetcode.com/problems/design-bus-seat-booking-system/) | `LeetCode` | `Medium` | `designBusSeatBookingSystem.js` | Key algorithmic application from Day 2026-12-05. |
| [Matrix Block Sum](https://leetcode.com/problems/matrix-block-sum/) | `LeetCode` | `Medium` | `matrixBlockSum.js` | Key algorithmic application from Day 2026-12-05. |
| [Design Ride Sharing System](https://leetcode.com/problems/design-ride-sharing-system/) | `LeetCode` | `Medium` | `designRideSharingSystem.js` | Key algorithmic application from Day 2026-12-05. |
| [Shift Distance Between Two Strings](https://leetcode.com/problems/shift-distance-between-two-strings/) | `LeetCode` | `Medium` | `shiftDistanceBetweenTwoStrings.js` | Key algorithmic application from Day 2026-12-05. |
| [Vowels Game in a String](https://leetcode.com/problems/vowels-game-in-a-string/) | `LeetCode` | `Medium` | `vowelsGameInAString.js` | Key algorithmic application from Day 2026-12-05. |
| [Minimum Generations to Target Point](https://leetcode.com/problems/minimum-generations-to-target-point/) | `LeetCode` | `Medium` | `minimumGenerationsToTargetPoint.js` | Key algorithmic application from Day 2026-12-05. |
| [Rotate Non Negative Elements](https://leetcode.com/problems/rotate-non-negative-elements/) | `LeetCode` | `Medium` | `rotateNonNegativeElements.js` | Key algorithmic application from Day 2026-12-05. |
| [Determine if a Cell Is Reachable at a Given Time](https://leetcode.com/problems/determine-if-a-cell-is-reachable-at-a-given-time/) | `LeetCode` | `Medium` | `determineIfACellIsReachableAtAGivenTime.js` | Key algorithmic application from Day 2026-12-05. |
| [Maximum Product of First and Last Elements of a Subsequence](https://leetcode.com/problems/maximum-product-of-first-and-last-elements-of-a-subsequence/) | `LeetCode` | `Medium` | `maximumProductOfFirstAndLastElementsOfASubsequence.js` | Key algorithmic application from Day 2026-12-05. |
| [ Minimum Discards to Balance Inventory](https://leetcode.com/problems/minimum-discards-to-balance-inventory/) | `LeetCode` | `Medium` | `minimumDiscardsToBalanceInventory.js` | Key algorithmic application from Day 2026-12-05. |
| [Create Grid With Exactly K Paths I](https://leetcode.com/problems/create-grid-with-exactly-k-paths-i/) | `LeetCode` | `Medium` | `createGridWithExactlyKPathsI.js` | Key algorithmic application from Day 2026-12-05. |
| [Smallest All-Ones Multiple](https://leetcode.com/problems/smallest-all-ones-multiple/) | `LeetCode` | `Medium` | `smallestAllOnesMultiple.js` | Key algorithmic application from Day 2026-12-05. |
| [Jump Game IX](https://leetcode.com/problems/jump-game-ix/) | `LeetCode` | `Medium` | `jumpGameIX.js` | Key algorithmic application from Day 2026-12-05. |
| [Minimum Operations to Make Array Parity Alternating](https://leetcode.com/problems/minimum-operations-to-make-array-parity-alternating/) | `LeetCode` | `Medium` | `minimumOperationsToMakeArrayParityAlternating.js` | Key algorithmic application from Day 2026-12-05. |
| [Minimum Time to Activate String](https://leetcode.com/problems/minimum-time-to-activate-string/) | `LeetCode` | `Medium` | `minimumTimeToActivateString.js` | Key algorithmic application from Day 2026-12-05. |
| [Minimum XOR Path in a Grid](https://leetcode.com/problems/minimum-xor-path-in-a-grid/) | `LeetCode` | `Medium` | `minimumXORPathInAGrid.js` | Key algorithmic application from Day 2026-12-05. |
| [Taking Maximum Energy From the Mystic Dungeon](https://leetcode.com/problems/taking-maximum-energy-from-the-mystic-dungeon/) | `LeetCode` | `Medium` | `takingMaximumEnergyFromTheMysticDungeon.js` | Key algorithmic application from Day 2026-12-05. |
| [Smallest Palindromic Rearrangement I](https://leetcode.com/problems/smallest-palindromic-rearrangement-i/) | `LeetCode` | `Medium` | `smallestPalindromicRearrangementI.js` | Key algorithmic application from Day 2026-12-05. |
| [Lexicographically Smallest String After Substring Operation](https://leetcode.com/problems/lexicographically-smallest-string-after-substring-operation/) | `LeetCode` | `Medium` | `lexicographicallySmallestStringAfterSubstringOperation.js` | Key algorithmic application from Day 2026-12-05. |
| [Balanced K-Factor Decomposition](https://leetcode.com/problems/balanced-k-factor-decomposition/) | `LeetCode` | `Medium` | `balancedKFactorDecomposition.js` | Key algorithmic application from Day 2026-12-05. |
| [First Element with Unique Frequency](https://leetcode.com/problems/first-element-with-unique-frequency/) | `LeetCode` | `Medium` | `firstElementWithUniqueFrequency.js` | Key algorithmic application from Day 2026-12-05. |
| [Best Time to Buy and Sell Stock using Strategy](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-using-strategy/) | `LeetCode` | `Medium` | `bestTimeToBuyAndSellStockUsingStrategy.js` | Key algorithmic application from Day 2026-12-05. |
| [Masha and Bears](https://codeforces.com/problemset/problem/907/A) | `Codeforces` | `1300` | `mashaAndBears.js` | Key algorithmic application from Day 2026-12-06. |
| [Island Puzzle](https://codeforces.com/problemset/problem/634/A) | `Codeforces` | `1300` | `islandPuzzle.js` | Key algorithmic application from Day 2026-12-06. |
| [Little Elephant and Numbers](https://codeforces.com/problemset/problem/221/B) | `Codeforces` | `1300` | `littleElephantAndNumbers.js` | Key algorithmic application from Day 2026-12-06. |
| [Berland Bingo](https://codeforces.com/problemset/problem/370/B) | `Codeforces` | `1300` | `berlandBingo.js` | Key algorithmic application from Day 2026-12-06. |
| [Jzzhu and Sequences](https://codeforces.com/problemset/problem/450/B) | `Codeforces` | `1300` | `jzzhuAndSequences.js` | Key algorithmic application from Day 2026-12-06. |
| [Coin Rows](https://codeforces.com/problemset/problem/1555/C) | `Codeforces` | `1300` | `coinRows.js` | Key algorithmic application from Day 2026-12-06. |
| [Yet Another Crosses Problem](https://codeforces.com/problemset/problem/1194/B) | `Codeforces` | `1300` | `yetAnotherCrossesProblem.js` | Key algorithmic application from Day 2026-12-06. |
| [Shawarma Tent](https://codeforces.com/problemset/problem/1271/C) | `Codeforces` | `1300` | `shawarmaTent.js` | Key algorithmic application from Day 2026-12-06. |
| [Pacifist frogs](https://codeforces.com/problemset/problem/39/F) | `Codeforces` | `1300` | `pacifistFrogs.js` | Key algorithmic application from Day 2026-12-06. |
| [Where Are My Flakes?](https://codeforces.com/problemset/problem/60/A) | `Codeforces` | `1300` | `whereAreMyFlakes.js` | Key algorithmic application from Day 2026-12-06. |
| [Special Offer! Super Price 999 Bourles!](https://codeforces.com/problemset/problem/219/B) | `Codeforces` | `1400` | `specialOfferSuperPrice999Bourles.js` | Key algorithmic application from Day 2026-12-06. |
| [Skibidi Table](https://codeforces.com/problemset/problem/2093/D) | `Codeforces` | `1400` | `skibidiTable.js` | Key algorithmic application from Day 2026-12-06. |
| [Unstable String](https://codeforces.com/problemset/problem/1535/C) | `Codeforces` | `1400` | `unstableString.js` | Key algorithmic application from Day 2026-12-06. |
| [Three displays](https://codeforces.com/problemset/problem/987/C) | `Codeforces` | `1400` | `threeDisplays.js` | Key algorithmic application from Day 2026-12-06. |
| [Intervals Between Identical Elements](https://leetcode.com/problems/intervals-between-identical-elements/) | `LeetCode` | `Medium` | `intervalsBetweenIdenticalElements.js` | Key algorithmic application from Day 2026-12-06. |
| [Maximize Sum After At Most K Digit Rearrangements](https://leetcode.com/problems/maximize-sum-after-at-most-k-digit-rearrangements/) | `LeetCode` | `Medium` | `maximizeSumAfterAtMostKDigitRearrangements.js` | Key algorithmic application from Day 2026-12-06. |
| [Minimum Array End](https://leetcode.com/problems/minimum-array-end/) | `LeetCode` | `Medium` | `minimumArrayEnd.js` | Key algorithmic application from Day 2026-12-06. |
| [Count Shadow Pairs I](https://leetcode.com/problems/count-shadow-pairs-i/) | `LeetCode` | `Medium` | `countShadowPairsI.js` | Key algorithmic application from Day 2026-12-06. |
| [Minimum Score Triangulation of Polygon](https://leetcode.com/problems/minimum-score-triangulation-of-polygon/) | `LeetCode` | `Medium` | `minimumScoreTriangulationOfPolygon.js` | Key algorithmic application from Day 2026-12-06. |
| [Maximum Equal Adjacent Pairs After at Most One Replacement](https://leetcode.com/problems/maximum-equal-adjacent-pairs-after-at-most-one-replacement/) | `LeetCode` | `Medium` | `maximumEqualAdjacentPairsAfterAtMostOneReplacement.js` | Key algorithmic application from Day 2026-12-06. |
| [Find the Maximum Length of Valid Subsequence II](https://leetcode.com/problems/find-the-maximum-length-of-valid-subsequence-ii/) | `LeetCode` | `Medium` | `findTheMaximumLengthOfValidSubsequenceII.js` | Key algorithmic application from Day 2026-12-06. |
| [Maximum Path Intersection Sum in a Grid](https://leetcode.com/problems/maximum-path-intersection-sum-in-a-grid/) | `LeetCode` | `Medium` | `maximumPathIntersectionSumInAGrid.js` | Key algorithmic application from Day 2026-12-06. |
| [Divisible Game](https://leetcode.com/problems/divisible-game/) | `LeetCode` | `Medium` | `divisibleGame.js` | Key algorithmic application from Day 2026-12-06. |
| [Maximum Trailing Zeros in a Cornered Path](https://leetcode.com/problems/maximum-trailing-zeros-in-a-cornered-path/) | `LeetCode` | `Medium` | `maximumTrailingZerosInACorneredPath.js` | Key algorithmic application from Day 2026-12-06. |
| [The k Strongest Values in an Array](https://leetcode.com/problems/the-k-strongest-values-in-an-array/) | `LeetCode` | `Medium` | `theKStrongestValuesInAnArray.js` | Key algorithmic application from Day 2026-12-06. |
| [Password Strength](https://leetcode.com/problems/password-strength/) | `LeetCode` | `Medium` | `passwordStrength.js` | Key algorithmic application from Day 2026-12-06. |
| [Construct the Minimum Bitwise Array II](https://leetcode.com/problems/construct-the-minimum-bitwise-array-ii/) | `LeetCode` | `Medium` | `constructTheMinimumBitwiseArrayII.js` | Key algorithmic application from Day 2026-12-06. |
| [Number of Ways to Arrive at Destination](https://leetcode.com/problems/number-of-ways-to-arrive-at-destination/) | `LeetCode` | `Medium` | `numberOfWaysToArriveAtDestination.js` | Key algorithmic application from Day 2026-12-06. |
| [Maximum Number of Operations to Move Ones to the End](https://leetcode.com/problems/maximum-number-of-operations-to-move-ones-to-the-end/) | `LeetCode` | `Medium` | `maximumNumberOfOperationsToMoveOnesToTheEnd.js` | Key algorithmic application from Day 2026-12-06. |
| [Maximum Valid Pair Sum](https://leetcode.com/problems/maximum-valid-pair-sum/) | `LeetCode` | `Medium` | `maximumValidPairSum.js` | Key algorithmic application from Day 2026-12-06. |
| [Minimize the Maximum Waiting Time at Synchronized Traffic Lights](https://leetcode.com/problems/minimize-the-maximum-waiting-time-at-synchronized-traffic-lights/) | `LeetCode` | `Medium` | `minimizeTheMaximumWaitingTimeAtSynchronizedTrafficLights.js` | Key algorithmic application from Day 2026-12-06. |
| [Apply Discount to Prices](https://leetcode.com/problems/apply-discount-to-prices/) | `LeetCode` | `Medium` | `applyDiscountToPrices.js` | Key algorithmic application from Day 2026-12-06. |
| [Separate Squares I](https://leetcode.com/problems/separate-squares-i/) | `LeetCode` | `Medium` | `separateSquaresI.js` | Key algorithmic application from Day 2026-12-06. |
| [Count Substrings That Can Be Rearranged to Contain a String I](https://leetcode.com/problems/count-substrings-that-can-be-rearranged-to-contain-a-string-i/) | `LeetCode` | `Medium` | `countSubstringsThatCanBeRearrangedToContainAStringI.js` | Key algorithmic application from Day 2026-12-06. |
| [Minimum Operations to Make Array Palindromic](https://leetcode.com/problems/minimum-operations-to-make-array-palindromic/) | `LeetCode` | `Medium` | `minimumOperationsToMakeArrayPalindromic.js` | Key algorithmic application from Day 2026-12-06. |
| [Mark Elements on Array by Performing Queries](https://leetcode.com/problems/mark-elements-on-array-by-performing-queries/) | `LeetCode` | `Medium` | `markElementsOnArrayByPerformingQueries.js` | Key algorithmic application from Day 2026-12-06. |
| [Minimum Days to Score Exactly N Points](https://leetcode.com/problems/minimum-days-to-score-exactly-n-points/) | `LeetCode` | `Medium` | `minimumDaysToScoreExactlyNPoints.js` | Key algorithmic application from Day 2026-12-06. |
| [Minimum Operations to Maximize Last Elements in Arrays](https://leetcode.com/problems/minimum-operations-to-maximize-last-elements-in-arrays/) | `LeetCode` | `Medium` | `minimumOperationsToMaximizeLastElementsInArrays.js` | Key algorithmic application from Day 2026-12-06. |
| [Find Maximum Number of Non Intersecting Substrings](https://leetcode.com/problems/find-maximum-number-of-non-intersecting-substrings/) | `LeetCode` | `Medium` | `findMaximumNumberOfNonIntersectingSubstrings.js` | Key algorithmic application from Day 2026-12-06. |
| [Design Exam Scores Tracker](https://leetcode.com/problems/design-exam-scores-tracker/) | `LeetCode` | `Medium` | `designExamScoresTracker.js` | Key algorithmic application from Day 2026-12-06. |
| [Count Elements With at Least K Greater Values](https://leetcode.com/problems/count-elements-with-at-least-k-greater-values/) | `LeetCode` | `Medium` | `countElementsWithAtLeastKGreaterValues.js` | Key algorithmic application from Day 2026-12-06. |
| [Minimum Cost to Make Two Binary Strings Equal](https://leetcode.com/problems/minimum-cost-to-make-two-binary-strings-equal/) | `LeetCode` | `Medium` | `minimumCostToMakeTwoBinaryStringsEqual.js` | Key algorithmic application from Day 2026-12-06. |
| [Last Visited Cell in a Directional Grid](https://leetcode.com/problems/last-visited-cell-in-a-directional-grid/) | `LeetCode` | `Medium` | `lastVisitedCellInADirectionalGrid.js` | Key algorithmic application from Day 2026-12-06. |
| [I Love 1543](https://codeforces.com/problemset/problem/2036/D) | `Codeforces` | `1300` | `iLove1543.js` | Key algorithmic application from Day 2026-12-07. |
| [Fill in the Matrix](https://codeforces.com/problemset/problem/1868/A) | `Codeforces` | `1300` | `fillInTheMatrix.js` | Key algorithmic application from Day 2026-12-07. |
| [Elemental Decompress](https://codeforces.com/problemset/problem/1768/C) | `Codeforces` | `1300` | `elementalDecompress.js` | Key algorithmic application from Day 2026-12-07. |
| [Tree of Life (easy)](https://codeforces.com/problemset/problem/690/F1) | `Codeforces` | `1300` | `treeOfLifeEasy.js` | Key algorithmic application from Day 2026-12-07. |
| [Turing Tape](https://codeforces.com/problemset/problem/132/A) | `Codeforces` | `1300` | `turingTape.js` | Key algorithmic application from Day 2026-12-07. |
| [Multiplication Table](https://codeforces.com/problemset/problem/39/H) | `Codeforces` | `1300` | `multiplicationTable.js` | Key algorithmic application from Day 2026-12-07. |
| [We Were Both Children](https://codeforces.com/problemset/problem/1850/F) | `Codeforces` | `1300` | `weWereBothChildren.js` | Key algorithmic application from Day 2026-12-07. |
| [For Wizards, the Exam Is Easy, but I Couldn't Handle It](https://codeforces.com/problemset/problem/2072/D) | `Codeforces` | `1300` | `forWizardsTheExamIsEasyButICouldnTHandleIt.js` | Key algorithmic application from Day 2026-12-07. |
| [One Bomb](https://codeforces.com/problemset/problem/699/B) | `Codeforces` | `1400` | `oneBomb.js` | Key algorithmic application from Day 2026-12-07. |
| [Mike and Fun](https://codeforces.com/problemset/problem/548/B) | `Codeforces` | `1400` | `mikeAndFun.js` | Key algorithmic application from Day 2026-12-07. |
| [Point on Spiral](https://codeforces.com/problemset/problem/279/A) | `Codeforces` | `1400` | `pointOnSpiral.js` | Key algorithmic application from Day 2026-12-07. |
| [Trees in a Row](https://codeforces.com/problemset/problem/402/B) | `Codeforces` | `1400` | `treesInARow.js` | Key algorithmic application from Day 2026-12-07. |
| [Count Islands With Total Value Divisible by K](https://leetcode.com/problems/count-islands-with-total-value-divisible-by-k/) | `LeetCode` | `Medium` | `countIslandsWithTotalValueDivisibleByK.js` | Key algorithmic application from Day 2026-12-07. |
| [Broken Calculator](https://leetcode.com/problems/broken-calculator/) | `LeetCode` | `Medium` | `brokenCalculator.js` | Key algorithmic application from Day 2026-12-07. |
| [Reach End of Array With Max Score](https://leetcode.com/problems/reach-end-of-array-with-max-score/) | `LeetCode` | `Medium` | `reachEndOfArrayWithMaxScore.js` | Key algorithmic application from Day 2026-12-07. |
| [Find Subtree Sizes After Changes](https://leetcode.com/problems/find-subtree-sizes-after-changes/) | `LeetCode` | `Medium` | `findSubtreeSizesAfterChanges.js` | Key algorithmic application from Day 2026-12-07. |
| [Minimum Operations to Sort a String](https://leetcode.com/problems/minimum-operations-to-sort-a-string/) | `LeetCode` | `Medium` | `minimumOperationsToSortAString.js` | Key algorithmic application from Day 2026-12-07. |
| [Count Subarrays With Majority Element I](https://leetcode.com/problems/count-subarrays-with-majority-element-i/) | `LeetCode` | `Medium` | `countSubarraysWithMajorityElementI.js` | Key algorithmic application from Day 2026-12-07. |
| [Minimum Cost to Make Red Nodes Connected](https://leetcode.com/problems/minimum-cost-to-make-red-nodes-connected/) | `LeetCode` | `Medium` | `minimumCostToMakeRedNodesConnected.js` | Key algorithmic application from Day 2026-12-07. |
| [Closest Nodes Queries in a Binary Search Tree](https://leetcode.com/problems/closest-nodes-queries-in-a-binary-search-tree/) | `LeetCode` | `Medium` | `closestNodesQueriesInABinarySearchTree.js` | Key algorithmic application from Day 2026-12-07. |
| [Count Paths With the Given XOR Value](https://leetcode.com/problems/count-paths-with-the-given-xor-value/) | `LeetCode` | `Medium` | `countPathsWithTheGivenXORValue.js` | Key algorithmic application from Day 2026-12-07. |
| [Maximum Points in an Archery Competition](https://leetcode.com/problems/maximum-points-in-an-archery-competition/) | `LeetCode` | `Medium` | `maximumPointsInAnArcheryCompetition.js` | Key algorithmic application from Day 2026-12-07. |
| [Number of Ways to Assign Edge Weights I](https://leetcode.com/problems/number-of-ways-to-assign-edge-weights-i/) | `LeetCode` | `Medium` | `numberOfWaysToAssignEdgeWeightsI.js` | Key algorithmic application from Day 2026-12-07. |
| [Find the Longest Equal Subarray](https://leetcode.com/problems/find-the-longest-equal-subarray/) | `LeetCode` | `Medium` | `findTheLongestEqualSubarray.js` | Key algorithmic application from Day 2026-12-07. |
| [Check Digitorial Permutation](https://leetcode.com/problems/check-digitorial-permutation/) | `LeetCode` | `Medium` | `checkDigitorialPermutation.js` | Key algorithmic application from Day 2026-12-07. |
| [Maximize Distance to Closest Person](https://leetcode.com/problems/maximize-distance-to-closest-person/) | `LeetCode` | `Medium` | `maximizeDistanceToClosestPerson.js` | Key algorithmic application from Day 2026-12-07. |
| [Game of Divisible Sums](https://leetcode.com/problems/game-of-divisible-sums/) | `LeetCode` | `Medium` | `gameOfDivisibleSums.js` | Key algorithmic application from Day 2026-12-07. |
| [Earliest Signal Activation Times](https://leetcode.com/problems/earliest-signal-activation-times/) | `LeetCode` | `Medium` | `earliestSignalActivationTimes.js` | Key algorithmic application from Day 2026-12-07. |
| [Count Good Meals](https://leetcode.com/problems/count-good-meals/) | `LeetCode` | `Medium` | `countGoodMeals.js` | Key algorithmic application from Day 2026-12-07. |
| [Lexicographically Largest String After Pair Transformations](https://leetcode.com/problems/lexicographically-largest-string-after-pair-transformations/) | `LeetCode` | `Medium` | `lexicographicallyLargestStringAfterPairTransformations.js` | Key algorithmic application from Day 2026-12-07. |
| [Maximum Sum With at Most K Elements](https://leetcode.com/problems/maximum-sum-with-at-most-k-elements/) | `LeetCode` | `Medium` | `maximumSumWithAtMostKElements.js` | Key algorithmic application from Day 2026-12-07. |
| [Minimum K to Reduce Array Within Limit](https://leetcode.com/problems/minimum-k-to-reduce-array-within-limit/) | `LeetCode` | `Medium` | `minimumKToReduceArrayWithinLimit.js` | Key algorithmic application from Day 2026-12-07. |
| [Two-Letter Card Game](https://leetcode.com/problems/two-letter-card-game/) | `LeetCode` | `Medium` | `twoLetterCardGame.js` | Key algorithmic application from Day 2026-12-07. |
| [Longest Almost-Palindromic Substring](https://leetcode.com/problems/longest-almost-palindromic-substring/) | `LeetCode` | `Medium` | `longestAlmostPalindromicSubstring.js` | Key algorithmic application from Day 2026-12-07. |
| [Maximum Median Sum of Subsequences of Size 3](https://leetcode.com/problems/maximum-median-sum-of-subsequences-of-size-3/) | `LeetCode` | `Medium` | `maximumMedianSumOfSubsequencesOfSize3.js` | Key algorithmic application from Day 2026-12-07. |
| [Last Moment Before All Ants Fall Out of a Plank](https://leetcode.com/problems/last-moment-before-all-ants-fall-out-of-a-plank/) | `LeetCode` | `Medium` | `lastMomentBeforeAllAntsFallOutOfAPlank.js` | Key algorithmic application from Day 2026-12-07. |
| [Paint House IV](https://leetcode.com/problems/paint-house-iv/) | `LeetCode` | `Medium` | `paintHouseIV.js` | Key algorithmic application from Day 2026-12-07. |
| [Decrypt the Message](https://leetcode.com/problems/decrypt-the-message/) | `LeetCode` | `Medium` | `decryptTheMessage.js` | Key algorithmic application from Day 2026-12-07. |
| [Swapping Nodes in a Linked List](https://leetcode.com/problems/swapping-nodes-in-a-linked-list/) | `LeetCode` | `Medium` | `swappingNodesInALinkedList.js` | Key algorithmic application from Day 2026-12-07. |
| [Rotated Digits](https://leetcode.com/problems/rotated-digits/) | `LeetCode` | `Medium` | `rotatedDigits.js` | Key algorithmic application from Day 2026-12-07. |
| [Minimum Operations to Make a Rotated Palindrome I](https://leetcode.com/problems/minimum-operations-to-make-a-rotated-palindrome-i/) | `LeetCode` | `Medium` | `minimumOperationsToMakeARotatedPalindromeI.js` | Key algorithmic application from Day 2026-12-07. |
| [Count Good Cyclic Rotations](https://leetcode.com/problems/count-good-cyclic-rotations/) | `LeetCode` | `Medium` | `countGoodCyclicRotations.js` | Key algorithmic application from Day 2026-12-07. |
| [Paparazzi Gennady](https://www.codechef.com/problems/PAPARAZI) | `CodeChef` | `1939` | `paparazziGennady.js` | Key algorithmic application from Day 2026-12-03. |
| [Atleast and Atmost](https://www.codechef.com/problems/ATAT) | `CodeChef` | `1870` | `atleastAndAtmost.js` | Key algorithmic application from Day 2026-12-03. |
| [Root the Tree](https://www.codechef.com/problems/ROOTTREE) | `CodeChef` | `1934` | `rootTheTree.js` | Key algorithmic application from Day 2026-12-03. |
| [Closest Ranking](https://www.codechef.com/problems/VOTING) | `CodeChef` | `1941` | `closestRanking.js` | Key algorithmic application from Day 2026-12-03. |
| [Matrix XOR](https://www.codechef.com/problems/MATXOR) | `CodeChef` | `1864` | `matrixXOR.js` | Key algorithmic application from Day 2026-12-03. |
| [Delivery Man](https://www.codechef.com/problems/TADELIVE) | `CodeChef` | `1980` | `deliveryMan.js` | Key algorithmic application from Day 2026-12-03. |
| [Fetching Cooking Tools](https://www.codechef.com/problems/TOOLS) | `CodeChef` | `1987` | `fetchingCookingTools.js` | Key algorithmic application from Day 2026-12-03. |
| [Product Pain](https://www.codechef.com/problems/PRDTPAIN) | `CodeChef` | `1993` | `productPain.js` | Key algorithmic application from Day 2026-12-03. |
| [Maximum AND](https://www.codechef.com/problems/MAXAND18) | `CodeChef` | `1908` | `maximumAND.js` | Key algorithmic application from Day 2026-12-03. |
| [Merged LIS](https://www.codechef.com/problems/MERGEDLIS) | `CodeChef` | `1978` | `mergedLIS.js` | Key algorithmic application from Day 2026-12-03. |
| [Binary Inversion](https://www.codechef.com/problems/BININV) | `CodeChef` | `1865` | `binaryInversion.js` | Key algorithmic application from Day 2026-12-03. |
| [Power Sum](https://www.codechef.com/problems/POWSUM) | `CodeChef` | `1906` | `powerSum.js` | Key algorithmic application from Day 2026-12-03. |
| [PerMEXuation ](https://www.codechef.com/problems/PERMEX) | `CodeChef` | `1874` | `perMEXuation.js` | Key algorithmic application from Day 2026-12-03. |
| [Minimize Digitsum](https://www.codechef.com/problems/MINDSUM) | `CodeChef` | `1862` | `minimizeDigitsum.js` | Key algorithmic application from Day 2026-12-03. |
| [Chef, Chefina and Their Friendship](https://www.codechef.com/problems/CHEFSHIP) | `CodeChef` | `1894` | `chefChefinaAndTheirFriendship.js` | Key algorithmic application from Day 2026-12-03. |
| [Chef and Trump Cards](https://www.codechef.com/problems/CRDGAME2) | `CodeChef` | `1984` | `chefAndTrumpCards.js` | Key algorithmic application from Day 2026-12-03. |
| [ChefWM](https://www.codechef.com/problems/CHEFWM) | `CodeChef` | `1955` | `chefWM.js` | Key algorithmic application from Day 2026-12-03. |
| [Vision](https://www.codechef.com/problems/VSN) | `CodeChef` | `1931` | `vision.js` | Key algorithmic application from Day 2026-12-03. |
| [Maximise the bridges](https://www.codechef.com/problems/MAXBRIDGE) | `CodeChef` | `1972` | `maximiseTheBridges.js` | Key algorithmic application from Day 2026-12-03. |
| [Add and Divide](https://www.codechef.com/problems/ADDNDIV) | `CodeChef` | `1935` | `addAndDivide.js` | Key algorithmic application from Day 2026-12-03. |
| [Check Mate](https://www.codechef.com/problems/CHECKMATE) | `CodeChef` | `1853` | `checkMate.js` | Key algorithmic application from Day 2026-12-03. |
| [Partition the numbers](https://www.codechef.com/problems/PRTITION) | `CodeChef` | `1884` | `partitionTheNumbers.js` | Key algorithmic application from Day 2026-12-03. |
| [Bitwise Blend](https://www.codechef.com/problems/BITBLEND) | `CodeChef` | `1983` | `bitwiseBlend.js` | Key algorithmic application from Day 2026-12-03. |
| [Positive Spewing](https://www.codechef.com/problems/POSSPEW) | `CodeChef` | `1892` | `positiveSpewing.js` | Key algorithmic application from Day 2026-12-03. |
| [Permutation XOR Sum](https://www.codechef.com/problems/PERMXORSUM) | `CodeChef` | `1998` | `permutationXORSum.js` | Key algorithmic application from Day 2026-12-03. |
| [Binary String on Steroids](https://www.codechef.com/problems/BNSONSTR) | `CodeChef` | `1930` | `binaryStringOnSteroids.js` | Key algorithmic application from Day 2026-12-03. |
| [Binary XOR](https://www.codechef.com/problems/BINXOR) | `CodeChef` | `1932` | `binaryXOR.js` | Key algorithmic application from Day 2026-12-03. |
| [Cheating Time](https://www.codechef.com/problems/CTIME) | `CodeChef` | `1933` | `cheatingTime.js` | Key algorithmic application from Day 2026-12-03. |
| [Average Sorting](https://www.codechef.com/problems/AVGSORT) | `CodeChef` | `1996` | `averageSorting.js` | Key algorithmic application from Day 2026-12-03. |
| [Maximise Islands](https://www.codechef.com/problems/MINIL) | `CodeChef` | `1932` | `maximiseIslands.js` | Key algorithmic application from Day 2026-12-03. |
| [Different Neighbours](https://www.codechef.com/problems/DIFNEIGH) | `CodeChef` | `1881` | `differentNeighbours.js` | Key algorithmic application from Day 2026-12-03. |
| [Mysterious Sequence](https://www.codechef.com/problems/MYSARA) | `CodeChef` | `1939` | `mysteriousSequence.js` | Key algorithmic application from Day 2026-12-04. |
| [Subsequence-Numbers Divisible by 7](https://www.codechef.com/problems/SUB7NUM) | `CodeChef` | `1943` | `subsequenceNumbersDivisibleBy7.js` | Key algorithmic application from Day 2026-12-04. |
| [Chef Designed a Network](https://www.codechef.com/problems/CHEFK1) | `CodeChef` | `1945` | `chefDesignedANetwork.js` | Key algorithmic application from Day 2026-12-04. |
| [Convert the String](https://www.codechef.com/problems/CONVSTR) | `CodeChef` | `1991` | `convertTheString.js` | Key algorithmic application from Day 2026-12-04. |
| [Non Coprime Neighbours](https://www.codechef.com/problems/NCOPRIMEN) | `CodeChef` | `1950` | `nonCoprimeNeighbours.js` | Key algorithmic application from Day 2026-12-04. |
| [Aujasvit and the Circle Game](https://www.codechef.com/problems/CIRCLEGAME) | `CodeChef` | `1927` | `aujasvitAndTheCircleGame.js` | Key algorithmic application from Day 2026-12-04. |
| [Multiples of 3](https://www.codechef.com/problems/MULTQ3) | `CodeChef` | `1983` | `multiplesOf3.js` | Key algorithmic application from Day 2026-12-04. |
| [Doof fires Brackets](https://www.codechef.com/problems/CLBRKT) | `CodeChef` | `1983` | `doofFiresBrackets.js` | Key algorithmic application from Day 2026-12-04. |
| [Bad Shuffle](https://www.codechef.com/problems/BSHUFFLE) | `CodeChef` | `1861` | `badShuffle.js` | Key algorithmic application from Day 2026-12-04. |
| [Chef and Queries](https://www.codechef.com/problems/CHEFQUER) | `CodeChef` | `1952` | `chefAndQueries.js` | Key algorithmic application from Day 2026-12-04. |
| [Chef and a great voluntary Program](https://www.codechef.com/problems/CHEFGP) | `CodeChef` | `1925` | `chefAndAGreatVoluntaryProgram.js` | Key algorithmic application from Day 2026-12-04. |
| [Non Zero Xor](https://www.codechef.com/problems/NZXOR) | `CodeChef` | `1975` | `nonZeroXor.js` | Key algorithmic application from Day 2026-12-04. |
| [Equal After And](https://www.codechef.com/problems/ANDEQ) | `CodeChef` | `1945` | `equalAfterAnd.js` | Key algorithmic application from Day 2026-12-04. |
| [The Lost Array](https://www.codechef.com/problems/LOSTARRAY_) | `CodeChef` | `1889` | `theLostArray.js` | Key algorithmic application from Day 2026-12-04. |
| [Chef and Segments](https://www.codechef.com/problems/CHMOD) | `CodeChef` | `1939` | `chefAndSegments.js` | Key algorithmic application from Day 2026-12-04. |
| [Jump to Sibling](https://www.codechef.com/problems/JS) | `CodeChef` | `1888` | `jumpToSibling.js` | Key algorithmic application from Day 2026-12-04. |
| [Drink Slush](https://www.codechef.com/problems/SLUSH) | `CodeChef` | `1884` | `drinkSlush.js` | Key algorithmic application from Day 2026-12-04. |
| [No Strings Attached](https://www.codechef.com/problems/NSA) | `CodeChef` | `1970` | `noStringsAttached.js` | Key algorithmic application from Day 2026-12-04. |
| [Misha and Nice Sets](https://www.codechef.com/problems/GCDSET) | `CodeChef` | `1908` | `mishaAndNiceSets.js` | Key algorithmic application from Day 2026-12-04. |
| [Sleep Cycle](https://www.codechef.com/problems/SLPCYCLE) | `CodeChef` | `1978` | `sleepCycle.js` | Key algorithmic application from Day 2026-12-04. |
| [Pizza or Broccoli ](https://www.codechef.com/problems/PIBRO) | `CodeChef` | `2000` | `pizzaOrBroccoli.js` | Key algorithmic application from Day 2026-12-04. |
| [Sheokand and String](https://www.codechef.com/problems/SHKSTR) | `CodeChef` | `1983` | `sheokandAndString.js` | Key algorithmic application from Day 2026-12-04. |
| [Chef and Tuples](https://www.codechef.com/problems/CTHREE) | `CodeChef` | `1937` | `chefAndTuples.js` | Key algorithmic application from Day 2026-12-04. |
| [Highway Crossing](https://www.codechef.com/problems/HIGHWAYC) | `CodeChef` | `1884` | `highwayCrossing.js` | Key algorithmic application from Day 2026-12-04. |
| [Brutal-Xors](https://www.codechef.com/problems/BRTXORS) | `CodeChef` | `1977` | `brutalXors.js` | Key algorithmic application from Day 2026-12-04. |
| [Fake Binary Search](https://www.codechef.com/problems/FAKEBS) | `CodeChef` | `1864` | `fakeBinarySearch.js` | Key algorithmic application from Day 2026-12-04. |
| [Strange Minimization](https://www.codechef.com/problems/STRGMNZ) | `CodeChef` | `1928` | `strangeMinimization.js` | Key algorithmic application from Day 2026-12-04. |
| [The One with Ross Wedding](https://www.codechef.com/problems/S04E23) | `CodeChef` | `1918` | `theOneWithRossWedding.js` | Key algorithmic application from Day 2026-12-04. |
| [Exit code](https://www.codechef.com/problems/ECODE) | `CodeChef` | `1991` | `exitCode.js` | Key algorithmic application from Day 2026-12-04. |
| [Clean The Sequence](https://www.codechef.com/problems/CLESEQ) | `CodeChef` | `1938` | `cleanTheSequence.js` | Key algorithmic application from Day 2026-12-04. |
| [Chef and Strange Operations](https://www.codechef.com/problems/STROPR) | `CodeChef` | `1859` | `chefAndStrangeOperations.js` | Key algorithmic application from Day 2026-12-04. |
| [Odd sum](https://codeforces.com/problemset/problem/797/B) | `Codeforces` | `1400` | `oddSum797b.js` | Key algorithmic application from Day 2026-12-05. |
| [D-Or](https://www.codechef.com/problems/DOR) | `CodeChef` | `1949` | `dOr.js` | Key algorithmic application from Day 2026-12-05. |
| [Palindromic Binary Numbers](https://www.codechef.com/problems/PALSUM) | `CodeChef` | `1991` | `palindromicBinaryNumbers.js` | Key algorithmic application from Day 2026-12-05. |
| [Minimize Blocked Roads](https://www.codechef.com/problems/MINBLOCK) | `CodeChef` | `1988` | `minimizeBlockedRoads.js` | Key algorithmic application from Day 2026-12-05. |
| [Binary String Xor](https://www.codechef.com/problems/BSXOR) | `CodeChef` | `1943` | `binaryStringXor.js` | Key algorithmic application from Day 2026-12-05. |
| [Where to Build the Roads](https://www.codechef.com/problems/WTBTR) | `CodeChef` | `1935` | `whereToBuildTheRoads.js` | Key algorithmic application from Day 2026-12-05. |
| [Pied Piper vs Hooli](https://www.codechef.com/problems/PEWDSVTS) | `CodeChef` | `1910` | `piedPiperVsHooli.js` | Key algorithmic application from Day 2026-12-05. |
| [Find the Sum](https://www.codechef.com/problems/PAIRSUM2) | `CodeChef` | `1923` | `findTheSum.js` | Key algorithmic application from Day 2026-12-05. |
| [No Minimum No Maximum](https://www.codechef.com/problems/NMNMX) | `CodeChef` | `1957` | `noMinimumNoMaximum.js` | Key algorithmic application from Day 2026-12-05. |
| [Opposite Cites](https://www.codechef.com/problems/OPPOSITE) | `CodeChef` | `1925` | `oppositeCites.js` | Key algorithmic application from Day 2026-12-05. |
| [Ratings and Rankings](https://www.codechef.com/problems/ELOMAX) | `CodeChef` | `1978` | `ratingsAndRankings.js` | Key algorithmic application from Day 2026-12-05. |
| [Two Variables](https://www.codechef.com/problems/TWOVRIBL) | `CodeChef` | `1973` | `twoVariables.js` | Key algorithmic application from Day 2026-12-05. |
| [ChefTown Parade](https://www.codechef.com/problems/CHEFTOWN) | `CodeChef` | `1882` | `chefTownParade.js` | Key algorithmic application from Day 2026-12-05. |
| [Box Game](https://www.codechef.com/problems/BOXGAM97) | `CodeChef` | `1883` | `boxGame.js` | Key algorithmic application from Day 2026-12-05. |
| [Summing Slopes](https://www.codechef.com/problems/SUMSLOPE) | `CodeChef` | `1899` | `summingSlopes.js` | Key algorithmic application from Day 2026-12-05. |
| [Minimum Edge Reversals](https://www.codechef.com/problems/MIEDRE) | `CodeChef` | `1879` | `minimumEdgeReversals.js` | Key algorithmic application from Day 2026-12-05. |
| [Sereja and Graph](https://www.codechef.com/problems/SEAGRP) | `CodeChef` | `1986` | `serejaAndGraph.js` | Key algorithmic application from Day 2026-12-05. |
| [Weird Question](https://www.codechef.com/problems/WEIRD2) | `CodeChef` | `1882` | `weirdQuestion.js` | Key algorithmic application from Day 2026-12-05. |
| [Chef and Counting Test](https://www.codechef.com/problems/CK87GSUB) | `CodeChef` | `1925` | `chefAndCountingTest.js` | Key algorithmic application from Day 2026-12-05. |
| [Chef and Rotation](https://www.codechef.com/problems/RECNDROT) | `CodeChef` | `1985` | `chefAndRotation.js` | Key algorithmic application from Day 2026-12-05. |
| [C - Chef and Maths](https://www.codechef.com/problems/MATHL) | `CodeChef` | `1856` | `cChefAndMaths.js` | Key algorithmic application from Day 2026-12-05. |
| [Reach Equilibrium](https://www.codechef.com/problems/EQUILIBR) | `CodeChef` | `1991` | `reachEquilibrium.js` | Key algorithmic application from Day 2026-12-05. |
| [Binary Nim 2](https://www.codechef.com/problems/BINIM2) | `CodeChef` | `1929` | `binaryNim2.js` | Key algorithmic application from Day 2026-12-05. |
| [Mathison and the Dynamo shuffle](https://www.codechef.com/problems/MATDYS) | `CodeChef` | `1920` | `mathisonAndTheDynamoShuffle.js` | Key algorithmic application from Day 2026-12-05. |
| [Best Cake Ever](https://www.codechef.com/problems/KMXOR) | `CodeChef` | `1929` | `bestCakeEver.js` | Key algorithmic application from Day 2026-12-05. |
| [Little Elephant and Mouses](https://www.codechef.com/problems/LEMOUSE) | `CodeChef` | `1941` | `littleElephantAndMouses.js` | Key algorithmic application from Day 2026-12-05. |
| [Choosing from Buckets](https://www.codechef.com/problems/BUCKETS) | `CodeChef` | `1871` | `choosingFromBuckets.js` | Key algorithmic application from Day 2026-12-05. |
| [Expected Candies](https://www.codechef.com/problems/EXPCAN) | `CodeChef` | `1940` | `expectedCandies.js` | Key algorithmic application from Day 2026-12-05. |
| [Calculus](https://www.codechef.com/problems/CALCULUS) | `CodeChef` | `1943` | `calculus.js` | Key algorithmic application from Day 2026-12-05. |
| [Product of divisors](https://www.codechef.com/problems/D1) | `CodeChef` | `1857` | `productOfDivisors.js` | Key algorithmic application from Day 2026-12-05. |
| [Spaghetti Monsters](https://www.codechef.com/problems/B1) | `CodeChef` | `1962` | `spaghettiMonsters.js` | Key algorithmic application from Day 2026-12-05. |
| [Count the squares](https://www.codechef.com/problems/D6) | `CodeChef` | `1865` | `countTheSquares.js` | Key algorithmic application from Day 2026-12-05. |
| [Return of the Gargoyle King](https://www.codechef.com/problems/GARGOYLE) | `CodeChef` | `1861` | `returnOfTheGargoyleKing.js` | Key algorithmic application from Day 2026-12-06. |
| [Dr Geros lab](https://www.codechef.com/problems/GOHAN) | `CodeChef` | `1889` | `drGerosLab.js` | Key algorithmic application from Day 2026-12-06. |
| [Are These Equal](https://www.codechef.com/problems/ICM2002) | `CodeChef` | `1973` | `areTheseEqual.js` | Key algorithmic application from Day 2026-12-06. |
| [Antimatching](https://www.codechef.com/problems/ANTMAT) | `CodeChef` | `1919` | `antimatching.js` | Key algorithmic application from Day 2026-12-06. |
| [Strange Swaps](https://www.codechef.com/problems/STSWAP) | `CodeChef` | `1909` | `strangeSwaps.js` | Key algorithmic application from Day 2026-12-06. |
| [Sam, The Charming Angel](https://www.codechef.com/problems/HARRYWND) | `CodeChef` | `1914` | `samTheCharmingAngel.js` | Key algorithmic application from Day 2026-12-06. |
| [The Black and White Knights](https://www.codechef.com/problems/BWKNIGHT) | `CodeChef` | `1890` | `theBlackAndWhiteKnights.js` | Key algorithmic application from Day 2026-12-06. |
| [Bombing](https://www.codechef.com/problems/BOMBING) | `CodeChef` | `1894` | `bombing.js` | Key algorithmic application from Day 2026-12-06. |
| [Squash the Bugs](https://www.codechef.com/problems/B5) | `CodeChef` | `1881` | `squashTheBugs.js` | Key algorithmic application from Day 2026-12-06. |
| [Logging Game](https://www.codechef.com/problems/LOGGERS) | `CodeChef` | `1914` | `loggingGame.js` | Key algorithmic application from Day 2026-12-06. |
| [Bridge Crossing](https://www.codechef.com/problems/GEEK04) | `CodeChef` | `1860` | `bridgeCrossing.js` | Key algorithmic application from Day 2026-12-06. |
| [Chefs Bad Day](https://www.codechef.com/problems/GRIDCHEF) | `CodeChef` | `1885` | `chefsBadDay.js` | Key algorithmic application from Day 2026-12-06. |
| [Battleship V](https://www.codechef.com/problems/B3) | `CodeChef` | `1930` | `battleshipV.js` | Key algorithmic application from Day 2026-12-06. |
| [Magic sequence](https://www.codechef.com/problems/F5) | `CodeChef` | `1915` | `magicSequence.js` | Key algorithmic application from Day 2026-12-06. |
| [Quadratic Equations](https://www.codechef.com/problems/E4) | `CodeChef` | `1939` | `quadraticEquations.js` | Key algorithmic application from Day 2026-12-06. |
| [The powerful sum](https://www.codechef.com/problems/C2) | `CodeChef` | `1977` | `thePowerfulSum.js` | Key algorithmic application from Day 2026-12-06. |
| [Even Pair Sum](https://www.codechef.com/problems/EVENPSUM) | `CodeChef` | `1200` | `evenPairSum.js` | Key algorithmic application from Day 2026-12-06. |
| [Chef and Icecream](https://www.codechef.com/problems/CHFICRM) | `CodeChef` | `1269` | `chefAndIcecream.js` | Key algorithmic application from Day 2026-12-06. |
| [Chef And Salary Pay](https://www.codechef.com/problems/HCAGMAM1) | `CodeChef` | `1269` | `chefAndSalaryPay.js` | Key algorithmic application from Day 2026-12-06. |
| [Weapon Value](https://www.codechef.com/problems/SC31) | `CodeChef` | `1204` | `weaponValue.js` | Key algorithmic application from Day 2026-12-06. |
| [Jumping in the hills](https://www.codechef.com/problems/HILLS) | `CodeChef` | `1216` | `jumpingInTheHills.js` | Key algorithmic application from Day 2026-12-06. |
| [A Big Sale](https://www.codechef.com/problems/BIGSALE) | `CodeChef` | `1260` | `aBigSale.js` | Key algorithmic application from Day 2026-12-06. |
| [Split the Str Ing](https://www.codechef.com/problems/SPLITIT) | `CodeChef` | `1251` | `splitTheStrIng.js` | Key algorithmic application from Day 2026-12-06. |
| [Avoid Fixed Points](https://www.codechef.com/problems/NOFIX) | `CodeChef` | `1250` | `avoidFixedPoints.js` | Key algorithmic application from Day 2026-12-06. |
| [Chef And His Characters](https://www.codechef.com/problems/CHEFCHR) | `CodeChef` | `1283` | `chefAndHisCharacters.js` | Key algorithmic application from Day 2026-12-06. |
| [Check Algorithm](https://www.codechef.com/problems/CHEALG) | `CodeChef` | `1273` | `checkAlgorithm.js` | Key algorithmic application from Day 2026-12-06. |
| [Print Pattern](https://www.codechef.com/problems/PPATTERN) | `CodeChef` | `1283` | `printPattern.js` | Key algorithmic application from Day 2026-12-06. |
| [Beat the Average](https://www.codechef.com/problems/ABOVEAVG) | `CodeChef` | `1278` | `beatTheAverage.js` | Key algorithmic application from Day 2026-12-06. |
| [Cars at Maximum Speed](https://www.codechef.com/problems/CATMS) | `CodeChef` | `1264` | `carsAtMaximumSpeed.js` | Key algorithmic application from Day 2026-12-06. |
| [Adjacent Sum Parity](https://www.codechef.com/problems/ADJSUMPAR) | `CodeChef` | `1013` | `adjacentSumParity.js` | Key algorithmic application from Day 2026-12-06. |
| [Coin Flip](https://www.codechef.com/problems/CONFLIP) | `CodeChef` | `1135` | `coinFlip.js` | Key algorithmic application from Day 2026-12-06. |
| [Break the Stick](https://www.codechef.com/problems/BREAKSTICK) | `CodeChef` | `1026` | `breakTheStick.js` | Key algorithmic application from Day 2026-12-07. |
| [Playing with Strings](https://www.codechef.com/problems/PLAYSTR) | `CodeChef` | `1108` | `playingWithStrings.js` | Key algorithmic application from Day 2026-12-07. |
| [Chef and Strings](https://www.codechef.com/problems/CHEFSTR1) | `CodeChef` | `1094` | `chefAndStrings.js` | Key algorithmic application from Day 2026-12-07. |
| [Even-tual Reduction](https://www.codechef.com/problems/EVENTUAL) | `CodeChef` | `1040` | `evenTualReduction.js` | Key algorithmic application from Day 2026-12-07. |
| [Buying New Tablet](https://www.codechef.com/problems/TABLET) | `CodeChef` | `1037` | `buyingNewTablet.js` | Key algorithmic application from Day 2026-12-07. |
| [Chef and Card Game](https://www.codechef.com/problems/CRDGAME) | `CodeChef` | `1125` | `chefAndCardGame.js` | Key algorithmic application from Day 2026-12-07. |
| [Hungry Ashish](https://www.codechef.com/problems/PIZZA_BURGER) | `CodeChef` | `1064` | `hungryAshish.js` | Key algorithmic application from Day 2026-12-07. |
| [Mathison and pangrams](https://www.codechef.com/problems/MATPAN) | `CodeChef` | `1127` | `mathisonAndPangrams.js` | Key algorithmic application from Day 2026-12-07. |
| [Chef and Groups](https://www.codechef.com/problems/GROUPS) | `CodeChef` | `1176` | `chefAndGroups.js` | Key algorithmic application from Day 2026-12-07. |
| [Food Chain](https://www.codechef.com/problems/FODCHAIN) | `CodeChef` | `1062` | `foodChain.js` | Key algorithmic application from Day 2026-12-07. |
| [Magician versus Chef](https://www.codechef.com/problems/MAGICHF) | `CodeChef` | `1088` | `magicianVersusChef.js` | Key algorithmic application from Day 2026-12-07. |
| [Change It](https://www.codechef.com/problems/CHNGIT) | `CodeChef` | `1061` | `changeIt.js` | Key algorithmic application from Day 2026-12-07. |
| [Binary String Cost](https://www.codechef.com/problems/BSCOST) | `CodeChef` | `1069` | `binaryStringCost.js` | Key algorithmic application from Day 2026-12-07. |
| [A Problem on Sticks](https://www.codechef.com/problems/TREE2) | `CodeChef` | `1199` | `aProblemOnSticks.js` | Key algorithmic application from Day 2026-12-07. |
| [Program Your Own CALCULATOR](https://www.codechef.com/problems/URCALC) | `CodeChef` | `1028` | `programYourOwnCALCULATOR.js` | Key algorithmic application from Day 2026-12-07. |
| [Pseudo Sorted Array](https://www.codechef.com/problems/PSEUDOSORT) | `CodeChef` | `1067` | `pseudoSortedArray.js` | Key algorithmic application from Day 2026-12-07. |
| [Digit Sum Parities](https://www.codechef.com/problems/DIGSMPAR) | `CodeChef` | `1077` | `digitSumParities.js` | Key algorithmic application from Day 2026-12-07. |
| [Three Friends](https://www.codechef.com/problems/THREEFR) | `CodeChef` | `1074` | `threeFriends.js` | Key algorithmic application from Day 2026-12-07. |
| [Non Adjacent Flips](https://www.codechef.com/problems/NONADJFLIP) | `CodeChef` | `1128` | `nonAdjacentFlips.js` | Key algorithmic application from Day 2026-12-07. |
| [Path Parity](https://www.codechef.com/problems/PATHPAR) | `CodeChef` | `1098` | `pathParity.js` | Key algorithmic application from Day 2026-12-07. |
| [A Balanced Contest](https://www.codechef.com/problems/PERFCONT) | `CodeChef` | `1184` | `aBalancedContest.js` | Key algorithmic application from Day 2026-12-07. |
| [Laptop Recommendation ](https://www.codechef.com/problems/LAPTOPREC) | `CodeChef` | `1104` | `laptopRecommendation.js` | Key algorithmic application from Day 2026-12-07. |
| [Fit in Data Type](https://www.codechef.com/problems/DATATYPE) | `CodeChef` | `1133` | `fitInDataType.js` | Key algorithmic application from Day 2026-12-07. |
| [Akash and Function](https://www.codechef.com/problems/CHFDBT) | `CodeChef` | `1121` | `akashAndFunction.js` | Key algorithmic application from Day 2026-12-07. |
| [Hostel Room](https://www.codechef.com/problems/HOSTELROOM) | `CodeChef` | `1169` | `hostelRoom.js` | Key algorithmic application from Day 2026-12-07. |
| [Chef and Number Game](https://www.codechef.com/problems/CHNUM) | `CodeChef` | `1188` | `chefAndNumberGame.js` | Key algorithmic application from Day 2026-12-07. |
| [Diagonal movement](https://www.codechef.com/problems/DIAGMOVE) | `CodeChef` | `1157` | `diagonalMovement.js` | Key algorithmic application from Day 2026-12-07. |
| [Positive Products](https://www.codechef.com/problems/POSPROD) | `CodeChef` | `1178` | `positiveProducts.js` | Key algorithmic application from Day 2026-12-07. |
| [The product mystery](https://www.codechef.com/problems/PRODUCT) | `CodeChef` | `1180` | `theProductMystery.js` | Key algorithmic application from Day 2026-12-07. |
| [Trace of Matrix](https://www.codechef.com/problems/TRACE) | `CodeChef` | `1198` | `traceOfMatrix.js` | Key algorithmic application from Day 2026-12-07. |
| [Three Dices](https://www.codechef.com/problems/THREDICE) | `CodeChef` | `1175` | `threeDices.js` | Key algorithmic application from Day 2026-12-07. |
| [Game of Pooks](https://www.codechef.com/problems/POOK) | `CodeChef` | `1121` | `gameOfPooks.js` | Key algorithmic application from Day 2026-12-07. |
| [Reverse and Double](https://codeforces.com/problemset/problem/2279/A) | `Codeforces` | `1400` | `reverseAndDouble.js` | Key algorithmic application from Day 2026-12-08. |
| [Rank Subsequence](https://codeforces.com/problemset/problem/2249/A) | `Codeforces` | `1300` | `rankSubsequence.js` | Key algorithmic application from Day 2026-12-08. |
| [Masha and the Garland](https://codeforces.com/problemset/problem/2244/E) | `Codeforces` | `1400` | `mashaAndTheGarland.js` | Key algorithmic application from Day 2026-12-08. |
| [Unstable Elements](https://codeforces.com/problemset/problem/2242/C) | `Codeforces` | `1300` | `unstableElements.js` | Key algorithmic application from Day 2026-12-08. |
| [Chipmunk Theo and Equality](https://codeforces.com/problemset/problem/2231/C) | `Codeforces` | `1400` | `chipmunkTheoAndEquality.js` | Key algorithmic application from Day 2026-12-08. |
| [Knight Dialer](https://leetcode.com/problems/knight-dialer/) | `LeetCode` | `Medium` | `knightDialer.js` | Key algorithmic application from Day 2026-12-08. |
| [Minimum Swaps to Sort by Digit Sum](https://leetcode.com/problems/minimum-swaps-to-sort-by-digit-sum/) | `LeetCode` | `Medium` | `minimumSwapsToSortByDigitSum.js` | Key algorithmic application from Day 2026-12-08. |
| [Words Within Two Edits of Dictionary](https://leetcode.com/problems/words-within-two-edits-of-dictionary/) | `LeetCode` | `Medium` | `wordsWithinTwoEditsOfDictionary.js` | Key algorithmic application from Day 2026-12-08. |
| [Maximum Number of Distinct Elements After Operations](https://leetcode.com/problems/maximum-number-of-distinct-elements-after-operations/) | `LeetCode` | `Medium` | `maximumNumberOfDistinctElementsAfterOperations.js` | Key algorithmic application from Day 2026-12-08. |
| [Mirror Reflection](https://leetcode.com/problems/mirror-reflection/) | `LeetCode` | `Medium` | `mirrorReflection.js` | Key algorithmic application from Day 2026-12-08. |
| [Total Waviness of Numbers in Range I](https://leetcode.com/problems/total-waviness-of-numbers-in-range-i/) | `LeetCode` | `Medium` | `totalWavinessOfNumbersInRangeI.js` | Key algorithmic application from Day 2026-12-08. |
| [Count Magical Substring Pairs I](https://leetcode.com/problems/count-magical-substring-pairs-i/) | `LeetCode` | `Medium` | `countMagicalSubstringPairsI.js` | Key algorithmic application from Day 2026-12-08. |
| [Count the Number of Substrings With Dominant Ones](https://leetcode.com/problems/count-the-number-of-substrings-with-dominant-ones/) | `LeetCode` | `Medium` | `countTheNumberOfSubstringsWithDominantOnes.js` | Key algorithmic application from Day 2026-12-08. |
| [Zero Array Transformation IV](https://leetcode.com/problems/zero-array-transformation-iv/) | `LeetCode` | `Medium` | `zeroArrayTransformationIV.js` | Key algorithmic application from Day 2026-12-08. |
| [Minimum Total Price After Applying Discounts](https://leetcode.com/problems/minimum-total-price-after-applying-discounts/) | `LeetCode` | `Medium` | `minimumTotalPriceAfterApplyingDiscounts.js` | Key algorithmic application from Day 2026-12-08. |
| [Apply Discount Every n Orders](https://leetcode.com/problems/apply-discount-every-n-orders/) | `LeetCode` | `Medium` | `applyDiscountEveryNOrders.js` | Key algorithmic application from Day 2026-12-08. |
| [Path Existence Queries in a Graph I](https://leetcode.com/problems/path-existence-queries-in-a-graph-i/) | `LeetCode` | `Medium` | `pathExistenceQueriesInAGraphI.js` | Key algorithmic application from Day 2026-12-08. |
| [Maximum Number of Operations With the Same Score II](https://leetcode.com/problems/maximum-number-of-operations-with-the-same-score-ii/) | `LeetCode` | `Medium` | `maximumNumberOfOperationsWithTheSameScoreII.js` | Key algorithmic application from Day 2026-12-08. |
| [Find the Length of the Longest Common Prefix](https://leetcode.com/problems/find-the-length-of-the-longest-common-prefix/) | `LeetCode` | `Medium` | `findTheLengthOfTheLongestCommonPrefix.js` | Key algorithmic application from Day 2026-12-08. |
| [Sum of Digit Differences of All Pairs](https://leetcode.com/problems/sum-of-digit-differences-of-all-pairs/) | `LeetCode` | `Medium` | `sumOfDigitDifferencesOfAllPairs.js` | Key algorithmic application from Day 2026-12-08. |
| [Count Dominant Nodes in a Binary Tree](https://leetcode.com/problems/count-dominant-nodes-in-a-binary-tree/) | `LeetCode` | `Medium` | `countDominantNodesInABinaryTree.js` | Key algorithmic application from Day 2026-12-08. |
| [Minimum Increase to Maximize Special Indices](https://leetcode.com/problems/minimum-increase-to-maximize-special-indices/) | `LeetCode` | `Medium` | `minimumIncreaseToMaximizeSpecialIndices.js` | Key algorithmic application from Day 2026-12-08. |
| [Minimum Rotations to Dial a Number II](https://leetcode.com/problems/minimum-rotations-to-dial-a-number-ii/) | `LeetCode` | `Medium` | `minimumRotationsToDialANumberII.js` | Key algorithmic application from Day 2026-12-08. |
| [Find the Smallest Balanced Index](https://leetcode.com/problems/find-the-smallest-balanced-index/) | `LeetCode` | `Medium` | `findTheSmallestBalancedIndex.js` | Key algorithmic application from Day 2026-12-08. |
| [Count the Number of Good Nodes](https://leetcode.com/problems/count-the-number-of-good-nodes/) | `LeetCode` | `Medium` | `countTheNumberOfGoodNodes.js` | Key algorithmic application from Day 2026-12-08. |
| [Count Submatrices With Equal Frequency of X and Y](https://leetcode.com/problems/count-submatrices-with-equal-frequency-of-x-and-y/) | `LeetCode` | `Medium` | `countSubmatricesWithEqualFrequencyOfXAndY.js` | Key algorithmic application from Day 2026-12-08. |
| [Longest Balanced Subarray I](https://leetcode.com/problems/longest-balanced-subarray-i/) | `LeetCode` | `Medium` | `longestBalancedSubarrayI.js` | Key algorithmic application from Day 2026-12-08. |
| [Using a Robot to Print the Lexicographically Smallest String](https://leetcode.com/problems/using-a-robot-to-print-the-lexicographically-smallest-string/) | `LeetCode` | `Medium` | `usingARobotToPrintTheLexicographicallySmallestString.js` | Key algorithmic application from Day 2026-12-08. |
| [Minimum Adjacent Swaps to Partition Array](https://leetcode.com/problems/minimum-adjacent-swaps-to-partition-array/) | `LeetCode` | `Medium` | `minimumAdjacentSwapsToPartitionArray.js` | Key algorithmic application from Day 2026-12-08. |
| [Find the Most Common Response](https://leetcode.com/problems/find-the-most-common-response/) | `LeetCode` | `Medium` | `findTheMostCommonResponse.js` | Key algorithmic application from Day 2026-12-08. |
| [Minimum Average Difference](https://leetcode.com/problems/minimum-average-difference/) | `LeetCode` | `Medium` | `minimumAverageDifference.js` | Key algorithmic application from Day 2026-12-08. |
| [Minimum Removals to Achieve Target XOR](https://leetcode.com/problems/minimum-removals-to-achieve-target-xor/) | `LeetCode` | `Medium` | `minimumRemovalsToAchieveTargetXOR.js` | Key algorithmic application from Day 2026-12-08. |
| [Double Modular Exponentiation](https://leetcode.com/problems/double-modular-exponentiation/) | `LeetCode` | `Medium` | `doubleModularExponentiation.js` | Key algorithmic application from Day 2026-12-08. |
| [Minimum Steps to Target Cell](https://leetcode.com/problems/minimum-steps-to-target-cell/) | `LeetCode` | `Medium` | `minimumStepsToTargetCell.js` | Key algorithmic application from Day 2026-12-08. |
| [Maximum Product of Three Elements After One Replacement](https://leetcode.com/problems/maximum-product-of-three-elements-after-one-replacement/) | `LeetCode` | `Medium` | `maximumProductOfThreeElementsAfterOneReplacement.js` | Key algorithmic application from Day 2026-12-08. |
| [Cut the Board](https://www.codechef.com/problems/CUTBOARD) | `CodeChef` | `1081` | `cutTheBoard.js` | Key algorithmic application from Day 2026-12-08. |
| [Cooling Pies](https://www.codechef.com/problems/COOLING) | `CodeChef` | `1150` | `coolingPies.js` | Key algorithmic application from Day 2026-12-08. |
| [Multiple Choice Exam](https://www.codechef.com/problems/EXAM1) | `CodeChef` | `1135` | `multipleChoiceExam.js` | Key algorithmic application from Day 2026-12-08. |
| [Ping Paja Pong](https://www.codechef.com/problems/PAJAPONG) | `CodeChef` | `1172` | `pingPajaPong.js` | Key algorithmic application from Day 2026-12-08. |
| [Closest Scores](https://www.codechef.com/problems/CLSC) | `CodeChef` | `1050` | `closestScores.js` | Key algorithmic application from Day 2026-12-08. |
| [Lucky Boundaries](https://www.codechef.com/problems/ICM0013) | `CodeChef` | `1112` | `luckyBoundaries.js` | Key algorithmic application from Day 2026-12-08. |
| [Random Pair](https://www.codechef.com/problems/RNDPAIR) | `CodeChef` | `1174` | `randomPair.js` | Key algorithmic application from Day 2026-12-08. |
| [Valid Stack Operations](https://www.codechef.com/problems/VALIDSTK) | `CodeChef` | `1080` | `validStackOperations.js` | Key algorithmic application from Day 2026-12-08. |
| [Chef and Laddus For Children](https://www.codechef.com/problems/CCBTS03) | `CodeChef` | `1050` | `chefAndLaddusForChildren.js` | Key algorithmic application from Day 2026-12-08. |
| [The Way to a Friends House Is Never Too Long](https://www.codechef.com/problems/POINTS) | `CodeChef` | `1050` | `theWayToAFriendsHouseIsNeverTooLong.js` | Key algorithmic application from Day 2026-12-08. |
| [Slow Solution](https://www.codechef.com/problems/SLOWSOLN) | `CodeChef` | `1003` | `slowSolution.js` | Key algorithmic application from Day 2026-12-08. |
| [The Rumbling](https://www.codechef.com/problems/RUMBLING) | `CodeChef` | `2009` | `theRumbling.js` | Key algorithmic application from Day 2026-12-08. |
| [Tree House](https://www.codechef.com/problems/THOUSES) | `CodeChef` | `2023` | `treeHouse.js` | Key algorithmic application from Day 2026-12-08. |
| [Minimize Digit Sum](https://www.codechef.com/problems/MNDIGSUM) | `CodeChef` | `2167` | `minimizeDigitSum.js` | Key algorithmic application from Day 2026-12-08. |
| [Binary String MEX](https://www.codechef.com/problems/MEXSTR) | `CodeChef` | `2048` | `binaryStringMEX.js` | Key algorithmic application from Day 2026-12-08. |
| [Maximum Factors Problem](https://www.codechef.com/problems/MXFACS) | `CodeChef` | `2006` | `maximumFactorsProblem.js` | Key algorithmic application from Day 2026-12-08. |
| [Minimum Dual Area](https://www.codechef.com/problems/DAREA) | `CodeChef` | `2032` | `minimumDualArea.js` | Key algorithmic application from Day 2026-12-08. |
| [Consecutive Adding](https://www.codechef.com/problems/CONSADD) | `CodeChef` | `2038` | `consecutiveAdding.js` | Key algorithmic application from Day 2026-12-08. |
| [K Distinct Array](https://www.codechef.com/problems/DISTK) | `CodeChef` | `2015` | `kDistinctArray.js` | Key algorithmic application from Day 2026-12-08. |
| [Valid Paths](https://www.codechef.com/problems/VPATH) | `CodeChef` | `2061` | `validPaths.js` | Key algorithmic application from Day 2026-12-08. |
| [Triple Sort](https://www.codechef.com/problems/TRPLSRT) | `CodeChef` | `2012` | `tripleSort.js` | Key algorithmic application from Day 2026-12-08. |
| [Gold Mining](https://www.codechef.com/problems/GOLMINE) | `CodeChef` | `2033` | `goldMining.js` | Key algorithmic application from Day 2026-12-08. |
| [Non Zero Subarray Xor](https://www.codechef.com/problems/SUBARRAYXOR) | `CodeChef` | `2101` | `nonZeroSubarrayXor.js` | Key algorithmic application from Day 2026-12-08. |
| [Consecutive Deletions](https://www.codechef.com/problems/CONDEL) | `CodeChef` | `2008` | `consecutiveDeletions.js` | Key algorithmic application from Day 2026-12-08. |
| [Chef and Line](https://www.codechef.com/problems/CARRAY) | `CodeChef` | `2005` | `chefAndLine.js` | Key algorithmic application from Day 2026-12-08. |
| [Winter](https://www.codechef.com/problems/ELWINTER) | `CodeChef` | `2007` | `winter.js` | Key algorithmic application from Day 2026-12-08. |
| [Operations on a Tuple](https://www.codechef.com/problems/TTUPLE) | `CodeChef` | `2146` | `operationsOnATuple.js` | Key algorithmic application from Day 2026-12-08. |
| [2-D Point Meeting](https://www.codechef.com/problems/POINTMEE) | `CodeChef` | `2066` | `p2DPointMeeting.js` | Key algorithmic application from Day 2026-12-08. |
| [Multiple Games](https://www.codechef.com/problems/MULGAME) | `CodeChef` | `2123` | `multipleGames.js` | Key algorithmic application from Day 2026-12-08. |
| [Clear the Array](https://www.codechef.com/problems/CLEARARR) | `CodeChef` | `2037` | `clearTheArray.js` | Key algorithmic application from Day 2026-12-08. |
| [Travelling in the Graph](https://www.codechef.com/problems/TRAVELLING) | `CodeChef` | `2108` | `travellingInTheGraph.js` | Key algorithmic application from Day 2026-12-08. |
| [Palindrome Number](https://leetcode.com/problems/palindrome-number/) | `LeetCode` | `Easy` | `palindromeNumber.js` | Key algorithmic application from Day 2026-09-28. |
| [Length of Last Word](https://leetcode.com/problems/length-of-last-word/) | `LeetCode` | `Easy` | `lengthOfLastWord.js` | Key algorithmic application from Day 2026-09-28. |
| [Plus One](https://leetcode.com/problems/plus-one/) | `LeetCode` | `Easy` | `plusOne.js` | Key algorithmic application from Day 2026-09-28. |
| [Happy Number](https://leetcode.com/problems/happy-number/) | `LeetCode` | `Easy` | `happyNumber.js` | Key algorithmic application from Day 2026-09-29. |
| [Distinct 2 Subarray](https://www.codechef.com/problems/DIS2SUB) | `CodeChef` | `870` | `distinct2Subarray.js` | Key algorithmic application from Day 2026-11-04. |
| [Andrash and Stipendium](https://www.codechef.com/problems/EGRANDR) | `CodeChef` | `1299` | `andrashAndStipendium.js` | Key algorithmic application from Day 2026-11-12. |
| [Chef On Island](https://www.codechef.com/problems/CCISLAND) | `CodeChef` | `878` | `chefOnIsland.js` | Key algorithmic application from Day 2026-11-16. |
| [Remove Bad elements](https://www.codechef.com/problems/REMOVEBAD) | `CodeChef` | `1100` | `removeBadElements.js` | Key algorithmic application from Day 2026-10-14. |
| [Tanya and Toys](https://codeforces.com/problemset/problem/659/C) | `Codeforces` | `1200` | `tanyaAndToys.js` | Key algorithmic application from Day 2026-12-09. |
| [Code Parsing](https://codeforces.com/problemset/problem/255/B) | `Codeforces` | `1200` | `codeParsing.js` | Key algorithmic application from Day 2026-12-09. |
| [Months and Years](https://codeforces.com/problemset/problem/899/B) | `Codeforces` | `1200` | `monthsAndYears.js` | Key algorithmic application from Day 2026-12-09. |
| [Filya and Homework](https://codeforces.com/problemset/problem/714/B) | `Codeforces` | `1200` | `filyaAndHomework.js` | Key algorithmic application from Day 2026-12-09. |
| [Madoka and the Elegant Gift](https://codeforces.com/problemset/problem/1647/B) | `Codeforces` | `1200` | `madokaAndTheElegantGift.js` | Key algorithmic application from Day 2026-12-09. |
| [Restaurant Tables](https://codeforces.com/problemset/problem/828/A) | `Codeforces` | `1200` | `restaurantTables.js` | Key algorithmic application from Day 2026-12-09. |
| [PawnChess](https://codeforces.com/problemset/problem/592/A) | `Codeforces` | `1200` | `pawnChess.js` | Key algorithmic application from Day 2026-12-09. |
| [Kuriyama Mirai's Stones](https://codeforces.com/problemset/problem/433/B) | `Codeforces` | `1200` | `kuriyamaMiraiSStones.js` | Key algorithmic application from Day 2026-12-09. |
| [Stone Age Problem](https://codeforces.com/problemset/problem/1679/B) | `Codeforces` | `1200` | `stoneAgeProblem.js` | Key algorithmic application from Day 2026-12-09. |
| [Numbers on the Chessboard](https://codeforces.com/problemset/problem/1027/B) | `Codeforces` | `1200` | `numbersOnTheChessboard.js` | Key algorithmic application from Day 2026-12-09. |
| [Magic Spheres](https://codeforces.com/problemset/problem/606/A) | `Codeforces` | `1200` | `magicSpheres.js` | Key algorithmic application from Day 2026-12-09. |
| [Petya and Square](https://codeforces.com/problemset/problem/112/B) | `Codeforces` | `1200` | `petyaAndSquare.js` | Key algorithmic application from Day 2026-12-09. |
| [Kvass and the Fair Nut](https://codeforces.com/problemset/problem/1084/B) | `Codeforces` | `1200` | `kvassAndTheFairNut.js` | Key algorithmic application from Day 2026-12-09. |
| [Co-prime Array](https://codeforces.com/problemset/problem/660/A) | `Codeforces` | `1200` | `coPrimeArray.js` | Key algorithmic application from Day 2026-12-09. |
| [Just Eat It!](https://codeforces.com/problemset/problem/1285/B) | `Codeforces` | `1300` | `justEatIt.js` | Key algorithmic application from Day 2026-12-09. |
| [Not Afraid](https://codeforces.com/problemset/problem/787/B) | `Codeforces` | `1300` | `notAfraid.js` | Key algorithmic application from Day 2026-12-09. |
| [Divisiblity of Differences](https://codeforces.com/problemset/problem/876/B) | `Codeforces` | `1300` | `divisiblityOfDifferences.js` | Key algorithmic application from Day 2026-12-09. |
| [Order Book](https://codeforces.com/problemset/problem/572/B) | `Codeforces` | `1300` | `orderBook.js` | Key algorithmic application from Day 2026-12-09. |
| [The Text Splitting](https://codeforces.com/problemset/problem/612/A) | `Codeforces` | `1300` | `theTextSplitting.js` | Key algorithmic application from Day 2026-12-09. |
| [Longest Resilient Subarray II](https://leetcode.com/problems/longest-resilient-subarray-ii/) | `LeetCode` | `Medium` | `longestResilientSubarrayII.js` | Key algorithmic application from Day 2026-12-09. |
| [Pythagorean Distance Nodes in a Tree](https://leetcode.com/problems/pythagorean-distance-nodes-in-a-tree/) | `LeetCode` | `Medium` | `pythagoreanDistanceNodesInATree.js` | Key algorithmic application from Day 2026-12-09. |
| [Longest Balanced Substring II](https://leetcode.com/problems/longest-balanced-substring-ii/) | `LeetCode` | `Medium` | `longestBalancedSubstringII.js` | Key algorithmic application from Day 2026-12-09. |
| [Count the Number of Good Subarrays](https://leetcode.com/problems/count-the-number-of-good-subarrays/) | `LeetCode` | `Medium` | `countTheNumberOfGoodSubarrays.js` | Key algorithmic application from Day 2026-12-09. |
| [Maximum Sum of Almost Unique Subarray](https://leetcode.com/problems/maximum-sum-of-almost-unique-subarray/) | `LeetCode` | `Medium` | `maximumSumOfAlmostUniqueSubarray.js` | Key algorithmic application from Day 2026-12-09. |
| [Maximize Sum of Device Ratings](https://leetcode.com/problems/maximize-sum-of-device-ratings/) | `LeetCode` | `Medium` | `maximizeSumOfDeviceRatings.js` | Key algorithmic application from Day 2026-12-09. |
| [Maximum Consecutive Floors Without Special Floors](https://leetcode.com/problems/maximum-consecutive-floors-without-special-floors/) | `LeetCode` | `Medium` | `maximumConsecutiveFloorsWithoutSpecialFloors.js` | Key algorithmic application from Day 2026-12-09. |
| [Maximum Area Rectangle With Point Constraints I](https://leetcode.com/problems/maximum-area-rectangle-with-point-constraints-i/) | `LeetCode` | `Medium` | `maximumAreaRectangleWithPointConstraintsI.js` | Key algorithmic application from Day 2026-12-09. |
| [Number of People Aware of a Secret](https://leetcode.com/problems/number-of-people-aware-of-a-secret/) | `LeetCode` | `Medium` | `numberOfPeopleAwareOfASecret.js` | Key algorithmic application from Day 2026-12-09. |
| [Relocate Marbles](https://leetcode.com/problems/relocate-marbles/) | `LeetCode` | `Medium` | `relocateMarbles.js` | Key algorithmic application from Day 2026-12-09. |
| [Grid Teleportation Traversal](https://leetcode.com/problems/grid-teleportation-traversal/) | `LeetCode` | `Medium` | `gridTeleportationTraversal.js` | Key algorithmic application from Day 2026-12-09. |
| [Minimum Operations to Make Every Element Palindromic](https://leetcode.com/problems/minimum-operations-to-make-every-element-palindromic/) | `LeetCode` | `Medium` | `minimumOperationsToMakeEveryElementPalindromic.js` | Key algorithmic application from Day 2026-12-09. |
| [Split Array by Prime Indices](https://leetcode.com/problems/split-array-by-prime-indices/) | `LeetCode` | `Medium` | `splitArrayByPrimeIndices.js` | Key algorithmic application from Day 2026-12-09. |
| [Maximum Bitwise XOR After Rearrangement](https://leetcode.com/problems/maximum-bitwise-xor-after-rearrangement/) | `LeetCode` | `Medium` | `maximumBitwiseXORAfterRearrangement.js` | Key algorithmic application from Day 2026-12-09. |
| [Longest Common Prefix Between Adjacent Strings After Removals](https://leetcode.com/problems/longest-common-prefix-between-adjacent-strings-after-removals/) | `LeetCode` | `Medium` | `longestCommonPrefixBetweenAdjacentStringsAfterRemovals.js` | Key algorithmic application from Day 2026-12-09. |
| [Minimum Cost to Make Arrays Identical](https://leetcode.com/problems/minimum-cost-to-make-arrays-identical/) | `LeetCode` | `Medium` | `minimumCostToMakeArraysIdentical.js` | Key algorithmic application from Day 2026-12-09. |
| [Count the Hidden Sequences](https://leetcode.com/problems/count-the-hidden-sequences/) | `LeetCode` | `Medium` | `countTheHiddenSequences.js` | Key algorithmic application from Day 2026-12-09. |
| [Count Subarrays Where Max Element Appears at Least K Times](https://leetcode.com/problems/count-subarrays-where-max-element-appears-at-least-k-times/) | `LeetCode` | `Medium` | `countSubarraysWhereMaxElementAppearsAtLeastKTimes.js` | Key algorithmic application from Day 2026-12-09. |
| [Maximum Alternating Subarray Sum With One Deletion](https://leetcode.com/problems/maximum-alternating-subarray-sum-with-one-deletion/) | `LeetCode` | `Medium` | `maximumAlternatingSubarraySumWithOneDeletion.js` | Key algorithmic application from Day 2026-12-09. |
| [Maximum Path Score in a Grid](https://leetcode.com/problems/maximum-path-score-in-a-grid/) | `LeetCode` | `Medium` | `maximumPathScoreInAGrid.js` | Key algorithmic application from Day 2026-12-09. |
| [Find the Most Competitive Subsequence](https://leetcode.com/problems/find-the-most-competitive-subsequence/) | `LeetCode` | `Medium` | `findTheMostCompetitiveSubsequence.js` | Key algorithmic application from Day 2026-12-09. |
| [Minimum Operations to Convert All Elements to Zero](https://leetcode.com/problems/minimum-operations-to-convert-all-elements-to-zero/) | `LeetCode` | `Medium` | `minimumOperationsToConvertAllElementsToZero.js` | Key algorithmic application from Day 2026-12-09. |
| [Camelcase Matching](https://leetcode.com/problems/camelcase-matching/) | `LeetCode` | `Medium` | `camelcaseMatching.js` | Key algorithmic application from Day 2026-12-09. |
| [Valid Binary Strings With Cost Limit](https://leetcode.com/problems/valid-binary-strings-with-cost-limit/) | `LeetCode` | `Medium` | `validBinaryStringsWithCostLimit.js` | Key algorithmic application from Day 2026-12-09. |
| [Generate Binary Strings Without Adjacent Zeros](https://leetcode.com/problems/generate-binary-strings-without-adjacent-zeros/) | `LeetCode` | `Medium` | `generateBinaryStringsWithoutAdjacentZeros.js` | Key algorithmic application from Day 2026-12-09. |
| [Short Encoding of Words](https://leetcode.com/problems/short-encoding-of-words/) | `LeetCode` | `Medium` | `shortEncodingOfWords.js` | Key algorithmic application from Day 2026-12-09. |
| [Minimum Sum After Divisible Sum Deletions](https://leetcode.com/problems/minimum-sum-after-divisible-sum-deletions/) | `LeetCode` | `Medium` | `minimumSumAfterDivisibleSumDeletions.js` | Key algorithmic application from Day 2026-12-09. |
| [Longest Balanced Substring After One Swap](https://leetcode.com/problems/longest-balanced-substring-after-one-swap/) | `LeetCode` | `Medium` | `longestBalancedSubstringAfterOneSwap.js` | Key algorithmic application from Day 2026-12-09. |
| [Frequency Tracker](https://leetcode.com/problems/frequency-tracker/) | `LeetCode` | `Medium` | `frequencyTracker.js` | Key algorithmic application from Day 2026-12-09. |
| [Twisted Mirror Path Count](https://leetcode.com/problems/twisted-mirror-path-count/) | `LeetCode` | `Medium` | `twistedMirrorPathCount.js` | Key algorithmic application from Day 2026-12-09. |
| [Maximum Substrings With Distinct Start](https://leetcode.com/problems/maximum-substrings-with-distinct-start/) | `LeetCode` | `Medium` | `maximumSubstringsWithDistinctStart.js` | Key algorithmic application from Day 2026-12-09. |
| [Find All Numbers Disappeared in an Array II](https://leetcode.com/problems/find-all-numbers-disappeared-in-an-array-ii/) | `LeetCode` | `Medium` | `findAllNumbersDisappearedInAnArrayII.js` | Key algorithmic application from Day 2026-12-09. |
| [Node With Highest Edge Score](https://leetcode.com/problems/node-with-highest-edge-score/) | `LeetCode` | `Medium` | `nodeWithHighestEdgeScore.js` | Key algorithmic application from Day 2026-12-09. |
| [Make My Array Equal](https://www.codechef.com/problems/MEBA) | `CodeChef` | `1263` | `makeMyArrayEqual.js` | Key algorithmic application from Day 2026-12-09. |
| [Decorating Christmas Tree](https://www.codechef.com/problems/CHRISDECOR) | `CodeChef` | `1102` | `decoratingChristmasTree.js` | Key algorithmic application from Day 2026-12-09. |
| [Skip one](https://www.codechef.com/problems/SKIPONE) | `CodeChef` | `1182` | `skipOne.js` | Key algorithmic application from Day 2026-12-09. |
| [Weapon Choice](https://www.codechef.com/problems/WEPCH) | `CodeChef` | `1225` | `weaponChoice.js` | Key algorithmic application from Day 2026-12-09. |
| [Suraj goes shopping](https://www.codechef.com/problems/ANUBTG) | `CodeChef` | `1150` | `surajGoesShopping.js` | Key algorithmic application from Day 2026-12-09. |
| [Closing the Tweets](https://www.codechef.com/problems/TWTCLOSE) | `CodeChef` | `1291` | `closingTheTweets.js` | Key algorithmic application from Day 2026-12-09. |
| [Binary Smile](https://www.codechef.com/problems/RVBS) | `CodeChef` | `1257` | `binarySmile.js` | Key algorithmic application from Day 2026-12-09. |
| [Grid Jump](https://www.codechef.com/problems/GRDJUMP) | `CodeChef` | `1148` | `gridJump.js` | Key algorithmic application from Day 2026-12-09. |
| [The Morning Commute](https://www.codechef.com/problems/COMMUTE) | `CodeChef` | `1268` | `theMorningCommute.js` | Key algorithmic application from Day 2026-12-09. |
| [Gladiator Fighting](https://www.codechef.com/problems/GLADFIGHT) | `CodeChef` | `1184` | `gladiatorFighting.js` | Key algorithmic application from Day 2026-12-09. |
| [Floor and Ceil in a Binary Search Tree](https://www.codechef.com/problems/FLOORANDCEIL) | `CodeChef` | `1150` | `floorAndCeilInABinarySearchTree.js` | Key algorithmic application from Day 2026-12-09. |
| [Least Common Anagram](https://www.codechef.com/problems/SUBTWO) | `CodeChef` | `1239` | `leastCommonAnagram.js` | Key algorithmic application from Day 2026-12-09. |
| [Similar Dishes](https://www.codechef.com/problems/SIMDISH) | `CodeChef` | `1142` | `similarDishes.js` | Key algorithmic application from Day 2026-12-09. |
| [Ciel and A-B Problem](https://www.codechef.com/problems/CIELAB) | `CodeChef` | `1136` | `cielAndABProblem.js` | Key algorithmic application from Day 2026-12-09. |
| [Erase and Maximize](https://www.codechef.com/problems/DICEERMAX) | `CodeChef` | `1226` | `eraseAndMaximize.js` | Key algorithmic application from Day 2026-12-09. |
| [GCD to 1 (Easy)](https://www.codechef.com/problems/GCD_1) | `CodeChef` | `1277` | `gCDTo1Easy.js` | Key algorithmic application from Day 2026-12-09. |
| [Distinct Codes](https://www.codechef.com/problems/DISTCODE) | `CodeChef` | `1234` | `distinctCodes.js` | Key algorithmic application from Day 2026-12-09. |
| [Permutation and Modulus](https://www.codechef.com/problems/PER_MOD) | `CodeChef` | `1141` | `permutationAndModulus.js` | Key algorithmic application from Day 2026-12-09. |
| [Pet Store](https://www.codechef.com/problems/PETSTORE) | `CodeChef` | `1126` | `petStore.js` | Key algorithmic application from Day 2026-12-09. |
| [Card Swipe](https://www.codechef.com/problems/CARDSWIPE) | `CodeChef` | `1172` | `cardSwipe.js` | Key algorithmic application from Day 2026-12-09. |
| [Single Source Shortest Path](https://www.codechef.com/problems/DAA126) | `CodeChef` | `1250` | `singleSourceShortestPath.js` | Key algorithmic application from Day 2026-12-09. |
| [Cultural Programme](https://www.codechef.com/problems/CULPRO) | `CodeChef` | `1150` | `culturalProgramme.js` | Key algorithmic application from Day 2026-12-09. |
| [Devu and his mouse Jerry](https://www.codechef.com/problems/DEVJERRY) | `CodeChef` | `1250` | `devuAndHisMouseJerry.js` | Key algorithmic application from Day 2026-12-09. |
| [Farmer Feb](https://www.codechef.com/problems/POTATOES) | `CodeChef` | `1148` | `farmerFeb.js` | Key algorithmic application from Day 2026-12-09. |
| [Even Numbers Hate](https://www.codechef.com/problems/EVENHATE) | `CodeChef` | `1165` | `evenNumbersHate.js` | Key algorithmic application from Day 2026-12-09. |
| [Priya and AND](https://www.codechef.com/problems/CENS20D) | `CodeChef` | `1143` | `priyaAndAND.js` | Key algorithmic application from Day 2026-12-09. |
| [Dazzling AXNODR Challenge ](https://www.codechef.com/problems/AXNODR) | `CodeChef` | `1246` | `dazzlingAXNODRChallenge.js` | Key algorithmic application from Day 2026-12-09. |
| [Maximum Subrectangle](https://codeforces.com/problemset/problem/1060/C) | `Codeforces` | `1600` | `maximumSubrectangle.js` | Key algorithmic application from Day 2026-12-10. |
| [Alternating Current](https://codeforces.com/problemset/problem/343/B) | `Codeforces` | `1600` | `alternatingCurrent.js` | Key algorithmic application from Day 2026-12-10. |
| [League of Leesins](https://codeforces.com/problemset/problem/1255/C) | `Codeforces` | `1600` | `leagueOfLeesins.js` | Key algorithmic application from Day 2026-12-10. |
| [Building a Fence](https://codeforces.com/problemset/problem/1469/C) | `Codeforces` | `1600` | `buildingAFence.js` | Key algorithmic application from Day 2026-12-10. |
| [Solve The Maze](https://codeforces.com/problemset/problem/1365/D) | `Codeforces` | `1700` | `solveTheMaze.js` | Key algorithmic application from Day 2026-12-10. |
| [Sleeping Schedule](https://codeforces.com/problemset/problem/1324/E) | `Codeforces` | `1700` | `sleepingSchedule.js` | Key algorithmic application from Day 2026-12-10. |
| [George and Job](https://codeforces.com/problemset/problem/467/C) | `Codeforces` | `1700` | `georgeAndJob.js` | Key algorithmic application from Day 2026-12-10. |
| [Little Girl and Maximum XOR](https://codeforces.com/problemset/problem/276/D) | `Codeforces` | `1700` | `littleGirlAndMaximumXOR.js` | Key algorithmic application from Day 2026-12-10. |
| [Color the Fence](https://codeforces.com/problemset/problem/349/B) | `Codeforces` | `1700` | `colorTheFence.js` | Key algorithmic application from Day 2026-12-10. |
| [Array Destruction](https://codeforces.com/problemset/problem/1474/C) | `Codeforces` | `1700` | `arrayDestruction.js` | Key algorithmic application from Day 2026-12-10. |
| [Prefix Flip (Hard Version)](https://codeforces.com/problemset/problem/1381/A2) | `Codeforces` | `1700` | `prefixFlipHardVersion.js` | Key algorithmic application from Day 2026-12-10. |
| [Maximum Number of Non-Overlapping Substrings](https://leetcode.com/problems/maximum-number-of-non-overlapping-substrings/) | `LeetCode` | `Hard` | `maximumNumberOfNonOverlappingSubstrings.js` | Key algorithmic application from Day 2026-12-10. |
| [Design Skiplist](https://leetcode.com/problems/design-skiplist/) | `LeetCode` | `Hard` | `designSkiplist.js` | Key algorithmic application from Day 2026-12-10. |
| [Count Unique Characters of All Substrings of a Given String](https://leetcode.com/problems/count-unique-characters-of-all-substrings-of-a-given-string/) | `LeetCode` | `Hard` | `countUniqueCharactersOfAllSubstringsOfAGivenString.js` | Key algorithmic application from Day 2026-12-10. |
| [Cherry Pickup II](https://leetcode.com/problems/cherry-pickup-ii/) | `LeetCode` | `Hard` | `cherryPickupII.js` | Key algorithmic application from Day 2026-12-10. |
| [Find a Value of a Mysterious Function Closest to Target](https://leetcode.com/problems/find-a-value-of-a-mysterious-function-closest-to-target/) | `LeetCode` | `Hard` | `findAValueOfAMysteriousFunctionClosestToTarget.js` | Key algorithmic application from Day 2026-12-10. |
| [Number of Distinct Roll Sequences](https://leetcode.com/problems/number-of-distinct-roll-sequences/) | `LeetCode` | `Hard` | `numberOfDistinctRollSequences.js` | Key algorithmic application from Day 2026-12-10. |
| [Minimum Score After Removals on a Tree](https://leetcode.com/problems/minimum-score-after-removals-on-a-tree/) | `LeetCode` | `Hard` | `minimumScoreAfterRemovalsOnATree.js` | Key algorithmic application from Day 2026-12-10. |
| [Longest Cycle in a Graph](https://leetcode.com/problems/longest-cycle-in-a-graph/) | `LeetCode` | `Hard` | `longestCycleInAGraph.js` | Key algorithmic application from Day 2026-12-10. |
| [The Score of Students Solving Math Expression](https://leetcode.com/problems/the-score-of-students-solving-math-expression/) | `LeetCode` | `Hard` | `theScoreOfStudentsSolvingMathExpression.js` | Key algorithmic application from Day 2026-12-10. |
| [Minimum XOR Sum of Two Arrays](https://leetcode.com/problems/minimum-xor-sum-of-two-arrays/) | `LeetCode` | `Hard` | `minimumXORSumOfTwoArrays.js` | Key algorithmic application from Day 2026-12-10. |
| [Car Fleet II](https://leetcode.com/problems/car-fleet-ii/) | `LeetCode` | `Hard` | `carFleetII.js` | Key algorithmic application from Day 2026-12-10. |
| [Remove Boxes](https://leetcode.com/problems/remove-boxes/) | `LeetCode` | `Hard` | `removeBoxes.js` | Key algorithmic application from Day 2026-12-10. |
| [Concatenated Words](https://leetcode.com/problems/concatenated-words/) | `LeetCode` | `Hard` | `concatenatedWords.js` | Key algorithmic application from Day 2026-12-10. |
| [Count Integers in Intervals](https://leetcode.com/problems/count-integers-in-intervals/) | `LeetCode` | `Hard` | `countIntegersInIntervals.js` | Key algorithmic application from Day 2026-12-10. |
| [Minimum Replacements to Sort the Array](https://leetcode.com/problems/minimum-replacements-to-sort-the-array/) | `LeetCode` | `Hard` | `minimumReplacementsToSortTheArray.js` | Key algorithmic application from Day 2026-12-10. |
| [Number of Ways to Paint N × 3 Grid](https://leetcode.com/problems/number-of-ways-to-paint-n-3-grid/) | `LeetCode` | `Hard` | `numberOfWaysToPaintN3Grid.js` | Key algorithmic application from Day 2026-12-10. |
| [Substring With Largest Variance](https://leetcode.com/problems/substring-with-largest-variance/) | `LeetCode` | `Hard` | `substringWithLargestVariance.js` | Key algorithmic application from Day 2026-12-10. |
| [Shortest Path to Get All Keys](https://leetcode.com/problems/shortest-path-to-get-all-keys/) | `LeetCode` | `Hard` | `shortestPathToGetAllKeys.js` | Key algorithmic application from Day 2026-12-10. |
| [Merge k Sorted Lists](https://leetcode.com/problems/merge-k-sorted-lists/) | `LeetCode` | `Hard` | `mergeKSortedLists.js` | Key algorithmic application from Day 2026-12-10. |
| [Escape a Large Maze](https://leetcode.com/problems/escape-a-large-maze/) | `LeetCode` | `Hard` | `escapeALargeMaze.js` | Key algorithmic application from Day 2026-12-10. |
| [Restore The Array](https://leetcode.com/problems/restore-the-array/) | `LeetCode` | `Hard` | `restoreTheArraylc1416.js` | Key algorithmic application from Day 2026-12-10. |
| [Kth Smallest Number in Multiplication Table](https://leetcode.com/problems/kth-smallest-number-in-multiplication-table/) | `LeetCode` | `Hard` | `kthSmallestNumberInMultiplicationTable.js` | Key algorithmic application from Day 2026-12-10. |
| [Minimum Number of K Consecutive Bit Flips](https://leetcode.com/problems/minimum-number-of-k-consecutive-bit-flips/) | `LeetCode` | `Hard` | `minimumNumberOfKConsecutiveBitFlips.js` | Key algorithmic application from Day 2026-12-10. |
| [Shortest Impossible Sequence of Rolls](https://leetcode.com/problems/shortest-impossible-sequence-of-rolls/) | `LeetCode` | `Hard` | `shortestImpossibleSequenceOfRolls.js` | Key algorithmic application from Day 2026-12-10. |
| [Find the Longest Valid Obstacle Course at Each Position](https://leetcode.com/problems/find-the-longest-valid-obstacle-course-at-each-position/) | `LeetCode` | `Hard` | `findTheLongestValidObstacleCourseAtEachPosition.js` | Key algorithmic application from Day 2026-12-10. |
| [Count Subarrays With Score Less Than K](https://leetcode.com/problems/count-subarrays-with-score-less-than-k/) | `LeetCode` | `Hard` | `countSubarraysWithScoreLessThanK.js` | Key algorithmic application from Day 2026-12-10. |
| [Count Good Triplets in an Array](https://leetcode.com/problems/count-good-triplets-in-an-array/) | `LeetCode` | `Hard` | `countGoodTripletsInAnArray.js` | Key algorithmic application from Day 2026-12-10. |
| [Sum of Subsequence Widths](https://leetcode.com/problems/sum-of-subsequence-widths/) | `LeetCode` | `Hard` | `sumOfSubsequenceWidths.js` | Key algorithmic application from Day 2026-12-10. |
| [Stamping the Grid](https://leetcode.com/problems/stamping-the-grid/) | `LeetCode` | `Hard` | `stampingTheGrid.js` | Key algorithmic application from Day 2026-12-10. |
| [Minimum Cost to Reach Destination in Time](https://leetcode.com/problems/minimum-cost-to-reach-destination-in-time/) | `LeetCode` | `Hard` | `minimumCostToReachDestinationInTime.js` | Key algorithmic application from Day 2026-12-10. |
| [Russian Doll Envelopes](https://leetcode.com/problems/russian-doll-envelopes/) | `LeetCode` | `Hard` | `russianDollEnvelopes.js` | Key algorithmic application from Day 2026-12-10. |
| [Tiling a Rectangle with the Fewest Squares](https://leetcode.com/problems/tiling-a-rectangle-with-the-fewest-squares/) | `LeetCode` | `Hard` | `tilingARectangleWithTheFewestSquares.js` | Key algorithmic application from Day 2026-12-10. |
| [Chess Pushing Game](https://www.codechef.com/problems/CHESSGM) | `CodeChef` | `1892` | `chessPushingGame.js` | Key algorithmic application from Day 2026-12-10. |
| [Self-Measured Segments](https://www.codechef.com/problems/SELFMEAS) | `CodeChef` | `1911` | `selfMeasuredSegments.js` | Key algorithmic application from Day 2026-12-10. |
| [Segmentation Fault](https://www.codechef.com/problems/SEGFAULT) | `CodeChef` | `1815` | `segmentationFault.js` | Key algorithmic application from Day 2026-12-10. |
| [Range of Data](https://www.codechef.com/problems/DRANGE) | `CodeChef` | `1880` | `rangeOfData.js` | Key algorithmic application from Day 2026-12-10. |
| [Chef team](https://www.codechef.com/problems/CHEFTEAM) | `CodeChef` | `1884` | `chefTeam.js` | Key algorithmic application from Day 2026-12-10. |
| [One To Three](https://www.codechef.com/problems/ONETOTHREE) | `CodeChef` | `1908` | `oneToThree.js` | Key algorithmic application from Day 2026-12-10. |
| [Chef & Cook Game](https://www.codechef.com/problems/CCGAME) | `CodeChef` | `1888` | `chefCookGame.js` | Key algorithmic application from Day 2026-12-10. |
| [Cleaning Tables](https://www.codechef.com/problems/CLETAB) | `CodeChef` | `1877` | `cleaningTables.js` | Key algorithmic application from Day 2026-12-10. |
| [Permutation Shuffle](https://www.codechef.com/problems/PERMSUFF) | `CodeChef` | `1917` | `permutationShuffle.js` | Key algorithmic application from Day 2026-12-10. |
| [The Postal Service](https://www.codechef.com/problems/POSTAL) | `CodeChef` | `1917` | `thePostalService.js` | Key algorithmic application from Day 2026-12-10. |
| [Complete MST](https://www.codechef.com/problems/MSTCOMP) | `CodeChef` | `1900` | `completeMST.js` | Key algorithmic application from Day 2026-12-10. |
| [Binary Sorting](https://www.codechef.com/problems/BINBSR) | `CodeChef` | `1906` | `binarySorting.js` | Key algorithmic application from Day 2026-12-10. |
| [Doom Bakes Cakes](https://www.codechef.com/problems/CAKEDOOM) | `CodeChef` | `1821` | `doomBakesCakes.js` | Key algorithmic application from Day 2026-12-10. |
| [K-Unique Sequence](https://www.codechef.com/problems/KUNIQUE) | `CodeChef` | `1901` | `kUniqueSequence.js` | Key algorithmic application from Day 2026-12-10. |
| [No Two Alike](https://www.codechef.com/problems/CPYD) | `CodeChef` | `1801` | `noTwoAlike.js` | Key algorithmic application from Day 2026-12-10. |
| [Signal Towers](https://www.codechef.com/problems/SIGTOW) | `CodeChef` | `1793` | `signalTowers.js` | Key algorithmic application from Day 2026-12-10. |
| [One Dimensional Game of Life](https://www.codechef.com/problems/LIFE) | `CodeChef` | `1902` | `oneDimensionalGameOfLife.js` | Key algorithmic application from Day 2026-12-10. |
| [For I am Doom](https://www.codechef.com/problems/DOOMSHIFT) | `CodeChef` | `1857` | `forIAmDoom.js` | Key algorithmic application from Day 2026-12-10. |
| [Distinct Representations](https://www.codechef.com/problems/DIREP) | `CodeChef` | `1922` | `distinctRepresentations.js` | Key algorithmic application from Day 2026-12-10. |
| [Last Digit Sum](https://www.codechef.com/problems/LASTDIG) | `CodeChef` | `1910` | `lastDigitSum.js` | Key algorithmic application from Day 2026-12-10. |
| [Make It One](https://www.codechef.com/problems/MAKE_IT_ONE) | `CodeChef` | `1886` | `makeItOne.js` | Key algorithmic application from Day 2026-12-10. |
| [LIS and LDS](https://www.codechef.com/problems/LISLDS7) | `CodeChef` | `1822` | `lISAndLDS.js` | Key algorithmic application from Day 2026-12-10. |
| [Forced Output](https://www.codechef.com/problems/YNOUTPUT) | `CodeChef` | `1901` | `forcedOutput.js` | Key algorithmic application from Day 2026-12-10. |
| [Field Trip](https://www.codechef.com/problems/FTRIP) | `CodeChef` | `1878` | `fieldTrip.js` | Key algorithmic application from Day 2026-12-10. |
| [Pythagorean Pair](https://www.codechef.com/problems/PYTHAGORAS) | `CodeChef` | `1862` | `pythagoreanPair.js` | Key algorithmic application from Day 2026-12-10. |
| [Sequence (Easy)](https://www.codechef.com/problems/SEQ1) | `CodeChef` | `1854` | `sequenceEasy.js` | Key algorithmic application from Day 2026-12-10. |
| [Eugene and an array](https://codeforces.com/problemset/problem/1333/C) | `Codeforces` | `1700` | `eugeneAndAnArray.js` | Key algorithmic application from Day 2026-12-11. |
| [Palindrome Transformation](https://codeforces.com/problemset/problem/486/C) | `Codeforces` | `1700` | `palindromeTransformation.js` | Key algorithmic application from Day 2026-12-11. |
| [Minimizing the Sum](https://codeforces.com/problemset/problem/1969/C) | `Codeforces` | `1700` | `minimizingTheSum.js` | Key algorithmic application from Day 2026-12-11. |
| [Monsters And Spells](https://codeforces.com/problemset/problem/1626/C) | `Codeforces` | `1700` | `monstersAndSpells.js` | Key algorithmic application from Day 2026-12-11. |
| [Close Tuples (hard version)](https://codeforces.com/problemset/problem/1462/E2) | `Codeforces` | `1700` | `closeTuplesHardVersion.js` | Key algorithmic application from Day 2026-12-11. |
| [Maximize Palindrome Length From Subsequences](https://leetcode.com/problems/maximize-palindrome-length-from-subsequences/) | `LeetCode` | `Hard` | `maximizePalindromeLengthFromSubsequences.js` | Key algorithmic application from Day 2026-12-11. |
| [Naming a Company](https://leetcode.com/problems/naming-a-company/) | `LeetCode` | `Hard` | `namingACompany.js` | Key algorithmic application from Day 2026-12-11. |
| [Closest Subsequence Sum](https://leetcode.com/problems/closest-subsequence-sum/) | `LeetCode` | `Hard` | `closestSubsequenceSum.js` | Key algorithmic application from Day 2026-12-11. |
| [Last Day Where You Can Still Cross](https://leetcode.com/problems/last-day-where-you-can-still-cross/) | `LeetCode` | `Hard` | `lastDayWhereYouCanStillCross.js` | Key algorithmic application from Day 2026-12-11. |
| [Guess the Word](https://leetcode.com/problems/guess-the-word/) | `LeetCode` | `Hard` | `guessTheWord.js` | Key algorithmic application from Day 2026-12-11. |
| [Find the K-Sum of an Array](https://leetcode.com/problems/find-the-k-sum-of-an-array/) | `LeetCode` | `Hard` | `findTheKSumOfAnArray.js` | Key algorithmic application from Day 2026-12-11. |
| [Abbreviating the Product of a Range](https://leetcode.com/problems/abbreviating-the-product-of-a-range/) | `LeetCode` | `Hard` | `abbreviatingTheProductOfARange.js` | Key algorithmic application from Day 2026-12-11. |
| [Word Search II](https://leetcode.com/problems/word-search-ii/) | `LeetCode` | `Hard` | `wordSearchII.js` | Key algorithmic application from Day 2026-12-11. |
| [Painting a Grid With Three Different Colors](https://leetcode.com/problems/painting-a-grid-with-three-different-colors/) | `LeetCode` | `Hard` | `paintingAGridWithThreeDifferentColors.js` | Key algorithmic application from Day 2026-12-11. |
| [Word Break II](https://leetcode.com/problems/word-break-ii/) | `LeetCode` | `Hard` | `wordBreakII.js` | Key algorithmic application from Day 2026-12-11. |
| [Rectangle Area II](https://leetcode.com/problems/rectangle-area-ii/) | `LeetCode` | `Hard` | `rectangleAreaII.js` | Key algorithmic application from Day 2026-12-11. |
| [Reaching Points](https://leetcode.com/problems/reaching-points/) | `LeetCode` | `Hard` | `reachingPoints.js` | Key algorithmic application from Day 2026-12-11. |
| [Largest Multiple of Three](https://leetcode.com/problems/largest-multiple-of-three/) | `LeetCode` | `Hard` | `largestMultipleOfThree.js` | Key algorithmic application from Day 2026-12-11. |
| [Minimum Adjacent Swaps for K Consecutive Ones](https://leetcode.com/problems/minimum-adjacent-swaps-for-k-consecutive-ones/) | `LeetCode` | `Hard` | `minimumAdjacentSwapsForKConsecutiveOnes.js` | Key algorithmic application from Day 2026-12-11. |
| [Minimize Malware Spread II](https://leetcode.com/problems/minimize-malware-spread-ii/) | `LeetCode` | `Hard` | `minimizeMalwareSpreadII.js` | Key algorithmic application from Day 2026-12-11. |
| [24 Game](https://leetcode.com/problems/24-game/) | `LeetCode` | `Hard` | `p24Gamelc679.js` | Key algorithmic application from Day 2026-12-11. |
| [Profitable Schemes](https://leetcode.com/problems/profitable-schemes/) | `LeetCode` | `Hard` | `profitableSchemes.js` | Key algorithmic application from Day 2026-12-11. |
| [Minimum Cost to Hire K Workers](https://leetcode.com/problems/minimum-cost-to-hire-k-workers/) | `LeetCode` | `Hard` | `minimumCostToHireKWorkers.js` | Key algorithmic application from Day 2026-12-11. |
| [Triples with Bitwise AND Equal To Zero](https://leetcode.com/problems/triples-with-bitwise-and-equal-to-zero/) | `LeetCode` | `Hard` | `triplesWithBitwiseANDEqualToZero.js` | Key algorithmic application from Day 2026-12-11. |
| [Tallest Billboard](https://leetcode.com/problems/tallest-billboard/) | `LeetCode` | `Hard` | `tallestBillboard.js` | Key algorithmic application from Day 2026-12-11. |
| [Subarrays with K Different Integers](https://leetcode.com/problems/subarrays-with-k-different-integers/) | `LeetCode` | `Hard` | `subarraysWithKDifferentIntegers.js` | Key algorithmic application from Day 2026-12-11. |
| [Palindrome Partitioning IV](https://leetcode.com/problems/palindrome-partitioning-iv/) | `LeetCode` | `Hard` | `palindromePartitioningIV.js` | Key algorithmic application from Day 2026-12-11. |
| [Find Substring With Given Hash Value](https://leetcode.com/problems/find-substring-with-given-hash-value/) | `LeetCode` | `Hard` | `findSubstringWithGivenHashValue.js` | Key algorithmic application from Day 2026-12-11. |
| [Distinct Echo Substrings](https://leetcode.com/problems/distinct-echo-substrings/) | `LeetCode` | `Hard` | `distinctEchoSubstrings.js` | Key algorithmic application from Day 2026-12-11. |
| [Maximum Segment Sum After Removals](https://leetcode.com/problems/maximum-segment-sum-after-removals/) | `LeetCode` | `Hard` | `maximumSegmentSumAfterRemovals.js` | Key algorithmic application from Day 2026-12-11. |
| [Minimum Number of Flips to Convert Binary Matrix to Zero Matrix](https://leetcode.com/problems/minimum-number-of-flips-to-convert-binary-matrix-to-zero-matrix/) | `LeetCode` | `Hard` | `minimumNumberOfFlipsToConvertBinaryMatrixToZeroMatrix.js` | Key algorithmic application from Day 2026-12-11. |
| [Dinner Plate Stacks](https://leetcode.com/problems/dinner-plate-stacks/) | `LeetCode` | `Hard` | `dinnerPlateStacks.js` | Key algorithmic application from Day 2026-12-11. |
| [Stamping The Sequence](https://leetcode.com/problems/stamping-the-sequence/) | `LeetCode` | `Hard` | `stampingTheSequence.js` | Key algorithmic application from Day 2026-12-11. |
| [Super Palindromes](https://leetcode.com/problems/super-palindromes/) | `LeetCode` | `Hard` | `superPalindromes.js` | Key algorithmic application from Day 2026-12-11. |
| [Preimage Size of Factorial Zeroes Function](https://leetcode.com/problems/preimage-size-of-factorial-zeroes-function/) | `LeetCode` | `Hard` | `preimageSizeOfFactorialZeroesFunction.js` | Key algorithmic application from Day 2026-12-11. |
| [Design Movie Rental System](https://leetcode.com/problems/design-movie-rental-system/) | `LeetCode` | `Hard` | `designMovieRentalSystem.js` | Key algorithmic application from Day 2026-12-11. |
| [Minimum Obstacle Removal to Reach Corner](https://leetcode.com/problems/minimum-obstacle-removal-to-reach-corner/) | `LeetCode` | `Hard` | `minimumObstacleRemovalToReachCorner.js` | Key algorithmic application from Day 2026-12-11. |
| [Paths in Matrix Whose Sum Is Divisible by K](https://leetcode.com/problems/paths-in-matrix-whose-sum-is-divisible-by-k/) | `LeetCode` | `Hard` | `pathsInMatrixWhoseSumIsDivisibleByK.js` | Key algorithmic application from Day 2026-12-11. |
| [Mixing Valves](https://www.codechef.com/problems/MIXVALVE) | `CodeChef` | `1899` | `mixingValves.js` | Key algorithmic application from Day 2026-12-11. |
| [Perfect Ranges](https://www.codechef.com/problems/PERRANGES) | `CodeChef` | `1888` | `perfectRanges.js` | Key algorithmic application from Day 2026-12-11. |
| [Find A, B, C](https://www.codechef.com/problems/FINDABC) | `CodeChef` | `1843` | `findABC.js` | Key algorithmic application from Day 2026-12-11. |
| [Equality Etiquette](https://www.codechef.com/problems/EQUAL2) | `CodeChef` | `1898` | `equalityEtiquette.js` | Key algorithmic application from Day 2026-12-11. |
| [Chef and Triangles](https://www.codechef.com/problems/MAKETRI) | `CodeChef` | `1854` | `chefAndTriangles.js` | Key algorithmic application from Day 2026-12-11. |
| [Mystic Slimes](https://www.codechef.com/problems/MYSSLIME) | `CodeChef` | `1879` | `mysticSlimes.js` | Key algorithmic application from Day 2026-12-11. |
| [Chef and A Large Permutation](https://www.codechef.com/problems/CLPERM) | `CodeChef` | `1873` | `chefAndALargePermutation.js` | Key algorithmic application from Day 2026-12-11. |
| [Equate XY](https://www.codechef.com/problems/EQXY) | `CodeChef` | `1853` | `equateXY.js` | Key algorithmic application from Day 2026-12-11. |
| [Knight Fork](https://www.codechef.com/problems/KFORK) | `CodeChef` | `1914` | `knightFork.js` | Key algorithmic application from Day 2026-12-11. |
| [Waiting (Hard)](https://www.codechef.com/problems/WAIT2) | `CodeChef` | `1876` | `waitingHard.js` | Key algorithmic application from Day 2026-12-11. |
| [Three is Crowd](https://www.codechef.com/problems/CROWD) | `CodeChef` | `1875` | `threeIsCrowd.js` | Key algorithmic application from Day 2026-12-11. |
| [Chef and Strange Matrix](https://www.codechef.com/problems/CHEFBM) | `CodeChef` | `1900` | `chefAndStrangeMatrix.js` | Key algorithmic application from Day 2026-12-11. |
| [Plant Location](https://www.codechef.com/problems/K1) | `CodeChef` | `1802` | `plantLocation.js` | Key algorithmic application from Day 2026-12-11. |
| [Equal Hamming Distance](https://www.codechef.com/problems/EQUALHAMMING) | `CodeChef` | `1873` | `equalHammingDistance.js` | Key algorithmic application from Day 2026-12-11. |
| [Mex Tree (Min)](https://www.codechef.com/problems/MEXTREEMN) | `CodeChef` | `1862` | `mexTreeMin.js` | Key algorithmic application from Day 2026-12-11. |
| [A power B mod C ](https://www.codechef.com/problems/APOWBMODC) | `CodeChef` | `1853` | `aPowerBModC.js` | Key algorithmic application from Day 2026-12-11. |
| [A String Game](https://www.codechef.com/problems/ASTRGAME) | `CodeChef` | `1839` | `aStringGame.js` | Key algorithmic application from Day 2026-12-11. |
| [Lucky Count](https://www.codechef.com/problems/LUCKY1) | `CodeChef` | `1892` | `luckyCount.js` | Key algorithmic application from Day 2026-12-11. |
| [Xor Scheduler](https://www.codechef.com/problems/XORSCHED) | `CodeChef` | `1856` | `xorScheduler.js` | Key algorithmic application from Day 2026-12-11. |
| [Little Elephant and Alcohol](https://www.codechef.com/problems/LEALCO) | `CodeChef` | `1811` | `littleElephantAndAlcohol.js` | Key algorithmic application from Day 2026-12-11. |
| [Station Allocation](https://www.codechef.com/problems/STATALLOC) | `CodeChef` | `1807` | `stationAllocation.js` | Key algorithmic application from Day 2026-12-11. |
| [A Home for Chef](https://www.codechef.com/problems/CHEFHOME) | `CodeChef` | `1815` | `aHomeForChef.js` | Key algorithmic application from Day 2026-12-11. |
| [Vowel Anxiety](https://www.codechef.com/problems/VOWANX) | `CodeChef` | `1823` | `vowelAnxiety.js` | Key algorithmic application from Day 2026-12-11. |
| [Minimum Set](https://www.codechef.com/problems/MINSET) | `CodeChef` | `1837` | `minimumSet.js` | Key algorithmic application from Day 2026-12-11. |
| [0, 1, 2, Tree!](https://codeforces.com/problemset/problem/1950/F) | `Codeforces` | `1700` | `p012Tree.js` | Key algorithmic application from Day 2026-12-12. |
| [Hills And Valleys](https://codeforces.com/problemset/problem/1467/B) | `Codeforces` | `1700` | `hillsAndValleys.js` | Key algorithmic application from Day 2026-12-12. |
| [Long Inversions](https://codeforces.com/problemset/problem/1955/E) | `Codeforces` | `1700` | `longInversions.js` | Key algorithmic application from Day 2026-12-12. |
| [Novice's Mistake](https://codeforces.com/problemset/problem/1992/E) | `Codeforces` | `1700` | `noviceSMistake.js` | Key algorithmic application from Day 2026-12-12. |
| [Training Session](https://codeforces.com/problemset/problem/1598/D) | `Codeforces` | `1700` | `trainingSession.js` | Key algorithmic application from Day 2026-12-12. |
| [Ira and Flamenco](https://codeforces.com/problemset/problem/1833/F) | `Codeforces` | `1700` | `iraAndFlamenco.js` | Key algorithmic application from Day 2026-12-12. |
| [Manhattan Subarrays](https://codeforces.com/problemset/problem/1550/C) | `Codeforces` | `1700` | `manhattanSubarrays.js` | Key algorithmic application from Day 2026-12-12. |
| [Bear and Prime Numbers](https://codeforces.com/problemset/problem/385/C) | `Codeforces` | `1700` | `bearAndPrimeNumbers.js` | Key algorithmic application from Day 2026-12-12. |
| [Monoblock](https://codeforces.com/problemset/problem/1715/C) | `Codeforces` | `1700` | `monoblock.js` | Key algorithmic application from Day 2026-12-12. |
| [Nezzar and Symmetric Array](https://codeforces.com/problemset/problem/1478/C) | `Codeforces` | `1700` | `nezzarAndSymmetricArray.js` | Key algorithmic application from Day 2026-12-12. |
| [Smallest Good Base](https://leetcode.com/problems/smallest-good-base/) | `LeetCode` | `Hard` | `smallestGoodBase.js` | Key algorithmic application from Day 2026-12-12. |
| [Minimum Skips to Arrive at Meeting On Time](https://leetcode.com/problems/minimum-skips-to-arrive-at-meeting-on-time/) | `LeetCode` | `Hard` | `minimumSkipsToArriveAtMeetingOnTime.js` | Key algorithmic application from Day 2026-12-12. |
| [Number of Digit One](https://leetcode.com/problems/number-of-digit-one/) | `LeetCode` | `Hard` | `numberOfDigitOne.js` | Key algorithmic application from Day 2026-12-12. |
| [Permutation Sequence](https://leetcode.com/problems/permutation-sequence/) | `LeetCode` | `Hard` | `permutationSequence.js` | Key algorithmic application from Day 2026-12-12. |
| [Smallest K-Length Subsequence With Occurrences of a Letter](https://leetcode.com/problems/smallest-k-length-subsequence-with-occurrences-of-a-letter/) | `LeetCode` | `Hard` | `smallestKLengthSubsequenceWithOccurrencesOfALetter.js` | Key algorithmic application from Day 2026-12-12. |
| [Minimum Difficulty of a Job Schedule](https://leetcode.com/problems/minimum-difficulty-of-a-job-schedule/) | `LeetCode` | `Hard` | `minimumDifficultyOfAJobSchedule.js` | Key algorithmic application from Day 2026-12-12. |
| [Count The Repetitions](https://leetcode.com/problems/count-the-repetitions/) | `LeetCode` | `Hard` | `countTheRepetitions.js` | Key algorithmic application from Day 2026-12-12. |
| [LFU Cache](https://leetcode.com/problems/lfu-cache/) | `LeetCode` | `Hard` | `lFUCache.js` | Key algorithmic application from Day 2026-12-12. |
| [Swim in Rising Water](https://leetcode.com/problems/swim-in-rising-water/) | `LeetCode` | `Hard` | `swimInRisingWater.js` | Key algorithmic application from Day 2026-12-12. |
| [Find Median from Data Stream](https://leetcode.com/problems/find-median-from-data-stream/) | `LeetCode` | `Hard` | `findMedianFromDataStream.js` | Key algorithmic application from Day 2026-12-12. |
| [Number of Pairs Satisfying Inequality](https://leetcode.com/problems/number-of-pairs-satisfying-inequality/) | `LeetCode` | `Hard` | `numberOfPairsSatisfyingInequality.js` | Key algorithmic application from Day 2026-12-12. |
| [Falling Squares](https://leetcode.com/problems/falling-squares/) | `LeetCode` | `Hard` | `fallingSquares.js` | Key algorithmic application from Day 2026-12-12. |
| [Length of the Longest Valid Substring](https://leetcode.com/problems/length-of-the-longest-valid-substring/) | `LeetCode` | `Hard` | `lengthOfTheLongestValidSubstring.js` | Key algorithmic application from Day 2026-12-12. |
| [Consecutive Numbers Sum](https://leetcode.com/problems/consecutive-numbers-sum/) | `LeetCode` | `Hard` | `consecutiveNumbersSum.js` | Key algorithmic application from Day 2026-12-12. |
| [Contains Duplicate III](https://leetcode.com/problems/contains-duplicate-iii/) | `LeetCode` | `Hard` | `containsDuplicateIII.js` | Key algorithmic application from Day 2026-12-12. |
| [Brace Expansion II](https://leetcode.com/problems/brace-expansion-ii/) | `LeetCode` | `Hard` | `braceExpansionII.js` | Key algorithmic application from Day 2026-12-12. |
| [Maximum Candies You Can Get from Boxes](https://leetcode.com/problems/maximum-candies-you-can-get-from-boxes/) | `LeetCode` | `Hard` | `maximumCandiesYouCanGetFromBoxes.js` | Key algorithmic application from Day 2026-12-12. |
| [Binary Tree Cameras](https://leetcode.com/problems/binary-tree-cameras/) | `LeetCode` | `Hard` | `binaryTreeCameras.js` | Key algorithmic application from Day 2026-12-12. |
| [Minimum White Tiles After Covering With Carpets](https://leetcode.com/problems/minimum-white-tiles-after-covering-with-carpets/) | `LeetCode` | `Hard` | `minimumWhiteTilesAfterCoveringWithCarpets.js` | Key algorithmic application from Day 2026-12-12. |
| [Odd Even Jump](https://leetcode.com/problems/odd-even-jump/) | `LeetCode` | `Hard` | `oddEvenJump.js` | Key algorithmic application from Day 2026-12-12. |
| [Number of Ways to Stay in the Same Place After Some Steps](https://leetcode.com/problems/number-of-ways-to-stay-in-the-same-place-after-some-steps/) | `LeetCode` | `Hard` | `numberOfWaysToStayInTheSamePlaceAfterSomeSteps.js` | Key algorithmic application from Day 2026-12-12. |
| [Random Pick with Blacklist](https://leetcode.com/problems/random-pick-with-blacklist/) | `LeetCode` | `Hard` | `randomPickWithBlacklist.js` | Key algorithmic application from Day 2026-12-12. |
| [Maximum Students Taking Exam](https://leetcode.com/problems/maximum-students-taking-exam/) | `LeetCode` | `Hard` | `maximumStudentsTakingExam.js` | Key algorithmic application from Day 2026-12-12. |
| [Dice Roll Simulation](https://leetcode.com/problems/dice-roll-simulation/) | `LeetCode` | `Hard` | `diceRollSimulation.js` | Key algorithmic application from Day 2026-12-12. |
| [Recover a Tree From Preorder Traversal](https://leetcode.com/problems/recover-a-tree-from-preorder-traversal/) | `LeetCode` | `Hard` | `recoverATreeFromPreorderTraversal.js` | Key algorithmic application from Day 2026-12-12. |
| [Substring with Concatenation of All Words](https://leetcode.com/problems/substring-with-concatenation-of-all-words/) | `LeetCode` | `Hard` | `substringWithConcatenationOfAllWords.js` | Key algorithmic application from Day 2026-12-12. |
| [Reducing Dishes](https://leetcode.com/problems/reducing-dishes/) | `LeetCode` | `Hard` | `reducingDishes.js` | Key algorithmic application from Day 2026-12-12. |
| [Longest Valid Parentheses](https://leetcode.com/problems/longest-valid-parentheses/) | `LeetCode` | `Hard` | `longestValidParentheses.js` | Key algorithmic application from Day 2026-12-12. |
| [Construct Target Array With Multiple Sums](https://leetcode.com/problems/construct-target-array-with-multiple-sums/) | `LeetCode` | `Hard` | `constructTargetArrayWithMultipleSums.js` | Key algorithmic application from Day 2026-12-12. |
| [Good Array 1 ](https://www.codechef.com/problems/GOOD1) | `CodeChef` | `1857` | `goodArray1.js` | Key algorithmic application from Day 2026-12-12. |
| [Avoid Primes](https://www.codechef.com/problems/AVOIDPRIME) | `CodeChef` | `1883` | `avoidPrimes.js` | Key algorithmic application from Day 2026-12-12. |
| [Subset MEX Counting](https://www.codechef.com/problems/SUBMEXCNT) | `CodeChef` | `1879` | `subsetMEXCounting.js` | Key algorithmic application from Day 2026-12-12. |
| [Lyra and the Alethiometer](https://www.codechef.com/problems/ALETHIO) | `CodeChef` | `1865` | `lyraAndTheAlethiometer.js` | Key algorithmic application from Day 2026-12-12. |
| [Buying Game](https://www.codechef.com/problems/BUYGAME) | `CodeChef` | `1852` | `buyingGame.js` | Key algorithmic application from Day 2026-12-12. |
| [Swap the numbers](https://www.codechef.com/problems/SWAPNUM31) | `CodeChef` | `1869` | `swapTheNumbers.js` | Key algorithmic application from Day 2026-12-12. |
| [Frequal](https://www.codechef.com/problems/FREEQ) | `CodeChef` | `1854` | `frequal.js` | Key algorithmic application from Day 2026-12-12. |
| [Tree Removal](https://www.codechef.com/problems/TREEREMOVAL) | `CodeChef` | `1837` | `treeRemoval.js` | Key algorithmic application from Day 2026-12-12. |
| [Divisors Array (Easy Version)](https://www.codechef.com/problems/DIVISORS2) | `CodeChef` | `1907` | `divisorsArrayEasyVersion.js` | Key algorithmic application from Day 2026-12-12. |
| [Minimum Absolute Score](https://www.codechef.com/problems/MINABS) | `CodeChef` | `1836` | `minimumAbsoluteScore.js` | Key algorithmic application from Day 2026-12-12. |
| [Bucket Game](https://www.codechef.com/problems/BGME) | `CodeChef` | `1802` | `bucketGame.js` | Key algorithmic application from Day 2026-12-12. |
| [Red-Blue Sort](https://www.codechef.com/problems/RBGM) | `CodeChef` | `1841` | `redBlueSort.js` | Key algorithmic application from Day 2026-12-12. |
| [Grid Construction (Odd)](https://www.codechef.com/problems/GRIDODD) | `CodeChef` | `1840` | `gridConstructionOdd.js` | Key algorithmic application from Day 2026-12-12. |
| [Upward Path](https://www.codechef.com/problems/UPPATH) | `CodeChef` | `1876` | `upwardPath.js` | Key algorithmic application from Day 2026-12-12. |
| [Fenwick Iterations](https://www.codechef.com/problems/FENWITER) | `CodeChef` | `1820` | `fenwickIterations.js` | Key algorithmic application from Day 2026-12-12. |
| [Chef and Strange Formula](https://www.codechef.com/problems/STFM) | `CodeChef` | `1817` | `chefAndStrangeFormula.js` | Key algorithmic application from Day 2026-12-12. |
| [Good Arrays (Cyclic)](https://www.codechef.com/problems/CNTGOODARR) | `CodeChef` | `1851` | `goodArraysCyclic.js` | Key algorithmic application from Day 2026-12-12. |
| [Chef and Round Run](https://www.codechef.com/problems/CHEFRRUN) | `CodeChef` | `1847` | `chefAndRoundRun.js` | Key algorithmic application from Day 2026-12-12. |
| [Interesting Binary (Easy Version)](https://www.codechef.com/problems/P5BAR) | `CodeChef` | `1886` | `interestingBinaryEasyVersion.js` | Key algorithmic application from Day 2026-12-12. |
| [Grid Construction (Even)](https://www.codechef.com/problems/GRIDEVEN) | `CodeChef` | `1902` | `gridConstructionEven.js` | Key algorithmic application from Day 2026-12-12. |
| [Big Difference](https://www.codechef.com/problems/BIGDIF) | `CodeChef` | `1898` | `bigDifference.js` | Key algorithmic application from Day 2026-12-12. |
| [TRIPLE PRIMES](https://www.codechef.com/problems/TRIPRI) | `CodeChef` | `1893` | `tRIPLEPRIMES.js` | Key algorithmic application from Day 2026-12-12. |
| [Graph Counting](https://www.codechef.com/problems/GRAPHCT) | `CodeChef` | `1916` | `graphCounting.js` | Key algorithmic application from Day 2026-12-12. |
| [Divide the Tangerine](https://www.codechef.com/problems/TANGDIV) | `CodeChef` | `1840` | `divideTheTangerine.js` | Key algorithmic application from Day 2026-12-12. |
| [Reign](https://www.codechef.com/problems/REIGN) | `CodeChef` | `1855` | `reign.js` | Key algorithmic application from Day 2026-12-12. |
| [The N Queens Puzzle Revisited](https://www.codechef.com/problems/J3) | `CodeChef` | `1925` | `theNQueensPuzzleRevisited.js` | Key algorithmic application from Day 2026-12-12. |
| [Game of Piles Version 2](https://www.codechef.com/problems/GAMEOFPILES2) | `CodeChef` | `1905` | `gameOfPilesVersion2.js` | Key algorithmic application from Day 2026-12-12. |
| [Angled Flip](https://www.codechef.com/problems/AFLIP) | `CodeChef` | `1835` | `angledFlip.js` | Key algorithmic application from Day 2026-12-12. |
| [Min-Max Queries](https://www.codechef.com/problems/MNMXQR) | `CodeChef` | `1868` | `minMaxQueries.js` | Key algorithmic application from Day 2026-12-12. |
| [Sortable Subarrays (Easy)](https://www.codechef.com/problems/SORTSUB7EZ) | `CodeChef` | `1830` | `sortableSubarraysEasy.js` | Key algorithmic application from Day 2026-12-12. |
| [Minimum Beauty ](https://www.codechef.com/problems/MINBEAUTY) | `CodeChef` | `1902` | `minimumBeauty.js` | Key algorithmic application from Day 2026-12-12. |
| [About Bacteria](https://codeforces.com/problemset/problem/198/A) | `Codeforces` | `1700` | `aboutBacteria.js` | Key algorithmic application from Day 2026-12-13. |
| [Long Beautiful Integer](https://codeforces.com/problemset/problem/1268/A) | `Codeforces` | `1700` | `longBeautifulInteger.js` | Key algorithmic application from Day 2026-12-13. |
| [Ciel and Robot](https://codeforces.com/problemset/problem/321/A) | `Codeforces` | `1700` | `cielAndRobot.js` | Key algorithmic application from Day 2026-12-13. |
| [Save Energy!](https://codeforces.com/problemset/problem/936/A) | `Codeforces` | `1700` | `saveEnergy.js` | Key algorithmic application from Day 2026-12-13. |
| [Periodic integer number](https://codeforces.com/problemset/problem/1219/C) | `Codeforces` | `1700` | `periodicIntegerNumber.js` | Key algorithmic application from Day 2026-12-13. |
| [k-th equality](https://codeforces.com/problemset/problem/1835/A) | `Codeforces` | `1700` | `kThEquality.js` | Key algorithmic application from Day 2026-12-13. |
| [Hit Ball](https://codeforces.com/problemset/problem/203/D) | `Codeforces` | `1700` | `hitBall.js` | Key algorithmic application from Day 2026-12-13. |
| [Efim and Strange Grade](https://codeforces.com/problemset/problem/718/A) | `Codeforces` | `1700` | `efimAndStrangeGrade.js` | Key algorithmic application from Day 2026-12-13. |
| [Average Superhero Gang Power ](https://codeforces.com/problemset/problem/1111/B) | `Codeforces` | `1700` | `averageSuperheroGangPower.js` | Key algorithmic application from Day 2026-12-13. |
| [Very Suspicious](https://codeforces.com/problemset/problem/1670/D) | `Codeforces` | `1700` | `verySuspicious.js` | Key algorithmic application from Day 2026-12-13. |
| [Cross Coloring](https://codeforces.com/problemset/problem/1644/D) | `Codeforces` | `1700` | `crossColoring.js` | Key algorithmic application from Day 2026-12-13. |
| [Yet Another Monster Fight](https://codeforces.com/problemset/problem/1901/D) | `Codeforces` | `1700` | `yetAnotherMonsterFight.js` | Key algorithmic application from Day 2026-12-13. |
| [Parallel Courses III](https://leetcode.com/problems/parallel-courses-iii/) | `LeetCode` | `Hard` | `parallelCoursesIII.js` | Key algorithmic application from Day 2026-12-13. |
| [Binary Tree Maximum Path Sum](https://leetcode.com/problems/binary-tree-maximum-path-sum/) | `LeetCode` | `Hard` | `binaryTreeMaximumPathSum.js` | Key algorithmic application from Day 2026-12-13. |
| [Design Graph With Shortest Path Calculator](https://leetcode.com/problems/design-graph-with-shortest-path-calculator/) | `LeetCode` | `Hard` | `designGraphWithShortestPathCalculator.js` | Key algorithmic application from Day 2026-12-13. |
| [Smallest Rotation with Highest Score](https://leetcode.com/problems/smallest-rotation-with-highest-score/) | `LeetCode` | `Hard` | `smallestRotationWithHighestScore.js` | Key algorithmic application from Day 2026-12-13. |
| [Find Array Given Subset Sums](https://leetcode.com/problems/find-array-given-subset-sums/) | `LeetCode` | `Hard` | `findArrayGivenSubsetSums.js` | Key algorithmic application from Day 2026-12-13. |
| [Find Servers That Handled Most Number of Requests](https://leetcode.com/problems/find-servers-that-handled-most-number-of-requests/) | `LeetCode` | `Hard` | `findServersThatHandledMostNumberOfRequests.js` | Key algorithmic application from Day 2026-12-13. |
| [Three Equal Parts](https://leetcode.com/problems/three-equal-parts/) | `LeetCode` | `Hard` | `threeEqualParts.js` | Key algorithmic application from Day 2026-12-13. |
| [Escape the Spreading Fire](https://leetcode.com/problems/escape-the-spreading-fire/) | `LeetCode` | `Hard` | `escapeTheSpreadingFire.js` | Key algorithmic application from Day 2026-12-13. |
| [Subarray With Elements Greater Than Varying Threshold](https://leetcode.com/problems/subarray-with-elements-greater-than-varying-threshold/) | `LeetCode` | `Hard` | `subarrayWithElementsGreaterThanVaryingThreshold.js` | Key algorithmic application from Day 2026-12-13. |
| [Count Pairs With XOR in a Range](https://leetcode.com/problems/count-pairs-with-xor-in-a-range/) | `LeetCode` | `Hard` | `countPairsWithXORInARange.js` | Key algorithmic application from Day 2026-12-13. |
| [Erect the Fence](https://leetcode.com/problems/erect-the-fence/) | `LeetCode` | `Hard` | `erectTheFence.js` | Key algorithmic application from Day 2026-12-13. |
| [Minimum Number of Visited Cells in a Grid](https://leetcode.com/problems/minimum-number-of-visited-cells-in-a-grid/) | `LeetCode` | `Hard` | `minimumNumberOfVisitedCellsInAGrid.js` | Key algorithmic application from Day 2026-12-13. |
| [Check If String Is Transformable With Substring Sort Operations](https://leetcode.com/problems/check-if-string-is-transformable-with-substring-sort-operations/) | `LeetCode` | `Hard` | `checkIfStringIsTransformableWithSubstringSortOperations.js` | Key algorithmic application from Day 2026-12-13. |
| [Count Vowels Permutation](https://leetcode.com/problems/count-vowels-permutation/) | `LeetCode` | `Hard` | `countVowelsPermutation.js` | Key algorithmic application from Day 2026-12-13. |
| [Subarrays Distinct Element Sum of Squares II](https://leetcode.com/problems/subarrays-distinct-element-sum-of-squares-ii/) | `LeetCode` | `Hard` | `subarraysDistinctElementSumOfSquaresII.js` | Key algorithmic application from Day 2026-12-13. |
| [Find K-th Smallest Pair Distance](https://leetcode.com/problems/find-k-th-smallest-pair-distance/) | `LeetCode` | `Hard` | `findKThSmallestPairDistance.js` | Key algorithmic application from Day 2026-12-13. |
| [Shortest Path in a Grid with Obstacles Elimination](https://leetcode.com/problems/shortest-path-in-a-grid-with-obstacles-elimination/) | `LeetCode` | `Hard` | `shortestPathInAGridWithObstaclesElimination.js` | Key algorithmic application from Day 2026-12-13. |
| [Maximum Score from Performing Multiplication Operations](https://leetcode.com/problems/maximum-score-from-performing-multiplication-operations/) | `LeetCode` | `Hard` | `maximumScoreFromPerformingMultiplicationOperations.js` | Key algorithmic application from Day 2026-12-13. |
| [Maximum Value of K Coins From Piles](https://leetcode.com/problems/maximum-value-of-k-coins-from-piles/) | `LeetCode` | `Hard` | `maximumValueOfKCoinsFromPiles.js` | Key algorithmic application from Day 2026-12-13. |
| [Get the Maximum Score](https://leetcode.com/problems/get-the-maximum-score/) | `LeetCode` | `Hard` | `getTheMaximumScore.js` | Key algorithmic application from Day 2026-12-13. |
| [Student Attendance Record II](https://leetcode.com/problems/student-attendance-record-ii/) | `LeetCode` | `Hard` | `studentAttendanceRecordII.js` | Key algorithmic application from Day 2026-12-13. |
| [Maximum Number of K-Divisible Components](https://leetcode.com/problems/maximum-number-of-k-divisible-components/) | `LeetCode` | `Hard` | `maximumNumberOfKDivisibleComponents.js` | Key algorithmic application from Day 2026-12-13. |
| [Maximum Elegance of a K-Length Subsequence](https://leetcode.com/problems/maximum-elegance-of-a-k-length-subsequence/) | `LeetCode` | `Hard` | `maximumEleganceOfAKLengthSubsequence.js` | Key algorithmic application from Day 2026-12-13. |
| [Minimum Time to Make Array Sum At Most x](https://leetcode.com/problems/minimum-time-to-make-array-sum-at-most-x/) | `LeetCode` | `Hard` | `minimumTimeToMakeArraySumAtMostX.js` | Key algorithmic application from Day 2026-12-13. |
| [N-Queens II](https://leetcode.com/problems/n-queens-ii/) | `LeetCode` | `Hard` | `nQueensII.js` | Key algorithmic application from Day 2026-12-13. |
| [Shortest Path Visiting All Nodes](https://leetcode.com/problems/shortest-path-visiting-all-nodes/) | `LeetCode` | `Hard` | `shortestPathVisitingAllNodes.js` | Key algorithmic application from Day 2026-12-13. |
| [Minimum Number of Days to Eat N Oranges](https://leetcode.com/problems/minimum-number-of-days-to-eat-n-oranges/) | `LeetCode` | `Hard` | `minimumNumberOfDaysToEatNOranges.js` | Key algorithmic application from Day 2026-12-13. |
| [Maximize the Minimum Powered City](https://leetcode.com/problems/maximize-the-minimum-powered-city/) | `LeetCode` | `Hard` | `maximizeTheMinimumPoweredCity.js` | Key algorithmic application from Day 2026-12-13. |
| [Sum of k-Mirror Numbers](https://leetcode.com/problems/sum-of-k-mirror-numbers/) | `LeetCode` | `Hard` | `sumOfKMirrorNumbers.js` | Key algorithmic application from Day 2026-12-13. |
| [Redundant Connection II](https://leetcode.com/problems/redundant-connection-ii/) | `LeetCode` | `Hard` | `redundantConnectionII.js` | Key algorithmic application from Day 2026-12-13. |
| [Add Edges to Make Degrees of All Nodes Even](https://leetcode.com/problems/add-edges-to-make-degrees-of-all-nodes-even/) | `LeetCode` | `Hard` | `addEdgesToMakeDegreesOfAllNodesEven.js` | Key algorithmic application from Day 2026-12-13. |
| [Minimize Maximum Mex](https://www.codechef.com/problems/MINMAXMEX) | `CodeChef` | `1847` | `minimizeMaximumMex.js` | Key algorithmic application from Day 2026-12-13. |
| [Chef Goes Through Segments](https://www.codechef.com/problems/GERALD03) | `CodeChef` | `1864` | `chefGoesThroughSegments.js` | Key algorithmic application from Day 2026-12-13. |
| [Bogosort](https://www.codechef.com/problems/BOGOSORT) | `CodeChef` | `1884` | `bogosort.js` | Key algorithmic application from Day 2026-12-13. |
| [Red Blue Swaps](https://www.codechef.com/problems/REDBLUESW) | `CodeChef` | `1917` | `redBlueSwaps.js` | Key algorithmic application from Day 2026-12-13. |
| [Yet Another Nice Girl](https://www.codechef.com/problems/ARRGAME2) | `CodeChef` | `1909` | `yetAnotherNiceGirl.js` | Key algorithmic application from Day 2026-12-13. |
| [Split And Differ](https://www.codechef.com/problems/SPLDIF) | `CodeChef` | `1922` | `splitAndDiffer.js` | Key algorithmic application from Day 2026-12-13. |
| [Distinct Numbers](https://www.codechef.com/problems/DISKMOV) | `CodeChef` | `1912` | `distinctNumbers.js` | Key algorithmic application from Day 2026-12-13. |
| [Sereja and Transformation](https://www.codechef.com/problems/SEATRSF) | `CodeChef` | `1914` | `serejaAndTransformation.js` | Key algorithmic application from Day 2026-12-13. |
| [Super-plane](https://www.codechef.com/problems/SUPERPLN) | `CodeChef` | `1875` | `superPlane.js` | Key algorithmic application from Day 2026-12-13. |
| [Devu and binary String](https://www.codechef.com/problems/DEVSTR) | `CodeChef` | `1892` | `devuAndBinaryString.js` | Key algorithmic application from Day 2026-12-13. |
| [The LCS Problem Revisited](https://www.codechef.com/problems/J2) | `CodeChef` | `1872` | `theLCSProblemRevisited.js` | Key algorithmic application from Day 2026-12-13. |
| [Snakes and Graph](https://www.codechef.com/problems/SNGRAPH) | `CodeChef` | `1850` | `snakesAndGraph.js` | Key algorithmic application from Day 2026-12-13. |
| [Delete For Fun](https://www.codechef.com/problems/BDBD) | `CodeChef` | `1873` | `deleteForFun.js` | Key algorithmic application from Day 2026-12-13. |
| [ABC Conjecture](https://www.codechef.com/problems/ABCC) | `CodeChef` | `1890` | `aBCConjecture.js` | Key algorithmic application from Day 2026-12-13. |
| [Max Size](https://www.codechef.com/problems/MXSZ) | `CodeChef` | `1896` | `maxSize.js` | Key algorithmic application from Day 2026-12-13. |
| [Splash Damage](https://www.codechef.com/problems/SPLDM) | `CodeChef` | `1862` | `splashDamage.js` | Key algorithmic application from Day 2026-12-13. |
| [Subsequence 2](https://www.codechef.com/problems/SUB2) | `CodeChef` | `1895` | `subsequence2.js` | Key algorithmic application from Day 2026-12-13. |
| [Query over Matrix](https://www.codechef.com/problems/QMAXTRIX) | `CodeChef` | `1898` | `queryOverMatrix.js` | Key algorithmic application from Day 2026-12-13. |
| [Restaurant Rating](https://www.codechef.com/problems/RRATING) | `CodeChef` | `1851` | `restaurantRating.js` | Key algorithmic application from Day 2026-12-13. |
| [The Gray-Similar Code](https://www.codechef.com/problems/GRAYSC) | `CodeChef` | `1910` | `theGraySimilarCode.js` | Key algorithmic application from Day 2026-12-13. |
| [String Deletions](https://www.codechef.com/problems/STRDEL7) | `CodeChef` | `1882` | `stringDeletions.js` | Key algorithmic application from Day 2026-12-13. |
| [Sign Wave](https://www.codechef.com/problems/SIGNWAVE) | `CodeChef` | `1887` | `signWave.js` | Key algorithmic application from Day 2026-12-13. |
| [Alter Ego](https://www.codechef.com/problems/ALT) | `CodeChef` | `1878` | `alterEgo.js` | Key algorithmic application from Day 2026-12-13. |
| [Chef and sequence](https://www.codechef.com/problems/UASEQ) | `CodeChef` | `1922` | `chefAndSequence.js` | Key algorithmic application from Day 2026-12-13. |
| [Grid Path (Easy)](https://www.codechef.com/problems/GRIDPATHEZ) | `CodeChef` | `1857` | `gridPathEasy.js` | Key algorithmic application from Day 2026-12-13. |
| [Minimize Distinct](https://www.codechef.com/problems/MINDSTC) | `CodeChef` | `1856` | `minimizeDistinct.js` | Key algorithmic application from Day 2026-12-13. |
| [Save The Princess](https://www.codechef.com/problems/SHIRO) | `CodeChef` | `1897` | `saveThePrincess.js` | Key algorithmic application from Day 2026-12-13. |
| [GCD Discount](https://www.codechef.com/problems/GCDISCOUNT) | `CodeChef` | `1905` | `gCDDiscount.js` | Key algorithmic application from Day 2026-12-13. |
| [Chess Colouring](https://www.codechef.com/problems/CHESSCOLOUR) | `CodeChef` | `1864` | `chessColouring.js` | Key algorithmic application from Day 2026-12-13. |
| [Binary Tournament](https://www.codechef.com/problems/BINTOUR) | `CodeChef` | `1827` | `binaryTournament.js` | Key algorithmic application from Day 2026-12-13. |
| [Alice Potter And Dumbledore Army](https://www.codechef.com/problems/DUMBLEDORE) | `CodeChef` | `1885` | `alicePotterAndDumbledoreArmy.js` | Key algorithmic application from Day 2026-12-13. |
| [SuBalance](https://www.codechef.com/problems/BALASUB) | `CodeChef` | `1897` | `suBalance.js` | Key algorithmic application from Day 2026-12-13. |
| [Promising String (easy version)](https://codeforces.com/problemset/problem/1660/F1) | `Codeforces` | `1700` | `promisingStringEasyVersion.js` | Key algorithmic application from Day 2026-12-14. |
| [Levko and Array Recovery](https://codeforces.com/problemset/problem/360/A) | `Codeforces` | `1700` | `levkoAndArrayRecovery.js` | Key algorithmic application from Day 2026-12-14. |
| [Tokitsukaze and Meeting](https://codeforces.com/problemset/problem/1677/B) | `Codeforces` | `1700` | `tokitsukazeAndMeeting.js` | Key algorithmic application from Day 2026-12-14. |
| [Penchick and Desert Rabbit](https://codeforces.com/problemset/problem/2031/D) | `Codeforces` | `1700` | `penchickAndDesertRabbit.js` | Key algorithmic application from Day 2026-12-14. |
| [Toy Sum](https://codeforces.com/problemset/problem/405/D) | `Codeforces` | `1700` | `toySum.js` | Key algorithmic application from Day 2026-12-14. |
| [Game of chess unfinished](https://codeforces.com/problemset/problem/42/B) | `Codeforces` | `1700` | `gameOfChessUnfinished.js` | Key algorithmic application from Day 2026-12-14. |
| [Finite or not?](https://codeforces.com/problemset/problem/983/A) | `Codeforces` | `1700` | `finiteOrNot.js` | Key algorithmic application from Day 2026-12-14. |
| [Three Logos](https://codeforces.com/problemset/problem/581/D) | `Codeforces` | `1700` | `threeLogos.js` | Key algorithmic application from Day 2026-12-14. |
| [Masha and geometric depression](https://codeforces.com/problemset/problem/789/B) | `Codeforces` | `1700` | `mashaAndGeometricDepression.js` | Key algorithmic application from Day 2026-12-14. |
| [Find the Minimum Cost Array Permutation](https://leetcode.com/problems/find-the-minimum-cost-array-permutation/) | `LeetCode` | `Hard` | `findTheMinimumCostArrayPermutation.js` | Key algorithmic application from Day 2026-12-14. |
| [Find Minimum Time to Finish All Jobs](https://leetcode.com/problems/find-minimum-time-to-finish-all-jobs/) | `LeetCode` | `Hard` | `findMinimumTimeToFinishAllJobs.js` | Key algorithmic application from Day 2026-12-14. |
| [Maximum Score of a Node Sequence](https://leetcode.com/problems/maximum-score-of-a-node-sequence/) | `LeetCode` | `Hard` | `maximumScoreOfANodeSequence.js` | Key algorithmic application from Day 2026-12-14. |
| [Longest Substring of One Repeating Character](https://leetcode.com/problems/longest-substring-of-one-repeating-character/) | `LeetCode` | `Hard` | `longestSubstringOfOneRepeatingCharacter.js` | Key algorithmic application from Day 2026-12-14. |
| [Find the Occurrence of First Almost Equal Substring](https://leetcode.com/problems/find-the-occurrence-of-first-almost-equal-substring/) | `LeetCode` | `Hard` | `findTheOccurrenceOfFirstAlmostEqualSubstring.js` | Key algorithmic application from Day 2026-12-14. |
| [Count Paths That Can Form a Palindrome in a Tree](https://leetcode.com/problems/count-paths-that-can-form-a-palindrome-in-a-tree/) | `LeetCode` | `Hard` | `countPathsThatCanFormAPalindromeInATree.js` | Key algorithmic application from Day 2026-12-14. |
| [Find the Number of Possible Ways for an Event](https://leetcode.com/problems/find-the-number-of-possible-ways-for-an-event/) | `LeetCode` | `Hard` | `findTheNumberOfPossibleWaysForAnEvent.js` | Key algorithmic application from Day 2026-12-14. |
| [Number Of Ways To Reconstruct A Tree](https://leetcode.com/problems/number-of-ways-to-reconstruct-a-tree/) | `LeetCode` | `Hard` | `numberOfWaysToReconstructATree.js` | Key algorithmic application from Day 2026-12-14. |
| [Partition Array Into Two Arrays to Minimize Sum Difference](https://leetcode.com/problems/partition-array-into-two-arrays-to-minimize-sum-difference/) | `LeetCode` | `Hard` | `partitionArrayIntoTwoArraysToMinimizeSumDifference.js` | Key algorithmic application from Day 2026-12-14. |
| [Minimum Time to Finish the Race](https://leetcode.com/problems/minimum-time-to-finish-the-race/) | `LeetCode` | `Hard` | `minimumTimeToFinishTheRace.js` | Key algorithmic application from Day 2026-12-14. |
| [Bricks Falling When Hit](https://leetcode.com/problems/bricks-falling-when-hit/) | `LeetCode` | `Hard` | `bricksFallingWhenHit.js` | Key algorithmic application from Day 2026-12-14. |
| [Count Palindromic Subsequences](https://leetcode.com/problems/count-palindromic-subsequences/) | `LeetCode` | `Hard` | `countPalindromicSubsequences.js` | Key algorithmic application from Day 2026-12-14. |
| [Count the Number of Powerful Integers](https://leetcode.com/problems/count-the-number-of-powerful-integers/) | `LeetCode` | `Hard` | `countTheNumberOfPowerfulIntegers.js` | Key algorithmic application from Day 2026-12-14. |
| [Text Justification](https://leetcode.com/problems/text-justification/) | `LeetCode` | `Hard` | `textJustification.js` | Key algorithmic application from Day 2026-12-14. |
| [Cracking the Safe](https://leetcode.com/problems/cracking-the-safe/) | `LeetCode` | `Hard` | `crackingTheSafe.js` | Key algorithmic application from Day 2026-12-14. |
| [Groups of Strings](https://leetcode.com/problems/groups-of-strings/) | `LeetCode` | `Hard` | `groupsOfStrings.js` | Key algorithmic application from Day 2026-12-14. |
| [Parsing A Boolean Expression](https://leetcode.com/problems/parsing-a-boolean-expression/) | `LeetCode` | `Hard` | `parsingABooleanExpression.js` | Key algorithmic application from Day 2026-12-14. |
| [Sudoku Solver](https://leetcode.com/problems/sudoku-solver/) | `LeetCode` | `Hard` | `sudokuSolver.js` | Key algorithmic application from Day 2026-12-14. |
| [Build Array Where You Can Find The Maximum Exactly K Comparisons](https://leetcode.com/problems/build-array-where-you-can-find-the-maximum-exactly-k-comparisons/) | `LeetCode` | `Hard` | `buildArrayWhereYouCanFindTheMaximumExactlyKComparisons.js` | Key algorithmic application from Day 2026-12-14. |
| [Cut Off Trees for Golf Event](https://leetcode.com/problems/cut-off-trees-for-golf-event/) | `LeetCode` | `Hard` | `cutOffTreesForGolfEvent.js` | Key algorithmic application from Day 2026-12-14. |
| [Maximum Number of Points From Grid Queries](https://leetcode.com/problems/maximum-number-of-points-from-grid-queries/) | `LeetCode` | `Hard` | `maximumNumberOfPointsFromGridQueries.js` | Key algorithmic application from Day 2026-12-14. |
| [Split Message Based on Limit](https://leetcode.com/problems/split-message-based-on-limit/) | `LeetCode` | `Hard` | `splitMessageBasedOnLimit.js` | Key algorithmic application from Day 2026-12-14. |
| [Pizza With 3n Slices](https://leetcode.com/problems/pizza-with-3n-slices/) | `LeetCode` | `Hard` | `pizzaWith3nSlices.js` | Key algorithmic application from Day 2026-12-14. |
| [Kth Smallest Amount With Single Denomination Combination](https://leetcode.com/problems/kth-smallest-amount-with-single-denomination-combination/) | `LeetCode` | `Hard` | `kthSmallestAmountWithSingleDenominationCombination.js` | Key algorithmic application from Day 2026-12-14. |
| [Peaks in Array](https://leetcode.com/problems/peaks-in-array/) | `LeetCode` | `Hard` | `peaksInArray.js` | Key algorithmic application from Day 2026-12-14. |
| [Find the Largest Palindrome Divisible by K](https://leetcode.com/problems/find-the-largest-palindrome-divisible-by-k/) | `LeetCode` | `Hard` | `findTheLargestPalindromeDivisibleByK.js` | Key algorithmic application from Day 2026-12-14. |
| [Minimum Time to Visit a Cell In a Grid](https://leetcode.com/problems/minimum-time-to-visit-a-cell-in-a-grid/) | `LeetCode` | `Hard` | `minimumTimeToVisitACellInAGrid.js` | Key algorithmic application from Day 2026-12-14. |
| [Paint House III](https://leetcode.com/problems/paint-house-iii/) | `LeetCode` | `Hard` | `paintHouseIII.js` | Key algorithmic application from Day 2026-12-14. |
| [Number of Subarrays That Match a Pattern II](https://leetcode.com/problems/number-of-subarrays-that-match-a-pattern-ii/) | `LeetCode` | `Hard` | `numberOfSubarraysThatMatchAPatternII.js` | Key algorithmic application from Day 2026-12-14. |
| [Set Intersection Size At Least Two](https://leetcode.com/problems/set-intersection-size-at-least-two/) | `LeetCode` | `Hard` | `setIntersectionSizeAtLeastTwo.js` | Key algorithmic application from Day 2026-12-14. |
| [Distinct Subsequences II](https://leetcode.com/problems/distinct-subsequences-ii/) | `LeetCode` | `Hard` | `distinctSubsequencesII.js` | Key algorithmic application from Day 2026-12-14. |
| [Chalkboard XOR Game](https://leetcode.com/problems/chalkboard-xor-game/) | `LeetCode` | `Hard` | `chalkboardXORGame.js` | Key algorithmic application from Day 2026-12-14. |
| [My Calendar III](https://leetcode.com/problems/my-calendar-iii/) | `LeetCode` | `Hard` | `myCalendarIII.js` | Key algorithmic application from Day 2026-12-14. |
| [Rupsa and Equilateral Triangle](https://www.codechef.com/problems/ADTRI) | `CodeChef` | `1881` | `rupsaAndEquilateralTriangle.js` | Key algorithmic application from Day 2026-12-14. |
| [Smoothly Increasing ](https://www.codechef.com/problems/SMOOTHINC) | `CodeChef` | `1915` | `smoothlyIncreasing.js` | Key algorithmic application from Day 2026-12-14. |
| [The Birthday Tears](https://www.codechef.com/problems/IOPC17A) | `CodeChef` | `1923` | `theBirthdayTears.js` | Key algorithmic application from Day 2026-12-14. |
| [AND OR Conversion 2](https://www.codechef.com/problems/ANDOR2) | `CodeChef` | `1901` | `aNDORConversion2.js` | Key algorithmic application from Day 2026-12-14. |
| [Prime Pattern](https://www.codechef.com/problems/PRIMPATT) | `CodeChef` | `1854` | `primePattern.js` | Key algorithmic application from Day 2026-12-14. |
| [Double Trouble](https://www.codechef.com/problems/TFALL) | `CodeChef` | `1853` | `doubleTrouble.js` | Key algorithmic application from Day 2026-12-14. |
| [Worst Case Analysis](https://www.codechef.com/problems/ICL1704) | `CodeChef` | `1901` | `worstCaseAnalysis.js` | Key algorithmic application from Day 2026-12-14. |
| [Mike and Task Packages](https://www.codechef.com/problems/MIKE2) | `CodeChef` | `1879` | `mikeAndTaskPackages.js` | Key algorithmic application from Day 2026-12-14. |
| [Maximum Sum Permutation](https://www.codechef.com/problems/MAXSUMPERM) | `CodeChef` | `1873` | `maximumSumPermutation.js` | Key algorithmic application from Day 2026-12-14. |
| [Circle of death](https://www.codechef.com/problems/CIRKILL) | `CodeChef` | `1857` | `circleOfDeath.js` | Key algorithmic application from Day 2026-12-14. |
| [Lights Off](https://www.codechef.com/problems/E2) | `CodeChef` | `1872` | `lightsOff.js` | Key algorithmic application from Day 2026-12-14. |
| [Tree Counting](https://www.codechef.com/problems/TREECNT7) | `CodeChef` | `1914` | `treeCounting.js` | Key algorithmic application from Day 2026-12-14. |
| [Maxima Operation](https://www.codechef.com/problems/MAXIMAOP) | `CodeChef` | `1731` | `maximaOperation.js` | Key algorithmic application from Day 2026-12-14. |
| [Minimal Inversions](https://www.codechef.com/problems/MININV) | `CodeChef` | `1918` | `minimalInversions.js` | Key algorithmic application from Day 2026-12-14. |
| [Word Stem](https://www.codechef.com/problems/STEM) | `CodeChef` | `1864` | `wordStem.js` | Key algorithmic application from Day 2026-12-14. |
| [Explosives](https://www.codechef.com/problems/EXPLOSIVES) | `CodeChef` | `1594` | `explosives.js` | Key algorithmic application from Day 2026-12-14. |
| [Increasing Max](https://www.codechef.com/problems/INCMEX) | `CodeChef` | `1504` | `increasingMax.js` | Key algorithmic application from Day 2026-12-14. |
| [Make that Array!](https://www.codechef.com/problems/SWAPGAME) | `CodeChef` | `2323` | `makeThatArray.js` | Key algorithmic application from Day 2026-12-14. |
| [Task Times](https://www.codechef.com/problems/TASKTIME) | `CodeChef` | `2341` | `taskTimes.js` | Key algorithmic application from Day 2026-12-14. |
| [Interval Cliques](https://www.codechef.com/problems/INTCLIQUE) | `CodeChef` | `2343` | `intervalCliques.js` | Key algorithmic application from Day 2026-12-14. |
| [Array Concatanation](https://www.codechef.com/problems/ARRCONCAT) | `CodeChef` | `2410` | `arrayConcatanation.js` | Key algorithmic application from Day 2026-12-14. |
| [Construct An Array ](https://www.codechef.com/problems/CAARRAY) | `CodeChef` | `2453` | `constructAnArray.js` | Key algorithmic application from Day 2026-12-14. |
| [S-T Mincut](https://www.codechef.com/problems/STMINCUT) | `CodeChef` | `2383` | `sTMincut.js` | Key algorithmic application from Day 2026-12-14. |
| [L - Yet Another MST Problem](https://www.codechef.com/problems/MST) | `CodeChef` | `2350` | `lYetAnotherMSTProblem.js` | Key algorithmic application from Day 2026-12-14. |
| [Valet Parking](https://www.codechef.com/problems/VALET) | `CodeChef` | `2397` | `valetParking.js` | Key algorithmic application from Day 2026-12-14. |
| [Painting the Boxes](https://www.codechef.com/problems/PAINTBOX) | `CodeChef` | `2411` | `paintingTheBoxes.js` | Key algorithmic application from Day 2026-12-14. |
| [Spooky Sequences](https://www.codechef.com/problems/SPOOKYSEQ) | `CodeChef` | `2304` | `spookySequences.js` | Key algorithmic application from Day 2026-12-14. |
| [Grid Shuffle](https://www.codechef.com/problems/SHUFGRID) | `CodeChef` | `2470` | `gridShuffle.js` | Key algorithmic application from Day 2026-12-14. |
| [Prefix as a Substring](https://www.codechef.com/problems/SSTRPREF) | `CodeChef` | `2450` | `prefixAsASubstring.js` | Key algorithmic application from Day 2026-12-14. |
| [Median Rearrangement](https://www.codechef.com/problems/MEDMAX) | `CodeChef` | `2364` | `medianRearrangement.js` | Key algorithmic application from Day 2026-12-14. |
| [Wizards and Minimal Spell](https://codeforces.com/problemset/problem/168/B) | `Codeforces` | `1700` | `wizardsAndMinimalSpell.js` | Key algorithmic application from Day 2026-12-15. |
| [Feeding Chicken](https://codeforces.com/problemset/problem/1254/A) | `Codeforces` | `1700` | `feedingChicken.js` | Key algorithmic application from Day 2026-12-15. |
| [Codeforces World Finals](https://codeforces.com/problemset/problem/30/B) | `Codeforces` | `1700` | `codeforcesWorldFinals.js` | Key algorithmic application from Day 2026-12-15. |
| [Binary Numbers AND Sum](https://codeforces.com/problemset/problem/1066/E) | `Codeforces` | `1700` | `binaryNumbersANDSum.js` | Key algorithmic application from Day 2026-12-15. |
| [Beauty of the mountains](https://codeforces.com/problemset/problem/1982/D) | `Codeforces` | `1700` | `beautyOfTheMountains.js` | Key algorithmic application from Day 2026-12-15. |
| [Medium Demon Problem (easy version)](https://codeforces.com/problemset/problem/2044/G1) | `Codeforces` | `1700` | `mediumDemonProblemEasyVersion.js` | Key algorithmic application from Day 2026-12-15. |
| [Corporation Mail](https://codeforces.com/problemset/problem/56/C) | `Codeforces` | `1700` | `corporationMail.js` | Key algorithmic application from Day 2026-12-15. |
| [Sequence Formatting](https://codeforces.com/problemset/problem/81/B) | `Codeforces` | `1700` | `sequenceFormatting.js` | Key algorithmic application from Day 2026-12-15. |
| [Help Victoria the Wise](https://codeforces.com/problemset/problem/98/A) | `Codeforces` | `1700` | `helpVictoriaTheWise.js` | Key algorithmic application from Day 2026-12-15. |
| [Berry Jam](https://codeforces.com/problemset/problem/1278/C) | `Codeforces` | `1700` | `berryJam.js` | Key algorithmic application from Day 2026-12-15. |
| [Two Strings Swaps](https://codeforces.com/problemset/problem/1006/D) | `Codeforces` | `1700` | `twoStringsSwaps.js` | Key algorithmic application from Day 2026-12-15. |
| [Covered Points Count](https://codeforces.com/problemset/problem/1000/C) | `Codeforces` | `1700` | `coveredPointsCount.js` | Key algorithmic application from Day 2026-12-15. |
| [Predict Outcome of the Game](https://codeforces.com/problemset/problem/451/C) | `Codeforces` | `1700` | `predictOutcomeOfTheGame.js` | Key algorithmic application from Day 2026-12-15. |
| [String Transformation](https://leetcode.com/problems/string-transformation/) | `LeetCode` | `Hard` | `stringTransformation.js` | Key algorithmic application from Day 2026-12-15. |
| [Minimum Amount of Damage Dealt to Bob](https://leetcode.com/problems/minimum-amount-of-damage-dealt-to-bob/) | `LeetCode` | `Hard` | `minimumAmountOfDamageDealtToBob.js` | Key algorithmic application from Day 2026-12-15. |
| [Split the Array to Make Coprime Products](https://leetcode.com/problems/split-the-array-to-make-coprime-products/) | `LeetCode` | `Hard` | `splitTheArrayToMakeCoprimeProducts.js` | Key algorithmic application from Day 2026-12-15. |
| [Replace Non-Coprime Numbers in Array](https://leetcode.com/problems/replace-non-coprime-numbers-in-array/) | `LeetCode` | `Hard` | `replaceNonCoprimeNumbersInArray.js` | Key algorithmic application from Day 2026-12-15. |
| [Kth Smallest Product of Two Sorted Arrays](https://leetcode.com/problems/kth-smallest-product-of-two-sorted-arrays/) | `LeetCode` | `Hard` | `kthSmallestProductOfTwoSortedArrays.js` | Key algorithmic application from Day 2026-12-15. |
| [Minimum Number of Operations to Make Arrays Similar](https://leetcode.com/problems/minimum-number-of-operations-to-make-arrays-similar/) | `LeetCode` | `Hard` | `minimumNumberOfOperationsToMakeArraysSimilar.js` | Key algorithmic application from Day 2026-12-15. |
| [Valid Permutations for DI Sequence](https://leetcode.com/problems/valid-permutations-for-di-sequence/) | `LeetCode` | `Hard` | `validPermutationsForDISequence.js` | Key algorithmic application from Day 2026-12-15. |
| [Maximum Number of Groups Getting Fresh Donuts](https://leetcode.com/problems/maximum-number-of-groups-getting-fresh-donuts/) | `LeetCode` | `Hard` | `maximumNumberOfGroupsGettingFreshDonuts.js` | Key algorithmic application from Day 2026-12-15. |
| [Graph Connectivity With Threshold](https://leetcode.com/problems/graph-connectivity-with-threshold/) | `LeetCode` | `Hard` | `graphConnectivityWithThreshold.js` | Key algorithmic application from Day 2026-12-15. |
| [Maximum Deletions on a String](https://leetcode.com/problems/maximum-deletions-on-a-string/) | `LeetCode` | `Hard` | `maximumDeletionsOnAString.js` | Key algorithmic application from Day 2026-12-15. |
| [Maximum Number of Robots Within Budget](https://leetcode.com/problems/maximum-number-of-robots-within-budget/) | `LeetCode` | `Hard` | `maximumNumberOfRobotsWithinBudget.js` | Key algorithmic application from Day 2026-12-15. |
| [Find the Sum of Subsequence Powers](https://leetcode.com/problems/find-the-sum-of-subsequence-powers/) | `LeetCode` | `Hard` | `findTheSumOfSubsequencePowers.js` | Key algorithmic application from Day 2026-12-15. |
| [Find Longest Awesome Substring](https://leetcode.com/problems/find-longest-awesome-substring/) | `LeetCode` | `Hard` | `findLongestAwesomeSubstring.js` | Key algorithmic application from Day 2026-12-15. |
| [Strange Printer II](https://leetcode.com/problems/strange-printer-ii/) | `LeetCode` | `Hard` | `strangePrinterII.js` | Key algorithmic application from Day 2026-12-15. |
| [Max Chunks To Make Sorted II](https://leetcode.com/problems/max-chunks-to-make-sorted-ii/) | `LeetCode` | `Hard` | `maxChunksToMakeSortedII.js` | Key algorithmic application from Day 2026-12-15. |
| [Maximum Fruits Harvested After at Most K Steps](https://leetcode.com/problems/maximum-fruits-harvested-after-at-most-k-steps/) | `LeetCode` | `Hard` | `maximumFruitsHarvestedAfterAtMostKSteps.js` | Key algorithmic application from Day 2026-12-15. |
| [Count Special Integers](https://leetcode.com/problems/count-special-integers/) | `LeetCode` | `Hard` | `countSpecialIntegers.js` | Key algorithmic application from Day 2026-12-15. |
| [Count K-Subsequences of a String With Maximum Beauty](https://leetcode.com/problems/count-k-subsequences-of-a-string-with-maximum-beauty/) | `LeetCode` | `Hard` | `countKSubsequencesOfAStringWithMaximumBeauty.js` | Key algorithmic application from Day 2026-12-15. |
| [Scramble String](https://leetcode.com/problems/scramble-string/) | `LeetCode` | `Hard` | `scrambleString.js` | Key algorithmic application from Day 2026-12-15. |
| [Maximize Score After N Operations](https://leetcode.com/problems/maximize-score-after-n-operations/) | `LeetCode` | `Hard` | `maximizeScoreAfterNOperations.js` | Key algorithmic application from Day 2026-12-15. |
| [Word Ladder II](https://leetcode.com/problems/word-ladder-ii/) | `LeetCode` | `Hard` | `wordLadderII.js` | Key algorithmic application from Day 2026-12-15. |
| [Patching Array](https://leetcode.com/problems/patching-array/) | `LeetCode` | `Hard` | `patchingArray.js` | Key algorithmic application from Day 2026-12-15. |
| [Robot Collisions](https://leetcode.com/problems/robot-collisions/) | `LeetCode` | `Hard` | `robotCollisions.js` | Key algorithmic application from Day 2026-12-15. |
| [Maximum Element-Sum of a Complete Subset of Indices](https://leetcode.com/problems/maximum-element-sum-of-a-complete-subset-of-indices/) | `LeetCode` | `Hard` | `maximumElementSumOfACompleteSubsetOfIndices.js` | Key algorithmic application from Day 2026-12-15. |
| [Maximum Sum BST in Binary Tree](https://leetcode.com/problems/maximum-sum-bst-in-binary-tree/) | `LeetCode` | `Hard` | `maximumSumBSTInBinaryTree.js` | Key algorithmic application from Day 2026-12-15. |
| [Shortest Common Supersequence ](https://leetcode.com/problems/shortest-common-supersequence/) | `LeetCode` | `Hard` | `shortestCommonSupersequence.js` | Key algorithmic application from Day 2026-12-15. |
| [Data Stream as Disjoint Intervals](https://leetcode.com/problems/data-stream-as-disjoint-intervals/) | `LeetCode` | `Hard` | `dataStreamAsDisjointIntervals.js` | Key algorithmic application from Day 2026-12-15. |
| [Find the Count of Good Integers](https://leetcode.com/problems/find-the-count-of-good-integers/) | `LeetCode` | `Hard` | `findTheCountOfGoodIntegers.js` | Key algorithmic application from Day 2026-12-15. |
| [Find the Kth Smallest Sum of a Matrix With Sorted Rows](https://leetcode.com/problems/find-the-kth-smallest-sum-of-a-matrix-with-sorted-rows/) | `LeetCode` | `Hard` | `findTheKthSmallestSumOfAMatrixWithSortedRows.js` | Key algorithmic application from Day 2026-12-15. |
| [Maximum Building Height](https://leetcode.com/problems/maximum-building-height/) | `LeetCode` | `Hard` | `maximumBuildingHeight.js` | Key algorithmic application from Day 2026-12-15. |
| [Cool Subsequences](https://www.codechef.com/problems/COOLSUB) | `CodeChef` | `1239` | `coolSubsequences.js` | Key algorithmic application from Day 2026-12-15. |
| [Accommodation](https://www.codechef.com/problems/ACMDT) | `CodeChef` | `1286` | `accommodation.js` | Key algorithmic application from Day 2026-12-15. |
| [Copy-Paste](https://www.codechef.com/problems/RRCOPY) | `CodeChef` | `1280` | `copyPaste.js` | Key algorithmic application from Day 2026-12-15. |
| [Large Differences](https://www.codechef.com/problems/HIDIF) | `CodeChef` | `1294` | `largeDifferences.js` | Key algorithmic application from Day 2026-12-15. |
| [Top Batsmen](https://www.codechef.com/problems/BESTBATS) | `CodeChef` | `1228` | `topBatsmen.js` | Key algorithmic application from Day 2026-12-15. |
| [Jumping Cost](https://www.codechef.com/problems/JUMPCOST) | `CodeChef` | `1281` | `jumpingCost.js` | Key algorithmic application from Day 2026-12-15. |
| [Table Strength](https://www.codechef.com/problems/STRONGTABLE) | `CodeChef` | `1211` | `tableStrength.js` | Key algorithmic application from Day 2026-12-15. |
| [International Gym Day](https://www.codechef.com/problems/GYMDAY) | `CodeChef` | `1201` | `internationalGymDay.js` | Key algorithmic application from Day 2026-12-15. |
| [Airport Management](https://www.codechef.com/problems/AIRM) | `CodeChef` | `1201` | `airportManagement.js` | Key algorithmic application from Day 2026-12-15. |
| [Magic Pairs](https://www.codechef.com/problems/ALEXNUMB) | `CodeChef` | `1245` | `magicPairs.js` | Key algorithmic application from Day 2026-12-15. |
| [New Operation](https://www.codechef.com/problems/NEWOP) | `CodeChef` | `1276` | `newOperation.js` | Key algorithmic application from Day 2026-12-15. |
| [Just Like Mob!](https://www.codechef.com/problems/MOBKUN) | `CodeChef` | `1242` | `justLikeMob.js` | Key algorithmic application from Day 2026-12-15. |
| [Dominance Swap](https://www.codechef.com/problems/DOMSWAP) | `CodeChef` | `1291` | `dominanceSwap.js` | Key algorithmic application from Day 2026-12-15. |
| [Subanagrams](https://www.codechef.com/problems/SUBANAGR) | `CodeChef` | `1239` | `subanagrams.js` | Key algorithmic application from Day 2026-12-15. |
| [Incremental Game](https://www.codechef.com/problems/INCGAME) | `CodeChef` | `1227` | `incrementalGame.js` | Key algorithmic application from Day 2026-12-15. |
| [Delivery Detour](https://www.codechef.com/problems/DEDET) | `CodeChef` | `1250` | `deliveryDetour.js` | Key algorithmic application from Day 2026-12-15. |
| [Chef and The Right Triangles](https://www.codechef.com/problems/RIGHTRI) | `CodeChef` | `1275` | `chefAndTheRightTriangles.js` | Key algorithmic application from Day 2026-12-15. |
| [Budget Allotment](https://www.codechef.com/problems/BUDGET25) | `CodeChef` | `1258` | `budgetAllotment.js` | Key algorithmic application from Day 2026-12-15. |
| [Broken Telephone](https://www.codechef.com/problems/BROKPHON) | `CodeChef` | `1204` | `brokenTelephone.js` | Key algorithmic application from Day 2026-12-15. |
| [Dividing by 2](https://www.codechef.com/problems/DIV2) | `CodeChef` | `1213` | `dividingBy2.js` | Key algorithmic application from Day 2026-12-15. |
| [Red and Blue Elements](https://www.codechef.com/problems/REDBLUE7) | `CodeChef` | `1290` | `redAndBlueElements.js` | Key algorithmic application from Day 2026-12-15. |
| [Bulk Discount](https://www.codechef.com/problems/BDISC) | `CodeChef` | `1138` | `bulkDiscount.js` | Key algorithmic application from Day 2026-12-15. |
| [Slow Start](https://www.codechef.com/problems/SLOWSTART) | `CodeChef` | `1031` | `slowStart.js` | Key algorithmic application from Day 2026-12-15. |
| [Aroma's Search](https://codeforces.com/problemset/problem/1292/B) | `Codeforces` | `1700` | `aromaSSearch.js` | Key algorithmic application from Day 2026-12-16. |
| [Forming Teams](https://codeforces.com/problemset/problem/216/B) | `Codeforces` | `1700` | `formingTeams.js` | Key algorithmic application from Day 2026-12-16. |
| [Four Segments](https://codeforces.com/problemset/problem/14/C) | `Codeforces` | `1700` | `fourSegments.js` | Key algorithmic application from Day 2026-12-16. |
| [Palindromic Matrix](https://codeforces.com/problemset/problem/1118/C) | `Codeforces` | `1700` | `palindromicMatrix.js` | Key algorithmic application from Day 2026-12-16. |
| [Ray Tracing](https://codeforces.com/problemset/problem/724/C) | `Codeforces` | `1800` | `rayTracing.js` | Key algorithmic application from Day 2026-12-16. |
| [Gerrymandering](https://codeforces.com/problemset/problem/2022/C) | `Codeforces` | `1800` | `gerrymandering.js` | Key algorithmic application from Day 2026-12-16. |
| [Nauuo and Cards](https://codeforces.com/problemset/problem/1172/A) | `Codeforces` | `1800` | `nauuoAndCards.js` | Key algorithmic application from Day 2026-12-16. |
| [Smallest Missing Genetic Value in Each Subtree](https://leetcode.com/problems/smallest-missing-genetic-value-in-each-subtree/) | `LeetCode` | `Hard` | `smallestMissingGeneticValueInEachSubtree.js` | Key algorithmic application from Day 2026-12-16. |
| [Number of Different Subsequences GCDs](https://leetcode.com/problems/number-of-different-subsequences-gcds/) | `LeetCode` | `Hard` | `numberOfDifferentSubsequencesGCDs.js` | Key algorithmic application from Day 2026-12-16. |
| [Maximum Frequency Stack](https://leetcode.com/problems/maximum-frequency-stack/) | `LeetCode` | `Hard` | `maximumFrequencyStack.js` | Key algorithmic application from Day 2026-12-16. |
| [Make the XOR of All Segments Equal to Zero](https://leetcode.com/problems/make-the-xor-of-all-segments-equal-to-zero/) | `LeetCode` | `Hard` | `makeTheXOROfAllSegmentsEqualToZero.js` | Key algorithmic application from Day 2026-12-16. |
| [Transform to Chessboard](https://leetcode.com/problems/transform-to-chessboard/) | `LeetCode` | `Hard` | `transformToChessboard.js` | Key algorithmic application from Day 2026-12-16. |
| [Maximum Sum Queries](https://leetcode.com/problems/maximum-sum-queries/) | `LeetCode` | `Hard` | `maximumSumQueries.js` | Key algorithmic application from Day 2026-12-16. |
| [Find in Mountain Array](https://leetcode.com/problems/find-in-mountain-array/) | `LeetCode` | `Hard` | `findInMountainArray.js` | Key algorithmic application from Day 2026-12-16. |
| [Maximum Points After Collecting Coins From All Nodes](https://leetcode.com/problems/maximum-points-after-collecting-coins-from-all-nodes/) | `LeetCode` | `Hard` | `maximumPointsAfterCollectingCoinsFromAllNodes.js` | Key algorithmic application from Day 2026-12-16. |
| [Maximum Employees to Be Invited to a Meeting](https://leetcode.com/problems/maximum-employees-to-be-invited-to-a-meeting/) | `LeetCode` | `Hard` | `maximumEmployeesToBeInvitedToAMeeting.js` | Key algorithmic application from Day 2026-12-16. |
| [Total Appeal of A String](https://leetcode.com/problems/total-appeal-of-a-string/) | `LeetCode` | `Hard` | `totalAppealOfAString.js` | Key algorithmic application from Day 2026-12-16. |
| [Race Car](https://leetcode.com/problems/race-car/) | `LeetCode` | `Hard` | `raceCar.js` | Key algorithmic application from Day 2026-12-16. |
| [Construct String with Minimum Cost](https://leetcode.com/problems/construct-string-with-minimum-cost/) | `LeetCode` | `Hard` | `constructStringWithMinimumCost.js` | Key algorithmic application from Day 2026-12-16. |
| [Median of Two Sorted Arrays](https://leetcode.com/problems/median-of-two-sorted-arrays/) | `LeetCode` | `Hard` | `medianOfTwoSortedArrays.js` | Key algorithmic application from Day 2026-12-16. |
| [Minimum Degree of a Connected Trio in a Graph](https://leetcode.com/problems/minimum-degree-of-a-connected-trio-in-a-graph/) | `LeetCode` | `Hard` | `minimumDegreeOfAConnectedTrioInAGraph.js` | Key algorithmic application from Day 2026-12-16. |
| [Finding MK Average](https://leetcode.com/problems/finding-mk-average/) | `LeetCode` | `Hard` | `findingMKAverage.js` | Key algorithmic application from Day 2026-12-16. |
| [Find Number of Coins to Place in Tree Nodes](https://leetcode.com/problems/find-number-of-coins-to-place-in-tree-nodes/) | `LeetCode` | `Hard` | `findNumberOfCoinsToPlaceInTreeNodes.js` | Key algorithmic application from Day 2026-12-16. |
| [Maximum XOR With an Element From Array](https://leetcode.com/problems/maximum-xor-with-an-element-from-array/) | `LeetCode` | `Hard` | `maximumXORWithAnElementFromArray.js` | Key algorithmic application from Day 2026-12-16. |
| [Count the Number of Good Partitions](https://leetcode.com/problems/count-the-number-of-good-partitions/) | `LeetCode` | `Hard` | `countTheNumberOfGoodPartitions.js` | Key algorithmic application from Day 2026-12-16. |
| [Split Array With Same Average](https://leetcode.com/problems/split-array-with-same-average/) | `LeetCode` | `Hard` | `splitArrayWithSameAverage.js` | Key algorithmic application from Day 2026-12-16. |
| [Maximum Strictly Increasing Cells in a Matrix](https://leetcode.com/problems/maximum-strictly-increasing-cells-in-a-matrix/) | `LeetCode` | `Hard` | `maximumStrictlyIncreasingCellsInAMatrix.js` | Key algorithmic application from Day 2026-12-16. |
| [Maximum Performance of a Team](https://leetcode.com/problems/maximum-performance-of-a-team/) | `LeetCode` | `Hard` | `maximumPerformanceOfATeam.js` | Key algorithmic application from Day 2026-12-16. |
| [Find Beautiful Indices in the Given Array II](https://leetcode.com/problems/find-beautiful-indices-in-the-given-array-ii/) | `LeetCode` | `Hard` | `findBeautifulIndicesInTheGivenArrayII.js` | Key algorithmic application from Day 2026-12-16. |
| [Minimum Moves to Move a Box to Their Target Location](https://leetcode.com/problems/minimum-moves-to-move-a-box-to-their-target-location/) | `LeetCode` | `Hard` | `minimumMovesToMoveABoxToTheirTargetLocation.js` | Key algorithmic application from Day 2026-12-16. |
| [Jump Game IV](https://leetcode.com/problems/jump-game-iv/) | `LeetCode` | `Hard` | `jumpGameIV.js` | Key algorithmic application from Day 2026-12-16. |
| [Form Largest Integer With Digits That Add up to Target](https://leetcode.com/problems/form-largest-integer-with-digits-that-add-up-to-target/) | `LeetCode` | `Hard` | `formLargestIntegerWithDigitsThatAddUpToTarget.js` | Key algorithmic application from Day 2026-12-16. |
| [Wildcard Matching](https://leetcode.com/problems/wildcard-matching/) | `LeetCode` | `Hard` | `wildcardMatching.js` | Key algorithmic application from Day 2026-12-16. |
| [Minimum Cost to Cut a Stick](https://leetcode.com/problems/minimum-cost-to-cut-a-stick/) | `LeetCode` | `Hard` | `minimumCostToCutAStick.js` | Key algorithmic application from Day 2026-12-16. |
| [Count Subarrays With Fixed Bounds](https://leetcode.com/problems/count-subarrays-with-fixed-bounds/) | `LeetCode` | `Hard` | `countSubarraysWithFixedBounds.js` | Key algorithmic application from Day 2026-12-16. |
| [Minimum Number of Valid Strings to Form Target II](https://leetcode.com/problems/minimum-number-of-valid-strings-to-form-target-ii/) | `LeetCode` | `Hard` | `minimumNumberOfValidStringsToFormTargetII.js` | Key algorithmic application from Day 2026-12-16. |
| [Count Fertile Pyramids in a Land](https://leetcode.com/problems/count-fertile-pyramids-in-a-land/) | `LeetCode` | `Hard` | `countFertilePyramidsInALand.js` | Key algorithmic application from Day 2026-12-16. |
| [Check if the Rectangle Corner Is Reachable](https://leetcode.com/problems/check-if-the-rectangle-corner-is-reachable/) | `LeetCode` | `Hard` | `checkIfTheRectangleCornerIsReachable.js` | Key algorithmic application from Day 2026-12-16. |
| [Divide an Array Into Subarrays With Minimum Cost II](https://leetcode.com/problems/divide-an-array-into-subarrays-with-minimum-cost-ii/) | `LeetCode` | `Hard` | `divideAnArrayIntoSubarraysWithMinimumCostII.js` | Key algorithmic application from Day 2026-12-16. |
| [Multiple of 9](https://www.codechef.com/problems/MULT9) | `CodeChef` | `1904` | `multipleOf9.js` | Key algorithmic application from Day 2026-12-16. |
| [Triplets Min](https://www.codechef.com/problems/TRIPLETMIN) | `CodeChef` | `1868` | `tripletsMin.js` | Key algorithmic application from Day 2026-12-16. |
| [Balanced Ingredients](https://www.codechef.com/problems/BAIN) | `CodeChef` | `850` | `balancedIngredients.js` | Key algorithmic application from Day 2026-12-16. |
| [Car Choice](https://www.codechef.com/problems/CARCHOICE) | `CodeChef` | `861` | `carChoice.js` | Key algorithmic application from Day 2026-12-16. |
| [Total Expenses](https://www.codechef.com/problems/FLOW009) | `CodeChef` | `861` | `totalExpenses.js` | Key algorithmic application from Day 2026-12-16. |
| [Exun Handshake](https://www.codechef.com/problems/EXSHAKE) | `CodeChef` | `815` | `exunHandshake.js` | Key algorithmic application from Day 2026-12-16. |
| [Different Consecutive Characters ](https://www.codechef.com/problems/DIFFCONSEC) | `CodeChef` | `879` | `differentConsecutiveCharacters.js` | Key algorithmic application from Day 2026-12-16. |
| [Comfortable Seating](https://www.codechef.com/problems/CYCYC) | `CodeChef` | `874` | `comfortableSeating.js` | Key algorithmic application from Day 2026-12-16. |
| [Passing Marks](https://www.codechef.com/problems/CUTOFF) | `CodeChef` | `855` | `passingMarks.js` | Key algorithmic application from Day 2026-12-16. |
| [ Second Occurrence](https://www.codechef.com/problems/SCOCN) | `CodeChef` | `870` | `secondOccurrence.js` | Key algorithmic application from Day 2026-12-16. |
| [Bells of Pilgrimage](https://www.codechef.com/problems/PILBELLS) | `CodeChef` | `885` | `bellsOfPilgrimage.js` | Key algorithmic application from Day 2026-12-16. |
| [Hostel Lamps](https://www.codechef.com/problems/HOSTLAMPS) | `CodeChef` | `869` | `hostelLamps.js` | Key algorithmic application from Day 2026-12-16. |
| [Typing World](https://www.codechef.com/problems/TYPWRL) | `CodeChef` | `807` | `typingWorld.js` | Key algorithmic application from Day 2026-12-16. |
| [Farmers League](https://www.codechef.com/problems/LEAGUE) | `CodeChef` | `883` | `farmersLeague.js` | Key algorithmic application from Day 2026-12-16. |
| [Which Division](https://www.codechef.com/problems/WHICHDIV) | `CodeChef` | `867` | `whichDivision.js` | Key algorithmic application from Day 2026-12-16. |
| [Chef and Contest](https://www.codechef.com/problems/CHEFCONTEST) | `CodeChef` | `872` | `chefAndContest.js` | Key algorithmic application from Day 2026-12-16. |
| [Matrix Element Match](https://www.codechef.com/problems/MAELM) | `CodeChef` | `850` | `matrixElementMatch.js` | Key algorithmic application from Day 2026-12-16. |
| [Word Guess](https://www.codechef.com/problems/WOGUE) | `CodeChef` | `804` | `wordGuess.js` | Key algorithmic application from Day 2026-12-16. |
| [Primality Test](https://www.codechef.com/problems/PRB01) | `CodeChef` | `850` | `primalityTest.js` | Key algorithmic application from Day 2026-12-16. |
| [Marble Collector](https://www.codechef.com/problems/MARBCOLL) | `CodeChef` | `860` | `marbleCollector.js` | Key algorithmic application from Day 2026-12-16. |
| [Wrong Number](https://www.codechef.com/problems/PHMISUCD6) | `CodeChef` | `850` | `wrongNumber.js` | Key algorithmic application from Day 2026-12-16. |
| [Most Frequent Letter](https://www.codechef.com/problems/MFRLE) | `CodeChef` | `850` | `mostFrequentLetter.js` | Key algorithmic application from Day 2026-12-16. |
| [Chefland Visa](https://www.codechef.com/problems/VISA) | `CodeChef` | `857` | `cheflandVisa.js` | Key algorithmic application from Day 2026-12-16. |
| [Choco Gifts](https://www.codechef.com/problems/CHOCOMOCO) | `CodeChef` | `809` | `chocoGifts.js` | Key algorithmic application from Day 2026-12-16. |
| [Badminton Serves](https://www.codechef.com/problems/BADMINTON) | `CodeChef` | `869` | `badmintonServes.js` | Key algorithmic application from Day 2026-12-16. |
| [Odds and Evens](https://www.codechef.com/problems/ODDSEVENS) | `CodeChef` | `872` | `oddsAndEvens.js` | Key algorithmic application from Day 2026-12-16. |
| [Counting Pretty Numbers](https://www.codechef.com/problems/NUM239) | `CodeChef` | `873` | `countingPrettyNumbers.js` | Key algorithmic application from Day 2026-12-16. |
| [Even the Odds](https://www.codechef.com/problems/EVENODDS) | `CodeChef` | `866` | `evenTheOdds.js` | Key algorithmic application from Day 2026-12-16. |
| [Lost in the Fest!!](https://www.codechef.com/problems/MDGT) | `CodeChef` | `872` | `lostInTheFest.js` | Key algorithmic application from Day 2026-12-16. |
| [Devendra and Water Sports](https://www.codechef.com/problems/DEVSPORTS) | `CodeChef` | `859` | `devendraAndWaterSports.js` | Key algorithmic application from Day 2026-12-16. |
| [Extreme Basketball](https://www.codechef.com/problems/BBWIN) | `CodeChef` | `853` | `extremeBasketball.js` | Key algorithmic application from Day 2026-12-16. |
| [Devu and Partitioning of the Array](https://codeforces.com/problemset/problem/439/C) | `Codeforces` | `1700` | `devuAndPartitioningOfTheArray.js` | Key algorithmic application from Day 2026-12-17. |
| [Different Rules](https://codeforces.com/problemset/problem/1313/B) | `Codeforces` | `1700` | `differentRules.js` | Key algorithmic application from Day 2026-12-17. |
| [Case of Matryoshkas](https://codeforces.com/problemset/problem/555/A) | `Codeforces` | `1500` | `caseOfMatryoshkas.js` | Key algorithmic application from Day 2026-12-17. |
| [Action Figures](https://codeforces.com/problemset/problem/2026/C) | `Codeforces` | `1500` | `actionFigures.js` | Key algorithmic application from Day 2026-12-17. |
| [Boxes Packing](https://codeforces.com/problemset/problem/1066/D) | `Codeforces` | `1800` | `boxesPacking.js` | Key algorithmic application from Day 2026-12-17. |
| [Cloud of Hashtags](https://codeforces.com/problemset/problem/777/D) | `Codeforces` | `1800` | `cloudOfHashtags.js` | Key algorithmic application from Day 2026-12-17. |
| [Two Teams](https://codeforces.com/problemset/problem/1154/E) | `Codeforces` | `1800` | `twoTeams.js` | Key algorithmic application from Day 2026-12-17. |
| [High Load](https://codeforces.com/problemset/problem/827/B) | `Codeforces` | `1800` | `highLoad.js` | Key algorithmic application from Day 2026-12-17. |
| [Find Building Where Alice and Bob Can Meet](https://leetcode.com/problems/find-building-where-alice-and-bob-can-meet/) | `LeetCode` | `Hard` | `findBuildingWhereAliceAndBobCanMeet.js` | Key algorithmic application from Day 2026-12-17. |
| [Find the Median of the Uniqueness Array](https://leetcode.com/problems/find-the-median-of-the-uniqueness-array/) | `LeetCode` | `Hard` | `findTheMedianOfTheUniquenessArray.js` | Key algorithmic application from Day 2026-12-17. |
| [Minimum Increments for Target Multiples in an Array](https://leetcode.com/problems/minimum-increments-for-target-multiples-in-an-array/) | `LeetCode` | `Hard` | `minimumIncrementsForTargetMultiplesInAnArray.js` | Key algorithmic application from Day 2026-12-17. |
| [Number of Flowers in Full Bloom](https://leetcode.com/problems/number-of-flowers-in-full-bloom/) | `LeetCode` | `Hard` | `numberOfFlowersInFullBloom.js` | Key algorithmic application from Day 2026-12-17. |
| [Partition Array for Maximum XOR and AND](https://leetcode.com/problems/partition-array-for-maximum-xor-and-and/) | `LeetCode` | `Hard` | `partitionArrayForMaximumXORAndAND.js` | Key algorithmic application from Day 2026-12-17. |
| [Minimum Operations to Equalize Binary String](https://leetcode.com/problems/minimum-operations-to-equalize-binary-string/) | `LeetCode` | `Hard` | `minimumOperationsToEqualizeBinaryString.js` | Key algorithmic application from Day 2026-12-17. |
| [Making A Large Island](https://leetcode.com/problems/making-a-large-island/) | `LeetCode` | `Hard` | `makingALargeIsland.js` | Key algorithmic application from Day 2026-12-17. |
| [Couples Holding Hands](https://leetcode.com/problems/couples-holding-hands/) | `LeetCode` | `Hard` | `couplesHoldingHands.js` | Key algorithmic application from Day 2026-12-17. |
| [Zuma Game](https://leetcode.com/problems/zuma-game/) | `LeetCode` | `Hard` | `zumaGame.js` | Key algorithmic application from Day 2026-12-17. |
| [Count Connected Components in LCM Graph](https://leetcode.com/problems/count-connected-components-in-lcm-graph/) | `LeetCode` | `Hard` | `countConnectedComponentsInLCMGraph.js` | Key algorithmic application from Day 2026-12-17. |
| [Reconstruct Itinerary](https://leetcode.com/problems/reconstruct-itinerary/) | `LeetCode` | `Hard` | `reconstructItinerary.js` | Key algorithmic application from Day 2026-12-17. |
| [Process String with Special Operations II](https://leetcode.com/problems/process-string-with-special-operations-ii/) | `LeetCode` | `Hard` | `processStringWithSpecialOperationsII.js` | Key algorithmic application from Day 2026-12-17. |
| [Lexicographically Smallest Generated String](https://leetcode.com/problems/lexicographically-smallest-generated-string/) | `LeetCode` | `Hard` | `lexicographicallySmallestGeneratedString.js` | Key algorithmic application from Day 2026-12-17. |
| [Sequentially Ordinal Rank Tracker](https://leetcode.com/problems/sequentially-ordinal-rank-tracker/) | `LeetCode` | `Hard` | `sequentiallyOrdinalRankTracker.js` | Key algorithmic application from Day 2026-12-17. |
| [Parse Lisp Expression](https://leetcode.com/problems/parse-lisp-expression/) | `LeetCode` | `Hard` | `parseLispExpression.js` | Key algorithmic application from Day 2026-12-17. |
| [Shortest Path in a Weighted Tree](https://leetcode.com/problems/shortest-path-in-a-weighted-tree/) | `LeetCode` | `Hard` | `shortestPathInAWeightedTree.js` | Key algorithmic application from Day 2026-12-17. |
| [Count Subtrees With Max Distance Between Cities](https://leetcode.com/problems/count-subtrees-with-max-distance-between-cities/) | `LeetCode` | `Hard` | `countSubtreesWithMaxDistanceBetweenCities.js` | Key algorithmic application from Day 2026-12-17. |
| [Trapping Rain Water II](https://leetcode.com/problems/trapping-rain-water-ii/) | `LeetCode` | `Hard` | `trappingRainWaterII.js` | Key algorithmic application from Day 2026-12-17. |
| [Minimum Cost to Split an Array](https://leetcode.com/problems/minimum-cost-to-split-an-array/) | `LeetCode` | `Hard` | `minimumCostToSplitAnArray.js` | Key algorithmic application from Day 2026-12-17. |
| [Apply Operations to Maximize Frequency Score](https://leetcode.com/problems/apply-operations-to-maximize-frequency-score/) | `LeetCode` | `Hard` | `applyOperationsToMaximizeFrequencyScore.js` | Key algorithmic application from Day 2026-12-17. |
| [Course Schedule III](https://leetcode.com/problems/course-schedule-iii/) | `LeetCode` | `Hard` | `courseScheduleIII.js` | Key algorithmic application from Day 2026-12-17. |
| [Number of Subarrays With AND Value of K](https://leetcode.com/problems/number-of-subarrays-with-and-value-of-k/) | `LeetCode` | `Hard` | `numberOfSubarraysWithANDValueOfK.js` | Key algorithmic application from Day 2026-12-17. |
| [Number of Ways to Separate Numbers](https://leetcode.com/problems/number-of-ways-to-separate-numbers/) | `LeetCode` | `Hard` | `numberOfWaysToSeparateNumbers.js` | Key algorithmic application from Day 2026-12-17. |
| [Find All Good Strings](https://leetcode.com/problems/find-all-good-strings/) | `LeetCode` | `Hard` | `findAllGoodStrings.js` | Key algorithmic application from Day 2026-12-17. |
| [Maximize Spanning Tree Stability with Upgrades](https://leetcode.com/problems/maximize-spanning-tree-stability-with-upgrades/) | `LeetCode` | `Hard` | `maximizeSpanningTreeStabilityWithUpgrades.js` | Key algorithmic application from Day 2026-12-17. |
| [Maximum Profit from Valid Topological Order in DAG](https://leetcode.com/problems/maximum-profit-from-valid-topological-order-in-dag/) | `LeetCode` | `Hard` | `maximumProfitFromValidTopologicalOrderInDAG.js` | Key algorithmic application from Day 2026-12-17. |
| [Super Egg Drop](https://leetcode.com/problems/super-egg-drop/) | `LeetCode` | `Hard` | `superEggDrop.js` | Key algorithmic application from Day 2026-12-17. |
| [Count of Sub-Multisets With Bounded Sum](https://leetcode.com/problems/count-of-sub-multisets-with-bounded-sum/) | `LeetCode` | `Hard` | `countOfSubMultisetsWithBoundedSum.js` | Key algorithmic application from Day 2026-12-17. |
| [Maximum Number of Tasks You Can Assign](https://leetcode.com/problems/maximum-number-of-tasks-you-can-assign/) | `LeetCode` | `Hard` | `maximumNumberOfTasksYouCanAssign.js` | Key algorithmic application from Day 2026-12-17. |
| [Sort Items by Groups Respecting Dependencies](https://leetcode.com/problems/sort-items-by-groups-respecting-dependencies/) | `LeetCode` | `Hard` | `sortItemsByGroupsRespectingDependencies.js` | Key algorithmic application from Day 2026-12-17. |
| [Super Washing Machines](https://leetcode.com/problems/super-washing-machines/) | `LeetCode` | `Hard` | `superWashingMachines.js` | Key algorithmic application from Day 2026-12-17. |
| [Max Points on a Line](https://leetcode.com/problems/max-points-on-a-line/) | `LeetCode` | `Hard` | `maxPointsOnALine.js` | Key algorithmic application from Day 2026-12-17. |
| [Check if DFS Strings Are Palindromes](https://leetcode.com/problems/check-if-dfs-strings-are-palindromes/) | `LeetCode` | `Hard` | `checkIfDFSStringsArePalindromes.js` | Key algorithmic application from Day 2026-12-17. |
| [Ball Elimination](https://www.codechef.com/problems/BALLELIM) | `CodeChef` | `1853` | `ballElimination.js` | Key algorithmic application from Day 2026-12-17. |
| [Final Wishlist](https://www.codechef.com/problems/FIGHTLIST) | `CodeChef` | `1796` | `finalWishlist.js` | Key algorithmic application from Day 2026-12-17. |
| [Circular Commute](https://www.codechef.com/problems/CITYORDER) | `CodeChef` | `1630` | `circularCommute.js` | Key algorithmic application from Day 2026-12-17. |
| [Undo the Typos](https://www.codechef.com/problems/UNTTY) | `CodeChef` | `850` | `undoTheTypos.js` | Key algorithmic application from Day 2026-12-17. |
| [Chef and Vacation Transportation ](https://www.codechef.com/problems/CHEFTRANS) | `CodeChef` | `855` | `chefAndVacationTransportation.js` | Key algorithmic application from Day 2026-12-17. |
| [Coldplay](https://www.codechef.com/problems/SLOOP) | `CodeChef` | `854` | `coldplay.js` | Key algorithmic application from Day 2026-12-17. |
| [Relativity](https://www.codechef.com/problems/RELATIVE) | `CodeChef` | `872` | `relativity.js` | Key algorithmic application from Day 2026-12-17. |
| [Highest Divisor](https://www.codechef.com/problems/HDIVISR) | `CodeChef` | `860` | `highestDivisor.js` | Key algorithmic application from Day 2026-12-17. |
| [Alternate Additions](https://www.codechef.com/problems/ALTERADD) | `CodeChef` | `863` | `alternateAdditions.js` | Key algorithmic application from Day 2026-12-17. |
| [Yoga Class](https://www.codechef.com/problems/YOGACLASS) | `CodeChef` | `879` | `yogaClass.js` | Key algorithmic application from Day 2026-12-17. |
| [Reselling Items](https://www.codechef.com/problems/RESELL) | `CodeChef` | `903` | `resellingItems.js` | Key algorithmic application from Day 2026-12-17. |
| [Utkarsh and Placement tests](https://www.codechef.com/problems/UTKPLC) | `CodeChef` | `886` | `utkarshAndPlacementTests.js` | Key algorithmic application from Day 2026-12-17. |
| [Secret Recipe](https://www.codechef.com/problems/CHEFRUN) | `CodeChef` | `888` | `secretRecipe.js` | Key algorithmic application from Day 2026-12-17. |
| [Dice Game 3](https://www.codechef.com/problems/DICEGAME3) | `CodeChef` | `889` | `diceGame3.js` | Key algorithmic application from Day 2026-12-17. |
| [More Cookies](https://www.codechef.com/problems/MORECOOK) | `CodeChef` | `890` | `moreCookies.js` | Key algorithmic application from Day 2026-12-17. |
| [Chef on Vacation](https://www.codechef.com/problems/CHEFVACATION) | `CodeChef` | `891` | `chefOnVacation.js` | Key algorithmic application from Day 2026-12-17. |
| [Chess Pairing](https://www.codechef.com/problems/CHESS_PAIR) | `CodeChef` | `892` | `chessPairing.js` | Key algorithmic application from Day 2026-12-17. |
| [Olympics Ranking](https://www.codechef.com/problems/OLYRANK) | `CodeChef` | `893` | `olympicsRanking.js` | Key algorithmic application from Day 2026-12-17. |
| [Stop The Count](https://www.codechef.com/problems/STOPCOUNT) | `CodeChef` | `893` | `stopTheCount.js` | Key algorithmic application from Day 2026-12-17. |
| [Chef and SnackDown](https://www.codechef.com/problems/SNCKYEAR) | `CodeChef` | `895` | `chefAndSnackdown.js` | Key algorithmic application from Day 2026-12-17. |
| [Chef and the Hair Salon](https://www.codechef.com/problems/CHEFBARBER) | `CodeChef` | `895` | `chefAndTheHairSalon.js` | Key algorithmic application from Day 2026-12-17. |
| [Inside The Stadium](https://www.codechef.com/problems/INSTDUM) | `CodeChef` | `895` | `insideTheStadium.js` | Key algorithmic application from Day 2026-12-17. |
| [Peaceful Party](https://www.codechef.com/problems/MAYOR_PARTY) | `CodeChef` | `898` | `peacefulParty.js` | Key algorithmic application from Day 2026-12-17. |
| [Running Comparison](https://www.codechef.com/problems/RUNCOMPARE) | `CodeChef` | `899` | `runningComparison.js` | Key algorithmic application from Day 2026-12-17. |
| [Chocolate Eating](https://www.codechef.com/problems/CHOCEAT) | `CodeChef` | `903` | `chocolateEating.js` | Key algorithmic application from Day 2026-12-17. |
| [Select Cells in Grid With Maximum Score](https://leetcode.com/problems/select-cells-in-grid-with-maximum-score/) | `LeetCode` | `Hard` | `selectCellsInGridWithMaximumScore.js` | Key algorithmic application from Day 2026-12-18. |
| [Minimum Number of Taps to Open to Water a Garden](https://leetcode.com/problems/minimum-number-of-taps-to-open-to-water-a-garden/) | `LeetCode` | `Hard` | `minimumNumberOfTapsToOpenToWaterAGarden.js` | Key algorithmic application from Day 2026-12-18. |
| [Minimum Number of Removals to Make Mountain Array](https://leetcode.com/problems/minimum-number-of-removals-to-make-mountain-array/) | `LeetCode` | `Hard` | `minimumNumberOfRemovalsToMakeMountainArray.js` | Key algorithmic application from Day 2026-12-18. |
| [Self Crossing](https://leetcode.com/problems/self-crossing/) | `LeetCode` | `Hard` | `selfCrossing.js` | Key algorithmic application from Day 2026-12-18. |
| [Probability of a Two Boxes Having The Same Number of Distinct Balls](https://leetcode.com/problems/probability-of-a-two-boxes-having-the-same-number-of-distinct-balls/) | `LeetCode` | `Hard` | `probabilityOfATwoBoxesHavingTheSameNumberOfDistinctBalls.js` | Key algorithmic application from Day 2026-12-18. |
| [Maximum XOR Score Subarray Queries](https://leetcode.com/problems/maximum-xor-score-subarray-queries/) | `LeetCode` | `Hard` | `maximumXORScoreSubarrayQueries.js` | Key algorithmic application from Day 2026-12-18. |
| [Minimum Window Substring](https://leetcode.com/problems/minimum-window-substring/) | `LeetCode` | `Hard` | `minimumWindowSubstring.js` | Key algorithmic application from Day 2026-12-18. |
| [Maximize the Number of Partitions After Operations](https://leetcode.com/problems/maximize-the-number-of-partitions-after-operations/) | `LeetCode` | `Hard` | `maximizeTheNumberOfPartitionsAfterOperations.js` | Key algorithmic application from Day 2026-12-18. |
| [Lexicographically Smallest String After Adjacent Removals](https://leetcode.com/problems/lexicographically-smallest-string-after-adjacent-removals/) | `LeetCode` | `Hard` | `lexicographicallySmallestStringAfterAdjacentRemovals.js` | Key algorithmic application from Day 2026-12-18. |
| [Number of Ways to Wear Different Hats to Each Other](https://leetcode.com/problems/number-of-ways-to-wear-different-hats-to-each-other/) | `LeetCode` | `Hard` | `numberOfWaysToWearDifferentHatsToEachOther.js` | Key algorithmic application from Day 2026-12-18. |
| [Minimum Possible Integer After at Most K Adjacent Swaps On Digits](https://leetcode.com/problems/minimum-possible-integer-after-at-most-k-adjacent-swaps-on-digits/) | `LeetCode` | `Hard` | `minimumPossibleIntegerAfterAtMostKAdjacentSwapsOnDigits.js` | Key algorithmic application from Day 2026-12-18. |
| [Find the Number of Subsequences With Equal GCD](https://leetcode.com/problems/find-the-number-of-subsequences-with-equal-gcd/) | `LeetCode` | `Hard` | `findTheNumberOfSubsequencesWithEqualGCD.js` | Key algorithmic application from Day 2026-12-18. |
| [Number of Paths with Max Score](https://leetcode.com/problems/number-of-paths-with-max-score/) | `LeetCode` | `Hard` | `numberOfPathsWithMaxScore.js` | Key algorithmic application from Day 2026-12-18. |
| [Find the Maximum Sum of Node Values](https://leetcode.com/problems/find-the-maximum-sum-of-node-values/) | `LeetCode` | `Hard` | `findTheMaximumSumOfNodeValues.js` | Key algorithmic application from Day 2026-12-18. |
| [Count the Number of Incremovable Subarrays II](https://leetcode.com/problems/count-the-number-of-incremovable-subarrays-ii/) | `LeetCode` | `Hard` | `countTheNumberOfIncremovableSubarraysII.js` | Key algorithmic application from Day 2026-12-18. |
| [Maximum Difference Between Even and Odd Frequency II](https://leetcode.com/problems/maximum-difference-between-even-and-odd-frequency-ii/) | `LeetCode` | `Hard` | `maximumDifferenceBetweenEvenAndOddFrequencyII.js` | Key algorithmic application from Day 2026-12-18. |
| [Maximize Subarray Sum After Removing All Occurrences of One Element](https://leetcode.com/problems/maximize-subarray-sum-after-removing-all-occurrences-of-one-element/) | `LeetCode` | `Hard` | `maximizeSubarraySumAfterRemovingAllOccurrencesOfOneElement.js` | Key algorithmic application from Day 2026-12-18. |
| [Kth Smallest Instructions](https://leetcode.com/problems/kth-smallest-instructions/) | `LeetCode` | `Hard` | `kthSmallestInstructions.js` | Key algorithmic application from Day 2026-12-18. |
| [Max Value of Equation](https://leetcode.com/problems/max-value-of-equation/) | `LeetCode` | `Hard` | `maxValueOfEquation.js` | Key algorithmic application from Day 2026-12-18. |
| [Maximum Strong Pair XOR II](https://leetcode.com/problems/maximum-strong-pair-xor-ii/) | `LeetCode` | `Hard` | `maximumStrongPairXORII.js` | Key algorithmic application from Day 2026-12-18. |
| [Count Number of Balanced Permutations](https://leetcode.com/problems/count-number-of-balanced-permutations/) | `LeetCode` | `Hard` | `countNumberOfBalancedPermutations.js` | Key algorithmic application from Day 2026-12-18. |
| [Number of Atoms](https://leetcode.com/problems/number-of-atoms/) | `LeetCode` | `Hard` | `numberOfAtoms.js` | Key algorithmic application from Day 2026-12-18. |
| [Apply Operations to Maximize Score](https://leetcode.com/problems/apply-operations-to-maximize-score/) | `LeetCode` | `Hard` | `applyOperationsToMaximizeScore.js` | Key algorithmic application from Day 2026-12-18. |
| [Painting the Walls](https://leetcode.com/problems/painting-the-walls/) | `LeetCode` | `Hard` | `paintingTheWalls.js` | Key algorithmic application from Day 2026-12-18. |
| [Divide Nodes Into the Maximum Number of Groups](https://leetcode.com/problems/divide-nodes-into-the-maximum-number-of-groups/) | `LeetCode` | `Hard` | `divideNodesIntoTheMaximumNumberOfGroups.js` | Key algorithmic application from Day 2026-12-18. |
| [Find Weighted Median Node in Tree](https://leetcode.com/problems/find-weighted-median-node-in-tree/) | `LeetCode` | `Hard` | `findWeightedMedianNodeInTree.js` | Key algorithmic application from Day 2026-12-18. |
| [Minimum Total Distance Traveled](https://leetcode.com/problems/minimum-total-distance-traveled/) | `LeetCode` | `Hard` | `minimumTotalDistanceTraveled.js` | Key algorithmic application from Day 2026-12-18. |
| [Closest Room](https://leetcode.com/problems/closest-room/) | `LeetCode` | `Hard` | `closestRoom.js` | Key algorithmic application from Day 2026-12-18. |
| [Alternating Groups III](https://leetcode.com/problems/alternating-groups-iii/) | `LeetCode` | `Hard` | `alternatingGroupsIII.js` | Key algorithmic application from Day 2026-12-18. |
| [Count Ways to Build Rooms in an Ant Colony](https://leetcode.com/problems/count-ways-to-build-rooms-in-an-ant-colony/) | `LeetCode` | `Hard` | `countWaysToBuildRoomsInAnAntColony.js` | Key algorithmic application from Day 2026-12-18. |
| [Reverse Nodes in k-Group](https://leetcode.com/problems/reverse-nodes-in-k-group/) | `LeetCode` | `Hard` | `reverseNodesInKGroup.js` | Key algorithmic application from Day 2026-12-18. |
| [Count the Number of Arrays with K Matching Adjacent Elements](https://leetcode.com/problems/count-the-number-of-arrays-with-k-matching-adjacent-elements/) | `LeetCode` | `Hard` | `countTheNumberOfArraysWithKMatchingAdjacentElements.js` | Key algorithmic application from Day 2026-12-18. |
| [Split Array with Minimum Largest Sum](https://www.codechef.com/problems/SPLITARRAY) | `CodeChef` | `1850` | `splitArrayWithMinimumLargestSum.js` | Key algorithmic application from Day 2026-12-18. |
| [Chef Removes Stones](https://www.codechef.com/problems/FYBGY01) | `CodeChef` | `1850` | `chefRemovesStones.js` | Key algorithmic application from Day 2026-12-18. |
| [Find XOR](https://www.codechef.com/problems/FINXOR) | `CodeChef` | `1902` | `findXOR.js` | Key algorithmic application from Day 2026-12-18. |
| [Matrix Median](https://www.codechef.com/problems/MATRIXMEDIAN) | `CodeChef` | `1850` | `matrixMedian.js` | Key algorithmic application from Day 2026-12-18. |
| [Manhattan Rectangle](https://www.codechef.com/problems/MANRECT) | `CodeChef` | `1895` | `manhattanRectangle.js` | Key algorithmic application from Day 2026-12-18. |
| [Traversing Trees](https://www.codechef.com/problems/CENS20F) | `CodeChef` | `2498` | `traversingTrees.js` | Key algorithmic application from Day 2026-12-18. |
| [Compressed String](https://www.codechef.com/problems/TACHEMIS) | `CodeChef` | `2497` | `compressedString.js` | Key algorithmic application from Day 2026-12-18. |
| [Another Deli-ceilous problem!](https://www.codechef.com/problems/DELICEIL) | `CodeChef` | `2495` | `anotherDeliCeilousProblem.js` | Key algorithmic application from Day 2026-12-18. |
| [World War 2](https://www.codechef.com/problems/WW2) | `CodeChef` | `2499` | `worldWar2.js` | Key algorithmic application from Day 2026-12-18. |
| [Time of collisions](https://www.codechef.com/problems/COLLTIME) | `CodeChef` | `2499` | `timeOfCollisions.js` | Key algorithmic application from Day 2026-12-18. |
| [Target Infection](https://codeforces.com/problemset/problem/2271/D) | `Codeforces` | `1700` | `targetInfection.js` | Key algorithmic application from Day 2026-12-18. |
| [Floor of MEX (Hard Version)](https://codeforces.com/problemset/problem/2262/A2) | `Codeforces` | `1800` | `floorOfMEXHardVersion.js` | Key algorithmic application from Day 2026-12-18. |
| [Matrix Puzzle](https://codeforces.com/problemset/problem/2273/C) | `Codeforces` | `2100` | `matrixPuzzle.js` | Key algorithmic application from Day 2026-12-18. |
| [XOR Transformations (Easy Version)](https://codeforces.com/problemset/problem/2267/F1) | `Codeforces` | `1700` | `xORTransformationsEasyVersion.js` | Key algorithmic application from Day 2026-12-18. |
| [MEX Replacement](https://codeforces.com/problemset/problem/2266/F) | `Codeforces` | `2000` | `mEXReplacement.js` | Key algorithmic application from Day 2026-12-18. |
| [Culling Game](https://codeforces.com/problemset/problem/2262/B) | `Codeforces` | `2000` | `cullingGame.js` | Key algorithmic application from Day 2026-12-18. |
| [Signs of Prefix Sums](https://codeforces.com/problemset/problem/2260/D) | `Codeforces` | `1700` | `signsOfPrefixSums.js` | Key algorithmic application from Day 2026-12-18. |
| [Yalalovichik Strings](https://www.codechef.com/problems/YVSTR) | `CodeChef` | `2499` | `yalalovichikStrings.js` | Key algorithmic application from Day 2026-12-18. |
| [Difficult Choice](https://www.codechef.com/problems/CHEFTRVL) | `CodeChef` | `2497` | `difficultChoice.js` | Key algorithmic application from Day 2026-12-18. |
| [Maximum Possible Sweetness](https://www.codechef.com/problems/MAXSWT) | `CodeChef` | `2497` | `maximumPossibleSweetness.js` | Key algorithmic application from Day 2026-12-18. |
| [Maximum Xor Sum](https://www.codechef.com/problems/MAXXORSUM) | `CodeChef` | `2497` | `maximumXorSum.js` | Key algorithmic application from Day 2026-12-18. |
| [College Admissions](https://www.codechef.com/problems/ADMIT) | `CodeChef` | `2496` | `collegeAdmissions.js` | Key algorithmic application from Day 2026-12-18. |
| [Destructive Nim](https://www.codechef.com/problems/DESTRUCT) | `CodeChef` | `2496` | `destructiveNim.js` | Key algorithmic application from Day 2026-12-18. |
| [Prime Graph](https://www.codechef.com/problems/PRIMEGRAPH) | `CodeChef` | `2496` | `primeGraph.js` | Key algorithmic application from Day 2026-12-18. |
| [Do Not Touch the MEX!!!](https://www.codechef.com/problems/CONSTMEX) | `CodeChef` | `2495` | `doNotTouchTheMEX.js` | Key algorithmic application from Day 2026-12-18. |
| [Expected Sum](https://www.codechef.com/problems/EXPECTEDSUM) | `CodeChef` | `2495` | `expectedSum.js` | Key algorithmic application from Day 2026-12-18. |
| [Magic Palindrome](https://www.codechef.com/problems/MAGIC_PALI) | `CodeChef` | `2495` | `magicPalindrome.js` | Key algorithmic application from Day 2026-12-18. |
| [Find The Point](https://www.codechef.com/problems/TAPOINT) | `CodeChef` | `2494` | `findThePoint.js` | Key algorithmic application from Day 2026-12-18. |
| [Mex Subsequence](https://www.codechef.com/problems/MEXSUB) | `CodeChef` | `2494` | `mexSubsequence.js` | Key algorithmic application from Day 2026-12-18. |
| [Lapindromes](https://www.codechef.com/problems/LAPIN) | `CodeChef` | `1159` | `lapindromes.js` | Key algorithmic application from Day 2026-12-18. |
| [Chef and Socks](https://www.codechef.com/problems/CHEFSOCK) | `CodeChef` | `1122` | `chefAndSocks.js` | Key algorithmic application from Day 2026-12-18. |
| [Dividing Stamps](https://www.codechef.com/problems/DIVIDING) | `CodeChef` | `1109` | `dividingStamps.js` | Key algorithmic application from Day 2026-12-18. |
| [Chef and Table Tennis](https://www.codechef.com/problems/TTENIS) | `CodeChef` | `1085` | `chefAndTableTennis.js` | Key algorithmic application from Day 2026-12-18. |
| [Count of Maximum](https://www.codechef.com/problems/MAXCOUNT) | `CodeChef` | `1180` | `countOfMaximum.js` | Key algorithmic application from Day 2026-12-18. |
| [Sums in a Triangle](https://www.codechef.com/problems/SUMTRIAN) | `CodeChef` | `1150` | `sumsInATriangle.js` | Key algorithmic application from Day 2026-12-18. |
| [Alice, Bob and Candies](https://codeforces.com/problemset/problem/1352/D) | `Codeforces` | `1300` | `aliceBobAndCandies.js` | Key algorithmic application from Day 2026-12-18. |
| [Finding Team Member](https://codeforces.com/problemset/problem/579/B) | `Codeforces` | `1300` | `findingTeamMember.js` | Key algorithmic application from Day 2026-12-18. |
| [Play Piano](https://www.codechef.com/problems/PLAYPIAN) | `CodeChef` | `1180` | `playPiano.js` | Key algorithmic application from Day 2026-12-18. |
| [Regular Expression Matching](https://leetcode.com/problems/regular-expression-matching/) | `LeetCode` | `Hard` | `regularExpressionMatching.js` | Key algorithmic application from Day 2026-12-18. |
| [Power of Heroes](https://leetcode.com/problems/power-of-heroes/) | `LeetCode` | `Hard` | `powerOfHeroes.js` | Key algorithmic application from Day 2026-12-19. |
| [Longest Palindromic Path in Graph](https://leetcode.com/problems/longest-palindromic-path-in-graph/) | `LeetCode` | `Hard` | `longestPalindromicPathInGraph.js` | Key algorithmic application from Day 2026-12-19. |
| [Count Number of Special Subsequences](https://leetcode.com/problems/count-number-of-special-subsequences/) | `LeetCode` | `Hard` | `countNumberOfSpecialSubsequences.js` | Key algorithmic application from Day 2026-12-19. |
| [Minimum Time to Transport All Individuals](https://leetcode.com/problems/minimum-time-to-transport-all-individuals/) | `LeetCode` | `Hard` | `minimumTimeToTransportAllIndividuals.js` | Key algorithmic application from Day 2026-12-19. |
| [Find Sum of Array Product of Magical Sequences](https://leetcode.com/problems/find-sum-of-array-product-of-magical-sequences/) | `LeetCode` | `Hard` | `findSumOfArrayProductOfMagicalSequences.js` | Key algorithmic application from Day 2026-12-19. |
| [Maximize Subarray GCD Score](https://leetcode.com/problems/maximize-subarray-gcd-score/) | `LeetCode` | `Hard` | `maximizeSubarrayGCDScore.js` | Key algorithmic application from Day 2026-12-19. |
| [Count Increasing Quadruplets](https://leetcode.com/problems/count-increasing-quadruplets/) | `LeetCode` | `Hard` | `countIncreasingQuadruplets.js` | Key algorithmic application from Day 2026-12-19. |
| [Minimum Number of Increments on Subarrays to Form a Target Array](https://leetcode.com/problems/minimum-number-of-increments-on-subarrays-to-form-a-target-array/) | `LeetCode` | `Hard` | `minimumNumberOfIncrementsOnSubarraysToFormATargetArray.js` | Key algorithmic application from Day 2026-12-19. |
| [Cat and Mouse II](https://leetcode.com/problems/cat-and-mouse-ii/) | `LeetCode` | `Hard` | `catAndMouseII.js` | Key algorithmic application from Day 2026-12-19. |
| [Find the Shortest Superstring](https://leetcode.com/problems/find-the-shortest-superstring/) | `LeetCode` | `Hard` | `findTheShortestSuperstring.js` | Key algorithmic application from Day 2026-12-19. |
| [Minimum Time to Remove All Cars Containing Illegal Goods](https://leetcode.com/problems/minimum-time-to-remove-all-cars-containing-illegal-goods/) | `LeetCode` | `Hard` | `minimumTimeToRemoveAllCarsContainingIllegalGoods.js` | Key algorithmic application from Day 2026-12-19. |
| [Threshold Majority Queries](https://leetcode.com/problems/threshold-majority-queries/) | `LeetCode` | `Hard` | `thresholdMajorityQueries.js` | Key algorithmic application from Day 2026-12-19. |
| [Minimum Time to Complete All Tasks](https://leetcode.com/problems/minimum-time-to-complete-all-tasks/) | `LeetCode` | `Hard` | `minimumTimeToCompleteAllTasks.js` | Key algorithmic application from Day 2026-12-19. |
| [Build a Matrix With Conditions](https://leetcode.com/problems/build-a-matrix-with-conditions/) | `LeetCode` | `Hard` | `buildAMatrixWithConditions.js` | Key algorithmic application from Day 2026-12-19. |
| [Find the Original Typed String II](https://leetcode.com/problems/find-the-original-typed-string-ii/) | `LeetCode` | `Hard` | `findTheOriginalTypedStringII.js` | Key algorithmic application from Day 2026-12-19. |
| [Number of Stable Subsequences](https://leetcode.com/problems/number-of-stable-subsequences/) | `LeetCode` | `Hard` | `numberOfStableSubsequences.js` | Key algorithmic application from Day 2026-12-19. |
| [Numbers With Repeated Digits](https://leetcode.com/problems/numbers-with-repeated-digits/) | `LeetCode` | `Hard` | `numbersWithRepeatedDigits.js` | Key algorithmic application from Day 2026-12-19. |
| [Frog Position After T Seconds](https://leetcode.com/problems/frog-position-after-t-seconds/) | `LeetCode` | `Hard` | `frogPositionAfterTSeconds.js` | Key algorithmic application from Day 2026-12-19. |
| [Difference Between Maximum and Minimum Price Sum](https://leetcode.com/problems/difference-between-maximum-and-minimum-price-sum/) | `LeetCode` | `Hard` | `differenceBetweenMaximumAndMinimumPriceSum.js` | Key algorithmic application from Day 2026-12-19. |
| [Find Products of Elements of Big Array](https://leetcode.com/problems/find-products-of-elements-of-big-array/) | `LeetCode` | `Hard` | `findProductsOfElementsOfBigArray.js` | Key algorithmic application from Day 2026-12-19. |
| [Minimize the Total Price of the Trips](https://leetcode.com/problems/minimize-the-total-price-of-the-trips/) | `LeetCode` | `Hard` | `minimizeTheTotalPriceOfTheTrips.js` | Key algorithmic application from Day 2026-12-19. |
| [Longest Special Path](https://leetcode.com/problems/longest-special-path/) | `LeetCode` | `Hard` | `longestSpecialPath.js` | Key algorithmic application from Day 2026-12-19. |
| [Smallest Palindromic Rearrangement II](https://leetcode.com/problems/smallest-palindromic-rearrangement-ii/) | `LeetCode` | `Hard` | `smallestPalindromicRearrangementII.js` | Key algorithmic application from Day 2026-12-19. |
| [Minimum Reverse Operations](https://leetcode.com/problems/minimum-reverse-operations/) | `LeetCode` | `Hard` | `minimumReverseOperations.js` | Key algorithmic application from Day 2026-12-19. |
| [Basic Calculator IV](https://leetcode.com/problems/basic-calculator-iv/) | `LeetCode` | `Hard` | `basicCalculatorIV.js` | Key algorithmic application from Day 2026-12-19. |
| [Minimum Moves to Pick K Ones](https://leetcode.com/problems/minimum-moves-to-pick-k-ones/) | `LeetCode` | `Hard` | `minimumMovesToPickKOnes.js` | Key algorithmic application from Day 2026-12-19. |
| [Maximum Number of Events That Can Be Attended II](https://leetcode.com/problems/maximum-number-of-events-that-can-be-attended-ii/) | `LeetCode` | `Hard` | `maximumNumberOfEventsThatCanBeAttendedII.js` | Key algorithmic application from Day 2026-12-19. |
| [Count Numbers with Non-Decreasing Digits ](https://leetcode.com/problems/count-numbers-with-non-decreasing-digits/) | `LeetCode` | `Hard` | `countNumbersWithNonDecreasingDigits.js` | Key algorithmic application from Day 2026-12-19. |
| [Max Dot Product of Two Subsequences](https://leetcode.com/problems/max-dot-product-of-two-subsequences/) | `LeetCode` | `Hard` | `maxDotProductOfTwoSubsequences.js` | Key algorithmic application from Day 2026-12-19. |
| [Subtree Inversion Sum](https://leetcode.com/problems/subtree-inversion-sum/) | `LeetCode` | `Hard` | `subtreeInversionSum.js` | Key algorithmic application from Day 2026-12-19. |
| [Maximum Area Rectangle With Point Constraints II](https://leetcode.com/problems/maximum-area-rectangle-with-point-constraints-ii/) | `LeetCode` | `Hard` | `maximumAreaRectangleWithPointConstraintsII.js` | Key algorithmic application from Day 2026-12-19. |
| [Minimum Weighted Subgraph With the Required Paths II](https://leetcode.com/problems/minimum-weighted-subgraph-with-the-required-paths-ii/) | `LeetCode` | `Hard` | `minimumWeightedSubgraphWithTheRequiredPathsII.js` | Key algorithmic application from Day 2026-12-19. |
| [Minimum Swaps To Make Sequences Increasing](https://leetcode.com/problems/minimum-swaps-to-make-sequences-increasing/) | `LeetCode` | `Hard` | `minimumSwapsToMakeSequencesIncreasing.js` | Key algorithmic application from Day 2026-12-19. |
| [Palindromex](https://codeforces.com/problemset/problem/2227/D) | `Codeforces` | `1200` | `palindromex.js` | Key algorithmic application from Day 2026-12-19. |
| [ABAB Construction](https://codeforces.com/problemset/problem/2202/B) | `Codeforces` | `1200` | `aBABConstruction.js` | Key algorithmic application from Day 2026-12-19. |
| [First or Second](https://codeforces.com/problemset/problem/2178/C) | `Codeforces` | `1200` | `firstOrSecond.js` | Key algorithmic application from Day 2026-12-19. |
| [Number Maze](https://codeforces.com/problemset/problem/2172/E) | `Codeforces` | `1200` | `numberMaze.js` | Key algorithmic application from Day 2026-12-19. |
| [Even Larger](https://codeforces.com/problemset/problem/2134/C) | `Codeforces` | `1200` | `evenLarger.js` | Key algorithmic application from Day 2026-12-19. |
| [Those Who Are With Us](https://codeforces.com/problemset/problem/2121/C) | `Codeforces` | `1200` | `thoseWhoAreWithUs.js` | Key algorithmic application from Day 2026-12-19. |
| [Serval and Final MEX](https://codeforces.com/problemset/problem/2085/B) | `Codeforces` | `1200` | `servalAndFinalMEX.js` | Key algorithmic application from Day 2026-12-19. |
| [Kevin and Binary Strings](https://codeforces.com/problemset/problem/2048/C) | `Codeforces` | `1200` | `kevinAndBinaryStrings.js` | Key algorithmic application from Day 2026-12-19. |
| [Chef and Gift](https://www.codechef.com/problems/PRGIFT) | `CodeChef` | `1420` | `chefAndGift.js` | Key algorithmic application from Day 2026-12-19. |
| [Row and Column Operations](https://www.codechef.com/problems/ROWCOLOP) | `CodeChef` | `1467` | `rowAndColumnOperations.js` | Key algorithmic application from Day 2026-12-19. |
| [Prefix-Suffix Reconstruction](https://www.codechef.com/problems/PREFSUFREC) | `CodeChef` | `1927` | `prefixSuffixReconstruction.js` | Key algorithmic application from Day 2026-12-19. |
| [Counting MEX Is Fun](https://www.codechef.com/problems/P6BAR) | `CodeChef` | `1929` | `countingMEXIsFun.js` | Key algorithmic application from Day 2026-12-19. |
| [A Coin Game](https://www.codechef.com/problems/G3) | `CodeChef` | `1930` | `aCoinGame.js` | Key algorithmic application from Day 2026-12-19. |
| [Chef and Interactive XOR](https://www.codechef.com/problems/INTXOR) | `CodeChef` | `1930` | `chefAndInteractiveXOR.js` | Key algorithmic application from Day 2026-12-19. |
| [Xor Quadruples](https://www.codechef.com/problems/XORQUADS) | `CodeChef` | `1932` | `xorQuadruples.js` | Key algorithmic application from Day 2026-12-19. |
| [Blocked websites](https://www.codechef.com/problems/WSITES01) | `CodeChef` | `1934` | `blockedWebsites.js` | Key algorithmic application from Day 2026-12-19. |
| [Xometry (Easy Version)](https://www.codechef.com/problems/XSQR) | `CodeChef` | `1934` | `xometryEasyVersion.js` | Key algorithmic application from Day 2026-12-19. |
| [Replace With First](https://www.codechef.com/problems/STRFIRSTCHAR) | `CodeChef` | `1934` | `replaceWithFirst.js` | Key algorithmic application from Day 2026-12-19. |
| [Bank robbery](https://www.codechef.com/problems/BANROB) | `CodeChef` | `1936` | `bankRobbery.js` | Key algorithmic application from Day 2026-12-19. |
| [Red Blue Flowers](https://www.codechef.com/problems/RBFLOWERS) | `CodeChef` | `1936` | `redBlueFlowers.js` | Key algorithmic application from Day 2026-12-19. |
| [Gap Filler Game](https://www.codechef.com/problems/GAPFILL) | `CodeChef` | `1937` | `gapFillerGame.js` | Key algorithmic application from Day 2026-12-19. |
| [MAX MIN MEX](https://www.codechef.com/problems/MAXMINMEX) | `CodeChef` | `1937` | `mAXMINMEX.js` | Key algorithmic application from Day 2026-12-19. |
| [Devu and a light discussion](https://www.codechef.com/problems/DEVLDISC) | `CodeChef` | `1938` | `devuAndALightDiscussion.js` | Key algorithmic application from Day 2026-12-19. |
| [Devu and decorating birthday cake](https://www.codechef.com/problems/REARRSTR) | `CodeChef` | `1938` | `devuAndDecoratingBirthdayCake.js` | Key algorithmic application from Day 2026-12-19. |
| [Rearrange the String](https://www.codechef.com/problems/RSTRR) | `CodeChef` | `1938` | `rearrangeTheString.js` | Key algorithmic application from Day 2026-12-19. |
| [Little Elephant and Balance](https://www.codechef.com/problems/LUCKYBAL) | `CodeChef` | `1940` | `littleElephantAndBalance.js` | Key algorithmic application from Day 2026-12-19. |
| [XOR And Multiply](https://www.codechef.com/problems/MAXX) | `CodeChef` | `1941` | `xORAndMultiply.js` | Key algorithmic application from Day 2026-12-19. |
| [Cascading Style Sheets](https://www.codechef.com/problems/CSS2) | `CodeChef` | `1942` | `cascadingStyleSheets.js` | Key algorithmic application from Day 2026-12-19. |
| [Chef and Tetris](https://www.codechef.com/problems/CHEFTET) | `CodeChef` | `1943` | `chefAndTetris.js` | Key algorithmic application from Day 2026-12-19. |
| [Chef and Tic-Tac-Toe](https://www.codechef.com/problems/CHEFTIC) | `CodeChef` | `1943` | `chefAndTicTacToe.js` | Key algorithmic application from Day 2026-12-19. |
| [Inversions of subsequences](https://www.codechef.com/problems/SUBSEQINV) | `CodeChef` | `1943` | `inversionsOfSubsequences.js` | Key algorithmic application from Day 2026-12-19. |
| [Draughts](https://www.codechef.com/problems/DRGHTS) | `CodeChef` | `1944` | `draughts.js` | Key algorithmic application from Day 2026-12-19. |
| [Clan Expansion](https://www.codechef.com/problems/CLANEXPNSN) | `CodeChef` | `1944` | `clanExpansion.js` | Key algorithmic application from Day 2026-12-19. |
| [Queen Blocks](https://www.codechef.com/problems/QUEENBL) | `CodeChef` | `1946` | `queenBlocks.js` | Key algorithmic application from Day 2026-12-19. |
| [Empty the String](https://www.codechef.com/problems/EMPTYSTR) | `CodeChef` | `1946` | `emptyTheString.js` | Key algorithmic application from Day 2026-12-19. |
| [Repentance Is Already on the Way](https://codeforces.com/problemset/problem/2275/E) | `Codeforces` | `1500` | `repentanceIsAlreadyOnTheWay.js` | Key algorithmic application from Day 2026-12-20. |
| [Bermuda Rectangle](https://codeforces.com/problemset/problem/2257/D) | `Codeforces` | `1600` | `bermudaRectangle.js` | Key algorithmic application from Day 2026-12-20. |
| [Cirno and Number (Hard Version)](https://codeforces.com/problemset/problem/2228/C2) | `Codeforces` | `1600` | `cirnoAndNumberHardVersion.js` | Key algorithmic application from Day 2026-12-20. |
| [Cirno and Number (Easy Version)](https://codeforces.com/problemset/problem/2228/C1) | `Codeforces` | `1500` | `cirnoAndNumberEasyVersion.js` | Key algorithmic application from Day 2026-12-20. |
| [The 67th Tree Problem](https://codeforces.com/problemset/problem/2218/F) | `Codeforces` | `1500` | `the67thTreeProblem.js` | Key algorithmic application from Day 2026-12-20. |
| [Table Cut](https://codeforces.com/problemset/problem/2194/D) | `Codeforces` | `1600` | `tableCut.js` | Key algorithmic application from Day 2026-12-20. |
| [The Robotic Rush](https://codeforces.com/problemset/problem/2185/E) | `Codeforces` | `1500` | `theRoboticRush.js` | Key algorithmic application from Day 2026-12-20. |
| [Sum of Imbalance Numbers of All Subarrays](https://leetcode.com/problems/sum-of-imbalance-numbers-of-all-subarrays/) | `LeetCode` | `Hard` | `sumOfImbalanceNumbersOfAllSubarrays.js` | Key algorithmic application from Day 2026-12-20. |
| [Maximum Consistent Columns in a Grid](https://leetcode.com/problems/maximum-consistent-columns-in-a-grid/) | `LeetCode` | `Hard` | `maximumConsistentColumnsInAGrid.js` | Key algorithmic application from Day 2026-12-20. |
| [Collect Coins in a Tree](https://leetcode.com/problems/collect-coins-in-a-tree/) | `LeetCode` | `Hard` | `collectCoinsInATree.js` | Key algorithmic application from Day 2026-12-20. |
| [Apply Operations on Array to Maximize Sum of Squares](https://leetcode.com/problems/apply-operations-on-array-to-maximize-sum-of-squares/) | `LeetCode` | `Hard` | `applyOperationsOnArrayToMaximizeSumOfSquares.js` | Key algorithmic application from Day 2026-12-20. |
| [Maximize the Distance Between Points on a Square](https://leetcode.com/problems/maximize-the-distance-between-points-on-a-square/) | `LeetCode` | `Hard` | `maximizeTheDistanceBetweenPointsOnASquare.js` | Key algorithmic application from Day 2026-12-20. |
| [Maximum XOR of Subsequences](https://leetcode.com/problems/maximum-xor-of-subsequences/) | `LeetCode` | `Hard` | `maximumXOROfSubsequences.js` | Key algorithmic application from Day 2026-12-20. |
| [Maximum Value Sum by Placing Three Rooks II](https://leetcode.com/problems/maximum-value-sum-by-placing-three-rooks-ii/) | `LeetCode` | `Hard` | `maximumValueSumByPlacingThreeRooksII.js` | Key algorithmic application from Day 2026-12-20. |
| [Minimum Cost to Connect Two Groups of Points](https://leetcode.com/problems/minimum-cost-to-connect-two-groups-of-points/) | `LeetCode` | `Hard` | `minimumCostToConnectTwoGroupsOfPoints.js` | Key algorithmic application from Day 2026-12-20. |
| [Count of Integers](https://leetcode.com/problems/count-of-integers/) | `LeetCode` | `Hard` | `countOfIntegers.js` | Key algorithmic application from Day 2026-12-20. |
| [Find the K-th Character in String Game II](https://leetcode.com/problems/find-the-k-th-character-in-string-game-ii/) | `LeetCode` | `Hard` | `findTheKThCharacterInStringGameII.js` | Key algorithmic application from Day 2026-12-20. |
| [Maximum Profit from Trading Stocks with Discounts](https://leetcode.com/problems/maximum-profit-from-trading-stocks-with-discounts/) | `LeetCode` | `Hard` | `maximumProfitFromTradingStocksWithDiscounts.js` | Key algorithmic application from Day 2026-12-20. |
| [Total Sum of Interaction Cost in Tree Groups](https://leetcode.com/problems/total-sum-of-interaction-cost-in-tree-groups/) | `LeetCode` | `Hard` | `totalSumOfInteractionCostInTreeGroups.js` | Key algorithmic application from Day 2026-12-20. |
| [Maximize Cyclic Partition Score](https://leetcode.com/problems/maximize-cyclic-partition-score/) | `LeetCode` | `Hard` | `maximizeCyclicPartitionScore.js` | Key algorithmic application from Day 2026-12-20. |
| [Minimum Time to Revert Word to Initial State II](https://leetcode.com/problems/minimum-time-to-revert-word-to-initial-state-ii/) | `LeetCode` | `Hard` | `minimumTimeToRevertWordToInitialStateII.js` | Key algorithmic application from Day 2026-12-20. |
| [Remove Max Number of Edges to Keep Graph Fully Traversable](https://leetcode.com/problems/remove-max-number-of-edges-to-keep-graph-fully-traversable/) | `LeetCode` | `Hard` | `removeMaxNumberOfEdgesToKeepGraphFullyTraversable.js` | Key algorithmic application from Day 2026-12-20. |
| [Minimum Threshold Path With Limited Heavy Edges](https://leetcode.com/problems/minimum-threshold-path-with-limited-heavy-edges/) | `LeetCode` | `Hard` | `minimumThresholdPathWithLimitedHeavyEdges.js` | Key algorithmic application from Day 2026-12-20. |
| [The Earliest and Latest Rounds Where Players Compete](https://leetcode.com/problems/the-earliest-and-latest-rounds-where-players-compete/) | `LeetCode` | `Hard` | `theEarliestAndLatestRoundsWherePlayersCompete.js` | Key algorithmic application from Day 2026-12-20. |
| [Longest Common Subpath](https://leetcode.com/problems/longest-common-subpath/) | `LeetCode` | `Hard` | `longestCommonSubpath.js` | Key algorithmic application from Day 2026-12-20. |
| [Subsequence With the Minimum Score](https://leetcode.com/problems/subsequence-with-the-minimum-score/) | `LeetCode` | `Hard` | `subsequenceWithTheMinimumScore.js` | Key algorithmic application from Day 2026-12-20. |
| [Maximize Sum of Weights after Edge Removals](https://leetcode.com/problems/maximize-sum-of-weights-after-edge-removals/) | `LeetCode` | `Hard` | `maximizeSumOfWeightsAfterEdgeRemovals.js` | Key algorithmic application from Day 2026-12-20. |
| [Minimum Operations to Make a Subsequence](https://leetcode.com/problems/minimum-operations-to-make-a-subsequence/) | `LeetCode` | `Hard` | `minimumOperationsToMakeASubsequence.js` | Key algorithmic application from Day 2026-12-20. |
| [Count Substrings That Satisfy K-Constraint II](https://leetcode.com/problems/count-substrings-that-satisfy-k-constraint-ii/) | `LeetCode` | `Hard` | `countSubstringsThatSatisfyKConstraintII.js` | Key algorithmic application from Day 2026-12-20. |
| [Maximum and Minimum Sums of at Most Size K Subarrays](https://leetcode.com/problems/maximum-and-minimum-sums-of-at-most-size-k-subarrays/) | `LeetCode` | `Hard` | `maximumAndMinimumSumsOfAtMostSizeKSubarrays.js` | Key algorithmic application from Day 2026-12-20. |
| [Find the Number of Subarrays Where Boundary Elements Are Maximum](https://leetcode.com/problems/find-the-number-of-subarrays-where-boundary-elements-are-maximum/) | `LeetCode` | `Hard` | `findTheNumberOfSubarraysWhereBoundaryElementsAreMaximum.js` | Key algorithmic application from Day 2026-12-20. |
| [Maximum Product of Subsequences With an Alternating Sum Equal to K](https://leetcode.com/problems/maximum-product-of-subsequences-with-an-alternating-sum-equal-to-k/) | `LeetCode` | `Hard` | `maximumProductOfSubsequencesWithAnAlternatingSumEqualToK.js` | Key algorithmic application from Day 2026-12-20. |
| [Distribute Repeating Integers](https://leetcode.com/problems/distribute-repeating-integers/) | `LeetCode` | `Hard` | `distributeRepeatingIntegers.js` | Key algorithmic application from Day 2026-12-20. |
| [Count No-Zero Pairs That Sum to N](https://leetcode.com/problems/count-no-zero-pairs-that-sum-to-n/) | `LeetCode` | `Hard` | `countNoZeroPairsThatSumToN.js` | Key algorithmic application from Day 2026-12-20. |
| [Meeting Rooms III](https://leetcode.com/problems/meeting-rooms-iii/) | `LeetCode` | `Hard` | `meetingRoomsIII.js` | Key algorithmic application from Day 2026-12-20. |
| [Minimum Cost Good Caption](https://leetcode.com/problems/minimum-cost-good-caption/) | `LeetCode` | `Hard` | `minimumCostGoodCaption.js` | Key algorithmic application from Day 2026-12-20. |
| [Stone Game VIII](https://leetcode.com/problems/stone-game-viii/) | `LeetCode` | `Hard` | `stoneGameVIII.js` | Key algorithmic application from Day 2026-12-20. |
| [Minimum Operations to Make Elements Within K Subarrays Equal](https://leetcode.com/problems/minimum-operations-to-make-elements-within-k-subarrays-equal/) | `LeetCode` | `Hard` | `minimumOperationsToMakeElementsWithinKSubarraysEqual.js` | Key algorithmic application from Day 2026-12-20. |
| [Manhattan Distances of All Arrangements of Pieces](https://leetcode.com/problems/manhattan-distances-of-all-arrangements-of-pieces/) | `LeetCode` | `Hard` | `manhattanDistancesOfAllArrangementsOfPieces.js` | Key algorithmic application from Day 2026-12-20. |
| [Reduce to 1](https://www.codechef.com/problems/RED1) | `CodeChef` | `2050` | `reduceTo1.js` | Key algorithmic application from Day 2026-12-20. |
| [Minimum Colours (Easy)](https://www.codechef.com/problems/MINCOL) | `CodeChef` | `2050` | `minimumColoursEasy.js` | Key algorithmic application from Day 2026-12-20. |
| [Add to First](https://www.codechef.com/problems/ADDFIRST) | `CodeChef` | `2050` | `addToFirst.js` | Key algorithmic application from Day 2026-12-20. |
| [Range Minimum with Swaps](https://www.codechef.com/problems/RMWS) | `CodeChef` | `2050` | `rangeMinimumWithSwaps.js` | Key algorithmic application from Day 2026-12-20. |
| [Subtree Maximum Queries](https://www.codechef.com/problems/SBMQ) | `CodeChef` | `2050` | `subtreeMaximumQueries.js` | Key algorithmic application from Day 2026-12-20. |
| [Prefix-Suffix Pairs](https://www.codechef.com/problems/PRESUF) | `CodeChef` | `2050` | `prefixSuffixPairs.js` | Key algorithmic application from Day 2026-12-20. |
| [Banner Checksums (Easy)](https://www.codechef.com/problems/EXBANNER2) | `CodeChef` | `2050` | `bannerChecksumsEasy.js` | Key algorithmic application from Day 2026-12-20. |
| [Chef World](https://www.codechef.com/problems/CHEFWD) | `CodeChef` | `2049` | `chefWorld.js` | Key algorithmic application from Day 2026-12-20. |
| [Shift Score](https://www.codechef.com/problems/SHSC) | `CodeChef` | `2049` | `shiftScore.js` | Key algorithmic application from Day 2026-12-20. |
| [Avoiding M (Easy)](https://www.codechef.com/problems/AVOIDINGM) | `CodeChef` | `2048` | `avoidingMEasy.js` | Key algorithmic application from Day 2026-12-20. |
| [N Knights Problem](https://www.codechef.com/problems/KNIGHTS) | `CodeChef` | `2047` | `nKnightsProblem.js` | Key algorithmic application from Day 2026-12-20. |
| [Skiing](https://www.codechef.com/problems/SKIING) | `CodeChef` | `2047` | `skiing.js` | Key algorithmic application from Day 2026-12-20. |
| [Subsequences of Subsequences](https://www.codechef.com/problems/SUBSUB) | `CodeChef` | `2047` | `subsequencesOfSubsequences.js` | Key algorithmic application from Day 2026-12-20. |
| [Infinite OR Game](https://www.codechef.com/problems/LIKECS03) | `CodeChef` | `2046` | `infiniteOrGame.js` | Key algorithmic application from Day 2026-12-20. |
| [Chef and Circles](https://www.codechef.com/problems/CCIRCLES) | `CodeChef` | `2046` | `chefAndCircles.js` | Key algorithmic application from Day 2026-12-20. |
| [Weird Counting II](https://www.codechef.com/problems/WEIRD3) | `CodeChef` | `2046` | `weirdCountingIi.js` | Key algorithmic application from Day 2026-12-20. |
| [Optimal Sorting](https://www.codechef.com/problems/OPTSORT) | `CodeChef` | `2045` | `optimalSorting.js` | Key algorithmic application from Day 2026-12-20. |
| [Chef And Array Construction](https://www.codechef.com/problems/ARRCONS) | `CodeChef` | `2045` | `chefAndArrayConstruction.js` | Key algorithmic application from Day 2026-12-20. |
| [Counting Terms](https://www.codechef.com/problems/TERM) | `CodeChef` | `2044` | `countingTerms.js` | Key algorithmic application from Day 2026-12-20. |
| [Buggy algorithm](https://www.codechef.com/problems/E5) | `CodeChef` | `2043` | `buggyAlgorithm.js` | Key algorithmic application from Day 2026-12-20. |
| [Divide and conquer](https://www.codechef.com/problems/F6) | `CodeChef` | `2043` | `divideAndConquer.js` | Key algorithmic application from Day 2026-12-20. |
| [Paragraph Formatting](https://www.codechef.com/problems/H5) | `CodeChef` | `2043` | `paragraphFormatting.js` | Key algorithmic application from Day 2026-12-20. |
| [Balanced Walks](https://www.codechef.com/problems/BALANCED) | `CodeChef` | `2043` | `balancedWalks.js` | Key algorithmic application from Day 2026-12-20. |
| [Alok-nath and His Sanskars](https://www.codechef.com/problems/SANSKAR) | `CodeChef` | `2042` | `alokNathAndHisSanskars.js` | Key algorithmic application from Day 2026-12-20. |
| [Empire Business](https://www.codechef.com/problems/SOLDVAL) | `CodeChef` | `2042` | `empireBusiness.js` | Key algorithmic application from Day 2026-12-20. |
| [Equal Sum Groups](https://www.codechef.com/problems/EQSUMG) | `CodeChef` | `2042` | `equalSumGroups.js` | Key algorithmic application from Day 2026-12-20. |
| [Se7en](https://www.codechef.com/problems/F4) | `CodeChef` | `2041` | `se7en.js` | Key algorithmic application from Day 2026-12-20. |
| [Chef and Circle Run](https://www.codechef.com/problems/CHEFCRUN) | `CodeChef` | `2041` | `chefAndCircleRun.js` | Key algorithmic application from Day 2026-12-20. |
| [Puppy and Board](https://www.codechef.com/problems/TUZGMBR) | `CodeChef` | `2041` | `puppyAndBoard.js` | Key algorithmic application from Day 2026-12-20. |
| [Partition the Graph](https://www.codechef.com/problems/GRAPART) | `CodeChef` | `2041` | `partitionTheGraph.js` | Key algorithmic application from Day 2026-12-20. |
| [Symmetric Swaps](https://www.codechef.com/problems/SYMARRSWAP) | `CodeChef` | `2041` | `symmetricSwaps.js` | Key algorithmic application from Day 2026-12-20. |
| [XOR After Range Multiplication Queries II](https://leetcode.com/problems/xor-after-range-multiplication-queries-ii/) | `LeetCode` | `Hard` | `xORAfterRangeMultiplicationQueriesII.js` | Key algorithmic application from Day 2026-12-21. |
| [Nth Magical Number](https://leetcode.com/problems/nth-magical-number/) | `LeetCode` | `Hard` | `nthMagicalNumber.js` | Key algorithmic application from Day 2026-12-21. |
| [Longest Happy Prefix](https://leetcode.com/problems/longest-happy-prefix/) | `LeetCode` | `Hard` | `longestHappyPrefix.js` | Key algorithmic application from Day 2026-12-21. |
| [Unique Paths III](https://leetcode.com/problems/unique-paths-iii/) | `LeetCode` | `Hard` | `uniquePathsIII.js` | Key algorithmic application from Day 2026-12-21. |
| [Minimum Money Required Before Transactions](https://leetcode.com/problems/minimum-money-required-before-transactions/) | `LeetCode` | `Hard` | `minimumMoneyRequiredBeforeTransactions.js` | Key algorithmic application from Day 2026-12-21. |
| [Stone Game IV](https://leetcode.com/problems/stone-game-iv/) | `LeetCode` | `Hard` | `stoneGameIV.js` | Key algorithmic application from Day 2026-12-21. |
| [Maximum Subarray Sum After at Most K Swaps](https://leetcode.com/problems/maximum-subarray-sum-after-at-most-k-swaps/) | `LeetCode` | `Hard` | `maximumSubarraySumAfterAtMostKSwaps.js` | Key algorithmic application from Day 2026-12-21. |
| [Count Ways to Make Array With Product](https://leetcode.com/problems/count-ways-to-make-array-with-product/) | `LeetCode` | `Hard` | `countWaysToMakeArrayWithProduct.js` | Key algorithmic application from Day 2026-12-21. |
| [Count Beautiful Substrings II](https://leetcode.com/problems/count-beautiful-substrings-ii/) | `LeetCode` | `Hard` | `countBeautifulSubstringsII.js` | Key algorithmic application from Day 2026-12-21. |
| [Insert Delete GetRandom O(1) - Duplicates allowed](https://leetcode.com/problems/insert-delete-getrandom-o1-duplicates-allowed/) | `LeetCode` | `Hard` | `insertDeleteGetRandomO1DuplicatesAllowed.js` | Key algorithmic application from Day 2026-12-21. |
| [Maximum Sum of M Non-Overlapping Subarrays II](https://leetcode.com/problems/maximum-sum-of-m-non-overlapping-subarrays-ii/) | `LeetCode` | `Hard` | `maximumSumOfMNonOverlappingSubarraysII.js` | Key algorithmic application from Day 2026-12-21. |
| [Minimum Inversion Count in Subarrays of Fixed Length](https://leetcode.com/problems/minimum-inversion-count-in-subarrays-of-fixed-length/) | `LeetCode` | `Hard` | `minimumInversionCountInSubarraysOfFixedLength.js` | Key algorithmic application from Day 2026-12-21. |
| [Palindromic Subarray Sum](https://leetcode.com/problems/palindromic-subarray-sum/) | `LeetCode` | `Hard` | `palindromicSubarraySum.js` | Key algorithmic application from Day 2026-12-21. |
| [Minimum Cost Path With At Most K Turns](https://leetcode.com/problems/minimum-cost-path-with-at-most-k-turns/) | `LeetCode` | `Hard` | `minimumCostPathWithAtMostKTurns.js` | Key algorithmic application from Day 2026-12-21. |
| [Maximum Score From Grid Operations](https://leetcode.com/problems/maximum-score-from-grid-operations/) | `LeetCode` | `Hard` | `maximumScoreFromGridOperations.js` | Key algorithmic application from Day 2026-12-21. |
| [Longest Increasing Subsequence II](https://leetcode.com/problems/longest-increasing-subsequence-ii/) | `LeetCode` | `Hard` | `longestIncreasingSubsequenceII.js` | Key algorithmic application from Day 2026-12-21. |
| [Minimize the Maximum Adjacent Element Difference](https://leetcode.com/problems/minimize-the-maximum-adjacent-element-difference/) | `LeetCode` | `Hard` | `minimizeTheMaximumAdjacentElementDifference.js` | Key algorithmic application from Day 2026-12-21. |
| [The Skyline Problem](https://leetcode.com/problems/the-skyline-problem/) | `LeetCode` | `Hard` | `theSkylineProblem.js` | Key algorithmic application from Day 2026-12-21. |
| [Design a Text Editor](https://leetcode.com/problems/design-a-text-editor/) | `LeetCode` | `Hard` | `designATextEditor.js` | Key algorithmic application from Day 2026-12-21. |
| [Grid Illumination](https://leetcode.com/problems/grid-illumination/) | `LeetCode` | `Hard` | `gridIllumination.js` | Key algorithmic application from Day 2026-12-21. |
| [Minimum Number of String Groups Through Transformations](https://leetcode.com/problems/minimum-number-of-string-groups-through-transformations/) | `LeetCode` | `Hard` | `minimumNumberOfStringGroupsThroughTransformations.js` | Key algorithmic application from Day 2026-12-21. |
| [Maximize Active Section with Trade II](https://leetcode.com/problems/maximize-active-section-with-trade-ii/) | `LeetCode` | `Hard` | `maximizeActiveSectionWithTradeII.js` | Key algorithmic application from Day 2026-12-21. |
| [Orderly Queue](https://leetcode.com/problems/orderly-queue/) | `LeetCode` | `Hard` | `orderlyQueue.js` | Key algorithmic application from Day 2026-12-21. |
| [Earliest Possible Day of Full Bloom](https://leetcode.com/problems/earliest-possible-day-of-full-bloom/) | `LeetCode` | `Hard` | `earliestPossibleDayOfFullBloom.js` | Key algorithmic application from Day 2026-12-21. |
| [Check If It Is a Good Array](https://leetcode.com/problems/check-if-it-is-a-good-array/) | `LeetCode` | `Hard` | `checkIfItIsAGoodArray.js` | Key algorithmic application from Day 2026-12-21. |
| [Reachable Nodes In Subdivided Graph](https://leetcode.com/problems/reachable-nodes-in-subdivided-graph/) | `LeetCode` | `Hard` | `reachableNodesInSubdividedGraph.js` | Key algorithmic application from Day 2026-12-21. |
| [Minimum Operations to Make Character Frequencies Equal](https://leetcode.com/problems/minimum-operations-to-make-character-frequencies-equal/) | `LeetCode` | `Hard` | `minimumOperationsToMakeCharacterFrequenciesEqual.js` | Key algorithmic application from Day 2026-12-21. |
| [Count All Valid Pickup and Delivery Options](https://leetcode.com/problems/count-all-valid-pickup-and-delivery-options/) | `LeetCode` | `Hard` | `countAllValidPickupAndDeliveryOptions.js` | Key algorithmic application from Day 2026-12-21. |
| [Booking Concert Tickets in Groups](https://leetcode.com/problems/booking-concert-tickets-in-groups/) | `LeetCode` | `Hard` | `bookingConcertTicketsInGroups.js` | Key algorithmic application from Day 2026-12-21. |
| [ Check if There Is a Valid Parentheses String Path](https://leetcode.com/problems/check-if-there-is-a-valid-parentheses-string-path/) | `LeetCode` | `Hard` | `checkIfThereIsAValidParenthesesStringPath.js` | Key algorithmic application from Day 2026-12-21. |
| [A Wonderful Chocolate](https://www.codechef.com/problems/CBARS) | `CodeChef` | `2100` | `aWonderfulChocolate.js` | Key algorithmic application from Day 2026-12-21. |
| [Friends Meeting](https://www.codechef.com/problems/FRIEMEET) | `CodeChef` | `2100` | `friendsMeeting.js` | Key algorithmic application from Day 2026-12-21. |
| [Parallel Computing](https://www.codechef.com/problems/PARALLEL) | `CodeChef` | `2099` | `parallelComputing.js` | Key algorithmic application from Day 2026-12-21. |
| [Kamehameha](https://www.codechef.com/problems/KMHAMHA) | `CodeChef` | `2099` | `kamehameha.js` | Key algorithmic application from Day 2026-12-21. |
| [Maxim and Progressions](https://www.codechef.com/problems/MAXPR) | `CodeChef` | `2098` | `maximAndProgressions.js` | Key algorithmic application from Day 2026-12-21. |
| [LCM Mania](https://www.codechef.com/problems/LCMMANIA) | `CodeChef` | `2098` | `lcmMania.js` | Key algorithmic application from Day 2026-12-21. |
| [Cosine Partition Function](https://www.codechef.com/problems/PARCOS) | `CodeChef` | `2097` | `cosinePartitionFunction.js` | Key algorithmic application from Day 2026-12-21. |
| [Beats and Pieces](https://www.codechef.com/problems/BPS) | `CodeChef` | `2097` | `beatsAndPieces.js` | Key algorithmic application from Day 2026-12-21. |
| [The Lucky Draw](https://www.codechef.com/problems/D2) | `CodeChef` | `2096` | `theLuckyDraw.js` | Key algorithmic application from Day 2026-12-21. |
| [Can You Reach The End](https://www.codechef.com/problems/RECHEND) | `CodeChef` | `2095` | `canYouReachTheEnd.js` | Key algorithmic application from Day 2026-12-21. |
| [TripTastic](https://www.codechef.com/problems/TRPTSTIC) | `CodeChef` | `2095` | `triptastic.js` | Key algorithmic application from Day 2026-12-21. |
| [Congruent triangles](https://www.codechef.com/problems/H3) | `CodeChef` | `2094` | `congruentTriangles.js` | Key algorithmic application from Day 2026-12-21. |
| [Full Path Eraser](https://www.codechef.com/problems/FPE) | `CodeChef` | `2094` | `fullPathEraser.js` | Key algorithmic application from Day 2026-12-21. |
| [Sum of Subarrays Again](https://www.codechef.com/problems/SUMSUBARR) | `CodeChef` | `2094` | `sumOfSubarraysAgain.js` | Key algorithmic application from Day 2026-12-21. |
| [Little Elephant and Product](https://www.codechef.com/problems/LUCKY8) | `CodeChef` | `2093` | `littleElephantAndProduct.js` | Key algorithmic application from Day 2026-12-21. |
| [Graph Cost](https://www.codechef.com/problems/GRAPHCOST) | `CodeChef` | `2093` | `graphCost.js` | Key algorithmic application from Day 2026-12-21. |
| [Prime Permutations](https://www.codechef.com/problems/PPERM) | `CodeChef` | `2092` | `primePermutations.js` | Key algorithmic application from Day 2026-12-21. |
| [Twos and Zeros](https://www.codechef.com/problems/TWOZERO) | `CodeChef` | `2092` | `twosAndZeros.js` | Key algorithmic application from Day 2026-12-21. |
| [Lent Money](https://www.codechef.com/problems/LENTMO) | `CodeChef` | `2091` | `lentMoney.js` | Key algorithmic application from Day 2026-12-21. |
| [C - Mission Gotham](https://www.codechef.com/problems/GOTHAM) | `CodeChef` | `2090` | `cMissionGotham.js` | Key algorithmic application from Day 2026-12-21. |
| [Introverts](https://www.codechef.com/problems/INTROVERTS) | `CodeChef` | `2090` | `introverts.js` | Key algorithmic application from Day 2026-12-21. |
| [Monochrome Minimization (Easy)](https://www.codechef.com/problems/MONOCMNEZ) | `CodeChef` | `2090` | `monochromeMinimizationEasy.js` | Key algorithmic application from Day 2026-12-21. |
| [Simple Sum](https://www.codechef.com/problems/SMPLSUM) | `CodeChef` | `2089` | `simpleSum.js` | Key algorithmic application from Day 2026-12-21. |
| [Segment Three](https://www.codechef.com/problems/SEGTHREE) | `CodeChef` | `2089` | `segmentThree.js` | Key algorithmic application from Day 2026-12-21. |
| [Restock](https://www.codechef.com/problems/RESTOCK) | `CodeChef` | `2088` | `restock.js` | Key algorithmic application from Day 2026-12-21. |
| [Playing with Numbers](https://www.codechef.com/problems/SJ1) | `CodeChef` | `2087` | `playingWithNumbers.js` | Key algorithmic application from Day 2026-12-21. |
| [Three Points](https://www.codechef.com/problems/THREEPTS) | `CodeChef` | `2087` | `threePoints.js` | Key algorithmic application from Day 2026-12-21. |
| [Equivalent Numbers](https://www.codechef.com/problems/EQUIVALENT) | `CodeChef` | `2087` | `equivalentNumbers.js` | Key algorithmic application from Day 2026-12-21. |
| [Travelling Salesman Again !](https://www.codechef.com/problems/TSPAGAIN) | `CodeChef` | `2085` | `travellingSalesmanAgain.js` | Key algorithmic application from Day 2026-12-21. |
| [Rae Taylor and Trees (hard version)](https://codeforces.com/problemset/problem/2171/F) | `Codeforces` | `1600` | `raeTaylorAndTreesHardVersion.js` | Key algorithmic application from Day 2026-12-21. |
| [Rae Taylor and Trees (easy version)](https://codeforces.com/problemset/problem/2171/D) | `Codeforces` | `1400` | `raeTaylorAndTreesEasyVersion.js` | Key algorithmic application from Day 2026-12-21. |
| [Removal of a Sequence (Easy Version)](https://codeforces.com/problemset/problem/2169/D1) | `Codeforces` | `1500` | `removalOfASequenceEasyVersion.js` | Key algorithmic application from Day 2026-12-21. |
| [khba Loves to Sleep!](https://codeforces.com/problemset/problem/2167/E) | `Codeforces` | `1600` | `khbaLovesToSleep.js` | Key algorithmic application from Day 2026-12-21. |
| [Meximum Array 2](https://codeforces.com/problemset/problem/2157/C) | `Codeforces` | `1400` | `meximumArray2.js` | Key algorithmic application from Day 2026-12-21. |
| [The Ancient Wizards' Capes](https://codeforces.com/problemset/problem/2155/C) | `Codeforces` | `1600` | `theAncientWizardsCapes.js` | Key algorithmic application from Day 2026-12-21. |
| [No Cost Too Great (Easy Version)](https://codeforces.com/problemset/problem/2154/C1) | `Codeforces` | `1400` | `noCostTooGreatEasyVersion.js` | Key algorithmic application from Day 2026-12-21. |
| [Symmetrical Polygons](https://codeforces.com/problemset/problem/2153/C) | `Codeforces` | `1500` | `symmetricalPolygons.js` | Key algorithmic application from Day 2026-12-21. |
| [Incremental Path](https://codeforces.com/problemset/problem/2150/A) | `Codeforces` | `1300` | `incrementalPath.js` | Key algorithmic application from Day 2026-12-21. |
| [Maximize Grid Happiness](https://leetcode.com/problems/maximize-grid-happiness/) | `LeetCode` | `Hard` | `maximizeGridHappiness.js` | Key algorithmic application from Day 2026-12-22. |
| [Earliest Second to Mark Indices II](https://leetcode.com/problems/earliest-second-to-mark-indices-ii/) | `LeetCode` | `Hard` | `earliestSecondToMarkIndicesII.js` | Key algorithmic application from Day 2026-12-22. |
| [Total Characters in String After Transformations II](https://leetcode.com/problems/total-characters-in-string-after-transformations-ii/) | `LeetCode` | `Hard` | `totalCharactersInStringAfterTransformationsII.js` | Key algorithmic application from Day 2026-12-22. |
| [Maximize Consecutive Elements in an Array After Modification](https://leetcode.com/problems/maximize-consecutive-elements-in-an-array-after-modification/) | `LeetCode` | `Hard` | `maximizeConsecutiveElementsInAnArrayAfterModification.js` | Key algorithmic application from Day 2026-12-22. |
| [GCD Sort of an Array](https://leetcode.com/problems/gcd-sort-of-an-array/) | `LeetCode` | `Hard` | `gCDSortOfAnArray.js` | Key algorithmic application from Day 2026-12-22. |
| [Number of Ways to Form a Target String Given a Dictionary](https://leetcode.com/problems/number-of-ways-to-form-a-target-string-given-a-dictionary/) | `LeetCode` | `Hard` | `numberOfWaysToFormATargetStringGivenADictionary.js` | Key algorithmic application from Day 2026-12-22. |
| [Minimum Total Cost to Make Arrays Unequal](https://leetcode.com/problems/minimum-total-cost-to-make-arrays-unequal/) | `LeetCode` | `Hard` | `minimumTotalCostToMakeArraysUnequal.js` | Key algorithmic application from Day 2026-12-22. |
| [Count Almost Equal Pairs II](https://leetcode.com/problems/count-almost-equal-pairs-ii/) | `LeetCode` | `Hard` | `countAlmostEqualPairsII.js` | Key algorithmic application from Day 2026-12-22. |
| [Minimum Time to Reach Target With Limited Power](https://leetcode.com/problems/minimum-time-to-reach-target-with-limited-power/) | `LeetCode` | `Hard` | `minimumTimeToReachTargetWithLimitedPower.js` | Key algorithmic application from Day 2026-12-22. |
| [Minimum Number of Operations to Make Array Continuous](https://leetcode.com/problems/minimum-number-of-operations-to-make-array-continuous/) | `LeetCode` | `Hard` | `minimumNumberOfOperationsToMakeArrayContinuous.js` | Key algorithmic application from Day 2026-12-22. |
| [Permutations IV](https://leetcode.com/problems/permutations-iv/) | `LeetCode` | `Hard` | `permutationsIV.js` | Key algorithmic application from Day 2026-12-22. |
| [Peaks in Array II](https://leetcode.com/problems/peaks-in-array-ii/) | `LeetCode` | `Hard` | `peaksInArrayII.js` | Key algorithmic application from Day 2026-12-22. |
| [Minimum Cost Path with Teleportations](https://leetcode.com/problems/minimum-cost-path-with-teleportations/) | `LeetCode` | `Hard` | `minimumCostPathWithTeleportations.js` | Key algorithmic application from Day 2026-12-22. |
| [Maximum Score of a Good Subarray](https://leetcode.com/problems/maximum-score-of-a-good-subarray/) | `LeetCode` | `Hard` | `maximumScoreOfAGoodSubarray.js` | Key algorithmic application from Day 2026-12-22. |
| [Count Sequences to K](https://leetcode.com/problems/count-sequences-to-k/) | `LeetCode` | `Hard` | `countSequencesToK.js` | Key algorithmic application from Day 2026-12-22. |
| [Find the Maximum Sequence Value of Array](https://leetcode.com/problems/find-the-maximum-sequence-value-of-array/) | `LeetCode` | `Hard` | `findTheMaximumSequenceValueOfArray.js` | Key algorithmic application from Day 2026-12-22. |
| [Sum of Subarray Extremum Ratios IV](https://leetcode.com/problems/sum-of-subarray-extremum-ratios-iv/) | `LeetCode` | `Hard` | `sumOfSubarrayExtremumRatiosIV.js` | Key algorithmic application from Day 2026-12-22. |
| [Find the Maximum Length of a Good Subsequence II](https://leetcode.com/problems/find-the-maximum-length-of-a-good-subsequence-ii/) | `LeetCode` | `Hard` | `findTheMaximumLengthOfAGoodSubsequenceII.js` | Key algorithmic application from Day 2026-12-22. |
| [Create Maximum Number](https://leetcode.com/problems/create-maximum-number/) | `LeetCode` | `Hard` | `createMaximumNumber.js` | Key algorithmic application from Day 2026-12-22. |
| [Network Recovery Pathways](https://leetcode.com/problems/network-recovery-pathways/) | `LeetCode` | `Hard` | `networkRecoveryPathways.js` | Key algorithmic application from Day 2026-12-22. |
| [Minimum Insertion Steps to Make a String Palindrome](https://leetcode.com/problems/minimum-insertion-steps-to-make-a-string-palindrome/) | `LeetCode` | `Hard` | `minimumInsertionStepsToMakeAStringPalindrome.js` | Key algorithmic application from Day 2026-12-22. |
| [Subsequences with a Unique Middle Mode I](https://leetcode.com/problems/subsequences-with-a-unique-middle-mode-i/) | `LeetCode` | `Hard` | `subsequencesWithAUniqueMiddleModeI.js` | Key algorithmic application from Day 2026-12-22. |
| [Maximize Number of Nice Divisors](https://leetcode.com/problems/maximize-number-of-nice-divisors/) | `LeetCode` | `Hard` | `maximizeNumberOfNiceDivisors.js` | Key algorithmic application from Day 2026-12-22. |
| [Count Different Palindromic Subsequences](https://leetcode.com/problems/count-different-palindromic-subsequences/) | `LeetCode` | `Hard` | `countDifferentPalindromicSubsequences.js` | Key algorithmic application from Day 2026-12-22. |
| [Perfect Rectangle](https://leetcode.com/problems/perfect-rectangle/) | `LeetCode` | `Hard` | `perfectRectangle.js` | Key algorithmic application from Day 2026-12-22. |
| [Longest Subarray Divisible by K with At Most One Negation II](https://leetcode.com/problems/longest-subarray-divisible-by-k-with-at-most-one-negation-ii/) | `LeetCode` | `Hard` | `longestSubarrayDivisibleByKWithAtMostOneNegationII.js` | Key algorithmic application from Day 2026-12-22. |
| [Maximum AND Sum of Array](https://leetcode.com/problems/maximum-and-sum-of-array/) | `LeetCode` | `Hard` | `maximumANDSumOfArray.js` | Key algorithmic application from Day 2026-12-22. |
| [Maximum Balanced Subsequence Sum](https://leetcode.com/problems/maximum-balanced-subsequence-sum/) | `LeetCode` | `Hard` | `maximumBalancedSubsequenceSum.js` | Key algorithmic application from Day 2026-12-22. |
| [Number of Integers With Popcount-Depth Equal to K I](https://leetcode.com/problems/number-of-integers-with-popcount-depth-equal-to-k-i/) | `LeetCode` | `Hard` | `numberOfIntegersWithPopcountDepthEqualToKI.js` | Key algorithmic application from Day 2026-12-22. |
| [Greatest Common Divisor Traversal](https://leetcode.com/problems/greatest-common-divisor-traversal/) | `LeetCode` | `Hard` | `greatestCommonDivisorTraversal.js` | Key algorithmic application from Day 2026-12-22. |
| [Count Subarrays With Even Odd Ratio II](https://leetcode.com/problems/count-subarrays-with-even-odd-ratio-ii/) | `LeetCode` | `Hard` | `countSubarraysWithEvenOddRatioII.js` | Key algorithmic application from Day 2026-12-22. |
| [Count the Number of Infection Sequences](https://leetcode.com/problems/count-the-number-of-infection-sequences/) | `LeetCode` | `Hard` | `countTheNumberOfInfectionSequences.js` | Key algorithmic application from Day 2026-12-22. |
| [Create Components With Same Value](https://leetcode.com/problems/create-components-with-same-value/) | `LeetCode` | `Hard` | `createComponentsWithSameValue.js` | Key algorithmic application from Day 2026-12-22. |
| [Love Squares Hate Cubes](https://www.codechef.com/problems/SQRTCBRT) | `CodeChef` | `2150` | `loveSquaresHateCubes.js` | Key algorithmic application from Day 2026-12-22. |
| [I - Suffix Array](https://www.codechef.com/problems/SUFFIXARR) | `CodeChef` | `2150` | `iSuffixArray.js` | Key algorithmic application from Day 2026-12-22. |
| [C - XOR LCM](https://www.codechef.com/problems/ICPC25P3TMP) | `CodeChef` | `2150` | `cXorLcm.js` | Key algorithmic application from Day 2026-12-22. |
| [Deleting Substrings](https://www.codechef.com/problems/DELSUB2) | `CodeChef` | `2150` | `deletingSubstrings.js` | Key algorithmic application from Day 2026-12-22. |
| [Sereja and Data Structures](https://www.codechef.com/problems/SEREJA) | `CodeChef` | `2149` | `serejaAndDataStructures.js` | Key algorithmic application from Day 2026-12-22. |
| [OneTwo](https://www.codechef.com/problems/OETW) | `CodeChef` | `2149` | `onetwo.js` | Key algorithmic application from Day 2026-12-22. |
| [Chef and Divisor Tree](https://www.codechef.com/problems/CHEFDIV) | `CodeChef` | `2148` | `chefAndDivisorTree.js` | Key algorithmic application from Day 2026-12-22. |
| [Swapping to Palindrome](https://www.codechef.com/problems/SWAPPALI) | `CodeChef` | `2147` | `swappingToPalindrome.js` | Key algorithmic application from Day 2026-12-22. |
| [Photo Exchange (Hard)](https://www.codechef.com/problems/PHOTOEXCH2) | `CodeChef` | `2146` | `photoExchangeHard.js` | Key algorithmic application from Day 2026-12-22. |
| [Different Subarrays Rearrange](https://www.codechef.com/problems/DIFSUBARRAYS) | `CodeChef` | `2145` | `differentSubarraysRearrange.js` | Key algorithmic application from Day 2026-12-22. |
| [Interesting Array](https://www.codechef.com/problems/INTARR) | `CodeChef` | `2145` | `interestingArray.js` | Key algorithmic application from Day 2026-12-22. |
| [B - Candy Love](https://www.codechef.com/problems/BIT2B) | `CodeChef` | `2143` | `bCandyLove.js` | Key algorithmic application from Day 2026-12-22. |
| [Chef and Functions](https://www.codechef.com/problems/FUNC) | `CodeChef` | `2141` | `chefAndFunctions.js` | Key algorithmic application from Day 2026-12-22. |
| [Asymmetric Cookies](https://www.codechef.com/problems/ASYMEAT) | `CodeChef` | `2141` | `asymmetricCookies.js` | Key algorithmic application from Day 2026-12-22. |
| [K - balanced string](https://www.codechef.com/problems/KBALANCE) | `CodeChef` | `2140` | `kBalancedString.js` | Key algorithmic application from Day 2026-12-22. |
| [Devu And Churu](https://www.codechef.com/problems/DCGAME) | `CodeChef` | `2139` | `devuAndChuru.js` | Key algorithmic application from Day 2026-12-22. |
| [Bear and Species](https://www.codechef.com/problems/SPECIES) | `CodeChef` | `2139` | `bearAndSpecies.js` | Key algorithmic application from Day 2026-12-22. |
| [Chef and Prime Queries](https://www.codechef.com/problems/PRMQ) | `CodeChef` | `2138` | `chefAndPrimeQueries.js` | Key algorithmic application from Day 2026-12-22. |
| [Signature](https://www.codechef.com/problems/SIGNTURE) | `CodeChef` | `2138` | `signature.js` | Key algorithmic application from Day 2026-12-22. |
| [Mod and Make Y](https://www.codechef.com/problems/MODMAKEY) | `CodeChef` | `2138` | `modAndMakeY.js` | Key algorithmic application from Day 2026-12-22. |
| [Binary Flipping (Easy)](https://www.codechef.com/problems/BINFLIP1) | `CodeChef` | `2137` | `binaryFlippingEasy.js` | Key algorithmic application from Day 2026-12-22. |
| [Roads in Chefland](https://www.codechef.com/problems/CROADS) | `CodeChef` | `2136` | `roadsInChefland.js` | Key algorithmic application from Day 2026-12-22. |
| [Swapping mismatches](https://www.codechef.com/problems/C1) | `CodeChef` | `2135` | `swappingMismatches.js` | Key algorithmic application from Day 2026-12-22. |
| [Retrieve back the Array](https://www.codechef.com/problems/XORED) | `CodeChef` | `2134` | `retrieveBackTheArray.js` | Key algorithmic application from Day 2026-12-22. |
| [Professor X and Grouping of Numbers](https://www.codechef.com/problems/CHEFGRUP) | `CodeChef` | `2133` | `professorXAndGroupingOfNumbers.js` | Key algorithmic application from Day 2026-12-22. |
| [Chef and Sorting](https://www.codechef.com/problems/PCJ18E) | `CodeChef` | `2133` | `chefAndSorting.js` | Key algorithmic application from Day 2026-12-22. |
| [Firdavs and Planet F](https://www.codechef.com/problems/FAPF) | `CodeChef` | `2132` | `firdavsAndPlanetF.js` | Key algorithmic application from Day 2026-12-22. |
| [Array Graph](https://www.codechef.com/problems/ARRGRAPH6) | `CodeChef` | `2131` | `arrayGraph.js` | Key algorithmic application from Day 2026-12-22. |
| [Game (Hard)](https://www.codechef.com/problems/GAMEHD) | `CodeChef` | `2130` | `gameHard.js` | Key algorithmic application from Day 2026-12-22. |
| [Lucky Balance](https://www.codechef.com/problems/LUCKY9) | `CodeChef` | `2129` | `luckyBalance.js` | Key algorithmic application from Day 2026-12-22. |
| [A Story with Strings](https://www.codechef.com/problems/SSTORY) | `CodeChef` | `2129` | `aStoryWithStrings.js` | Key algorithmic application from Day 2026-12-22. |
| [Mexification](https://codeforces.com/problemset/problem/2137/E) | `Codeforces` | `1500` | `mexification.js` | Key algorithmic application from Day 2026-12-22. |
| [From 1 to Infinity](https://codeforces.com/problemset/problem/2132/D) | `Codeforces` | `1600` | `from1ToInfinity.js` | Key algorithmic application from Day 2026-12-22. |
| [Sponsor of Your Problems](https://codeforces.com/problemset/problem/2121/E) | `Codeforces` | `1500` | `sponsorOfYourProblems.js` | Key algorithmic application from Day 2026-12-22. |
| [Come a Little Closer](https://codeforces.com/problemset/problem/2114/D) | `Codeforces` | `1400` | `comeALittleCloser.js` | Key algorithmic application from Day 2026-12-22. |
| [Creating a Schedule](https://codeforces.com/problemset/problem/2111/D) | `Codeforces` | `1400` | `creatingASchedule.js` | Key algorithmic application from Day 2026-12-22. |
| [Neo's Escape](https://codeforces.com/problemset/problem/2108/C) | `Codeforces` | `1500` | `neoSEscape.js` | Key algorithmic application from Day 2026-12-22. |
| [Median Splits](https://codeforces.com/problemset/problem/2103/C) | `Codeforces` | `1600` | `medianSplits.js` | Key algorithmic application from Day 2026-12-22. |
| [Disappearing Permutation](https://codeforces.com/problemset/problem/2086/C) | `Codeforces` | `1300` | `disappearingPermutation.js` | Key algorithmic application from Day 2026-12-22. |
| [Counting Points](https://codeforces.com/problemset/problem/2074/D) | `Codeforces` | `1400` | `countingPoints.js` | Key algorithmic application from Day 2026-12-22. |
| [Streak Count](https://www.codechef.com/problems/STRKCNT) | `CodeChef` | `1009 (DSAMONDAY034)` | `streakCount.js` | Single-pass tracking of longest contiguous run of strictly positive days for each player; compare max streaks for `TARA` / `NEEL` / `DRAW`. |
| [Mode of Frequencies](https://www.codechef.com/problems/MDFRQ) | `CodeChef` | `1234 (DSAMONDAY034)` | `modeOfFrequencies.js` | Two-level frequency count: count occurrences of each present value, then count how many distinct values share each non-zero frequency and break ties by smallest frequency. |
| [Count Valid Substrings II](https://leetcode.com/problems/count-valid-substrings-ii/) | `LeetCode` | `Medium` | `countValidSubstringsII.js` | Key algorithmic application from Day 2026-12-23. |
| [Count Pairs With Equal Digit Sum and Index Gap](https://leetcode.com/problems/count-pairs-with-equal-digit-sum-and-index-gap/) | `LeetCode` | `Medium` | `countPairsWithEqualDigitSumAndIndexGap.js` | Key algorithmic application from Day 2026-12-23. |
| [Distinct Points Reachable After Substring Removal](https://leetcode.com/problems/distinct-points-reachable-after-substring-removal/) | `LeetCode` | `Medium` | `distinctPointsReachableAfterSubstringRemoval.js` | Key algorithmic application from Day 2026-12-23. |
| [Remove Elements by Type and Color](https://leetcode.com/problems/remove-elements-by-type-and-color/) | `LeetCode` | `Medium` | `removeElementsByTypeAndColor.js` | Key algorithmic application from Day 2026-12-23. |
| [Simple Bank System](https://leetcode.com/problems/simple-bank-system/) | `LeetCode` | `Medium` | `simpleBankSystem.js` | Key algorithmic application from Day 2026-12-23. |
| [Number of Intersecting Interval Pairs II](https://leetcode.com/problems/number-of-intersecting-interval-pairs-ii/) | `LeetCode` | `Medium` | `numberOfIntersectingIntervalPairsII.js` | Key algorithmic application from Day 2026-12-23. |
| [Find Root of a Colored Tree](https://leetcode.com/problems/find-root-of-a-colored-tree/) | `LeetCode` | `Medium` | `findRootOfAColoredTree.js` | Key algorithmic application from Day 2026-12-23. |
| [Sum of Decoded Numbers](https://leetcode.com/problems/sum-of-decoded-numbers/) | `LeetCode` | `Medium` | `sumOfDecodedNumbers.js` | Key algorithmic application from Day 2026-12-23. |
| [Sum of GCD of Formed Pairs](https://leetcode.com/problems/sum-of-gcd-of-formed-pairs/) | `LeetCode` | `Medium` | `sumOfGCDOfFormedPairs.js` | Key algorithmic application from Day 2026-12-23. |
| [Subsequence Sum After Capping Elements](https://leetcode.com/problems/subsequence-sum-after-capping-elements/) | `LeetCode` | `Medium` | `subsequenceSumAfterCappingElements.js` | Key algorithmic application from Day 2026-12-23. |
| [Minimum Operations to Make Mountain Array I](https://leetcode.com/problems/minimum-operations-to-make-mountain-array-i/) | `LeetCode` | `Medium` | `minimumOperationsToMakeMountainArrayI.js` | Key algorithmic application from Day 2026-12-23. |
| [Maximum Score After Binary Swaps](https://leetcode.com/problems/maximum-score-after-binary-swaps/) | `LeetCode` | `Medium` | `maximumScoreAfterBinarySwaps.js` | Key algorithmic application from Day 2026-12-23. |
| [Frequency Balance Subarray](https://leetcode.com/problems/frequency-balance-subarray/) | `LeetCode` | `Medium` | `frequencyBalanceSubarray.js` | Key algorithmic application from Day 2026-12-23. |
| [Maximum Total Value of Covered Indices](https://leetcode.com/problems/maximum-total-value-of-covered-indices/) | `LeetCode` | `Medium` | `maximumTotalValueOfCoveredIndices.js` | Key algorithmic application from Day 2026-12-23. |
| [Partition Array into Two Equal Product Subsets](https://leetcode.com/problems/partition-array-into-two-equal-product-subsets/) | `LeetCode` | `Medium` | `partitionArrayIntoTwoEqualProductSubsets.js` | Key algorithmic application from Day 2026-12-23. |
| [Sum of Subarray Extremum Ratios III](https://leetcode.com/problems/sum-of-subarray-extremum-ratios-iii/) | `LeetCode` | `Medium` | `sumOfSubarrayExtremumRatiosIII.js` | Key algorithmic application from Day 2026-12-23. |
| [Minimum Time to Visit Disappearing Nodes](https://leetcode.com/problems/minimum-time-to-visit-disappearing-nodes/) | `LeetCode` | `Medium` | `minimumTimeToVisitDisappearingNodes.js` | Key algorithmic application from Day 2026-12-23. |
| [Minimum Range After Sum Operations](https://leetcode.com/problems/minimum-range-after-sum-operations/) | `LeetCode` | `Medium` | `minimumRangeAfterSumOperations.js` | Key algorithmic application from Day 2026-12-23. |
| [Longest Uploaded Prefix](https://leetcode.com/problems/longest-uploaded-prefix/) | `LeetCode` | `Medium` | `longestUploadedPrefix.js` | Key algorithmic application from Day 2026-12-23. |
| [Minimize the Maximum Value of GCD-Connected Array](https://leetcode.com/problems/minimize-the-maximum-value-of-gcd-connected-array/) | `LeetCode` | `Medium` | `minimizeTheMaximumValueOfGCDConnectedArray.js` | Key algorithmic application from Day 2026-12-23. |
| [Longest Subarray With at Most K Distinct Prime Factors](https://leetcode.com/problems/longest-subarray-with-at-most-k-distinct-prime-factors/) | `LeetCode` | `Medium` | `longestSubarrayWithAtMostKDistinctPrimeFactors.js` | Key algorithmic application from Day 2026-12-23. |
| [Total Cost to Hire K Workers](https://leetcode.com/problems/total-cost-to-hire-k-workers/) | `LeetCode` | `Medium` | `totalCostToHireKWorkers.js` | Key algorithmic application from Day 2026-12-23. |
| [Minimum Operations to Make the Integer Zero](https://leetcode.com/problems/minimum-operations-to-make-the-integer-zero/) | `LeetCode` | `Medium` | `minimumOperationsToMakeTheIntegerZero.js` | Key algorithmic application from Day 2026-12-23. |
| [Maximum Score With Switching and Decay Penalties I](https://leetcode.com/problems/maximum-score-with-switching-and-decay-penalties-i/) | `LeetCode` | `Medium` | `maximumScoreWithSwitchingAndDecayPenaltiesI.js` | Key algorithmic application from Day 2026-12-23. |
| [Valid Prefix Sum Rearrangement](https://leetcode.com/problems/valid-prefix-sum-rearrangement/) | `LeetCode` | `Medium` | `validPrefixSumRearrangement.js` | Key algorithmic application from Day 2026-12-23. |
| [Longest Subsequence With Prime Differences II](https://leetcode.com/problems/longest-subsequence-with-prime-differences-ii/) | `LeetCode` | `Medium` | `longestSubsequenceWithPrimeDifferencesII.js` | Key algorithmic application from Day 2026-12-23. |
| [Merge Close Characters](https://leetcode.com/problems/merge-close-characters/) | `LeetCode` | `Medium` | `mergeCloseCharacters.js` | Key algorithmic application from Day 2026-12-23. |
| [Distinct Edge Walk](https://www.codechef.com/problems/CSTWLK) | `CodeChef` | `1750` | `distinctEdgeWalk.js` | Key algorithmic application from Day 2026-12-23. |
| [Chef and math](https://www.codechef.com/problems/CHEFMATH) | `CodeChef` | `2200` | `chefAndMath.js` | Key algorithmic application from Day 2026-12-23. |
| [Crafty Coloring (Easy)](https://www.codechef.com/problems/CRCOLEZ) | `CodeChef` | `2199` | `craftyColoringEasy.js` | Key algorithmic application from Day 2026-12-23. |
| [Yalalovichik Numbers](https://www.codechef.com/problems/YVNUM) | `CodeChef` | `2198` | `yalalovichikNumbers.js` | Key algorithmic application from Day 2026-12-23. |
| [Magic Board](https://www.codechef.com/problems/MBOARD) | `CodeChef` | `2197` | `magicBoard.js` | Key algorithmic application from Day 2026-12-23. |
| [Chef and insomnia](https://www.codechef.com/problems/CHINSM) | `CodeChef` | `2197` | `chefAndInsomnia.js` | Key algorithmic application from Day 2026-12-23. |
| [From Zero to Infinity](https://www.codechef.com/problems/WEIRDO) | `CodeChef` | `2197` | `fromZeroToInfinity.js` | Key algorithmic application from Day 2026-12-23. |
| [Permutation AND](https://www.codechef.com/problems/PERMAND) | `CodeChef` | `2197` | `permutationAnd.js` | Key algorithmic application from Day 2026-12-23. |
| [Heroes of Magical Might](https://www.codechef.com/problems/N2) | `CodeChef` | `2196` | `heroesOfMagicalMight.js` | Key algorithmic application from Day 2026-12-23. |
| [Restore the Recipe](https://www.codechef.com/problems/RSRECIPE) | `CodeChef` | `2196` | `restoreTheRecipe.js` | Key algorithmic application from Day 2026-12-23. |
| [Chef and Universe](https://www.codechef.com/problems/CHEFUNI) | `CodeChef` | `2196` | `chefAndUniverse.js` | Key algorithmic application from Day 2026-12-23. |
| [Magician versus Chef 2](https://www.codechef.com/problems/MAGICHF2) | `CodeChef` | `2196` | `magicianVersusChef2.js` | Key algorithmic application from Day 2026-12-23. |
| [Circle of Chaos](https://www.codechef.com/problems/CIRCHAOS) | `CodeChef` | `2195` | `circleOfChaos.js` | Key algorithmic application from Day 2026-12-23. |
| [Pyramid Traversal](https://www.codechef.com/problems/PYRAMIDMOVES) | `CodeChef` | `2194` | `pyramidTraversal.js` | Key algorithmic application from Day 2026-12-23. |
| [Markers on a Tree (Hard)](https://www.codechef.com/problems/MARKTREEHD) | `CodeChef` | `2194` | `markersOnATreeHard.js` | Key algorithmic application from Day 2026-12-23. |
| [Snowy Hills](https://www.codechef.com/problems/SNWHLS) | `CodeChef` | `2194` | `snowyHills.js` | Key algorithmic application from Day 2026-12-23. |
| [Squares Game](https://www.codechef.com/problems/SQUAGAME) | `CodeChef` | `2193` | `squaresGame.js` | Key algorithmic application from Day 2026-12-23. |
| [Sorting Segments](https://www.codechef.com/problems/SORTSEGS) | `CodeChef` | `2193` | `sortingSegments.js` | Key algorithmic application from Day 2026-12-23. |
| [Sequence (Hard)](https://www.codechef.com/problems/SEQ2) | `CodeChef` | `2192` | `sequenceHard.js` | Key algorithmic application from Day 2026-12-23. |
| [Sardar and GCD](https://www.codechef.com/problems/DLTNODE) | `CodeChef` | `2190` | `sardarAndGcd.js` | Key algorithmic application from Day 2026-12-23. |
| [Mexy Array](https://www.codechef.com/problems/MEXYARR) | `CodeChef` | `2190` | `mexyArray.js` | Key algorithmic application from Day 2026-12-23. |
| [Chef And Easy Xor Queries](https://www.codechef.com/problems/CHEFEXQ) | `CodeChef` | `2189` | `chefAndEasyXorQueries.js` | Key algorithmic application from Day 2026-12-23. |
| [Chefina and Prefix Suffix Sums](https://www.codechef.com/problems/CHEFPSA) | `CodeChef` | `2189` | `chefinaAndPrefixSuffixSums.js` | Key algorithmic application from Day 2026-12-23. |
| [Base Plans](https://www.codechef.com/problems/UWCOI20D) | `CodeChef` | `2189` | `basePlans.js` | Key algorithmic application from Day 2026-12-23. |
| [Chef Game](https://www.codechef.com/problems/CHEFGM) | `CodeChef` | `2188` | `chefGame.js` | Key algorithmic application from Day 2026-12-23. |
| [Spread Spree](https://www.codechef.com/problems/SPREADCT) | `CodeChef` | `2188` | `spreadSpree.js` | Key algorithmic application from Day 2026-12-23. |
| [Second MEX](https://www.codechef.com/problems/SMEX) | `CodeChef` | `2188` | `secondMex.js` | Key algorithmic application from Day 2026-12-23. |
| [Longest non regular parentheses sub-sequence](https://www.codechef.com/problems/ANKPAREN) | `CodeChef` | `2187` | `longestNonRegularParenthesesSubSequence.js` | Key algorithmic application from Day 2026-12-23. |
| [Queries on a Binary Tree](https://www.codechef.com/problems/BINTREEQ) | `CodeChef` | `2187` | `queriesOnABinaryTree.js` | Key algorithmic application from Day 2026-12-23. |
| [Los Pollos Hermanos](https://www.codechef.com/problems/RRUN) | `CodeChef` | `2187` | `losPollosHermanos.js` | Key algorithmic application from Day 2026-12-23. |
| [Light Switches](https://codeforces.com/problemset/problem/1993/C) | `Codeforces` | `1400` | `lightSwitches.js` | Key algorithmic application from Day 2026-12-23. |
| [Test of Love](https://codeforces.com/problemset/problem/1992/D) | `Codeforces` | `1200` | `testOfLove.js` | Key algorithmic application from Day 2026-12-23. |
| [Mathematical Problem](https://codeforces.com/problemset/problem/1986/D) | `Codeforces` | `1400` | `mathematicalProblem.js` | Key algorithmic application from Day 2026-12-23. |
| [Corner Twist](https://codeforces.com/problemset/problem/1983/B) | `Codeforces` | `1200` | `cornerTwist.js` | Key algorithmic application from Day 2026-12-23. |
| [Inhabitant of the Deep Sea](https://codeforces.com/problemset/problem/1955/C) | `Codeforces` | `1300` | `inhabitantOfTheDeepSea.js` | Key algorithmic application from Day 2026-12-23. |
| [Make It Ugly](https://codeforces.com/problemset/problem/1954/B) | `Codeforces` | `1200` | `makeItUgly.js` | Key algorithmic application from Day 2026-12-23. |
| [Nearly Shortest Repeating Substring](https://codeforces.com/problemset/problem/1950/E) | `Codeforces` | `1500` | `nearlyShortestRepeatingSubstring.js` | Key algorithmic application from Day 2026-12-23. |
| [Minimum Number of Seconds to Make Mountain Height Zero](https://leetcode.com/problems/minimum-number-of-seconds-to-make-mountain-height-zero/) | `LeetCode` | `Medium` | `minimumNumberOfSecondsToMakeMountainHeightZero.js` | Key algorithmic application from Day 2026-12-24. |
| [Concatenation of Consecutive Binary Numbers](https://leetcode.com/problems/concatenation-of-consecutive-binary-numbers/) | `LeetCode` | `Medium` | `concatenationOfConsecutiveBinaryNumbers.js` | Key algorithmic application from Day 2026-12-24. |
| [Transform Array to All Equal Elements](https://leetcode.com/problems/transform-array-to-all-equal-elements/) | `LeetCode` | `Medium` | `transformArrayToAllEqualElements.js` | Key algorithmic application from Day 2026-12-24. |
| [Count Valid K-Distance Strings](https://leetcode.com/problems/count-valid-k-distance-strings/) | `LeetCode` | `Medium` | `countValidKDistanceStrings.js` | Key algorithmic application from Day 2026-12-24. |
| [Report Spam Message](https://leetcode.com/problems/report-spam-message/) | `LeetCode` | `Medium` | `reportSpamMessage.js` | Key algorithmic application from Day 2026-12-24. |
| [Sum of Primes Between Number and Its Reverse](https://leetcode.com/problems/sum-of-primes-between-number-and-its-reverse/) | `LeetCode` | `Medium` | `sumOfPrimesBetweenNumberAndItsReverse.js` | Key algorithmic application from Day 2026-12-24. |
| [Tuple with Same Product](https://leetcode.com/problems/tuple-with-same-product/) | `LeetCode` | `Medium` | `tupleWithSameProduct.js` | Key algorithmic application from Day 2026-12-24. |
| [Count Pairs of Points With Distance k](https://leetcode.com/problems/count-pairs-of-points-with-distance-k/) | `LeetCode` | `Medium` | `countPairsOfPointsWithDistanceK.js` | Key algorithmic application from Day 2026-12-24. |
| [Angles of a Triangle](https://leetcode.com/problems/angles-of-a-triangle/) | `LeetCode` | `Medium` | `anglesOfATriangle.js` | Key algorithmic application from Day 2026-12-24. |
| [Number of Perfect Pairs](https://leetcode.com/problems/number-of-perfect-pairs/) | `LeetCode` | `Medium` | `numberOfPerfectPairs.js` | Key algorithmic application from Day 2026-12-24. |
| [Count Valid Sequences](https://leetcode.com/problems/count-valid-sequences/) | `LeetCode` | `Medium` | `countValidSequences.js` | Key algorithmic application from Day 2026-12-24. |
| [Number of Centered Subarrays](https://leetcode.com/problems/number-of-centered-subarrays/) | `LeetCode` | `Medium` | `numberOfCenteredSubarrays.js` | Key algorithmic application from Day 2026-12-24. |
| [Resulting String After Adjacent Removals](https://leetcode.com/problems/resulting-string-after-adjacent-removals/) | `LeetCode` | `Medium` | `resultingStringAfterAdjacentRemovals.js` | Key algorithmic application from Day 2026-12-24. |
| [Find the Minimum Possible Sum of a Beautiful Array](https://leetcode.com/problems/find-the-minimum-possible-sum-of-a-beautiful-array/) | `LeetCode` | `Medium` | `findTheMinimumPossibleSumOfABeautifulArray.js` | Key algorithmic application from Day 2026-12-24. |
| [Minimize Result by Adding Parentheses to Expression](https://leetcode.com/problems/minimize-result-by-adding-parentheses-to-expression/) | `LeetCode` | `Medium` | `minimizeResultByAddingParenthesesToExpression.js` | Key algorithmic application from Day 2026-12-24. |
| [Minimum Rectangles to Cover Points](https://leetcode.com/problems/minimum-rectangles-to-cover-points/) | `LeetCode` | `Medium` | `minimumRectanglesToCoverPoints.js` | Key algorithmic application from Day 2026-12-24. |
| [Maximize Y‑Sum by Picking a Triplet of Distinct X‑Values](https://leetcode.com/problems/maximize-ysum-by-picking-a-triplet-of-distinct-xvalues/) | `LeetCode` | `Medium` | `maximizeYSumByPickingATripletOfDistinctXValues.js` | Key algorithmic application from Day 2026-12-24. |
| [Maximum Amount of Money Robot Can Earn](https://leetcode.com/problems/maximum-amount-of-money-robot-can-earn/) | `LeetCode` | `Medium` | `maximumAmountOfMoneyRobotCanEarn.js` | Key algorithmic application from Day 2026-12-24. |
| [K-th Digit in Infinite String](https://leetcode.com/problems/k-th-digit-in-infinite-string/) | `LeetCode` | `Medium` | `kThDigitInInfiniteString.js` | Key algorithmic application from Day 2026-12-24. |
| [Properties Graph](https://leetcode.com/problems/properties-graph/) | `LeetCode` | `Medium` | `propertiesGraph.js` | Key algorithmic application from Day 2026-12-24. |
| [Design Auction System](https://leetcode.com/problems/design-auction-system/) | `LeetCode` | `Medium` | `designAuctionSystem.js` | Key algorithmic application from Day 2026-12-24. |
| [Count Subarrays With Exactly Two Equal Endpoints](https://leetcode.com/problems/count-subarrays-with-exactly-two-equal-endpoints/) | `LeetCode` | `Medium` | `countSubarraysWithExactlyTwoEqualEndpoints.js` | Key algorithmic application from Day 2026-12-24. |
| [Count Robot Groups](https://leetcode.com/problems/count-robot-groups/) | `LeetCode` | `Medium` | `countRobotGroups.js` | Key algorithmic application from Day 2026-12-24. |
| [Select K Disjoint Special Substrings](https://leetcode.com/problems/select-k-disjoint-special-substrings/) | `LeetCode` | `Medium` | `selectKDisjointSpecialSubstrings.js` | Key algorithmic application from Day 2026-12-24. |
| [Reverse Words With Same Vowel Count](https://leetcode.com/problems/reverse-words-with-same-vowel-count/) | `LeetCode` | `Medium` | `reverseWordsWithSameVowelCount.js` | Key algorithmic application from Day 2026-12-24. |
| [Count Good Arrays](https://leetcode.com/problems/count-good-arrays/) | `LeetCode` | `Medium` | `countGoodArrays.js` | Key algorithmic application from Day 2026-12-24. |
| [Minimum Time to Reach Destination in Directed Graph](https://leetcode.com/problems/minimum-time-to-reach-destination-in-directed-graph/) | `LeetCode` | `Medium` | `minimumTimeToReachDestinationInDirectedGraph.js` | Key algorithmic application from Day 2026-12-24. |
| [Append Characters to String to Make Subsequence](https://leetcode.com/problems/append-characters-to-string-to-make-subsequence/) | `LeetCode` | `Medium` | `appendCharactersToStringToMakeSubsequence.js` | Key algorithmic application from Day 2026-12-24. |
| [Maximum Points Tourist Can Earn](https://leetcode.com/problems/maximum-points-tourist-can-earn/) | `LeetCode` | `Medium` | `maximumPointsTouristCanEarn.js` | Key algorithmic application from Day 2026-12-24. |
| [Start Shift](https://www.codechef.com/problems/SHFTPAL) | `CodeChef` | `2250` | `startShift.js` | Key algorithmic application from Day 2026-12-24. |
| [Head office building](https://www.codechef.com/problems/BUILDING) | `CodeChef` | `2249` | `headOfficeBuilding.js` | Key algorithmic application from Day 2026-12-24. |
| [Organisation](https://www.codechef.com/problems/UWCOI21C) | `CodeChef` | `2249` | `organisation.js` | Key algorithmic application from Day 2026-12-24. |
| [Leave no Witnesses](https://www.codechef.com/problems/DISPART) | `CodeChef` | `2249` | `leaveNoWitnesses.js` | Key algorithmic application from Day 2026-12-24. |
| [Root of the Problem](https://www.codechef.com/problems/TREEROOT) | `CodeChef` | `2247` | `rootOfTheProblem.js` | Key algorithmic application from Day 2026-12-24. |
| [Operating on A](https://www.codechef.com/problems/ATBO) | `CodeChef` | `2247` | `operatingOnA.js` | Key algorithmic application from Day 2026-12-24. |
| [JosephLand](https://www.codechef.com/problems/JTREE) | `CodeChef` | `2245` | `josephland.js` | Key algorithmic application from Day 2026-12-24. |
| [Expected GCD](https://www.codechef.com/problems/EXPGCD) | `CodeChef` | `2245` | `expectedGcd.js` | Key algorithmic application from Day 2026-12-24. |
| [Stable Mex](https://www.codechef.com/problems/STBMEX) | `CodeChef` | `2245` | `stableMex.js` | Key algorithmic application from Day 2026-12-24. |
| [Make Them Alike](https://www.codechef.com/problems/ALIKE_THEM) | `CodeChef` | `2245` | `makeThemAlike.js` | Key algorithmic application from Day 2026-12-24. |
| [Alien Invasion](https://www.codechef.com/problems/ALIENIN) | `CodeChef` | `2244` | `alienInvasion.js` | Key algorithmic application from Day 2026-12-24. |
| [Chef and Ants](https://www.codechef.com/problems/ANTSCHEF) | `CodeChef` | `2244` | `chefAndAnts.js` | Key algorithmic application from Day 2026-12-24. |
| [Colorful Chain](https://www.codechef.com/problems/COLCHAIN) | `CodeChef` | `2243` | `colorfulChain.js` | Key algorithmic application from Day 2026-12-24. |
| [ABC Conjecture 3](https://www.codechef.com/problems/ABCC3) | `CodeChef` | `2243` | `abcConjecture3.js` | Key algorithmic application from Day 2026-12-24. |
| [Little Elephant and T-Shirts](https://www.codechef.com/problems/TSHIRTS) | `CodeChef` | `2242` | `littleElephantAndTShirts.js` | Key algorithmic application from Day 2026-12-24. |
| [Equation Solver](https://www.codechef.com/problems/EQUATIO) | `CodeChef` | `2241` | `equationSolver.js` | Key algorithmic application from Day 2026-12-24. |
| [Minimum Subtree Cover](https://www.codechef.com/problems/SUBTRCOV) | `CodeChef` | `2241` | `minimumSubtreeCover.js` | Key algorithmic application from Day 2026-12-24. |
| [Tree Colouring (Hard)](https://www.codechef.com/problems/TREECOLOUR) | `CodeChef` | `2241` | `treeColouringHard.js` | Key algorithmic application from Day 2026-12-24. |
| [Useless Clocks](https://www.codechef.com/problems/CLUSCL) | `CodeChef` | `2240` | `uselessClocks.js` | Key algorithmic application from Day 2026-12-24. |
| [Corruption in Freedonia](https://www.codechef.com/problems/MINIKILL) | `CodeChef` | `2240` | `corruptionInFreedonia.js` | Key algorithmic application from Day 2026-12-24. |
| [Blade Master](https://www.codechef.com/problems/BMASTER) | `CodeChef` | `2239` | `bladeMaster.js` | Key algorithmic application from Day 2026-12-24. |
| [Knapsack Problem](https://www.codechef.com/problems/KNPSK) | `CodeChef` | `2239` | `knapsackProblem.js` | Key algorithmic application from Day 2026-12-24. |
| [Points Inside A Polygon](https://www.codechef.com/problems/POINPOLY) | `CodeChef` | `2238` | `pointsInsideAPolygon.js` | Key algorithmic application from Day 2026-12-24. |
| [Sum of Max K Subarray](https://www.codechef.com/problems/SUMKMAX) | `CodeChef` | `2237` | `sumOfMaxKSubarray.js` | Key algorithmic application from Day 2026-12-24. |
| [Xor it](https://www.codechef.com/problems/XOR) | `CodeChef` | `2236` | `xorIt.js` | Key algorithmic application from Day 2026-12-24. |
| [Zeta-Nim Game](https://www.codechef.com/problems/TAKEAWAY) | `CodeChef` | `2235` | `zetaNimGame.js` | Key algorithmic application from Day 2026-12-24. |
| [Cute Chef Gift](https://www.codechef.com/problems/COPAR) | `CodeChef` | `2235` | `cuteChefGift.js` | Key algorithmic application from Day 2026-12-24. |
| [Existence Of X](https://www.codechef.com/problems/EXISTENCEOFX) | `CodeChef` | `2235` | `existenceOfX.js` | Key algorithmic application from Day 2026-12-24. |
| [Meteor](https://www.codechef.com/problems/METEORAK) | `CodeChef` | `2233` | `meteor.js` | Key algorithmic application from Day 2026-12-24. |
| [Earning A Profit](https://www.codechef.com/problems/ICL1905) | `CodeChef` | `2233` | `earningAProfit.js` | Key algorithmic application from Day 2026-12-24. |
| [Torn Lucky Ticket](https://codeforces.com/problemset/problem/1895/C) | `Codeforces` | `1400` | `tornLuckyTicket.js` | Key algorithmic application from Day 2026-12-24. |
| [Rudolf and Snowflakes (simple version)](https://codeforces.com/problemset/problem/1846/E1) | `Codeforces` | `1300` | `rudolfAndSnowflakesSimpleVersion.js` | Key algorithmic application from Day 2026-12-24. |
| [Trust Nobody](https://codeforces.com/problemset/problem/1826/A) | `Codeforces` | `1200` | `trustNobody.js` | Key algorithmic application from Day 2026-12-24. |
| [Remilia Plays Soku](https://codeforces.com/problemset/problem/2228/B) | `Codeforces` | `1100` | `remiliaPlaysSoku.js` | Key algorithmic application from Day 2026-12-25. |
| [Cyclists](https://codeforces.com/problemset/problem/2208/B) | `Codeforces` | `1100` | `cyclists.js` | Key algorithmic application from Day 2026-12-25. |
| [Array and Permutation](https://codeforces.com/problemset/problem/2197/B) | `Codeforces` | `1100` | `arrayAndPermutation.js` | Key algorithmic application from Day 2026-12-25. |
| [OutOfMemoryError](https://codeforces.com/problemset/problem/2185/D) | `Codeforces` | `1100` | `outofmemoryerror.js` | Key algorithmic application from Day 2026-12-25. |
| [Blackslex and Number Theory](https://codeforces.com/problemset/problem/2179/C) | `Codeforces` | `1100` | `blackslexAndNumberTheory2.js` | Key algorithmic application from Day 2026-12-25. |
| [Drifting Away](https://codeforces.com/problemset/problem/2169/B) | `Codeforces` | `1100` | `driftingAway.js` | Key algorithmic application from Day 2026-12-25. |
| [Single-Threaded CPU](https://leetcode.com/problems/single-threaded-cpu/) | `LeetCode` | `Medium` | `singleThreadedCPU.js` | Key algorithmic application from Day 2026-12-25. |
| [Direction Assignments with Exactly K Visible People](https://leetcode.com/problems/direction-assignments-with-exactly-k-visible-people/) | `LeetCode` | `Medium` | `directionAssignmentsWithExactlyKVisiblePeople.js` | Key algorithmic application from Day 2026-12-25. |
| [Sum of Largest Prime Substrings](https://leetcode.com/problems/sum-of-largest-prime-substrings/) | `LeetCode` | `Medium` | `sumOfLargestPrimeSubstrings.js` | Key algorithmic application from Day 2026-12-25. |
| [Transform Array Using Pair Operations](https://leetcode.com/problems/transform-array-using-pair-operations/) | `LeetCode` | `Medium` | `transformArrayUsingPairOperations.js` | Key algorithmic application from Day 2026-12-25. |
| [Sum of K Subarrays With Length at Least M](https://leetcode.com/problems/sum-of-k-subarrays-with-length-at-least-m/) | `LeetCode` | `Medium` | `sumOfKSubarraysWithLengthAtLeastM.js` | Key algorithmic application from Day 2026-12-25. |
| [Time Needed to Receive Candy](https://leetcode.com/problems/time-needed-to-receive-candy/) | `LeetCode` | `Medium` | `timeNeededToReceiveCandy.js` | Key algorithmic application from Day 2026-12-25. |
| [Transform Binary String Using Subsequence Sort](https://leetcode.com/problems/transform-binary-string-using-subsequence-sort/) | `LeetCode` | `Medium` | `transformBinaryStringUsingSubsequenceSort.js` | Key algorithmic application from Day 2026-12-25. |
| [Digit Operations to Make Two Integers Equal](https://leetcode.com/problems/digit-operations-to-make-two-integers-equal/) | `LeetCode` | `Medium` | `digitOperationsToMakeTwoIntegersEqual.js` | Key algorithmic application from Day 2026-12-25. |
| [Longest Square Streak in an Array](https://leetcode.com/problems/longest-square-streak-in-an-array/) | `LeetCode` | `Medium` | `longestSquareStreakInAnArray.js` | Key algorithmic application from Day 2026-12-25. |
| [Remove Methods From Project](https://leetcode.com/problems/remove-methods-from-project/) | `LeetCode` | `Medium` | `removeMethodsFromProject.js` | Key algorithmic application from Day 2026-12-25. |
| [Sort Vowels by Frequency](https://leetcode.com/problems/sort-vowels-by-frequency/) | `LeetCode` | `Medium` | `sortVowelsByFrequency.js` | Key algorithmic application from Day 2026-12-25. |
| [Count Values With Equally Spaced Occurrences II](https://leetcode.com/problems/count-values-with-equally-spaced-occurrences-ii/) | `LeetCode` | `Medium` | `countValuesWithEquallySpacedOccurrencesII.js` | Key algorithmic application from Day 2026-12-25. |
| [Stable Subarrays With Equal Boundary and Interior Sum](https://leetcode.com/problems/stable-subarrays-with-equal-boundary-and-interior-sum/) | `LeetCode` | `Medium` | `stableSubarraysWithEqualBoundaryAndInteriorSum.js` | Key algorithmic application from Day 2026-12-25. |
| [Minimum Time to Make Rope Colorful](https://leetcode.com/problems/minimum-time-to-make-rope-colorful/) | `LeetCode` | `Medium` | `minimumTimeToMakeRopeColorful.js` | Key algorithmic application from Day 2026-12-25. |
| [Valid Number](https://leetcode.com/problems/valid-number/) | `LeetCode` | `undefined` | `validNumber.js` | Key algorithmic application from Day 2026-12-25. |
| [Maximal Rectangle](https://leetcode.com/problems/maximal-rectangle/) | `LeetCode` | `undefined` | `maximalRectangle.js` | Key algorithmic application from Day 2026-12-25. |
| [Same Tree](https://leetcode.com/problems/same-tree/) | `LeetCode` | `undefined` | `sameTree.js` | Key algorithmic application from Day 2026-12-25. |
| [Best Time to Buy and Sell Stock III](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iii/) | `LeetCode` | `undefined` | `bestTimeToBuyAndSellStockIii.js` | Key algorithmic application from Day 2026-12-25. |
| [Palindrome Partitioning II](https://leetcode.com/problems/palindrome-partitioning-ii/) | `LeetCode` | `undefined` | `palindromePartitioningIi.js` | Key algorithmic application from Day 2026-12-25. |
| [Find Minimum in Rotated Sorted Array II](https://leetcode.com/problems/find-minimum-in-rotated-sorted-array-ii/) | `LeetCode` | `undefined` | `findMinimumInRotatedSortedArrayIi.js` | Key algorithmic application from Day 2026-12-25. |
| [Dungeon Game](https://leetcode.com/problems/dungeon-game/) | `LeetCode` | `undefined` | `dungeonGame.js` | Key algorithmic application from Day 2026-12-25. |
| [Best Time to Buy and Sell Stock IV](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iv/) | `LeetCode` | `undefined` | `bestTimeToBuyAndSellStockIv.js` | Key algorithmic application from Day 2026-12-25. |
| [Binary Tree Paths](https://leetcode.com/problems/binary-tree-paths/) | `LeetCode` | `undefined` | `binaryTreePaths.js` | Key algorithmic application from Day 2026-12-25. |
| [Word Pattern](https://leetcode.com/problems/word-pattern/) | `LeetCode` | `undefined` | `wordPattern.js` | Key algorithmic application from Day 2026-12-25. |
| [Remove Invalid Parentheses](https://leetcode.com/problems/remove-invalid-parentheses/) | `LeetCode` | `undefined` | `removeInvalidParentheses.js` | Key algorithmic application from Day 2026-12-25. |
| [Count of Smaller Numbers After Self](https://leetcode.com/problems/count-of-smaller-numbers-after-self/) | `LeetCode` | `undefined` | `countOfSmallerNumbersAfterSelf.js` | Key algorithmic application from Day 2026-12-25. |
| [Power of Three](https://leetcode.com/problems/power-of-three/) | `LeetCode` | `undefined` | `powerOfThree.js` | Key algorithmic application from Day 2026-12-25. |
| [Count of Range Sum](https://leetcode.com/problems/count-of-range-sum/) | `LeetCode` | `undefined` | `countOfRangeSum.js` | Key algorithmic application from Day 2026-12-25. |
| [Catch the Bus](https://www.codechef.com/problems/DISRUN) | `CodeChef` | `1500` | `catchTheBus.js` | Key algorithmic application from Day 2026-12-25. |
| [Erase Blocks](https://www.codechef.com/problems/ERASEBLOCKS) | `CodeChef` | `1563` | `eraseBlocks.js` | Key algorithmic application from Day 2026-12-25. |
| [Max Median](https://www.codechef.com/problems/MIDMATCH) | `CodeChef` | `1647` | `maxMedian.js` | Key algorithmic application from Day 2026-12-25. |
| [Vowel Partition](https://www.codechef.com/problems/VOWUN) | `CodeChef` | `1694` | `vowelPartition.js` | Key algorithmic application from Day 2026-12-25. |
| [Card Reinsertion](https://www.codechef.com/problems/CARDREINS) | `CodeChef` | `1762` | `cardReinsertion.js` | Key algorithmic application from Day 2026-12-25. |
| [Lamp Buttons](https://www.codechef.com/problems/LAMPBUTTONS) | `CodeChef` | `1890` | `lampButtons.js` | Key algorithmic application from Day 2026-12-25. |
| [Omax](https://www.codechef.com/problems/OMAX) | `CodeChef` | `1949` | `omax.js` | Key algorithmic application from Day 2026-12-25. |
| [Steady tables](https://www.codechef.com/problems/STDYTAB) | `CodeChef` | `1949` | `steadyTables.js` | Key algorithmic application from Day 2026-12-25. |
| [Table Partitioning](https://www.codechef.com/problems/FRNCH) | `CodeChef` | `1967` | `tablePartitioning.js` | Key algorithmic application from Day 2026-12-25. |
| [Central Point](https://www.codechef.com/problems/CPOINT) | `CodeChef` | `1951` | `centralPoint.js` | Key algorithmic application from Day 2026-12-25. |
| [Lucky Driving](https://www.codechef.com/problems/LUKYDRIV) | `CodeChef` | `1951` | `luckyDriving.js` | Key algorithmic application from Day 2026-12-25. |
| [Delicious Dishes](https://www.codechef.com/problems/DDISH) | `CodeChef` | `1951` | `deliciousDishes.js` | Key algorithmic application from Day 2026-12-25. |
| [Lights Out](https://www.codechef.com/problems/LIGHTSOUT) | `CodeChef` | `1952` | `lightsOut.js` | Key algorithmic application from Day 2026-12-25. |
| [Min Steps](https://www.codechef.com/problems/MINST) | `CodeChef` | `1953` | `minSteps.js` | Key algorithmic application from Day 2026-12-25. |
| [Unique xor](https://www.codechef.com/problems/UNIQUEK) | `CodeChef` | `1955` | `uniqueXor.js` | Key algorithmic application from Day 2026-12-25. |
| [Need More Diamonds](https://www.codechef.com/problems/DIAMOND) | `CodeChef` | `1958` | `needMoreDiamonds.js` | Key algorithmic application from Day 2026-12-25. |
| [Triangle Count (Easy)](https://www.codechef.com/problems/TRICOUNT1) | `CodeChef` | `1958` | `triangleCountEasy.js` | Key algorithmic application from Day 2026-12-25. |
| [Chef and Reunion](https://www.codechef.com/problems/LPAIR) | `CodeChef` | `1959` | `chefAndReunion.js` | Key algorithmic application from Day 2026-12-25. |
| [How to Minimize a String](https://www.codechef.com/problems/DIVGOLD) | `CodeChef` | `1961` | `howToMinimizeAString.js` | Key algorithmic application from Day 2026-12-25. |
| [Multiplexer](https://www.codechef.com/problems/MXFREQ) | `CodeChef` | `1961` | `multiplexer.js` | Key algorithmic application from Day 2026-12-25. |
| [Monsoon Rescue](https://www.codechef.com/problems/MONSOONK) | `CodeChef` | `1961` | `monsoonRescue.js` | Key algorithmic application from Day 2026-12-25. |
| [Minimize Xor Difference](https://www.codechef.com/problems/XORDIF) | `CodeChef` | `1962` | `minimizeXorDifference.js` | Key algorithmic application from Day 2026-12-25. |
| [A Bowling Game](https://www.codechef.com/problems/G1) | `CodeChef` | `1963` | `aBowlingGame.js` | Key algorithmic application from Day 2026-12-25. |
| [Smart Frog](https://www.codechef.com/problems/G2) | `CodeChef` | `1963` | `smartFrog.js` | Key algorithmic application from Day 2026-12-25. |
| [SudokuX](https://www.codechef.com/problems/J1) | `CodeChef` | `1969` | `sudokuX.js` | Key algorithmic application from Day 2026-12-25. |
| [Mex Array](https://www.codechef.com/problems/MEX_ARRAY) | `CodeChef` | `1965` | `mexArray.js` | Key algorithmic application from Day 2026-12-25. |
| [Rank of the Number](https://www.codechef.com/problems/NEXTNUM) | `CodeChef` | `1966` | `rankOfTheNumber.js` | Key algorithmic application from Day 2026-12-25. |
| [Chef and Friends](https://www.codechef.com/problems/CHFNFRN) | `CodeChef` | `1967` | `chefAndFriends.js` | Key algorithmic application from Day 2026-12-25. |
| [Markers on a Tree (Easy)](https://www.codechef.com/problems/MARKTREE) | `CodeChef` | `1967` | `markersOnATreeEasy.js` | Key algorithmic application from Day 2026-12-25. |
| [Permutation Cuts](https://codeforces.com/problemset/problem/2249/B) | `Codeforces` | `1700` | `permutationCuts.js` | Key algorithmic application from Day 2026-12-26. |
| [Construct an Array (Easy Version)](https://codeforces.com/problemset/problem/2245/D1) | `Codeforces` | `1700` | `constructAnArrayEasyVersion.js` | Key algorithmic application from Day 2026-12-26. |
| [Simons and Beating Peaks](https://codeforces.com/problemset/problem/2205/D) | `Codeforces` | `1700` | `simonsAndBeatingPeaks.js` | Key algorithmic application from Day 2026-12-26. |
| [BattleCows](https://codeforces.com/problemset/problem/2185/F) | `Codeforces` | `1700` | `battlecows2.js` | Key algorithmic application from Day 2026-12-26. |
| [Xmas or Hysteria](https://codeforces.com/problemset/problem/2178/D) | `Codeforces` | `1700` | `xmasOrHysteria.js` | Key algorithmic application from Day 2026-12-26. |
| [Siga ta Kymata](https://codeforces.com/problemset/problem/2163/B) | `Codeforces` | `1700` | `sigaTaKymata.js` | Key algorithmic application from Day 2026-12-26. |
| [Make Connected](https://codeforces.com/problemset/problem/2161/B) | `Codeforces` | `1700` | `makeConnected.js` | Key algorithmic application from Day 2026-12-26. |
| [Grid Counting](https://codeforces.com/problemset/problem/2150/B) | `Codeforces` | `1700` | `gridCounting.js` | Key algorithmic application from Day 2026-12-26. |
| [Merging the Sets](https://codeforces.com/problemset/problem/2146/B) | `Codeforces` | `1100` | `mergingTheSets.js` | Key algorithmic application from Day 2026-12-26. |
| [Longest Increasing Path in a Matrix](https://leetcode.com/problems/longest-increasing-path-in-a-matrix/) | `LeetCode` | `undefined` | `longestIncreasingPathInAMatrix.js` | Key algorithmic application from Day 2026-12-26. |
| [Max Sum of Rectangle No Larger Than K](https://leetcode.com/problems/max-sum-of-rectangle-no-larger-than-k/) | `LeetCode` | `undefined` | `maxSumOfRectangleNoLargerThanK.js` | Key algorithmic application from Day 2026-12-26. |
| [Is Subsequence](https://leetcode.com/problems/is-subsequence/) | `LeetCode` | `undefined` | `isSubsequence.js` | Key algorithmic application from Day 2026-12-26. |
| [Convert a Number to Hexadecimal](https://leetcode.com/problems/convert-a-number-to-hexadecimal/) | `LeetCode` | `undefined` | `convertANumberToHexadecimal.js` | Key algorithmic application from Day 2026-12-26. |
| [Third Maximum Number](https://leetcode.com/problems/third-maximum-number/) | `LeetCode` | `undefined` | `thirdMaximumNumber.js` | Key algorithmic application from Day 2026-12-26. |
| [Add Strings](https://leetcode.com/problems/add-strings/) | `LeetCode` | `undefined` | `addStrings.js` | Key algorithmic application from Day 2026-12-26. |
| [All O`one Data Structure](https://leetcode.com/problems/all-oone-data-structure/) | `LeetCode` | `undefined` | `allOOneDataStructure.js` | Key algorithmic application from Day 2026-12-26. |
| [K-th Smallest in Lexicographical Order](https://leetcode.com/problems/k-th-smallest-in-lexicographical-order/) | `LeetCode` | `undefined` | `kThSmallestInLexicographicalOrder.js` | Key algorithmic application from Day 2026-12-26. |
| [Arithmetic Slices II - Subsequence](https://leetcode.com/problems/arithmetic-slices-ii-subsequence/) | `LeetCode` | `undefined` | `arithmeticSlicesIiSubsequence.js` | Key algorithmic application from Day 2026-12-26. |
| [Poor Pigs](https://leetcode.com/problems/poor-pigs/) | `LeetCode` | `undefined` | `poorPigs.js` | Key algorithmic application from Day 2026-12-26. |
| [Island Perimeter](https://leetcode.com/problems/island-perimeter/) | `LeetCode` | `undefined` | `islandPerimeter.js` | Key algorithmic application from Day 2026-12-26. |
| [Sliding Window Median](https://leetcode.com/problems/sliding-window-median/) | `LeetCode` | `undefined` | `slidingWindowMedian.js` | Key algorithmic application from Day 2026-12-26. |
| [Construct the Rectangle](https://leetcode.com/problems/construct-the-rectangle/) | `LeetCode` | `undefined` | `constructTheRectangle.js` | Key algorithmic application from Day 2026-12-26. |
| [Reverse Pairs](https://leetcode.com/problems/reverse-pairs/) | `LeetCode` | `undefined` | `reversePairs.js` | Key algorithmic application from Day 2026-12-26. |
| [Teemo Attacking](https://leetcode.com/problems/teemo-attacking/) | `LeetCode` | `undefined` | `teemoAttacking.js` | Key algorithmic application from Day 2026-12-26. |
| [Base 7](https://leetcode.com/problems/base-7/) | `LeetCode` | `undefined` | `base7.js` | Key algorithmic application from Day 2026-12-26. |
| [Relative Ranks](https://leetcode.com/problems/relative-ranks/) | `LeetCode` | `undefined` | `relativeRanks.js` | Key algorithmic application from Day 2026-12-26. |
| [Perfect Number](https://leetcode.com/problems/perfect-number/) | `LeetCode` | `undefined` | `perfectNumber.js` | Key algorithmic application from Day 2026-12-26. |
| [Freedom Trail](https://leetcode.com/problems/freedom-trail/) | `LeetCode` | `undefined` | `freedomTrail.js` | Key algorithmic application from Day 2026-12-26. |
| [Minimum Absolute Difference in BST](https://leetcode.com/problems/minimum-absolute-difference-in-bst/) | `LeetCode` | `undefined` | `minimumAbsoluteDifferenceInBst.js` | Key algorithmic application from Day 2026-12-26. |
| [Reverse String II](https://leetcode.com/problems/reverse-string-ii/) | `LeetCode` | `undefined` | `reverseStringIi.js` | Key algorithmic application from Day 2026-12-26. |
| [Maximum Depth of N-ary Tree](https://leetcode.com/problems/maximum-depth-of-n-ary-tree/) | `LeetCode` | `undefined` | `maximumDepthOfNAryTree.js` | Key algorithmic application from Day 2026-12-26. |
| [Array Partition](https://leetcode.com/problems/array-partition/) | `LeetCode` | `undefined` | `arrayPartition.js` | Key algorithmic application from Day 2026-12-26. |
| [Binary Tree Tilt](https://leetcode.com/problems/binary-tree-tilt/) | `LeetCode` | `undefined` | `binaryTreeTilt.js` | Key algorithmic application from Day 2026-12-26. |
| [Find the Closest Palindrome](https://leetcode.com/problems/find-the-closest-palindrome/) | `LeetCode` | `undefined` | `findTheClosestPalindrome.js` | Key algorithmic application from Day 2026-12-26. |
| [Subtree of Another Tree](https://leetcode.com/problems/subtree-of-another-tree/) | `LeetCode` | `undefined` | `subtreeOfAnotherTree.js` | Key algorithmic application from Day 2026-12-26. |
| [N-ary Tree Preorder Traversal](https://leetcode.com/problems/n-ary-tree-preorder-traversal/) | `LeetCode` | `undefined` | `nAryTreePreorderTraversal.js` | Key algorithmic application from Day 2026-12-26. |
| [Ants and Anteaters](https://www.codechef.com/problems/ANTEATER) | `CodeChef` | `2014` | `antsAndAnteaters.js` | Key algorithmic application from Day 2026-12-26. |
| [Matrix Again](https://www.codechef.com/problems/RRMTRX2) | `CodeChef` | `1970` | `matrixAgain.js` | Key algorithmic application from Day 2026-12-26. |
| [Preparing Dishes](https://www.codechef.com/problems/PREPARE) | `CodeChef` | `1971` | `preparingDishes.js` | Key algorithmic application from Day 2026-12-26. |
| [Bear and Clique Distances](https://www.codechef.com/problems/CLIQUED) | `CodeChef` | `1972` | `bearAndCliqueDistances.js` | Key algorithmic application from Day 2026-12-26. |
| [Restaurant Expansion](https://www.codechef.com/problems/RESTEXP) | `CodeChef` | `1975` | `restaurantExpansion.js` | Key algorithmic application from Day 2026-12-26. |
| [A wolf, a sheep and cabbage](https://www.codechef.com/problems/WSC) | `CodeChef` | `1976` | `aWolfASheepAndCabbage.js` | Key algorithmic application from Day 2026-12-26. |
| [The Hungry Bear](https://www.codechef.com/problems/HBEAR) | `CodeChef` | `1979` | `theHungryBear.js` | Key algorithmic application from Day 2026-12-26. |
| [The Number Of Solutions](https://www.codechef.com/problems/CNTSOLS) | `CodeChef` | `1986` | `theNumberOfSolutions.js` | Key algorithmic application from Day 2026-12-26. |
| [Lighthouses](https://www.codechef.com/problems/LIGHTHSE) | `CodeChef` | `1986` | `lighthouses.js` | Key algorithmic application from Day 2026-12-26. |
| [Guess the number](https://www.codechef.com/problems/GUESSNUM) | `CodeChef` | `1987` | `guessTheNumber2.js` | Key algorithmic application from Day 2026-12-26. |
| [Chef and His Friend](https://www.codechef.com/problems/FRNDMTNG) | `CodeChef` | `1988` | `chefAndHisFriend.js` | Key algorithmic application from Day 2026-12-26. |
| [Whole submatrix](https://www.codechef.com/problems/WINDOW2) | `CodeChef` | `1990` | `wholeSubmatrix.js` | Key algorithmic application from Day 2026-12-26. |
| [Pairwise AND sum](https://www.codechef.com/problems/AND) | `CodeChef` | `1991` | `pairwiseAndSum.js` | Key algorithmic application from Day 2026-12-26. |
| [Chef and Square](https://www.codechef.com/problems/CHEFSQUA) | `CodeChef` | `1994` | `chefAndSquare.js` | Key algorithmic application from Day 2026-12-26. |
| [Socializing Game around Pizza](https://www.codechef.com/problems/BIGPIZA) | `CodeChef` | `1997` | `socializingGameAroundPizza.js` | Key algorithmic application from Day 2026-12-26. |
| [Tidying Posters](https://www.codechef.com/problems/POSTERS) | `CodeChef` | `2001` | `tidyingPosters.js` | Key algorithmic application from Day 2026-12-26. |
| [Magical Candy Store](https://www.codechef.com/problems/CNDYGAME) | `CodeChef` | `2001` | `magicalCandyStore.js` | Key algorithmic application from Day 2026-12-26. |
| [Chef and Gcd Queries](https://www.codechef.com/problems/GCDCNT) | `CodeChef` | `2002` | `chefAndGcdQueries.js` | Key algorithmic application from Day 2026-12-26. |
| [Glass Measurement](https://www.codechef.com/problems/GLASS) | `CodeChef` | `2004` | `glassMeasurement.js` | Key algorithmic application from Day 2026-12-26. |
| [Chef and Magical Steps](https://www.codechef.com/problems/CHEFMGX) | `CodeChef` | `2004` | `chefAndMagicalSteps.js` | Key algorithmic application from Day 2026-12-26. |
| [Devu and his Class](https://www.codechef.com/problems/DEVCLASS) | `CodeChef` | `2007` | `devuAndHisClass.js` | Key algorithmic application from Day 2026-12-26. |
| [Chef and Secret Password](https://www.codechef.com/problems/SECPASS) | `CodeChef` | `2007` | `chefAndSecretPassword.js` | Key algorithmic application from Day 2026-12-26. |
| [A Pizza Slice](https://www.codechef.com/problems/XYPIZQ) | `CodeChef` | `2008` | `aPizzaSlice.js` | Key algorithmic application from Day 2026-12-26. |
| [Even tuples](https://www.codechef.com/problems/ETUP) | `CodeChef` | `2008` | `evenTuples.js` | Key algorithmic application from Day 2026-12-26. |
| [Birthday Gift Again](https://www.codechef.com/problems/BDGFT) | `CodeChef` | `2010` | `birthdayGiftAgain.js` | Key algorithmic application from Day 2026-12-26. |
| [Maximise Set Bits ](https://www.codechef.com/problems/MAXIMISEBITS) | `CodeChef` | `2010` | `maximiseSetBits.js` | Key algorithmic application from Day 2026-12-26. |
| [Longest Weird Subsequence](https://www.codechef.com/problems/LWS) | `CodeChef` | `2011` | `longestWeirdSubsequence.js` | Key algorithmic application from Day 2026-12-26. |
| [Chipped Tree](https://www.codechef.com/problems/EXUND) | `CodeChef` | `2011` | `chippedTree.js` | Key algorithmic application from Day 2026-12-26. |
| [Guess It Right](https://www.codechef.com/problems/GUESSRT) | `CodeChef` | `2012` | `guessItRight.js` | Key algorithmic application from Day 2026-12-26. |
| [Chef and Pairwise Distances](https://www.codechef.com/problems/PAIRDIST) | `CodeChef` | `2012` | `chefAndPairwiseDistances.js` | Key algorithmic application from Day 2026-12-26. |
| [Changing Numbers](https://www.codechef.com/problems/CHANGNUM) | `CodeChef` | `2013` | `changingNumbers.js` | Key algorithmic application from Day 2026-12-26. |
| [Number of Subarrays With Bitwise AND Equal to GCD I](https://leetcode.com/problems/number-of-subarrays-with-bitwise-and-equal-to-gcd-i/) | `LeetCode` | `Medium` | `numberOfSubarraysWithBitwiseANDEqualToGCDI.js` | Key algorithmic application from Day 2026-12-27. |
| [Permutation Difference Between Two Strings II](https://leetcode.com/problems/permutation-difference-between-two-strings-ii/) | `LeetCode` | `Medium` | `permutationDifferenceBetweenTwoStringsII.js` | Key algorithmic application from Day 2026-12-27. |


## 7. Common Pitfalls & Anti-Patterns
- **Mutation of Iterated Arrays:** Modifying an array while iterating over it with a loop or forEach causes skipped indices.
- **Implicit Global Variables:** Forgetting `let` or `const` leaks variables to global scope, which can contaminate across multi-test case executions.
