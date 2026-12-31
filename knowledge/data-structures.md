# Data Structures & Prefix Sums — Algorithmic Patterns & Knowledge Base

## 1. Core Principles & Mental Model
Data structures organize data to enable efficient queries and updates. In competitive programming, mastering fundamental structures like Prefix Sums, Frequency Maps, Monotonic Stacks/Deques, Priority Queues (Heaps), and Disjoint Set Union (DSU) turns expensive repetitive calculations into $O(1)$ or $O(\log N)$ operations.

---

## 2. Recognition Signals ("When you see X, think Y")
- **"Calculate sum of elements in range $[L, R]$ in $O(1)$":** $\implies$ 1D Prefix Sums.
- **"Subarray with sum equal to $K$":** $\implies$ Prefix Sum + Hash Map (storing prefix frequencies).
- **"Next Greater / Smaller Element in $O(N)$":** $\implies$ Monotonic Stack.
- **"Sliding Window Maximum in $O(N)$":** $\implies$ Monotonic Deque.
- **"Maintain running maximum / minimum with dynamic additions":** $\implies$ Binary Heap (Priority Queue).
- **"Dynamic connectivity / cycle detection in undirected graphs":** $\implies$ Disjoint Set Union (DSU).

---

## 3. Key Mathematical Theorems & Formulations
1. **1D Prefix Sum Invariant:**
   $$\text{pref}[i] = \sum_{j=0}^{i-1} arr[j] \implies \sum_{k=L}^R arr[k] = \text{pref}[R + 1] - \text{pref}[L]$$
2. **Difference Array (Range Additions):**
   To add $+V$ to all elements in range $[L, R]$:
   $$\text{diff}[L] += V, \quad \text{diff}[R + 1] -= V$$
   Taking the prefix sum of $\text{diff}$ yields the final values in $O(N)$.

---

## 4. Node.js / JavaScript Implementation Patterns & Traps

### Pattern 1: Fast 1D Prefix Sum Array
```javascript
function buildPrefixSum(arr) {
  const n = arr.length;
  // Use Float64Array or standard Array to avoid 32-bit overflow on large sums
  const pref = new Float64Array(n + 1);
  for (let i = 0; i < n; i++) {
    pref[i + 1] = pref[i] + arr[i];
  }
  return pref;
}

// Query range [L, R] (0-indexed inclusive)
const rangeSum = (pref, L, R) => pref[R + 1] - pref[L];
```

### Pattern 2: Binary Heap / Priority Queue (Min-Heap)
```javascript
class MinHeap {
  constructor() {
    this.data = [];
  }
  push(val) {
    this.data.push(val);
    this._bubbleUp(this.data.length - 1);
  }
  pop() {
    if (this.data.length === 0) return null;
    const top = this.data[0];
    const bottom = this.data.pop();
    if (this.data.length > 0) {
      this.data[0] = bottom;
      this._sinkDown(0);
    }
    return top;
  }
  _bubbleUp(idx) {
    while (idx > 0) {
      const p = (idx - 1) >> 1;
      if (this.data[idx] < this.data[p]) {
        [this.data[idx], this.data[p]] = [this.data[p], this.data[idx]];
        idx = p;
      } else break;
    }
  }
  _sinkDown(idx) {
    const len = this.data.length;
    while (true) {
      let smallest = idx;
      const l = (idx << 1) + 1, r = (idx << 1) + 2;
      if (l < len && this.data[l] < this.data[smallest]) smallest = l;
      if (r < len && this.data[r] < this.data[smallest]) smallest = r;
      if (smallest !== idx) {
        [this.data[idx], this.data[smallest]] = [this.data[smallest], this.data[idx]];
        idx = smallest;
      } else break;
    }
  }
  size() { return this.data.length; }
}
```

### Critical Traps:
- **`Int32Array` Accumulator Overflow:** An `Int32Array` wraps around at $2^{31} - 1 \approx 2.14 \times 10^9$. If summing $2 \cdot 10^5$ elements each up to $10^9$, the sum can reach $2 \cdot 10^{14}$! **Never store prefix sums in an `Int32Array`**; use `Float64Array`, `BigInt64Array`, or plain JS numbers.

---

## 5. Sub-Patterns & Archetypes
1. **Prefix Sum + Hash Map:** Finding subsegments with sum 0 or matching remainder.
2. **Frequency Map via Plain Object:** Key lookup and incrementing.
3. **Monotonic Stack:** Linear scan maintaining strictly ascending or descending elements.

---

## 6. Solved Problems Catalog & Takeaways

| Problem | Platform | Rating | Solution File | Core Insight / Takeaway |
|---|---|---|---|---|
| [Majority Element](https://leetcode.com/problems/majority-element/) | `LeetCode` | `Easy` | `majorityElement.js` | Boyer-Moore Voting Algorithm: tracks dominant candidate in $O(N)$ time and $O(1)$ space. |
| [Valid Pair](https://www.codechef.com/problems/SOCKS1) | `CodeChef` | `851` | `validPair.js` | Frequency check across three socks: if any two colors match ($A=B \lor B=C \lor A=C$), valid pair exists. |
| [Minimize Inversions](https://codeforces.com/problemset/problem/1918/B) | `Codeforces` | `900` | `minimizeInversions.js` | Key algorithmic application from Day 2026-09-30. |
| [Also Try Minecraft](https://codeforces.com/problemset/problem/1709/B) | `Codeforces` | `900` | `alsoTryMinecraft.js` | Key algorithmic application from Day 2026-10-05. |
| [Progressive Square](https://codeforces.com/problemset/problem/1955/B) | `Codeforces` | `1000` | `progressiveSquare.js` | Key algorithmic application from Day 2026-10-08. |
| [Train and Queries](https://codeforces.com/problemset/problem/1702/C) | `Codeforces` | `1100` | `trainAndQueries.js` | Key algorithmic application from Day 2026-10-09. |
| [Move to the End](https://codeforces.com/problemset/problem/2104/B) | `Codeforces` | `1000` | `moveToTheEnd.js` | Key algorithmic application from Day 2026-10-13. |
| [Double Strings](https://codeforces.com/problemset/problem/1703/D) | `Codeforces` | `1100` | `doubleStrings.js` | Key algorithmic application from Day 2026-10-13. |
| [Valerii Against Everyone](https://codeforces.com/problemset/problem/1438/B) | `Codeforces` | `1000` | `valeriiAgainstEveryone.js` | Key algorithmic application from Day 2026-10-15. |
| [Subsequence Addition (Easy Version)](https://codeforces.com/problemset/problem/1807/G1) | `Codeforces` | `1100` | `subsequenceAdditionEasyVersion.js` | Key algorithmic application from Day 2026-10-15. |
| [Eating Candies](https://codeforces.com/problemset/problem/1669/F) | `Codeforces` | `1100` | `eatingCandies.js` | Key algorithmic application from Day 2026-10-16. |
| [Binary Inversions](https://codeforces.com/problemset/problem/1760/E) | `Codeforces` | `1100` | `binaryInversions.js` | Key algorithmic application from Day 2026-10-18. |
| [Misha and Changing Handles](https://codeforces.com/problemset/problem/501/B) | `Codeforces` | `1100` | `mishaAndChangingHandles.js` | Key algorithmic application from Day 2026-10-21. |
| [Yet Another Card Deck](https://codeforces.com/problemset/problem/1511/C) | `Codeforces` | `1100` | `yetAnotherCardDeck.js` | Key algorithmic application from Day 2026-10-22. |
| [Chat Order](https://codeforces.com/problemset/problem/637/B) | `Codeforces` | `1200` | `chatOrder.js` | Key algorithmic application from Day 2026-10-24. |
| [Vika and the Bridge](https://codeforces.com/problemset/problem/1848/B) | `Codeforces` | `1200` | `vikaAndTheBridge.js` | Key algorithmic application from Day 2026-10-24. |
| [Inversion Graph](https://codeforces.com/problemset/problem/1638/C) | `Codeforces` | `1300` | `inversionGraph.js` | Key algorithmic application from Day 2026-10-24. |
| [Corrupted Array](https://codeforces.com/problemset/problem/1512/D) | `Codeforces` | `1200` | `corruptedArray.js` | Key algorithmic application from Day 2026-10-24. |
| [Minimum Notation](https://codeforces.com/problemset/problem/1730/C) | `Codeforces` | `1200` | `minimumNotation.js` | Key algorithmic application from Day 2026-10-25. |
| [Cool Partition](https://codeforces.com/problemset/problem/2117/C) | `Codeforces` | `1200` | `coolPartition.js` | Key algorithmic application from Day 2026-10-25. |
| [Rudolf and the Another Competition](https://codeforces.com/problemset/problem/1846/C) | `Codeforces` | `1200` | `rudolfAndTheAnotherCompetition.js` | Key algorithmic application from Day 2026-10-25. |
| [Longest Strike](https://codeforces.com/problemset/problem/1676/F) | `Codeforces` | `1300` | `longestStrike.js` | Key algorithmic application from Day 2026-10-25. |
| [Find the Different Ones!](https://codeforces.com/problemset/problem/1927/D) | `Codeforces` | `1300` | `findTheDifferentOnes.js` | Key algorithmic application from Day 2026-10-25. |
| [Boring Day](https://codeforces.com/problemset/problem/1982/C) | `Codeforces` | `1200` | `boringDay.js` | Key algorithmic application from Day 2026-10-26. |
| [Delete Two Elements](https://codeforces.com/problemset/problem/1598/C) | `Codeforces` | `1200` | `deleteTwoElements.js` | Key algorithmic application from Day 2026-10-26. |
| [Lecture Sleep](https://codeforces.com/problemset/problem/961/B) | `Codeforces` | `1200` | `lectureSleep.js` | Key algorithmic application from Day 2026-10-27. |
| [Three Parts of the Array](https://codeforces.com/problemset/problem/1006/C) | `Codeforces` | `1200` | `threePartsOfTheArray.js` | Key algorithmic application from Day 2026-10-27. |
| [Remove Two Letters](https://codeforces.com/problemset/problem/1800/D) | `Codeforces` | `1200` | `removeTwoLetters.js` | Key algorithmic application from Day 2026-10-27. |
| [Jatayu's Balanced Bracket Sequence](https://codeforces.com/problemset/problem/1726/C) | `Codeforces` | `1300` | `jatayuSBalancedBracketSequence.js` | Key algorithmic application from Day 2026-10-28. |
| [Against the Difference](https://codeforces.com/problemset/problem/2135/A) | `Codeforces` | `1200` | `againstTheDifference.js` | Key algorithmic application from Day 2026-10-29. |
| [Split](https://codeforces.com/problemset/problem/2148/E) | `Codeforces` | `1200` | `split.js` | Key algorithmic application from Day 2026-10-29. |
| [Colorful Table](https://codeforces.com/problemset/problem/1870/C) | `Codeforces` | `1300` | `colorfulTable.js` | Key algorithmic application from Day 2026-10-30. |
| [Cosmic Tables](https://codeforces.com/problemset/problem/222/B) | `Codeforces` | `1300` | `cosmicTables.js` | Key algorithmic application from Day 2026-10-30. |
| [Salyg1n and the MEX Game](https://codeforces.com/problemset/problem/1867/C) | `Codeforces` | `1300` | `salyg1nAndTheMEXGame.js` | Key algorithmic application from Day 2026-10-30. |
| [Box Fitting](https://codeforces.com/problemset/problem/1498/B) | `Codeforces` | `1300` | `boxFitting.js` | Key algorithmic application from Day 2026-10-30. |
| [You Soared Afar With Grace](https://codeforces.com/problemset/problem/2084/C) | `Codeforces` | `1400` | `youSoaredAfarWithGrace.js` | Key algorithmic application from Day 2026-10-30. |
| [Queries about less or equal elements](https://codeforces.com/problemset/problem/600/B) | `Codeforces` | `1300` | `queriesAboutLessOrEqualElements.js` | Key algorithmic application from Day 2026-10-31. |
| [Array Game](https://codeforces.com/problemset/problem/1904/C) | `Codeforces` | `1400` | `arrayGame.js` | Key algorithmic application from Day 2026-11-01. |
| [Replace To Make Regular Bracket Sequence](https://codeforces.com/problemset/problem/612/C) | `Codeforces` | `1400` | `replaceToMakeRegularBracketSequence.js` | Key algorithmic application from Day 2026-11-01. |
| [MEX Count](https://codeforces.com/problemset/problem/2123/E) | `Codeforces` | `1400` | `mEXCount.js` | Key algorithmic application from Day 2026-11-02. |
| [3SUM Closure](https://codeforces.com/problemset/problem/1698/C) | `Codeforces` | `1300` | `p3SUMClosure.js` | Key algorithmic application from Day 2026-11-03. |
| [Game on Permutation](https://codeforces.com/problemset/problem/1860/C) | `Codeforces` | `1400` | `gameOnPermutation.js` | Key algorithmic application from Day 2026-11-03. |
| [Pair of Topics](https://codeforces.com/problemset/problem/1324/D) | `Codeforces` | `1400` | `pairOfTopics.js` | Key algorithmic application from Day 2026-11-03. |
| [Triple Removal](https://codeforces.com/problemset/problem/2152/C) | `Codeforces` | `1400` | `tripleRemoval.js` | Key algorithmic application from Day 2026-11-03. |
| [Manhattan Permutations](https://codeforces.com/problemset/problem/1978/C) | `Codeforces` | `1300` | `manhattanPermutations.js` | Key algorithmic application from Day 2026-11-04. |
| [Number of Pairs](https://codeforces.com/problemset/problem/1538/C) | `Codeforces` | `1300` | `numberOfPairs.js` | Key algorithmic application from Day 2026-11-04. |
| [Place for a Selfie](https://codeforces.com/problemset/problem/1805/C) | `Codeforces` | `1400` | `placeForASelfie.js` | Key algorithmic application from Day 2026-11-04. |
| [2^Sort](https://codeforces.com/problemset/problem/1692/G) | `Codeforces` | `1400` | `p2Sort.js` | Key algorithmic application from Day 2026-11-04. |
| [Applejack and Storages](https://codeforces.com/problemset/problem/1393/B) | `Codeforces` | `1400` | `applejackAndStorages.js` | Key algorithmic application from Day 2026-11-05. |
| [Where is the Pizza?](https://codeforces.com/problemset/problem/1670/C) | `Codeforces` | `1400` | `whereIsThePizza.js` | Key algorithmic application from Day 2026-11-06. |
| [Element Extermination](https://codeforces.com/problemset/problem/1375/C) | `Codeforces` | `1400` | `elementExtermination.js` | Key algorithmic application from Day 2026-11-06. |
| [Accidental Victory](https://codeforces.com/problemset/problem/1490/E) | `Codeforces` | `1400` | `accidentalVictory.js` | Key algorithmic application from Day 2026-11-06. |
| [Phoenix and Towers](https://codeforces.com/problemset/problem/1515/C) | `Codeforces` | `1400` | `phoenixAndTowers.js` | Key algorithmic application from Day 2026-11-06. |
| [Robert Hood and Mrs Hood](https://codeforces.com/problemset/problem/2014/D) | `Codeforces` | `1400` | `robertHoodAndMrsHood.js` | Key algorithmic application from Day 2026-11-06. |
| [T-shirt buying](https://codeforces.com/problemset/problem/799/B) | `Codeforces` | `1400` | `tShirtBuying.js` | Key algorithmic application from Day 2026-11-06. |
| [Wonderful Coloring - 2](https://codeforces.com/problemset/problem/1551/B2) | `Codeforces` | `1400` | `wonderfulColoring2.js` | Key algorithmic application from Day 2026-11-06. |
| [Friends and Gifts](https://codeforces.com/problemset/problem/1283/C) | `Codeforces` | `1500` | `friendsAndGifts.js` | Key algorithmic application from Day 2026-11-06. |
| [Berpizza](https://codeforces.com/problemset/problem/1468/C) | `Codeforces` | `1400` | `berpizza.js` | Key algorithmic application from Day 2026-11-08. |
| [Range Update Point Query](https://codeforces.com/problemset/problem/1791/F) | `Codeforces` | `1500` | `rangeUpdatePointQuery.js` | Key algorithmic application from Day 2026-11-08. |
| [Okabe and Boxes](https://codeforces.com/problemset/problem/821/C) | `Codeforces` | `1500` | `okabeAndBoxes.js` | Key algorithmic application from Day 2026-11-08. |
| [Nastya and Strange Generator](https://codeforces.com/problemset/problem/1340/A) | `Codeforces` | `1500` | `nastyaAndStrangeGenerator.js` | Key algorithmic application from Day 2026-11-08. |
| [Han Solo and Lazer Gun](https://codeforces.com/problemset/problem/514/B) | `Codeforces` | `1400` | `hanSoloAndLazerGun.js` | Key algorithmic application from Day 2026-11-09. |
| [Fighting Tournament](https://codeforces.com/problemset/problem/1719/C) | `Codeforces` | `1400` | `fightingTournament.js` | Key algorithmic application from Day 2026-11-09. |
| [LR-remainders](https://codeforces.com/problemset/problem/1932/C) | `Codeforces` | `1400` | `lRRemainders.js` | Key algorithmic application from Day 2026-11-09. |
| [Sonya and Queries](https://codeforces.com/problemset/problem/713/A) | `Codeforces` | `1400` | `sonyaAndQueries.js` | Key algorithmic application from Day 2026-11-09. |
| [DIY](https://codeforces.com/problemset/problem/2038/C) | `Codeforces` | `1400` | `dIY.js` | Key algorithmic application from Day 2026-11-09. |
| [Lorenzo Von Matterhorn](https://codeforces.com/problemset/problem/696/A) | `Codeforces` | `1500` | `lorenzoVonMatterhorn.js` | Key algorithmic application from Day 2026-11-09. |
| [Knowledge Cards](https://codeforces.com/problemset/problem/1740/D) | `Codeforces` | `1500` | `knowledgeCards.js` | Key algorithmic application from Day 2026-11-09. |
| [Diluc and Kaeya](https://codeforces.com/problemset/problem/1536/C) | `Codeforces` | `1500` | `dilucAndKaeya.js` | Key algorithmic application from Day 2026-11-09. |
| [Phoenix and Beauty](https://codeforces.com/problemset/problem/1348/B) | `Codeforces` | `1400` | `phoenixAndBeauty.js` | Key algorithmic application from Day 2026-11-10. |
| [NEKO's Maze Game](https://codeforces.com/problemset/problem/1292/A) | `Codeforces` | `1400` | `nEKOSMazeGame.js` | Key algorithmic application from Day 2026-11-10. |
| [Greg and Array](https://codeforces.com/problemset/problem/295/A) | `Codeforces` | `1400` | `gregAndArray.js` | Key algorithmic application from Day 2026-11-10. |
| [Workout plan](https://codeforces.com/problemset/problem/1218/F) | `Codeforces` | `1500` | `workoutPlan.js` | Key algorithmic application from Day 2026-11-10. |
| [Vlad and an Odd Ordering](https://codeforces.com/problemset/problem/1926/E) | `Codeforces` | `1500` | `vladAndAnOddOrdering.js` | Key algorithmic application from Day 2026-11-10. |
| [Berland Regional](https://codeforces.com/problemset/problem/1519/C) | `Codeforces` | `1400` | `berlandRegional.js` | Key algorithmic application from Day 2026-11-11. |
| [Beautiful Triple Pairs](https://codeforces.com/problemset/problem/1974/C) | `Codeforces` | `1400` | `beautifulTriplePairs.js` | Key algorithmic application from Day 2026-11-11. |
| [Weird Sum](https://codeforces.com/problemset/problem/1648/A) | `Codeforces` | `1400` | `weirdSum.js` | Key algorithmic application from Day 2026-11-11. |
| [Misha and Forest](https://codeforces.com/problemset/problem/501/C) | `Codeforces` | `1500` | `mishaAndForest.js` | Key algorithmic application from Day 2026-11-11. |
| [Skier](https://codeforces.com/problemset/problem/1351/C) | `Codeforces` | `1400` | `skier.js` | Key algorithmic application from Day 2026-11-12. |
| [Iva & Pav](https://codeforces.com/problemset/problem/1878/E) | `Codeforces` | `1400` | `ivaPav.js` | Key algorithmic application from Day 2026-11-12. |
| [Epic Transformation](https://codeforces.com/problemset/problem/1506/D) | `Codeforces` | `1400` | `epicTransformation.js` | Key algorithmic application from Day 2026-11-12. |
| [Watchmen](https://codeforces.com/problemset/problem/650/A) | `Codeforces` | `1400` | `watchmen.js` | Key algorithmic application from Day 2026-11-12. |
| [Hyperset](https://codeforces.com/problemset/problem/1287/B) | `Codeforces` | `1500` | `hyperset.js` | Key algorithmic application from Day 2026-11-12. |
| [Air Conditioners](https://codeforces.com/problemset/problem/1547/E) | `Codeforces` | `1500` | `airConditioners.js` | Key algorithmic application from Day 2026-11-12. |
| [Alternating String](https://codeforces.com/problemset/problem/2008/E) | `Codeforces` | `1500` | `alternatingString.js` | Key algorithmic application from Day 2026-11-13. |
| [Zero-Sum Prefixes](https://codeforces.com/problemset/problem/1748/C) | `Codeforces` | `1600` | `zeroSumPrefixes.js` | Key algorithmic application from Day 2026-11-13. |
| [Minimize the error](https://codeforces.com/problemset/problem/960/B) | `Codeforces` | `1500` | `minimizeTheError.js` | Key algorithmic application from Day 2026-11-14. |
| [Tea Tasting](https://codeforces.com/problemset/problem/1795/C) | `Codeforces` | `1500` | `teaTasting.js` | Key algorithmic application from Day 2026-11-14. |
| [Glass Carving](https://codeforces.com/problemset/problem/527/C) | `Codeforces` | `1500` | `glassCarving.js` | Key algorithmic application from Day 2026-11-14. |
| [Oh Sweet Beaverette](https://codeforces.com/problemset/problem/331/A2) | `Codeforces` | `1500` | `ohSweetBeaverette.js` | Key algorithmic application from Day 2026-11-14. |
| [Cat Party (Easy Edition)](https://codeforces.com/problemset/problem/1163/B1) | `Codeforces` | `1500` | `catPartyEasyEdition.js` | Key algorithmic application from Day 2026-11-14. |
| [Equalize the Array](https://codeforces.com/problemset/problem/1490/F) | `Codeforces` | `1500` | `equalizeTheArray.js` | Key algorithmic application from Day 2026-11-14. |
| [The Morning Star](https://codeforces.com/problemset/problem/1850/G) | `Codeforces` | `1500` | `theMorningStar.js` | Key algorithmic application from Day 2026-11-14. |
| [Queries for the Array](https://codeforces.com/problemset/problem/1861/C) | `Codeforces` | `1600` | `queriesForTheArray.js` | Key algorithmic application from Day 2026-11-14. |
| [Constructing the Array](https://codeforces.com/problemset/problem/1353/D) | `Codeforces` | `1600` | `constructingTheArray.js` | Key algorithmic application from Day 2026-11-14. |
| [Potions (Easy Version)](https://codeforces.com/problemset/problem/1526/C1) | `Codeforces` | `1500` | `potionsEasyVersion.js` | Key algorithmic application from Day 2026-11-15. |
| [Fault-tolerant Network](https://codeforces.com/problemset/problem/1651/C) | `Codeforces` | `1500` | `faultTolerantNetwork.js` | Key algorithmic application from Day 2026-11-15. |
| [Valeriy and Deque](https://codeforces.com/problemset/problem/1179/A) | `Codeforces` | `1500` | `valeriyAndDeque.js` | Key algorithmic application from Day 2026-11-15. |
| [Skyscrapers (easy version)](https://codeforces.com/problemset/problem/1313/C1) | `Codeforces` | `1500` | `skyscrapersEasyVersion.js` | Key algorithmic application from Day 2026-11-15. |
| [Little Elephant and Cards](https://codeforces.com/problemset/problem/204/B) | `Codeforces` | `1500` | `littleElephantAndCards.js` | Key algorithmic application from Day 2026-11-15. |
| [Marvolo Gaunt's Ring](https://codeforces.com/problemset/problem/855/B) | `Codeforces` | `1500` | `marvoloGauntSRing.js` | Key algorithmic application from Day 2026-11-15. |
| [Sums on Segments](https://codeforces.com/problemset/problem/2043/C) | `Codeforces` | `1600` | `sumsOnSegments.js` | Key algorithmic application from Day 2026-11-15. |
| [Orac and LCM](https://codeforces.com/problemset/problem/1349/A) | `Codeforces` | `1600` | `oracAndLCM.js` | Key algorithmic application from Day 2026-11-15. |
| [Knight Tournament](https://codeforces.com/problemset/problem/356/A) | `Codeforces` | `1500` | `knightTournament.js` | Key algorithmic application from Day 2026-11-16. |
| [Integers Shop](https://codeforces.com/problemset/problem/1621/B) | `Codeforces` | `1500` | `integersShop.js` | Key algorithmic application from Day 2026-11-16. |
| [In Love](https://codeforces.com/problemset/problem/1883/D) | `Codeforces` | `1500` | `inLove.js` | Key algorithmic application from Day 2026-11-16. |
| [Maximum Submatrix 2](https://codeforces.com/problemset/problem/375/B) | `Codeforces` | `1600` | `maximumSubmatrix2.js` | Key algorithmic application from Day 2026-11-16. |
| [Dima and Staircase](https://codeforces.com/problemset/problem/272/C) | `Codeforces` | `1500` | `dimaAndStaircase.js` | Key algorithmic application from Day 2026-11-17. |
| [Seating Arrangements (hard version) ](https://codeforces.com/problemset/problem/1566/D2) | `Codeforces` | `1600` | `seatingArrangementsHardVersion.js` | Key algorithmic application from Day 2026-11-17. |
| [Polycarp's phone book](https://codeforces.com/problemset/problem/858/D) | `Codeforces` | `1600` | `polycarpSPhoneBook.js` | Key algorithmic application from Day 2026-11-17. |
| [Milking cows](https://codeforces.com/problemset/problem/383/A) | `Codeforces` | `1600` | `milkingCows.js` | Key algorithmic application from Day 2026-11-17. |
| [Lunar New Year and a Wander](https://codeforces.com/problemset/problem/1106/D) | `Codeforces` | `1500` | `lunarNewYearAndAWander.js` | Key algorithmic application from Day 2026-11-18. |
| [Little Girl and Maximum Sum](https://codeforces.com/problemset/problem/276/C) | `Codeforces` | `1500` | `littleGirlAndMaximumSum.js` | Key algorithmic application from Day 2026-11-18. |
| [Binary String To Subsequences](https://codeforces.com/problemset/problem/1399/D) | `Codeforces` | `1500` | `binaryStringToSubsequences.js` | Key algorithmic application from Day 2026-11-18. |
| [Vasya and Basketball](https://codeforces.com/problemset/problem/493/C) | `Codeforces` | `1600` | `vasyaAndBasketball.js` | Key algorithmic application from Day 2026-11-18. |
| [Maximum width](https://codeforces.com/problemset/problem/1492/C) | `Codeforces` | `1500` | `maximumWidth.js` | Key algorithmic application from Day 2026-11-19. |
| [Preparing for Merge Sort](https://codeforces.com/problemset/problem/847/B) | `Codeforces` | `1600` | `preparingForMergeSort.js` | Key algorithmic application from Day 2026-11-19. |
| [Tracking Segments](https://codeforces.com/problemset/problem/1843/E) | `Codeforces` | `1600` | `trackingSegments.js` | Key algorithmic application from Day 2026-11-19. |
| [Planar Reflections](https://codeforces.com/problemset/problem/1498/C) | `Codeforces` | `1600` | `planarReflections.js` | Key algorithmic application from Day 2026-11-20. |
| [Best Price](https://codeforces.com/problemset/problem/2051/E) | `Codeforces` | `1600` | `bestPrice.js` | Key algorithmic application from Day 2026-11-20. |
| [Even Path](https://codeforces.com/problemset/problem/1252/C) | `Codeforces` | `1600` | `evenPath.js` | Key algorithmic application from Day 2026-11-21. |
| [Coffee Break](https://codeforces.com/problemset/problem/1041/C) | `Codeforces` | `1600` | `coffeeBreak.js` | Key algorithmic application from Day 2026-11-21. |
| [Suspects](https://codeforces.com/problemset/problem/156/B) | `Codeforces` | `1600` | `suspects.js` | Key algorithmic application from Day 2026-11-21. |
| [Divide and Summarize](https://codeforces.com/problemset/problem/1461/D) | `Codeforces` | `1600` | `divideAndSummarize.js` | Key algorithmic application from Day 2026-11-21. |
| [Heap Operations](https://codeforces.com/problemset/problem/681/C) | `Codeforces` | `1600` | `heapOperations.js` | Key algorithmic application from Day 2026-11-21. |
| [Producing Snow](https://codeforces.com/problemset/problem/923/B) | `Codeforces` | `1600` | `producingSnow.js` | Key algorithmic application from Day 2026-11-22. |
| [Potions (Hard Version)](https://codeforces.com/problemset/problem/1526/C2) | `Codeforces` | `1600` | `potionsHardVersion.js` | Key algorithmic application from Day 2026-11-22. |
| [Hits Different](https://codeforces.com/problemset/problem/1829/G) | `Codeforces` | `1600` | `hitsDifferent.js` | Key algorithmic application from Day 2026-11-22. |
| [Character Blocking](https://codeforces.com/problemset/problem/1840/E) | `Codeforces` | `1600` | `characterBlocking.js` | Key algorithmic application from Day 2026-11-22. |
| [Sum and Product](https://codeforces.com/problemset/problem/1857/F) | `Codeforces` | `1600` | `sumAndProduct.js` | Key algorithmic application from Day 2026-11-22. |
| [Permutation of Rows and Columns](https://codeforces.com/problemset/problem/1980/E) | `Codeforces` | `1600` | `permutationOfRowsAndColumns.js` | Key algorithmic application from Day 2026-11-22. |
| [Rudolf and k Bridges](https://codeforces.com/problemset/problem/1941/E) | `Codeforces` | `1600` | `rudolfAndKBridges.js` | Key algorithmic application from Day 2026-11-23. |
| [Compression and Expansion](https://codeforces.com/problemset/problem/1523/C) | `Codeforces` | `1600` | `compressionAndExpansion.js` | Key algorithmic application from Day 2026-11-23. |
| [Cows and Sequence](https://codeforces.com/problemset/problem/283/A) | `Codeforces` | `1600` | `cowsAndSequence.js` | Key algorithmic application from Day 2026-11-23. |
| [Catch Overflow!](https://codeforces.com/problemset/problem/1175/B) | `Codeforces` | `1600` | `catchOverflow.js` | Key algorithmic application from Day 2026-11-24. |
| [Anya and Smartphone](https://codeforces.com/problemset/problem/518/C) | `Codeforces` | `1600` | `anyaAndSmartphone.js` | Key algorithmic application from Day 2026-11-24. |
| [Reverse Madness](https://codeforces.com/problemset/problem/1878/D) | `Codeforces` | `1600` | `reverseMadness.js` | Key algorithmic application from Day 2026-11-24. |
| [Gardener and Tree](https://codeforces.com/problemset/problem/1593/E) | `Codeforces` | `1600` | `gardenerAndTree.js` | Key algorithmic application from Day 2026-11-24. |
| [New Reform](https://codeforces.com/problemset/problem/659/E) | `Codeforces` | `1600` | `newReform.js` | Key algorithmic application from Day 2026-11-24. |
| [Kolya and Movie Theatre](https://codeforces.com/problemset/problem/1862/E) | `Codeforces` | `1600` | `kolyaAndMovieTheatre.js` | Key algorithmic application from Day 2026-11-24. |
| [Colored Portals](https://codeforces.com/problemset/problem/2004/D) | `Codeforces` | `1600` | `coloredPortals.js` | Key algorithmic application from Day 2026-11-25. |
| [Color with Occurrences](https://codeforces.com/problemset/problem/1714/D) | `Codeforces` | `1600` | `colorWithOccurrences.js` | Key algorithmic application from Day 2026-11-25. |
| [Cat Party (Hard Edition)](https://codeforces.com/problemset/problem/1163/B2) | `Codeforces` | `1600` | `catPartyHardEdition.js` | Key algorithmic application from Day 2026-11-25. |
| [Destroying Array](https://codeforces.com/problemset/problem/722/C) | `Codeforces` | `1600` | `destroyingArray.js` | Key algorithmic application from Day 2026-11-25. |
| [Text Editor](https://codeforces.com/problemset/problem/253/C) | `Codeforces` | `1600` | `textEditor.js` | Key algorithmic application from Day 2026-11-25. |
| [Alyona and Spreadsheet](https://codeforces.com/problemset/problem/777/C) | `Codeforces` | `1600` | `alyonaAndSpreadsheet.js` | Key algorithmic application from Day 2026-11-26. |
| [Binary String Copying](https://codeforces.com/problemset/problem/1849/C) | `Codeforces` | `1600` | `binaryStringCopying.js` | Key algorithmic application from Day 2026-11-26. |
| [Decode](https://codeforces.com/problemset/problem/1996/E) | `Codeforces` | `1600` | `decode.js` | Key algorithmic application from Day 2026-11-26. |
| [Reverse the Rivers](https://codeforces.com/problemset/problem/2036/E) | `Codeforces` | `1600` | `reverseTheRivers.js` | Key algorithmic application from Day 2026-11-26. |
| [RGB Substring (hard version)](https://codeforces.com/problemset/problem/1196/D2) | `Codeforces` | `1600` | `rGBSubstringHardVersion.js` | Key algorithmic application from Day 2026-11-26. |
| [Thor](https://codeforces.com/problemset/problem/704/A) | `Codeforces` | `1600` | `thor.js` | Key algorithmic application from Day 2026-11-26. |
| [Least Prefix Sum](https://codeforces.com/problemset/problem/1779/C) | `Codeforces` | `1600` | `leastPrefixSum.js` | Key algorithmic application from Day 2026-11-27. |
| [Bear and Blocks](https://codeforces.com/problemset/problem/573/B) | `Codeforces` | `1600` | `bearAndBlocks.js` | Key algorithmic application from Day 2026-11-27. |
| [Good Subarrays](https://codeforces.com/problemset/problem/1398/C) | `Codeforces` | `1600` | `goodSubarrays.js` | Key algorithmic application from Day 2026-11-27. |
| [Tokitsukaze and Strange Inequality](https://codeforces.com/problemset/problem/1677/A) | `Codeforces` | `1600` | `tokitsukazeAndStrangeInequality.js` | Key algorithmic application from Day 2026-11-27. |
| [Playlist](https://codeforces.com/problemset/problem/1140/C) | `Codeforces` | `1600` | `playlist.js` | Key algorithmic application from Day 2026-11-27. |
| [Distinct Characters Queries](https://codeforces.com/problemset/problem/1234/D) | `Codeforces` | `1600` | `distinctCharactersQueries.js` | Key algorithmic application from Day 2026-11-27. |
| [Optimal Subsequences (Easy Version)](https://codeforces.com/problemset/problem/1227/D1) | `Codeforces` | `1600` | `optimalSubsequencesEasyVersion.js` | Key algorithmic application from Day 2026-11-28. |
| [To Become Max](https://codeforces.com/problemset/problem/1856/C) | `Codeforces` | `1600` | `toBecomeMax.js` | Key algorithmic application from Day 2026-11-28. |
| [Longest k-Good Segment](https://codeforces.com/problemset/problem/616/D) | `Codeforces` | `1600` | `longestKGoodSegment.js` | Key algorithmic application from Day 2026-11-30. |
| [Reading Books (easy version)](https://codeforces.com/problemset/problem/1374/E1) | `Codeforces` | `1600` | `readingBooksEasyVersion.js` | Key algorithmic application from Day 2026-11-30. |
| [Matrix](https://codeforces.com/problemset/problem/364/A) | `Codeforces` | `1600` | `matrix.js` | Key algorithmic application from Day 2026-11-30. |
| [Cards Sorting](https://codeforces.com/problemset/problem/830/B) | `Codeforces` | `1600` | `cardsSorting.js` | Key algorithmic application from Day 2026-11-29. |
| [Kevin and Competition Memories](https://codeforces.com/problemset/problem/2048/D) | `Codeforces` | `1600` | `kevinAndCompetitionMemories.js` | Key algorithmic application from Day 2026-11-29. |
| [Mind Control](https://codeforces.com/problemset/problem/1290/A) | `Codeforces` | `1600` | `mindControl.js` | Key algorithmic application from Day 2026-12-01. |
| [MEX maximizing](https://codeforces.com/problemset/problem/1294/D) | `Codeforces` | `1600` | `mEXMaximizing.js` | Key algorithmic application from Day 2026-12-01. |
| [Welfare State](https://codeforces.com/problemset/problem/1198/B) | `Codeforces` | `1600` | `welfareState.js` | Key algorithmic application from Day 2026-12-01. |
| [Merge Equals](https://codeforces.com/problemset/problem/962/D) | `Codeforces` | `1600` | `mergeEquals.js` | Key algorithmic application from Day 2026-12-01. |
| [Counting Rectangles](https://codeforces.com/problemset/problem/1722/E) | `Codeforces` | `1600` | `countingRectangles.js` | Key algorithmic application from Day 2026-11-28. |
| [Kevin and Numbers](https://codeforces.com/problemset/problem/2061/D) | `Codeforces` | `1600` | `kevinAndNumbers.js` | Key algorithmic application from Day 2026-11-29. |
| [Two TVs](https://codeforces.com/problemset/problem/845/C) | `Codeforces` | `1500` | `twoTVs.js` | Key algorithmic application from Day 2026-12-02. |
| [Greetings](https://codeforces.com/problemset/problem/1915/F) | `Codeforces` | `1500` | `greetings.js` | Key algorithmic application from Day 2026-12-02. |
| [Data Structures Fan](https://codeforces.com/problemset/problem/1872/E) | `Codeforces` | `1500` | `dataStructuresFan.js` | Key algorithmic application from Day 2026-12-02. |
| [Non-zero Segments](https://codeforces.com/problemset/problem/1426/D) | `Codeforces` | `1500` | `nonZeroSegments.js` | Key algorithmic application from Day 2026-12-02. |
| [Balance (Easy version)](https://codeforces.com/problemset/problem/1732/D1) | `Codeforces` | `1500` | `balanceEasyVersion.js` | Key algorithmic application from Day 2026-12-02. |
| [Move Back at a Cost](https://codeforces.com/problemset/problem/2046/B) | `Codeforces` | `1600` | `moveBackAtACost.js` | Key algorithmic application from Day 2026-12-02. |
| [Kostya the Sculptor](https://codeforces.com/problemset/problem/733/D) | `Codeforces` | `1600` | `kostyaTheSculptor.js` | Key algorithmic application from Day 2026-12-02. |
| [Mentors](https://codeforces.com/problemset/problem/978/F) | `Codeforces` | `1500` | `mentors.js` | Key algorithmic application from Day 2026-12-03. |
| [Add Zeros](https://codeforces.com/problemset/problem/2027/C) | `Codeforces` | `1500` | `addZeros.js` | Key algorithmic application from Day 2026-12-03. |
| [Sakurako, Kosuke, and the Permutation](https://codeforces.com/problemset/problem/2033/E) | `Codeforces` | `1400` | `sakurakoKosukeAndThePermutation.js` | Key algorithmic application from Day 2026-12-04. |
| [Multithreading](https://codeforces.com/problemset/problem/270/B) | `Codeforces` | `1400` | `multithreading.js` | Key algorithmic application from Day 2026-12-04. |
| [awoo's Favorite Problem](https://codeforces.com/problemset/problem/1697/C) | `Codeforces` | `1400` | `awooSFavoriteProblem.js` | Key algorithmic application from Day 2026-12-04. |
| [Rooks Defenders](https://codeforces.com/problemset/problem/1679/C) | `Codeforces` | `1400` | `rooksDefenders.js` | Key algorithmic application from Day 2026-12-04. |
| [Final Boss](https://codeforces.com/problemset/problem/1985/F) | `Codeforces` | `1500` | `finalBoss.js` | Key algorithmic application from Day 2026-12-04. |
| [New Year and Ascent Sequence](https://codeforces.com/problemset/problem/1284/B) | `Codeforces` | `1400` | `newYearAndAscentSequence.js` | Key algorithmic application from Day 2026-12-05. |
| [Maximum Crossings (Hard Version)](https://codeforces.com/problemset/problem/1676/H2) | `Codeforces` | `1500` | `maximumCrossingsHardVersion.js` | Key algorithmic application from Day 2026-12-05. |
| [Sereja and Algorithm ](https://codeforces.com/problemset/problem/367/A) | `Codeforces` | `1500` | `serejaAndAlgorithm.js` | Key algorithmic application from Day 2026-12-05. |
| [Reorder the Array](https://codeforces.com/problemset/problem/1007/A) | `Codeforces` | `1300` | `reorderTheArray.js` | Key algorithmic application from Day 2026-12-06. |
| [Cat, Fox and the Lonely Array](https://codeforces.com/problemset/problem/1973/B) | `Codeforces` | `1300` | `catFoxAndTheLonelyArray.js` | Key algorithmic application from Day 2026-12-07. |
| [Sharky Surfing](https://codeforces.com/problemset/problem/2037/D) | `Codeforces` | `1300` | `sharkySurfing.js` | Key algorithmic application from Day 2026-12-07. |
| [Yet Another Problem About Pairs Satisfying an Inequality](https://codeforces.com/problemset/problem/1703/F) | `Codeforces` | `1300` | `yetAnotherProblemAboutPairsSatisfyingAnInequality.js` | Key algorithmic application from Day 2026-12-07. |
| [Recursive Queries](https://codeforces.com/problemset/problem/932/B) | `Codeforces` | `1300` | `recursiveQueries.js` | Key algorithmic application from Day 2026-12-07. |
| [Years](https://codeforces.com/problemset/problem/1424/G) | `Codeforces` | `1300` | `years.js` | Key algorithmic application from Day 2026-12-07. |
| [You Are So Beautiful](https://codeforces.com/problemset/problem/1883/F) | `Codeforces` | `1400` | `youAreSoBeautiful.js` | Key algorithmic application from Day 2026-12-07. |
| [Max Substitution](https://codeforces.com/problemset/problem/2285/C) | `Codeforces` | `1400` | `maxSubstitution.js` | Key algorithmic application from Day 2026-12-08. |
| [Reverse and Double](https://codeforces.com/problemset/problem/2279/A) | `Codeforces` | `1400` | `reverseAndDouble.js` | Key algorithmic application from Day 2026-12-08. |
| [Risky Tower](https://codeforces.com/problemset/problem/2252/C) | `Codeforces` | `1400` | `riskyTower.js` | Key algorithmic application from Day 2026-12-08. |
| [Masha and the Garland](https://codeforces.com/problemset/problem/2244/E) | `Codeforces` | `1400` | `mashaAndTheGarland.js` | Key algorithmic application from Day 2026-12-08. |
| [Unstable Elements](https://codeforces.com/problemset/problem/2242/C) | `Codeforces` | `1300` | `unstableElements.js` | Key algorithmic application from Day 2026-12-08. |
| [It All Went Sideways](https://codeforces.com/problemset/problem/2227/E) | `Codeforces` | `1400` | `itAllWentSideways.js` | Key algorithmic application from Day 2026-12-08. |
| [Lost Civilization (Easy Version)](https://codeforces.com/problemset/problem/2201/A1) | `Codeforces` | `1300` | `lostCivilizationEasyVersion.js` | Key algorithmic application from Day 2026-12-08. |
| [Battle of Arrays](https://codeforces.com/problemset/problem/2181/B) | `Codeforces` | `1400` | `battleOfArrays.js` | Key algorithmic application from Day 2026-12-08. |
| [Cells Not Under Attack](https://codeforces.com/problemset/problem/701/B) | `Codeforces` | `1200` | `cellsNotUnderAttack.js` | Key algorithmic application from Day 2026-12-09. |
| [Stone Age Problem](https://codeforces.com/problemset/problem/1679/B) | `Codeforces` | `1200` | `stoneAgeProblem.js` | Key algorithmic application from Day 2026-12-09. |
| [Order Book](https://codeforces.com/problemset/problem/572/B) | `Codeforces` | `1300` | `orderBook.js` | Key algorithmic application from Day 2026-12-09. |
| [Remove Exactly Two](https://codeforces.com/problemset/problem/2063/C) | `Codeforces` | `1600` | `removeExactlyTwo.js` | Key algorithmic application from Day 2026-12-10. |
| [Alternating Current](https://codeforces.com/problemset/problem/343/B) | `Codeforces` | `1600` | `alternatingCurrent.js` | Key algorithmic application from Day 2026-12-10. |
| [Number of Ways](https://codeforces.com/problemset/problem/466/C) | `Codeforces` | `1700` | `numberOfWays.js` | Key algorithmic application from Day 2026-12-10. |
| [Xenia and Bit Operations](https://codeforces.com/problemset/problem/339/D) | `Codeforces` | `1700` | `xeniaAndBitOperations.js` | Key algorithmic application from Day 2026-12-10. |
| [Color the Fence](https://codeforces.com/problemset/problem/349/B) | `Codeforces` | `1700` | `colorTheFence.js` | Key algorithmic application from Day 2026-12-10. |
| [Zero Path](https://codeforces.com/problemset/problem/1695/C) | `Codeforces` | `1700` | `zeroPath.js` | Key algorithmic application from Day 2026-12-10. |
| [Array Destruction](https://codeforces.com/problemset/problem/1474/C) | `Codeforces` | `1700` | `arrayDestruction.js` | Key algorithmic application from Day 2026-12-10. |
| [Prefix Flip (Hard Version)](https://codeforces.com/problemset/problem/1381/A2) | `Codeforces` | `1700` | `prefixFlipHardVersion.js` | Key algorithmic application from Day 2026-12-10. |
| [Eugene and an array](https://codeforces.com/problemset/problem/1333/C) | `Codeforces` | `1700` | `eugeneAndAnArray.js` | Key algorithmic application from Day 2026-12-11. |
| [Constant Palindrome Sum](https://codeforces.com/problemset/problem/1343/D) | `Codeforces` | `1700` | `constantPalindromeSum.js` | Key algorithmic application from Day 2026-12-11. |
| [Helping the Nature](https://codeforces.com/problemset/problem/1700/C) | `Codeforces` | `1700` | `helpingTheNature.js` | Key algorithmic application from Day 2026-12-11. |
| [Maximum modulo equality](https://codeforces.com/problemset/problem/2050/F) | `Codeforces` | `1700` | `maximumModuloEquality.js` | Key algorithmic application from Day 2026-12-11. |
| [Monsters And Spells](https://codeforces.com/problemset/problem/1626/C) | `Codeforces` | `1700` | `monstersAndSpells.js` | Key algorithmic application from Day 2026-12-11. |
| [XOUR](https://codeforces.com/problemset/problem/1971/G) | `Codeforces` | `1700` | `xOUR.js` | Key algorithmic application from Day 2026-12-11. |
| [Swap Dilemma](https://codeforces.com/problemset/problem/1983/D) | `Codeforces` | `1700` | `swapDilemma.js` | Key algorithmic application from Day 2026-12-11. |
| [Three Blocks Palindrome (easy version)](https://codeforces.com/problemset/problem/1335/E1) | `Codeforces` | `1700` | `threeBlocksPalindromeEasyVersion.js` | Key algorithmic application from Day 2026-12-12. |
| [Program](https://codeforces.com/problemset/problem/1473/D) | `Codeforces` | `1700` | `program.js` | Key algorithmic application from Day 2026-12-12. |
| [Multiplicity](https://codeforces.com/problemset/problem/1061/C) | `Codeforces` | `1700` | `multiplicity.js` | Key algorithmic application from Day 2026-12-12. |
| [Training Session](https://codeforces.com/problemset/problem/1598/D) | `Codeforces` | `1700` | `trainingSession.js` | Key algorithmic application from Day 2026-12-12. |
| [Ira and Flamenco](https://codeforces.com/problemset/problem/1833/F) | `Codeforces` | `1700` | `iraAndFlamenco.js` | Key algorithmic application from Day 2026-12-12. |
| [Rorororobot](https://codeforces.com/problemset/problem/1709/D) | `Codeforces` | `1700` | `rorororobot.js` | Key algorithmic application from Day 2026-12-12. |
| [Bear and Prime Numbers](https://codeforces.com/problemset/problem/385/C) | `Codeforces` | `1700` | `bearAndPrimeNumbers.js` | Key algorithmic application from Day 2026-12-12. |
| [Monoblock](https://codeforces.com/problemset/problem/1715/C) | `Codeforces` | `1700` | `monoblock.js` | Key algorithmic application from Day 2026-12-12. |
| [Correct Bracket Sequence Editor](https://codeforces.com/problemset/problem/670/E) | `Codeforces` | `1700` | `correctBracketSequenceEditor.js` | Key algorithmic application from Day 2026-12-13. |
| [Refined Product Optimality](https://codeforces.com/problemset/problem/2053/D) | `Codeforces` | `1700` | `refinedProductOptimality.js` | Key algorithmic application from Day 2026-12-13. |
| [Cross Coloring](https://codeforces.com/problemset/problem/1644/D) | `Codeforces` | `1700` | `crossColoring.js` | Key algorithmic application from Day 2026-12-13. |
| [Yet Another Monster Killing Problem](https://codeforces.com/problemset/problem/1257/D) | `Codeforces` | `1700` | `yetAnotherMonsterKillingProblem.js` | Key algorithmic application from Day 2026-12-14. |
| [Lexicographically Largest](https://codeforces.com/problemset/problem/1930/C) | `Codeforces` | `1700` | `lexicographicallyLargest.js` | Key algorithmic application from Day 2026-12-14. |
| [Tokitsukaze and Meeting](https://codeforces.com/problemset/problem/1677/B) | `Codeforces` | `1700` | `tokitsukazeAndMeeting.js` | Key algorithmic application from Day 2026-12-14. |
| [Penchick and Desert Rabbit](https://codeforces.com/problemset/problem/2031/D) | `Codeforces` | `1700` | `penchickAndDesertRabbit.js` | Key algorithmic application from Day 2026-12-14. |
| [Meta-set](https://codeforces.com/problemset/problem/1735/D) | `Codeforces` | `1700` | `metaSet.js` | Key algorithmic application from Day 2026-12-14. |
| [Ones and Twos](https://codeforces.com/problemset/problem/1896/D) | `Codeforces` | `1700` | `onesAndTwos.js` | Key algorithmic application from Day 2026-12-14. |
| [Riverside Curio](https://codeforces.com/problemset/problem/924/C) | `Codeforces` | `1700` | `riversideCurio.js` | Key algorithmic application from Day 2026-12-14. |
| [String Deletion](https://codeforces.com/problemset/problem/1430/D) | `Codeforces` | `1700` | `stringDeletion.js` | Key algorithmic application from Day 2026-12-14. |
| [Binary Numbers AND Sum](https://codeforces.com/problemset/problem/1066/E) | `Codeforces` | `1700` | `binaryNumbersANDSum.js` | Key algorithmic application from Day 2026-12-15. |
| [Trapmigiano Reggiano](https://codeforces.com/problemset/problem/2071/C) | `Codeforces` | `1700` | `trapmigianoReggiano.js` | Key algorithmic application from Day 2026-12-15. |
| [Beauty of the mountains](https://codeforces.com/problemset/problem/1982/D) | `Codeforces` | `1700` | `beautyOfTheMountains.js` | Key algorithmic application from Day 2026-12-15. |
| [Square-Free Division (easy version)](https://codeforces.com/problemset/problem/1497/E1) | `Codeforces` | `1700` | `squareFreeDivisionEasyVersion.js` | Key algorithmic application from Day 2026-12-15. |
| [Corporation Mail](https://codeforces.com/problemset/problem/56/C) | `Codeforces` | `1700` | `corporationMail.js` | Key algorithmic application from Day 2026-12-15. |
| [Glider](https://codeforces.com/problemset/problem/1041/D) | `Codeforces` | `1700` | `glider.js` | Key algorithmic application from Day 2026-12-15. |
| [Berry Jam](https://codeforces.com/problemset/problem/1278/C) | `Codeforces` | `1700` | `berryJam.js` | Key algorithmic application from Day 2026-12-15. |
| [Boris and His Amazing Haircut](https://codeforces.com/problemset/problem/1779/D) | `Codeforces` | `1700` | `borisAndHisAmazingHaircut.js` | Key algorithmic application from Day 2026-12-15. |
| [Covered Points Count](https://codeforces.com/problemset/problem/1000/C) | `Codeforces` | `1700` | `coveredPointsCount.js` | Key algorithmic application from Day 2026-12-15. |
| [Array Optimization by Deque](https://codeforces.com/problemset/problem/1579/E2) | `Codeforces` | `1700` | `arrayOptimizationByDeque.js` | Key algorithmic application from Day 2026-12-16. |
| [Skibidus and Slay](https://codeforces.com/problemset/problem/2065/F) | `Codeforces` | `1700` | `skibidusAndSlay.js` | Key algorithmic application from Day 2026-12-16. |
| [Minimal string](https://codeforces.com/problemset/problem/797/C) | `Codeforces` | `1700` | `minimalString.js` | Key algorithmic application from Day 2026-12-16. |
| [Berland Fair](https://codeforces.com/problemset/problem/1073/D) | `Codeforces` | `1700` | `berlandFair.js` | Key algorithmic application from Day 2026-12-16. |
| [Rating System](https://codeforces.com/problemset/problem/1845/D) | `Codeforces` | `1800` | `ratingSystem.js` | Key algorithmic application from Day 2026-12-16. |
| [Two Hundred Twenty One (easy version)](https://codeforces.com/problemset/problem/1562/D1) | `Codeforces` | `1700` | `twoHundredTwentyOneEasyVersion.js` | Key algorithmic application from Day 2026-12-17. |
| [Minimum Array](https://codeforces.com/problemset/problem/1157/E) | `Codeforces` | `1700` | `minimumArray.js` | Key algorithmic application from Day 2026-12-17. |
| [Recommendations](https://codeforces.com/problemset/problem/1310/A) | `Codeforces` | `1700` | `recommendations.js` | Key algorithmic application from Day 2026-12-17. |
| [Matrix Cascade](https://codeforces.com/problemset/problem/1864/D) | `Codeforces` | `1700` | `matrixCascade.js` | Key algorithmic application from Day 2026-12-17. |
| [Action Figures](https://codeforces.com/problemset/problem/2026/C) | `Codeforces` | `1500` | `actionFigures.js` | Key algorithmic application from Day 2026-12-17. |
| [Two Teams](https://codeforces.com/problemset/problem/1154/E) | `Codeforces` | `1800` | `twoTeams.js` | Key algorithmic application from Day 2026-12-17. |
| [Little Elephant and Array](https://codeforces.com/problemset/problem/220/B) | `Codeforces` | `1800` | `littleElephantAndArray.js` | Key algorithmic application from Day 2026-12-17. |
| [Good Substrings](https://codeforces.com/problemset/problem/2276/E) | `Codeforces` | `1800` | `goodSubstrings.js` | Key algorithmic application from Day 2026-12-18. |
| [Reverse Partition](https://codeforces.com/problemset/problem/2285/D) | `Codeforces` | `1800` | `reversePartition.js` | Key algorithmic application from Day 2026-12-18. |
| [What Does the Cow Say?](https://codeforces.com/problemset/problem/2261/E) | `Codeforces` | `1800` | `whatDoesTheCowSay.js` | Key algorithmic application from Day 2026-12-18. |
| [Copper Squander](https://codeforces.com/problemset/problem/2275/G) | `Codeforces` | `1900` | `copperSquander.js` | Key algorithmic application from Day 2026-12-18. |
| [Matrix Puzzle](https://codeforces.com/problemset/problem/2273/C) | `Codeforces` | `2100` | `matrixPuzzle.js` | Key algorithmic application from Day 2026-12-18. |
| [Array Emptying](https://codeforces.com/problemset/problem/2271/E) | `Codeforces` | `2100` | `arrayEmptying.js` | Key algorithmic application from Day 2026-12-18. |
| [Clean Substrings](https://codeforces.com/problemset/problem/2267/E) | `Codeforces` | `2000` | `cleanSubstrings.js` | Key algorithmic application from Day 2026-12-18. |
| [Culling Game](https://codeforces.com/problemset/problem/2262/B) | `Codeforces` | `2000` | `cullingGame.js` | Key algorithmic application from Day 2026-12-18. |
| [Palindromex](https://codeforces.com/problemset/problem/2227/D) | `Codeforces` | `1200` | `palindromex.js` | Key algorithmic application from Day 2026-12-19. |
| [This Is the Last Time](https://codeforces.com/problemset/problem/2126/D) | `Codeforces` | `1200` | `thisIsTheLastTime.js` | Key algorithmic application from Day 2026-12-19. |
| [Outstanding Impressionist](https://codeforces.com/problemset/problem/2053/B) | `Codeforces` | `1200` | `outstandingImpressionist.js` | Key algorithmic application from Day 2026-12-19. |
| [Count Subarrays With Exactly Two Equal Endpoints](https://leetcode.com/contest/biweekly-contest-198/) | `LeetCode` | `Medium (BW198 Q2)` | `countSubarraysWithExactlyTwoEqualEndpoints.js` | A subarray with equal endpoints containing that value exactly twice corresponds bijectively to consecutive occurrences of the same value; answer is `n - uniqueCount` via a `Set` in $O(n)$. |
| [Sum of Subarray Extremum Ratios II](https://leetcode.com/contest/biweekly-contest-198/) | `LeetCode` | `Hard (BW198 Q4)` | `sumOfSubarrayExtremumRatiosII.js` | Sweep right endpoint `r` with decreasing max-stack and increasing min-stack plus two range-add/range-sum Fenwick trees (`curMax` and `1 / curMin`); popping interval `[pL, pR]` updates `curSum` in $O(\log n)$ via `(newMx - oldMx) * sumInvMin(pL, pR)` and `(1/newMn - 1/oldMn) * sumMax(pL, pR)`. |
| [What a SauSaGe! It's All Meat](https://codeforces.com/problemset/problem/2268/B) | `Codeforces` | `1500` | `whatASausageItSAllMeat.js` | Key algorithmic application from Day 2026-12-20. |
| [Chronostasis](https://codeforces.com/problemset/problem/2254/E) | `Codeforces` | `1500` | `chronostasis.js` | Key algorithmic application from Day 2026-12-20. |
| [Mental Monumental (Easy Version)](https://codeforces.com/problemset/problem/2226/C) | `Codeforces` | `1500` | `mentalMonumentalEasyVersion.js` | Key algorithmic application from Day 2026-12-20. |
| [Zhily and Barknights](https://codeforces.com/problemset/problem/2223/B) | `Codeforces` | `1600` | `zhilyAndBarknights.js` | Key algorithmic application from Day 2026-12-20. |
| [Where's My Water?](https://codeforces.com/problemset/problem/2207/C) | `Codeforces` | `1600` | `whereSMyWater.js` | Key algorithmic application from Day 2026-12-20. |
| [Rae Taylor and Trees (hard version)](https://codeforces.com/problemset/problem/2171/F) | `Codeforces` | `1600` | `raeTaylorAndTreesHardVersion.js` | Key algorithmic application from Day 2026-12-21. |
| [Rae Taylor and Trees (easy version)](https://codeforces.com/problemset/problem/2171/D) | `Codeforces` | `1400` | `raeTaylorAndTreesEasyVersion.js` | Key algorithmic application from Day 2026-12-21. |
| [Mukhammadali and the Smooth Array](https://codeforces.com/problemset/problem/2167/G) | `Codeforces` | `1600` | `mukhammadaliAndTheSmoothArray.js` | Key algorithmic application from Day 2026-12-21. |
| [khba Loves to Sleep!](https://codeforces.com/problemset/problem/2167/E) | `Codeforces` | `1600` | `khbaLovesToSleep.js` | Key algorithmic application from Day 2026-12-21. |
| [Dungeon](https://codeforces.com/problemset/problem/2164/C) | `Codeforces` | `1400` | `dungeon.js` | Key algorithmic application from Day 2026-12-21. |
| [Incremental Path](https://codeforces.com/problemset/problem/2150/A) | `Codeforces` | `1300` | `incrementalPath.js` | Key algorithmic application from Day 2026-12-21. |
| [Hidden Knowledge of the Ancients](https://codeforces.com/problemset/problem/2149/E) | `Codeforces` | `1500` | `hiddenKnowledgeOfTheAncients.js` | Key algorithmic application from Day 2026-12-21. |
| [Ultimate Value](https://codeforces.com/problemset/problem/2140/C) | `Codeforces` | `1500` | `ultimateValue.js` | Key algorithmic application from Day 2026-12-22. |
| [Arboris Contractio](https://codeforces.com/problemset/problem/2131/D) | `Codeforces` | `1400` | `arborisContractio.js` | Key algorithmic application from Day 2026-12-22. |
| [Stay or Mirror](https://codeforces.com/problemset/problem/2129/B) | `Codeforces` | `1600` | `stayOrMirror.js` | Key algorithmic application from Day 2026-12-22. |
| [Make It Beautiful](https://codeforces.com/problemset/problem/2118/C) | `Codeforces` | `1300` | `makeItBeautiful.js` | Key algorithmic application from Day 2026-12-22. |
| [Creating a Schedule](https://codeforces.com/problemset/problem/2111/D) | `Codeforces` | `1400` | `creatingASchedule.js` | Key algorithmic application from Day 2026-12-22. |
| [Neo's Escape](https://codeforces.com/problemset/problem/2108/C) | `Codeforces` | `1500` | `neoSEscape.js` | Key algorithmic application from Day 2026-12-22. |
| [Counting Points](https://codeforces.com/problemset/problem/2074/D) | `Codeforces` | `1400` | `countingPoints.js` | Key algorithmic application from Day 2026-12-22. |
| [Kousuke's Assignment](https://codeforces.com/problemset/problem/2033/D) | `Codeforces` | `1300` | `kousukeSAssignment.js` | Key algorithmic application from Day 2026-12-23. |
| [Photoshoot for Gorillas](https://codeforces.com/problemset/problem/2000/E) | `Codeforces` | `1400` | `photoshootForGorillas.js` | Key algorithmic application from Day 2026-12-23. |
| [Inaccurate Subsequence Search](https://codeforces.com/problemset/problem/1955/D) | `Codeforces` | `1400` | `inaccurateSubsequenceSearch.js` | Key algorithmic application from Day 2026-12-23. |
| [Battle Cows](https://codeforces.com/problemset/problem/1951/B) | `Codeforces` | `1200` | `battleCows.js` | Key algorithmic application from Day 2026-12-23. |
| [Grouping Increases](https://codeforces.com/problemset/problem/1919/C) | `Codeforces` | `1400` | `groupingIncreases.js` | Key algorithmic application from Day 2026-12-24. |
| [Romantic Glasses](https://codeforces.com/problemset/problem/1915/E) | `Codeforces` | `1300` | `romanticGlasses.js` | Key algorithmic application from Day 2026-12-24. |
| [Heavy Intervals](https://codeforces.com/problemset/problem/1909/C) | `Codeforces` | `1400` | `heavyIntervals.js` | Key algorithmic application from Day 2026-12-24. |
| [Almost Increasing Subsequence](https://codeforces.com/problemset/problem/1817/A) | `Codeforces` | `1500` | `almostIncreasingSubsequence.js` | Key algorithmic application from Day 2026-12-24. |
| [Dora and Search](https://codeforces.com/problemset/problem/1793/C) | `Codeforces` | `1200` | `doraAndSearch.js` | Key algorithmic application from Day 2026-12-24. |
| [Matryoshkas](https://codeforces.com/problemset/problem/1790/D) | `Codeforces` | `1200` | `matryoshkas.js` | Key algorithmic application from Day 2026-12-24. |
| [Falling Concrete](https://codeforces.com/problemset/problem/2266/D) | `Codeforces` | `1400` | `fallingConcrete2.js` | Key algorithmic application from Day 2026-12-25. |
| [Hypercarp and the Control Panel](https://codeforces.com/problemset/problem/2253/B) | `Codeforces` | `1100` | `hypercarpAndTheControlPanel.js` | Key algorithmic application from Day 2026-12-25. |
| [OutOfMemoryError](https://codeforces.com/problemset/problem/2185/D) | `Codeforces` | `1100` | `outofmemoryerror.js` | Key algorithmic application from Day 2026-12-25. |
| [A Bit Odd](https://codeforces.com/problemset/problem/2241/F) | `Codeforces` | `1700` | `aBitOdd.js` | Key algorithmic application from Day 2026-12-26. |
| [It Just Keeps Going Sideways](https://codeforces.com/problemset/problem/2227/F) | `Codeforces` | `1700` | `itJustKeepsGoingSideways.js` | Key algorithmic application from Day 2026-12-26. |
| [Simons and Beating Peaks](https://codeforces.com/problemset/problem/2205/D) | `Codeforces` | `1700` | `simonsAndBeatingPeaks.js` | Key algorithmic application from Day 2026-12-26. |
| [Lost Civilization (Hard Version)](https://codeforces.com/problemset/problem/2201/A2) | `Codeforces` | `1700` | `lostCivilizationHardVersion.js` | Key algorithmic application from Day 2026-12-26. |
| [BattleCows](https://codeforces.com/problemset/problem/2185/F) | `Codeforces` | `1700` | `battlecows2.js` | Key algorithmic application from Day 2026-12-26. |
| [Arithmetics Competition](https://codeforces.com/problemset/problem/2132/E) | `Codeforces` | `1700` | `arithmeticsCompetition.js` | Key algorithmic application from Day 2026-12-26. |
| [Chimpanzini Bananini](https://codeforces.com/problemset/problem/2094/G) | `Codeforces` | `1700` | `chimpanziniBananini.js` | Key algorithmic application from Day 2026-12-27. |
| [Dining Hall](https://codeforces.com/problemset/problem/2090/C) | `Codeforces` | `1700` | `diningHall.js` | Key algorithmic application from Day 2026-12-27. |
| [Subsequence Update](https://codeforces.com/problemset/problem/2063/B) | `Codeforces` | `1100` | `subsequenceUpdate.js` | Key algorithmic application from Day 2026-12-27. |
| [Letters Down](https://codeforces.com/problemset/problem/2290/D) | `Codeforces` | `1100` | `lettersDown.js` | Key algorithmic application from Day 2026-12-28. |
| [Problem from Ust-Katav](https://codeforces.com/problemset/problem/2289/C) | `Codeforces` | `1200` | `problemFromUstKatav.js` | Key algorithmic application from Day 2026-12-28. |
| [Problem from Yuzhnouralsk](https://codeforces.com/problemset/problem/2289/D) | `Codeforces` | `1700` | `problemFromYuzhnouralsk.js` | Key algorithmic application from Day 2026-12-28. |
| [QED's Favorite Permutation](https://codeforces.com/problemset/problem/2030/D) | `Codeforces` | `1700` | `qedSFavoritePermutation.js` | Key algorithmic application from Day 2026-12-28. |
| [New Rating](https://codeforces.com/problemset/problem/2029/C) | `Codeforces` | `1700` | `newRating.js` | Key algorithmic application from Day 2026-12-28. |
| [Firefly's Queries](https://codeforces.com/problemset/problem/2009/F) | `Codeforces` | `1700` | `fireflySQueries.js` | Key algorithmic application from Day 2026-12-28. |
| [Even Positions](https://codeforces.com/problemset/problem/1997/C) | `Codeforces` | `1100` | `evenPositions.js` | Key algorithmic application from Day 2026-12-28. |
| [Bouquet (Hard Version)](https://codeforces.com/problemset/problem/1995/B2) | `Codeforces` | `1700` | `bouquetHardVersion.js` | Key algorithmic application from Day 2026-12-28. |
| [Update Queries](https://codeforces.com/problemset/problem/1986/C) | `Codeforces` | `1100` | `updateQueries.js` | Key algorithmic application from Day 2026-12-28. |
| [Double Split Experiment](https://codeforces.com/problemset/problem/2294/C) | `Codeforces` | `1200` | `doubleSplitExperiment.js` | Key algorithmic application from Day 2026-12-29. |
| [Suitable Pairs](https://codeforces.com/problemset/problem/2293/C) | `Codeforces` | `1200` | `suitablePairs.js` | Key algorithmic application from Day 2026-12-29. |
| [Maximize the Largest Component (Easy Version)](https://codeforces.com/problemset/problem/1985/H1) | `Codeforces` | `1700` | `maximizeTheLargestComponentEasyVersion.js` | Key algorithmic application from Day 2026-12-29. |
| [Very Different Array](https://codeforces.com/problemset/problem/1921/D) | `Codeforces` | `1100` | `veryDifferentArray.js` | Key algorithmic application from Day 2026-12-29. |
| [Erase First or Second Letter](https://codeforces.com/problemset/problem/1917/B) | `Codeforces` | `1100` | `eraseFirstOrSecondLetter.js` | Key algorithmic application from Day 2026-12-29. |
| [Separate Lily Pads](https://codeforces.com/problemset/problem/2305/D) | `Codeforces` | `1300` | `separateLilyPads.js` | Key algorithmic application from Day 2026-12-30. |
| [No Trace](https://codeforces.com/problemset/problem/2305/E) | `Codeforces` | `1400` | `noTrace.js` | Key algorithmic application from Day 2026-12-30. |
| [Tour Guides](https://codeforces.com/problemset/problem/2305/F) | `Codeforces` | `1600` | `tourGuides.js` | Key algorithmic application from Day 2026-12-30. |
| [Monkey on Trees (Easy Version)](https://codeforces.com/problemset/problem/2303/D1) | `Codeforces` | `1400` | `monkeyOnTreesEasyVersion.js` | Key algorithmic application from Day 2026-12-30. |
| [Between Neighbors](https://codeforces.com/problemset/problem/2300/C) | `Codeforces` | `1400` | `betweenNeighbors.js` | Key algorithmic application from Day 2026-12-30. |
| [Messy Candles](https://codeforces.com/problemset/problem/2299/A) | `Codeforces` | `1400` | `messyCandles.js` | Key algorithmic application from Day 2026-12-30. |
| [Packing Hats](https://codeforces.com/problemset/problem/2299/L) | `Codeforces` | `1600` | `packingHats.js` | Key algorithmic application from Day 2026-12-30. |
| [Flower City Fence](https://codeforces.com/problemset/problem/1862/C) | `Codeforces` | `1100` | `flowerCityFence.js` | Key algorithmic application from Day 2026-12-30. |
| [Medium Design](https://codeforces.com/problemset/problem/1884/C) | `Codeforces` | `1700` | `mediumDesign.js` | Key algorithmic application from Day 2026-12-30. |
| [Magic Triples (Easy Version)](https://codeforces.com/problemset/problem/1822/G1) | `Codeforces` | `1700` | `magicTriplesEasyVersion.js` | Key algorithmic application from Day 2026-12-31. |
| [Powering the Hero (hard version)](https://codeforces.com/problemset/problem/1800/C2) | `Codeforces` | `1100` | `poweringTheHeroHardVersion.js` | Key algorithmic application from Day 2026-12-31. |
| [Fixed Prefix Permutations](https://codeforces.com/problemset/problem/1792/D) | `Codeforces` | `1700` | `fixedPrefixPermutations.js` | Key algorithmic application from Day 2026-12-31. |
| [Incinerate](https://codeforces.com/problemset/problem/1763/B) | `Codeforces` | `1200` | `incinerate.js` | Key algorithmic application from Day 2026-12-31. |

---

## 7. Common Pitfalls & Anti-Patterns
- **JavaScript `Set` / `Map` with Objects as Keys:** In JS, `new Set().add([1, 2]).has([1, 2])` is `false` (reference equality!). Serialize compound keys as strings: `\`${r},${c}\``.
