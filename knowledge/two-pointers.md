# Two Pointers & Sliding Window — Algorithmic Patterns & Knowledge Base

## 1. Core Principles & Mental Model
The Two Pointers technique leverages monotonic properties of intervals or sequences to reduce $O(N^2)$ brute-force searches across pairs or subarrays down to $O(N)$ linear time. Instead of nested loops, two index pointers navigate the data structure, advancing in a single direction without resetting.

---

## 2. Recognition Signals ("When you see X, think Y")
- **"Find a contiguous subarray with sum / condition $\le K$":** $\implies$ Dynamic sliding window $[L, R]$.
- **"Find two numbers in a sorted array that sum to $Target$":** $\implies$ Inward-facing pointers $(L = 0, R = N-1)$.
- **"Remove elements from either end (deque) to maximize score":** $\implies$ Two pointers tracking left and right boundaries.
- **"Check if string is a palindrome":** $\implies$ Inward-facing pointers comparing $S[L]$ and $S[R]$.
- **"Subarray with at most $K$ distinct elements":** $\implies$ Sliding window with frequency map.

---

## 3. Key Mathematical Theorems & Invariants
1. **Window Monotonicity Invariant:**
   If a subarray $[L, R]$ violates a monotonic constraint (e.g. sum $> K$ for positive integers), expanding $R$ further cannot fix it. Incrementing $L$ is strictly required.
2. **Amortized Complexity Proof:**
   Each pointer $L$ and $R$ starts at $0$ and increments at most $N$ times. Total pointer operations: at most $2N \implies O(N)$ time complexity.

---

## 4. Node.js / JavaScript Implementation Patterns & Traps

### Pattern 1: Inward-Facing Two Pointers (Game / Greedy Selection)
```javascript
// Example: Sereja and Dima (Codeforces 381A)
let left = 0;
let right = arr.length - 1;
let turn = 0;
let scoreA = 0, scoreB = 0;

while (left <= right) {
  let chosen;
  if (arr[left] >= arr[right]) {
    chosen = arr[left++];
  } else {
    chosen = arr[right--];
  }
  if (turn % 2 === 0) scoreA += chosen;
  else scoreB += chosen;
  turn++;
}
```

### Pattern 2: Dynamic Sliding Window (Variable Size)
```javascript
let left = 0;
let currentSum = 0;
let maxLen = 0;

for (let right = 0; right < arr.length; right++) {
  currentSum += arr[right];
  while (currentSum > targetSum && left <= right) {
    currentSum -= arr[left++];
  }
  maxLen = Math.max(maxLen, right - left + 1);
}
```

### Critical Traps:
- **Negative Numbers in Sliding Window:** Standard sliding window *only* works if array values are non-negative. If elements can be negative, the sum is no longer monotonic with window expansion! Use a Prefix Sum + Hash Map instead.
- **Off-By-One Length:** Window length between indices $L$ and $R$ inclusive is always `R - L + 1`.

---

## 5. Sub-Patterns & Archetypes
1. **Opposing Ends:** Moving toward each other ($L \to \dots \leftarrow R$).
2. **Fast & Slow / Same Direction:** Sliding window expanding $R$ and contracting $L$.
3. **Merging Two Sorted Arrays:** Two pointers advancing through two independent arrays.

---

## 6. Solved Problems Catalog & Takeaways

| Problem | Platform | Rating | Solution File | Core Insight / Takeaway |
|---|---|---|---|---|
| [Sereja and Dima](https://codeforces.com/problemset/problem/381/A) | `Codeforces` | `800` | `serejaAndDima.js` | Opposing two pointers taking $\max(A[L], A[R])$ at each turn until pointers cross. |
| [Favorite Sequence](https://codeforces.com/problemset/problem/1462/A) | `Codeforces` | `800` | `favoriteSequence.js` | Key algorithmic application from Day 2026-09-30. |
| [Game of Mathletes](https://codeforces.com/problemset/problem/2060/C) | `Codeforces` | `900` | `gameOfMathletes.js` | Key algorithmic application from Day 2026-10-08. |
| [Black and White Stripe](https://codeforces.com/problemset/problem/1690/D) | `Codeforces` | `1000` | `blackAndWhiteStripe.js` | Key algorithmic application from Day 2026-10-10. |
| [Kalindrome Array](https://codeforces.com/problemset/problem/1610/B) | `Codeforces` | `1100` | `kalindromeArray.js` | Key algorithmic application from Day 2026-10-11. |
| [Traffic Light](https://codeforces.com/problemset/problem/1744/C) | `Codeforces` | `1000` | `trafficLight.js` | Key algorithmic application from Day 2026-10-12. |
| [Eating Candies](https://codeforces.com/problemset/problem/1669/F) | `Codeforces` | `1100` | `eatingCandies.js` | Key algorithmic application from Day 2026-10-16. |
| [BerSU Ball](https://codeforces.com/problemset/problem/489/B) | `Codeforces` | `1200` | `berSUBall.js` | Key algorithmic application from Day 2026-10-17. |
| [Ternary String](https://codeforces.com/problemset/problem/1354/B) | `Codeforces` | `1200` | `ternaryString.js` | Key algorithmic application from Day 2026-10-18. |
| [Minimize the Thickness](https://codeforces.com/problemset/problem/1741/C) | `Codeforces` | `1100` | `minimizeTheThickness.js` | Key algorithmic application from Day 2026-10-19. |
| [Equal Values](https://codeforces.com/problemset/problem/2111/C) | `Codeforces` | `1100` | `equalValues.js` | Key algorithmic application from Day 2026-10-20. |
| [Variety is Discouraged](https://codeforces.com/problemset/problem/2064/B) | `Codeforces` | `1100` | `varietyIsDiscouraged.js` | Key algorithmic application from Day 2026-10-21. |
| [Count Subarrays With Loose Bounds](https://leetcode.com/problems/count-subarrays-with-loose-bounds/) | `LeetCode` | `Medium` | `countSubarraysWithLooseBounds.js` | Contiguous valid run decomposition via single-pass accumulator: each valid contiguous segment of length L contributes L(L+1)/2 valid subarrays. |
| [Needle in a Haystack](https://codeforces.com/problemset/problem/2174/A) | `Codeforces` | `1200` | `needleInAHaystack.js` | Key algorithmic application from Day 2026-10-24. |
| [Kuroni and Simple Strings](https://codeforces.com/problemset/problem/1305/B) | `Codeforces` | `1200` | `kuroniAndSimpleStrings.js` | Key algorithmic application from Day 2026-10-24. |
| [Right Left Wrong](https://codeforces.com/problemset/problem/2000/D) | `Codeforces` | `1200` | `rightLeftWrong.js` | Key algorithmic application from Day 2026-10-25. |
| [Vessels, Heights and Two Versions (Easy Version)](https://codeforces.com/problemset/problem/2234/C) | `Codeforces` | `1200` | `vesselsHeightsAndTwoVersionsEasyVersion.js` | Key algorithmic application from Day 2026-10-25. |
| [Longest Strike](https://codeforces.com/problemset/problem/1676/F) | `Codeforces` | `1300` | `longestStrike.js` | Key algorithmic application from Day 2026-10-25. |
| [Find the Different Ones!](https://codeforces.com/problemset/problem/1927/D) | `Codeforces` | `1300` | `findTheDifferentOnes.js` | Key algorithmic application from Day 2026-10-25. |
| [Loyalty](https://codeforces.com/problemset/problem/2161/C) | `Codeforces` | `1200` | `loyalty.js` | Key algorithmic application from Day 2026-10-26. |
| [Boring Day](https://codeforces.com/problemset/problem/1982/C) | `Codeforces` | `1200` | `boringDay.js` | Key algorithmic application from Day 2026-10-26. |
| [Delete Two Elements](https://codeforces.com/problemset/problem/1598/C) | `Codeforces` | `1200` | `deleteTwoElements.js` | Key algorithmic application from Day 2026-10-26. |
| [Points on Line](https://codeforces.com/problemset/problem/251/A) | `Codeforces` | `1300` | `pointsOnLine.js` | Key algorithmic application from Day 2026-10-26. |
| [Eugeny and Play List](https://codeforces.com/problemset/problem/302/B) | `Codeforces` | `1200` | `eugenyAndPlayList.js` | Key algorithmic application from Day 2026-10-27. |
| [Lecture Sleep](https://codeforces.com/problemset/problem/961/B) | `Codeforces` | `1200` | `lectureSleep.js` | Key algorithmic application from Day 2026-10-27. |
| [Three Parts of the Array](https://codeforces.com/problemset/problem/1006/C) | `Codeforces` | `1200` | `threePartsOfTheArray.js` | Key algorithmic application from Day 2026-10-27. |
| [News About Credit](https://codeforces.com/problemset/problem/769/B) | `Codeforces` | `1200` | `newsAboutCredit.js` | Key algorithmic application from Day 2026-10-27. |
| [Balanced Team](https://codeforces.com/problemset/problem/1133/C) | `Codeforces` | `1200` | `balancedTeam.js` | Key algorithmic application from Day 2026-10-29. |
| [Split](https://codeforces.com/problemset/problem/2148/E) | `Codeforces` | `1200` | `split.js` | Key algorithmic application from Day 2026-10-29. |
| [Money Trees](https://codeforces.com/problemset/problem/1873/F) | `Codeforces` | `1300` | `moneyTrees.js` | Key algorithmic application from Day 2026-10-30. |
| [Colorful Table](https://codeforces.com/problemset/problem/1870/C) | `Codeforces` | `1300` | `colorfulTable.js` | Key algorithmic application from Day 2026-10-30. |
| [Dress'em in Vests!](https://codeforces.com/problemset/problem/161/A) | `Codeforces` | `1300` | `dressEmInVests.js` | Key algorithmic application from Day 2026-10-30. |
| [Queries about less or equal elements](https://codeforces.com/problemset/problem/600/B) | `Codeforces` | `1300` | `queriesAboutLessOrEqualElements.js` | Key algorithmic application from Day 2026-10-31. |
| [Strings of Power](https://codeforces.com/problemset/problem/318/B) | `Codeforces` | `1300` | `stringsOfPower.js` | Key algorithmic application from Day 2026-10-31. |
| [Trinity](https://codeforces.com/problemset/problem/2032/C) | `Codeforces` | `1400` | `trinity.js` | Key algorithmic application from Day 2026-10-31. |
| [Tokitsukaze and Discard Items](https://codeforces.com/problemset/problem/1190/A) | `Codeforces` | `1400` | `tokitsukazeAndDiscardItems.js` | Key algorithmic application from Day 2026-11-01. |
| [Array Game](https://codeforces.com/problemset/problem/1904/C) | `Codeforces` | `1400` | `arrayGame.js` | Key algorithmic application from Day 2026-11-01. |
| [Alternating Subsequence](https://codeforces.com/problemset/problem/1343/C) | `Codeforces` | `1200` | `alternatingSubsequence.js` | Key algorithmic application from Day 2026-11-01. |
| [Seating Arrangement (Easy Version)](https://codeforces.com/problemset/problem/2232/C1) | `Codeforces` | `1300` | `seatingArrangementEasyVersion.js` | Key algorithmic application from Day 2026-11-02. |
| [MEX Count](https://codeforces.com/problemset/problem/2123/E) | `Codeforces` | `1400` | `mEXCount.js` | Key algorithmic application from Day 2026-11-02. |
| [Bridge Renovation](https://codeforces.com/problemset/problem/2038/L) | `Codeforces` | `1400` | `bridgeRenovation.js` | Key algorithmic application from Day 2026-11-02. |
| [Pair of Topics](https://codeforces.com/problemset/problem/1324/D) | `Codeforces` | `1400` | `pairOfTopics.js` | Key algorithmic application from Day 2026-11-03. |
| [Complete the Word](https://codeforces.com/problemset/problem/716/B) | `Codeforces` | `1300` | `completeTheWord.js` | Key algorithmic application from Day 2026-11-04. |
| [Brutality](https://codeforces.com/problemset/problem/1107/C) | `Codeforces` | `1300` | `brutality.js` | Key algorithmic application from Day 2026-11-04. |
| [Range Operation](https://codeforces.com/problemset/problem/2169/C) | `Codeforces` | `1300` | `rangeOperation.js` | Key algorithmic application from Day 2026-11-04. |
| [Number of Pairs](https://codeforces.com/problemset/problem/1538/C) | `Codeforces` | `1300` | `numberOfPairs.js` | Key algorithmic application from Day 2026-11-04. |
| [2^Sort](https://codeforces.com/problemset/problem/1692/G) | `Codeforces` | `1400` | `p2Sort.js` | Key algorithmic application from Day 2026-11-04. |
| [Equal Multisets (Easy Version)](https://codeforces.com/problemset/problem/2211/C1) | `Codeforces` | `1300` | `equalMultisetsEasyVersion.js` | Key algorithmic application from Day 2026-11-05. |
| [Interesting Ratio](https://codeforces.com/problemset/problem/2091/E) | `Codeforces` | `1300` | `interestingRatio.js` | Key algorithmic application from Day 2026-11-05. |
| [Coloring Game](https://codeforces.com/problemset/problem/2112/C) | `Codeforces` | `1300` | `coloringGame.js` | Key algorithmic application from Day 2026-11-05. |
| [Schedule Management](https://codeforces.com/problemset/problem/1701/C) | `Codeforces` | `1400` | `scheduleManagement.js` | Key algorithmic application from Day 2026-11-05. |
| [Zero Remainder Array](https://codeforces.com/problemset/problem/1374/D) | `Codeforces` | `1400` | `zeroRemainderArray.js` | Key algorithmic application from Day 2026-11-05. |
| [Approximating a Constant Range](https://codeforces.com/problemset/problem/602/B) | `Codeforces` | `1400` | `approximatingAConstantRange.js` | Key algorithmic application from Day 2026-11-06. |
| [Sakurako's Field Trip](https://codeforces.com/problemset/problem/2033/C) | `Codeforces` | `1400` | `sakurakoSFieldTrip.js` | Key algorithmic application from Day 2026-11-06. |
| [Hossam and Friends](https://codeforces.com/problemset/problem/1771/B) | `Codeforces` | `1400` | `hossamAndFriends.js` | Key algorithmic application from Day 2026-11-06. |
| [The Trail](https://codeforces.com/problemset/problem/2055/C) | `Codeforces` | `1400` | `theTrail.js` | Key algorithmic application from Day 2026-11-06. |
| [Meximum Array](https://codeforces.com/problemset/problem/1628/A) | `Codeforces` | `1400` | `meximumArray.js` | Key algorithmic application from Day 2026-11-06. |
| [Dances (Easy version)](https://codeforces.com/problemset/problem/1883/G1) | `Codeforces` | `1400` | `dancesEasyVersion.js` | Key algorithmic application from Day 2026-11-07. |
| [Swap Adjacent Elements](https://codeforces.com/problemset/problem/920/C) | `Codeforces` | `1400` | `swapAdjacentElements.js` | Key algorithmic application from Day 2026-11-07. |
| [Guess a number!](https://codeforces.com/problemset/problem/416/A) | `Codeforces` | `1400` | `guessANumber.js` | Key algorithmic application from Day 2026-11-08. |
| [USB vs. PS/2](https://codeforces.com/problemset/problem/762/B) | `Codeforces` | `1400` | `uSBVsPS2.js` | Key algorithmic application from Day 2026-11-08. |
| [Backspace](https://codeforces.com/problemset/problem/1553/D) | `Codeforces` | `1500` | `backspace.js` | Key algorithmic application from Day 2026-11-08. |
| [Fighting Tournament](https://codeforces.com/problemset/problem/1719/C) | `Codeforces` | `1400` | `fightingTournament.js` | Key algorithmic application from Day 2026-11-09. |
| [LR-remainders](https://codeforces.com/problemset/problem/1932/C) | `Codeforces` | `1400` | `lRRemainders.js` | Key algorithmic application from Day 2026-11-09. |
| [Complex Market Analysis](https://codeforces.com/problemset/problem/1609/C) | `Codeforces` | `1400` | `complexMarketAnalysis.js` | Key algorithmic application from Day 2026-11-10. |
| [Balls Game](https://codeforces.com/problemset/problem/430/B) | `Codeforces` | `1400` | `ballsGame.js` | Key algorithmic application from Day 2026-11-10. |
| [Close Tuples (easy version)](https://codeforces.com/problemset/problem/1462/E1) | `Codeforces` | `1500` | `closeTuplesEasyVersion.js` | Key algorithmic application from Day 2026-11-10. |
| [Klever Permutation](https://codeforces.com/problemset/problem/1927/E) | `Codeforces` | `1400` | `kleverPermutation.js` | Key algorithmic application from Day 2026-11-12. |
| [Price Maximization](https://codeforces.com/problemset/problem/1690/E) | `Codeforces` | `1500` | `priceMaximization.js` | Key algorithmic application from Day 2026-11-12. |
| [Air Conditioners](https://codeforces.com/problemset/problem/1547/E) | `Codeforces` | `1500` | `airConditioners.js` | Key algorithmic application from Day 2026-11-12. |
| [Ordered Permutations](https://codeforces.com/problemset/problem/2040/C) | `Codeforces` | `1600` | `orderedPermutations.js` | Key algorithmic application from Day 2026-11-13. |
| [Convenient For Everybody](https://codeforces.com/problemset/problem/939/C) | `Codeforces` | `1600` | `convenientForEverybody.js` | Key algorithmic application from Day 2026-11-14. |
| [Lonely Numbers](https://codeforces.com/problemset/problem/1423/K) | `Codeforces` | `1600` | `lonelyNumbers.js` | Key algorithmic application from Day 2026-11-14. |
| [Maximum Product Strikes Back](https://codeforces.com/problemset/problem/1660/D) | `Codeforces` | `1600` | `maximumProductStrikesBack.js` | Key algorithmic application from Day 2026-11-15. |
| [Vasya and Arrays](https://codeforces.com/problemset/problem/1036/D) | `Codeforces` | `1600` | `vasyaAndArrays.js` | Key algorithmic application from Day 2026-11-15. |
| [Maximum Sum of Products](https://codeforces.com/problemset/problem/1519/D) | `Codeforces` | `1600` | `maximumSumOfProducts.js` | Key algorithmic application from Day 2026-11-15. |
| [Discrete Acceleration](https://codeforces.com/problemset/problem/1408/C) | `Codeforces` | `1500` | `discreteAcceleration.js` | Key algorithmic application from Day 2026-11-15. |
| [Cellular Network](https://codeforces.com/problemset/problem/702/C) | `Codeforces` | `1500` | `cellularNetwork.js` | Key algorithmic application from Day 2026-11-16. |
| [Multitasking](https://codeforces.com/problemset/problem/384/B) | `Codeforces` | `1500` | `multitasking.js` | Key algorithmic application from Day 2026-11-16. |
| [Three-level Laser](https://codeforces.com/problemset/problem/924/B) | `Codeforces` | `1600` | `threeLevelLaser.js` | Key algorithmic application from Day 2026-11-16. |
| [The Party and Sweets](https://codeforces.com/problemset/problem/1158/A) | `Codeforces` | `1500` | `thePartyAndSweets.js` | Key algorithmic application from Day 2026-11-17. |
| [Kefa and Company](https://codeforces.com/problemset/problem/580/B) | `Codeforces` | `1500` | `kefaAndCompany.js` | Key algorithmic application from Day 2026-11-17. |
| [Job Interview](https://codeforces.com/problemset/problem/1976/C) | `Codeforces` | `1600` | `jobInterview.js` | Key algorithmic application from Day 2026-11-17. |
| [Seating Arrangements (hard version) ](https://codeforces.com/problemset/problem/1566/D2) | `Codeforces` | `1600` | `seatingArrangementsHardVersion.js` | Key algorithmic application from Day 2026-11-17. |
| [A Tale of Two Lands](https://codeforces.com/problemset/problem/1166/C) | `Codeforces` | `1500` | `aTaleOfTwoLands.js` | Key algorithmic application from Day 2026-11-18. |
| [Vasya and String](https://codeforces.com/problemset/problem/676/C) | `Codeforces` | `1500` | `vasyaAndString.js` | Key algorithmic application from Day 2026-11-18. |
| [Vasya and Basketball](https://codeforces.com/problemset/problem/493/C) | `Codeforces` | `1600` | `vasyaAndBasketball.js` | Key algorithmic application from Day 2026-11-18. |
| [Hard Process](https://codeforces.com/problemset/problem/660/C) | `Codeforces` | `1600` | `hardProcess.js` | Key algorithmic application from Day 2026-11-18. |
| [Minimize The Integer](https://codeforces.com/problemset/problem/1251/C) | `Codeforces` | `1600` | `minimizeTheInteger.js` | Key algorithmic application from Day 2026-11-18. |
| [Uniqueness](https://codeforces.com/problemset/problem/1208/B) | `Codeforces` | `1500` | `uniqueness.js` | Key algorithmic application from Day 2026-11-19. |
| [Sage's Birthday (hard version)](https://codeforces.com/problemset/problem/1419/D2) | `Codeforces` | `1500` | `sageSBirthdayHardVersion.js` | Key algorithmic application from Day 2026-11-19. |
| [They Are Everywhere](https://codeforces.com/problemset/problem/701/C) | `Codeforces` | `1500` | `theyAreEverywhere.js` | Key algorithmic application from Day 2026-11-19. |
| [Phoenix and Socks](https://codeforces.com/problemset/problem/1515/D) | `Codeforces` | `1500` | `phoenixAndSocks.js` | Key algorithmic application from Day 2026-11-19. |
| [Maximum width](https://codeforces.com/problemset/problem/1492/C) | `Codeforces` | `1500` | `maximumWidth.js` | Key algorithmic application from Day 2026-11-19. |
| [Special Elements](https://codeforces.com/problemset/problem/1352/E) | `Codeforces` | `1500` | `specialElements.js` | Key algorithmic application from Day 2026-11-19. |
| [Beautiful Sequence](https://codeforces.com/problemset/problem/2069/C) | `Codeforces` | `1500` | `beautifulSequence.js` | Key algorithmic application from Day 2026-11-19. |
| [Tracking Segments](https://codeforces.com/problemset/problem/1843/E) | `Codeforces` | `1600` | `trackingSegments.js` | Key algorithmic application from Day 2026-11-19. |
| [Born This Way](https://codeforces.com/problemset/problem/1148/B) | `Codeforces` | `1600` | `bornThisWay.js` | Key algorithmic application from Day 2026-11-20. |
| [Strange Game On Matrix](https://codeforces.com/problemset/problem/873/C) | `Codeforces` | `1600` | `strangeGameOnMatrix.js` | Key algorithmic application from Day 2026-11-20. |
| [Erase and Extend (Easy Version)](https://codeforces.com/problemset/problem/1537/E1) | `Codeforces` | `1600` | `eraseAndExtendEasyVersion.js` | Key algorithmic application from Day 2026-11-20. |
| [Anton and Making Potions](https://codeforces.com/problemset/problem/734/C) | `Codeforces` | `1600` | `antonAndMakingPotions.js` | Key algorithmic application from Day 2026-11-20. |
| [MP3](https://codeforces.com/problemset/problem/1198/A) | `Codeforces` | `1600` | `mP3.js` | Key algorithmic application from Day 2026-11-20. |
| [Coffee Break](https://codeforces.com/problemset/problem/1041/C) | `Codeforces` | `1600` | `coffeeBreak.js` | Key algorithmic application from Day 2026-11-21. |
| [To Add or Not to Add](https://codeforces.com/problemset/problem/231/C) | `Codeforces` | `1600` | `toAddOrNotToAdd.js` | Key algorithmic application from Day 2026-11-21. |
| [PriceFixed](https://codeforces.com/problemset/problem/1539/D) | `Codeforces` | `1600` | `priceFixed.js` | Key algorithmic application from Day 2026-11-22. |
| [Rudolf and k Bridges](https://codeforces.com/problemset/problem/1941/E) | `Codeforces` | `1600` | `rudolfAndKBridges.js` | Key algorithmic application from Day 2026-11-23. |
| [Counting Kangaroos is Fun](https://codeforces.com/problemset/problem/372/A) | `Codeforces` | `1600` | `countingKangaroosIsFun.js` | Key algorithmic application from Day 2026-11-24. |
| [DZY Loves Sequences](https://codeforces.com/problemset/problem/446/A) | `Codeforces` | `1600` | `dZYLovesSequences.js` | Key algorithmic application from Day 2026-11-25. |
| [Alyona and Spreadsheet](https://codeforces.com/problemset/problem/777/C) | `Codeforces` | `1600` | `alyonaAndSpreadsheet.js` | Key algorithmic application from Day 2026-11-26. |
| [An impassioned circulation of affection](https://codeforces.com/problemset/problem/814/C) | `Codeforces` | `1600` | `anImpassionedCirculationOfAffection.js` | Key algorithmic application from Day 2026-11-26. |
| [Geometry Horse](https://codeforces.com/problemset/problem/175/C) | `Codeforces` | `1600` | `geometryHorse.js` | Key algorithmic application from Day 2026-11-26. |
| [Another Problem on Strings](https://codeforces.com/problemset/problem/165/C) | `Codeforces` | `1600` | `anotherProblemOnStrings.js` | Key algorithmic application from Day 2026-11-26. |
| [RGB Substring (hard version)](https://codeforces.com/problemset/problem/1196/D2) | `Codeforces` | `1600` | `rGBSubstringHardVersion.js` | Key algorithmic application from Day 2026-11-26. |
| [Hungry Games](https://codeforces.com/problemset/problem/1994/C) | `Codeforces` | `1600` | `hungryGames.js` | Key algorithmic application from Day 2026-11-26. |
| [Primes on Interval](https://codeforces.com/problemset/problem/237/C) | `Codeforces` | `1600` | `primesOnInterval.js` | Key algorithmic application from Day 2026-11-27. |
| [Functions again](https://codeforces.com/problemset/problem/788/A) | `Codeforces` | `1600` | `functionsAgain.js` | Key algorithmic application from Day 2026-11-28. |
| [Longest k-Good Segment](https://codeforces.com/problemset/problem/616/D) | `Codeforces` | `1600` | `longestKGoodSegment.js` | Key algorithmic application from Day 2026-11-30. |
| [Binary String](https://codeforces.com/problemset/problem/1680/C) | `Codeforces` | `1600` | `binaryString.js` | Key algorithmic application from Day 2026-11-30. |
| [Hamsters and Tigers](https://codeforces.com/problemset/problem/46/C) | `Codeforces` | `1600` | `hamstersAndTigers.js` | Key algorithmic application from Day 2026-11-30. |
| [Enduring Exodus](https://codeforces.com/problemset/problem/645/C) | `Codeforces` | `1600` | `enduringExodus.js` | Key algorithmic application from Day 2026-11-29. |
| [Kevin and Competition Memories](https://codeforces.com/problemset/problem/2048/D) | `Codeforces` | `1600` | `kevinAndCompetitionMemories.js` | Key algorithmic application from Day 2026-11-29. |
| [Alice's Adventures in Cutting Cake](https://codeforces.com/problemset/problem/2028/C) | `Codeforces` | `1600` | `aliceSAdventuresInCuttingCake.js` | Key algorithmic application from Day 2026-12-01. |
| [Same Count One](https://codeforces.com/problemset/problem/1774/D) | `Codeforces` | `1600` | `sameCountOne.js` | Key algorithmic application from Day 2026-12-01. |
| [Min Max Sort](https://codeforces.com/problemset/problem/1792/C) | `Codeforces` | `1500` | `minMaxSort.js` | Key algorithmic application from Day 2026-12-03. |
| [Physics Practical](https://codeforces.com/problemset/problem/253/B) | `Codeforces` | `1400` | `physicsPractical.js` | Key algorithmic application from Day 2026-12-04. |
| [awoo's Favorite Problem](https://codeforces.com/problemset/problem/1697/C) | `Codeforces` | `1400` | `awooSFavoriteProblem.js` | Key algorithmic application from Day 2026-12-04. |
| [Books](https://codeforces.com/problemset/problem/279/B) | `Codeforces` | `1400` | `books.js` | Key algorithmic application from Day 2026-12-05. |
| [Min-Max Array Transformation](https://codeforces.com/problemset/problem/1721/C) | `Codeforces` | `1400` | `minMaxArrayTransformation.js` | Key algorithmic application from Day 2026-12-05. |
| [Reorder the Array](https://codeforces.com/problemset/problem/1007/A) | `Codeforces` | `1300` | `reorderTheArray.js` | Key algorithmic application from Day 2026-12-06. |
| [Where Are My Flakes?](https://codeforces.com/problemset/problem/60/A) | `Codeforces` | `1300` | `whereAreMyFlakes.js` | Key algorithmic application from Day 2026-12-06. |
| [Unstable String](https://codeforces.com/problemset/problem/1535/C) | `Codeforces` | `1400` | `unstableString.js` | Key algorithmic application from Day 2026-12-06. |
| [Cat, Fox and the Lonely Array](https://codeforces.com/problemset/problem/1973/B) | `Codeforces` | `1300` | `catFoxAndTheLonelyArray.js` | Key algorithmic application from Day 2026-12-07. |
| [Sharky Surfing](https://codeforces.com/problemset/problem/2037/D) | `Codeforces` | `1300` | `sharkySurfing.js` | Key algorithmic application from Day 2026-12-07. |
| [Max Substitution](https://codeforces.com/problemset/problem/2285/C) | `Codeforces` | `1400` | `maxSubstitution.js` | Key algorithmic application from Day 2026-12-08. |
| [Unstable Elements](https://codeforces.com/problemset/problem/2242/C) | `Codeforces` | `1300` | `unstableElements.js` | Key algorithmic application from Day 2026-12-08. |
| [Sub-RBS (Easy Version)](https://codeforces.com/problemset/problem/2190/B1) | `Codeforces` | `1400` | `subRBSEasyVersion.js` | Key algorithmic application from Day 2026-12-08. |
| [Maximum Subrectangle](https://codeforces.com/problemset/problem/1060/C) | `Codeforces` | `1600` | `maximumSubrectangle.js` | Key algorithmic application from Day 2026-12-10. |
| [Building a Fence](https://codeforces.com/problemset/problem/1469/C) | `Codeforces` | `1600` | `buildingAFence.js` | Key algorithmic application from Day 2026-12-10. |
| [Number of Ways](https://codeforces.com/problemset/problem/466/C) | `Codeforces` | `1700` | `numberOfWays.js` | Key algorithmic application from Day 2026-12-10. |
| [Checkposts](https://codeforces.com/problemset/problem/427/C) | `Codeforces` | `1700` | `checkposts.js` | Key algorithmic application from Day 2026-12-10. |
| [Prefix Flip (Hard Version)](https://codeforces.com/problemset/problem/1381/A2) | `Codeforces` | `1700` | `prefixFlipHardVersion.js` | Key algorithmic application from Day 2026-12-10. |
| [Array Painting](https://codeforces.com/problemset/problem/1849/D) | `Codeforces` | `1700` | `arrayPainting.js` | Key algorithmic application from Day 2026-12-11. |
| [Eugene and an array](https://codeforces.com/problemset/problem/1333/C) | `Codeforces` | `1700` | `eugeneAndAnArray.js` | Key algorithmic application from Day 2026-12-11. |
| [Constant Palindrome Sum](https://codeforces.com/problemset/problem/1343/D) | `Codeforces` | `1700` | `constantPalindromeSum.js` | Key algorithmic application from Day 2026-12-11. |
| [Quiz Master](https://codeforces.com/problemset/problem/1777/C) | `Codeforces` | `1700` | `quizMaster.js` | Key algorithmic application from Day 2026-12-11. |
| [Tandem Repeats?](https://codeforces.com/problemset/problem/1948/D) | `Codeforces` | `1700` | `tandemRepeats.js` | Key algorithmic application from Day 2026-12-11. |
| [Xenia and Colorful Gems](https://codeforces.com/problemset/problem/1336/B) | `Codeforces` | `1700` | `xeniaAndColorfulGems.js` | Key algorithmic application from Day 2026-12-11. |
| [Neutral Tonality](https://codeforces.com/problemset/problem/1893/B) | `Codeforces` | `1700` | `neutralTonality.js` | Key algorithmic application from Day 2026-12-11. |
| [Monsters And Spells](https://codeforces.com/problemset/problem/1626/C) | `Codeforces` | `1700` | `monstersAndSpells.js` | Key algorithmic application from Day 2026-12-11. |
| [Close Tuples (hard version)](https://codeforces.com/problemset/problem/1462/E2) | `Codeforces` | `1700` | `closeTuplesHardVersion.js` | Key algorithmic application from Day 2026-12-11. |
| [Three Blocks Palindrome (easy version)](https://codeforces.com/problemset/problem/1335/E1) | `Codeforces` | `1700` | `threeBlocksPalindromeEasyVersion.js` | Key algorithmic application from Day 2026-12-12. |
| [String Transformation 1](https://codeforces.com/problemset/problem/1383/A) | `Codeforces` | `1700` | `stringTransformation1.js` | Key algorithmic application from Day 2026-12-12. |
| [Ira and Flamenco](https://codeforces.com/problemset/problem/1833/F) | `Codeforces` | `1700` | `iraAndFlamenco.js` | Key algorithmic application from Day 2026-12-12. |
| [The Tower is Going Home](https://codeforces.com/problemset/problem/1044/A) | `Codeforces` | `1700` | `theTowerIsGoingHome.js` | Key algorithmic application from Day 2026-12-13. |
| [Yet Another Monster Killing Problem](https://codeforces.com/problemset/problem/1257/D) | `Codeforces` | `1700` | `yetAnotherMonsterKillingProblem.js` | Key algorithmic application from Day 2026-12-14. |
| [Penchick and Desert Rabbit](https://codeforces.com/problemset/problem/2031/D) | `Codeforces` | `1700` | `penchickAndDesertRabbit.js` | Key algorithmic application from Day 2026-12-14. |
| [Ones and Twos](https://codeforces.com/problemset/problem/1896/D) | `Codeforces` | `1700` | `onesAndTwos.js` | Key algorithmic application from Day 2026-12-14. |
| [String Deletion](https://codeforces.com/problemset/problem/1430/D) | `Codeforces` | `1700` | `stringDeletion.js` | Key algorithmic application from Day 2026-12-14. |
| [Square-Free Division (easy version)](https://codeforces.com/problemset/problem/1497/E1) | `Codeforces` | `1700` | `squareFreeDivisionEasyVersion.js` | Key algorithmic application from Day 2026-12-15. |
| [Glider](https://codeforces.com/problemset/problem/1041/D) | `Codeforces` | `1700` | `glider.js` | Key algorithmic application from Day 2026-12-15. |
| [Devu and his Brother](https://codeforces.com/problemset/problem/439/D) | `Codeforces` | `1700` | `devuAndHisBrother.js` | Key algorithmic application from Day 2026-12-15. |
| [Message Transmission Error (hard version)](https://codeforces.com/problemset/problem/2010/C2) | `Codeforces` | `1700` | `messageTransmissionErrorHardVersion.js` | Key algorithmic application from Day 2026-12-16. |
| [Rating System](https://codeforces.com/problemset/problem/1845/D) | `Codeforces` | `1800` | `ratingSystem.js` | Key algorithmic application from Day 2026-12-16. |
| [Ladder](https://codeforces.com/problemset/problem/279/C) | `Codeforces` | `1700` | `ladder.js` | Key algorithmic application from Day 2026-12-17. |
| [Target Infection](https://codeforces.com/problemset/problem/2271/D) | `Codeforces` | `1700` | `targetInfection.js` | Key algorithmic application from Day 2026-12-18. |
| [Memory Cell Interception](https://codeforces.com/problemset/problem/2272/E) | `Codeforces` | `2100` | `memoryCellInterception.js` | Key algorithmic application from Day 2026-12-18. |
| [Culling Game](https://codeforces.com/problemset/problem/2262/B) | `Codeforces` | `2000` | `cullingGame.js` | Key algorithmic application from Day 2026-12-18. |
| [New Game](https://codeforces.com/problemset/problem/2025/C) | `Codeforces` | `1300` | `newGame.js` | Key algorithmic application from Day 2026-12-18. |
| [Palindromex](https://codeforces.com/problemset/problem/2227/D) | `Codeforces` | `1200` | `palindromex.js` | Key algorithmic application from Day 2026-12-19. |
| [Counting Pairs](https://codeforces.com/problemset/problem/2051/D) | `Codeforces` | `1200` | `countingPairs.js` | Key algorithmic application from Day 2026-12-19. |
| [Bermuda Rectangle](https://codeforces.com/problemset/problem/2257/D) | `Codeforces` | `1600` | `bermudaRectangle.js` | Key algorithmic application from Day 2026-12-20. |
| [Sum of Distinct Values in a Matrix](https://codeforces.com/problemset/problem/2253/C) | `Codeforces` | `1500` | `sumOfDistinctValuesInAMatrix.js` | Key algorithmic application from Day 2026-12-20. |
| [Decidophobia](https://codeforces.com/problemset/problem/2239/B) | `Codeforces` | `1600` | `decidophobia.js` | Key algorithmic application from Day 2026-12-20. |
| [Seating Arrangement (Hard Version)](https://codeforces.com/problemset/problem/2232/C2) | `Codeforces` | `1600` | `seatingArrangementHardVersion.js` | Key algorithmic application from Day 2026-12-20. |
| [Mental Monumental (Easy Version)](https://codeforces.com/problemset/problem/2226/C) | `Codeforces` | `1500` | `mentalMonumentalEasyVersion.js` | Key algorithmic application from Day 2026-12-20. |
| [Zhily and Barknights](https://codeforces.com/problemset/problem/2223/B) | `Codeforces` | `1600` | `zhilyAndBarknights.js` | Key algorithmic application from Day 2026-12-20. |
| [Another Problem about Beautiful Pairs](https://codeforces.com/problemset/problem/2196/B) | `Codeforces` | `1600` | `anotherProblemAboutBeautifulPairs.js` | Key algorithmic application from Day 2026-12-20. |
| [The Robotic Rush](https://codeforces.com/problemset/problem/2185/E) | `Codeforces` | `1500` | `theRoboticRush.js` | Key algorithmic application from Day 2026-12-20. |
| [War Strategy](https://codeforces.com/problemset/problem/2183/C) | `Codeforces` | `1500` | `warStrategy.js` | Key algorithmic application from Day 2026-12-21. |
| [Quotient and Remainder](https://codeforces.com/problemset/problem/2170/C) | `Codeforces` | `1300` | `quotientAndRemainder.js` | Key algorithmic application from Day 2026-12-21. |
| [Monopati](https://codeforces.com/problemset/problem/2163/C) | `Codeforces` | `1500` | `monopati.js` | Key algorithmic application from Day 2026-12-21. |
| [Billion Players Game](https://codeforces.com/problemset/problem/2157/D) | `Codeforces` | `1600` | `billionPlayersGame.js` | Key algorithmic application from Day 2026-12-21. |
| [Hidden Knowledge of the Ancients](https://codeforces.com/problemset/problem/2149/E) | `Codeforces` | `1500` | `hiddenKnowledgeOfTheAncients.js` | Key algorithmic application from Day 2026-12-21. |
| [Flower Boy](https://codeforces.com/problemset/problem/2106/D) | `Codeforces` | `1500` | `flowerBoy.js` | Key algorithmic application from Day 2026-12-22. |
| [Counting Points](https://codeforces.com/problemset/problem/2074/D) | `Codeforces` | `1400` | `countingPoints.js` | Key algorithmic application from Day 2026-12-22. |
| [Mathematical Problem](https://codeforces.com/problemset/problem/1986/D) | `Codeforces` | `1400` | `mathematicalProblem.js` | Key algorithmic application from Day 2026-12-23. |
| [Inaccurate Subsequence Search](https://codeforces.com/problemset/problem/1955/D) | `Codeforces` | `1400` | `inaccurateSubsequenceSearch.js` | Key algorithmic application from Day 2026-12-23. |
| [Smilo and Monsters](https://codeforces.com/problemset/problem/1891/C) | `Codeforces` | `1500` | `smiloAndMonsters.js` | Key algorithmic application from Day 2026-12-24. |
| [Scoring Subsequences](https://codeforces.com/problemset/problem/1794/C) | `Codeforces` | `1300` | `scoringSubsequences.js` | Key algorithmic application from Day 2026-12-24. |
| [Dora and Search](https://codeforces.com/problemset/problem/1793/C) | `Codeforces` | `1200` | `doraAndSearch.js` | Key algorithmic application from Day 2026-12-24. |
| [Backrooms Hill](https://codeforces.com/problemset/problem/2267/D) | `Codeforces` | `1400` | `backroomsHill2.js` | Key algorithmic application from Day 2026-12-25. |
| [Hypercarp and the Control Panel](https://codeforces.com/problemset/problem/2253/B) | `Codeforces` | `1100` | `hypercarpAndTheControlPanel.js` | Key algorithmic application from Day 2026-12-25. |
| [Array and Permutation](https://codeforces.com/problemset/problem/2197/B) | `Codeforces` | `1100` | `arrayAndPermutation.js` | Key algorithmic application from Day 2026-12-25. |
| [Monster Game](https://codeforces.com/problemset/problem/2193/D) | `Codeforces` | `1100` | `monsterGame.js` | Key algorithmic application from Day 2026-12-25. |
| [OutOfMemoryError](https://codeforces.com/problemset/problem/2185/D) | `Codeforces` | `1100` | `outofmemoryerror.js` | Key algorithmic application from Day 2026-12-25. |
| [Deque Process](https://codeforces.com/problemset/problem/2128/B) | `Codeforces` | `1100` | `dequeProcess.js` | Key algorithmic application from Day 2026-12-26. |
| [Make a Palindrome](https://codeforces.com/problemset/problem/2124/D) | `Codeforces` | `1700` | `makeAPalindrome.js` | Key algorithmic application from Day 2026-12-27. |
| [Tung Tung Sahur](https://codeforces.com/problemset/problem/2094/D) | `Codeforces` | `1100` | `tungTungSahur.js` | Key algorithmic application from Day 2026-12-27. |
| [Problem from Yuzhnouralsk](https://codeforces.com/problemset/problem/2289/D) | `Codeforces` | `1700` | `problemFromYuzhnouralsk.js` | Key algorithmic application from Day 2026-12-28. |
| [Satori Komeiji and the Metro](https://codeforces.com/problemset/problem/2287/B) | `Codeforces` | `1700` | `satoriKomeijiAndTheMetro.js` | Key algorithmic application from Day 2026-12-28. |
| [The Endspeaker (Easy Version)](https://codeforces.com/problemset/problem/2027/D1) | `Codeforces` | `1700` | `theEndspeakerEasyVersion.js` | Key algorithmic application from Day 2026-12-28. |
| [Make Three Regions](https://codeforces.com/problemset/problem/1997/B) | `Codeforces` | `1100` | `makeThreeRegions.js` | Key algorithmic application from Day 2026-12-28. |
| [Bouquet (Easy Version)](https://codeforces.com/problemset/problem/1995/B1) | `Codeforces` | `1100` | `bouquetEasyVersion.js` | Key algorithmic application from Day 2026-12-28. |
| [Bouquet (Hard Version)](https://codeforces.com/problemset/problem/1995/B2) | `Codeforces` | `1700` | `bouquetHardVersion.js` | Key algorithmic application from Day 2026-12-28. |
| [Suitable Pairs](https://codeforces.com/problemset/problem/2293/C) | `Codeforces` | `1200` | `suitablePairs.js` | Key algorithmic application from Day 2026-12-29. |
| [Equalize](https://codeforces.com/problemset/problem/1928/B) | `Codeforces` | `1200` | `equalize2.js` | Key algorithmic application from Day 2026-12-29. |
| [Very Different Array](https://codeforces.com/problemset/problem/1921/D) | `Codeforces` | `1100` | `veryDifferentArray.js` | Key algorithmic application from Day 2026-12-29. |
| [Collecting Game](https://codeforces.com/problemset/problem/1904/B) | `Codeforces` | `1100` | `collectingGame.js` | Key algorithmic application from Day 2026-12-29. |
| [Yarik and Array](https://codeforces.com/problemset/problem/1899/C) | `Codeforces` | `1100` | `yarikAndArray.js` | Key algorithmic application from Day 2026-12-29. |
| [Tour Guides](https://codeforces.com/problemset/problem/2305/F) | `Codeforces` | `1600` | `tourGuides.js` | Key algorithmic application from Day 2026-12-30. |
| [Haunted House](https://codeforces.com/problemset/problem/1884/B) | `Codeforces` | `1100` | `hauntedHouse.js` | Key algorithmic application from Day 2026-12-30. |
| [Counting Orders](https://codeforces.com/problemset/problem/1827/A) | `Codeforces` | `1100` | `countingOrders.js` | Key algorithmic application from Day 2026-12-31. |
| [JoJo's Incredible Adventures](https://codeforces.com/problemset/problem/1820/B) | `Codeforces` | `1100` | `jojoSIncredibleAdventures.js` | Key algorithmic application from Day 2026-12-31. |
| [Beppa and SwerChat](https://codeforces.com/problemset/problem/1776/H) | `Codeforces` | `1300` | `beppaAndSwerchat.js` | Key algorithmic application from Day 2026-12-31. |
| [Watch the Videos](https://codeforces.com/problemset/problem/1765/D) | `Codeforces` | `1700` | `watchTheVideos.js` | Key algorithmic application from Day 2026-12-31. |

---

## 7. Common Pitfalls & Anti-Patterns
- **Array Slicing Inside Window:** Never do `arr.slice(left, right + 1)` inside the loop — slicing is $O(N)$, which degrades your $O(N)$ algorithm to $O(N^2)$. Track sums and frequencies incrementally.
