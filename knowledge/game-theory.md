# Game Theory & Impartial Games — Algorithmic Patterns & Knowledge Base

## 1. Core Principles & Mental Model
Combinatorial Game Theory studies sequential, two-player games with complete information, deterministic transitions, and alternating turns (no random elements like dice or hidden hands).

### Fundamental Concepts:
1. **Normal Play Convention:** The last player to move wins (the player with no legal moves loses).
2. **$N$-Positions & $P$-Positions:**
   - **$P$-Position (Previous Player Winning):** Any move from here leaves an $N$-position for the opponent. If you start your turn in a $P$-position, you are doomed under optimal play.
   - **$N$-Position (Next Player Winning):** There exists at least one move leading to a $P$-position. If you start in an $N$-position, you can win by moving to that $P$-position.
3. **Impartial vs Partisan Games:**
   - *Impartial:* The set of available moves depends only on the current state, not on whose turn it is (e.g. Nim).
   - *Partisan:* Available moves depend on the player (e.g. Chess, Checkers).

---

## 2. Recognition Signals ("When you see X, think Y")
- **"Two players play optimally with alternating turns":** $\implies$ Game Theory state classification.
- **"Remove stones from piles / subtract 1 or 2":** $\implies$ Modular arithmetic on pile sizes or Nim-sum (XOR sum).
- **"Determine who wins if both play optimally":** $\implies$ Analyze small base states ($N=0, 1, 2, 3$) to detect recurring winning/losing cycles or parity.

---

## 3. Key Mathematical Theorems & Formulations
1. **State Transition Rules:**
   - Any terminal state (no moves available) is a $P$-position.
   - A state is an $N$-position $\iff$ $\exists$ a transition to a $P$-position.
   - A state is a $P$-position $\iff$ **all** transitions lead to $N$-positions.
2. **Bouton's Theorem for Nim:**
   In standard Nim with pile sizes $x_1, x_2, \dots, x_k$, a position is a $P$-position (second player wins) if and only if the XOR sum is zero:
   $$\bigoplus_{i=1}^k x_i = 0$$

---

## 4. Node.js / JavaScript Implementation Patterns & Traps

### Pattern: State Deduction via Modulo / Parity Analysis
```javascript
// Example: Buttons (Codeforces 1858A)
// Anna has 'a' unique buttons, Katie has 'b', and 'c' common buttons.
function determineWinner(a, b, c) {
  // If c is odd, Anna takes the extra common button first, effectively giving her a + 1
  const effectiveA = a + Math.ceil(c / 2);
  const effectiveB = b + Math.floor(c / 2);
  return effectiveA > effectiveB ? "First" : "Second";
}
```

### Critical Traps:
- **Misidentifying Who Goes First:** Pay meticulous attention to whether Player 1 or Player 2 takes the first move.
- **Misleading Simulation:** Attempting to simulate large games with minimax will TLE. Always compute states for $n = 0, 1, 2, 3, \dots, 10$ on paper to spot the mathematical pattern.

---

## 5. Sub-Patterns & Archetypes
1. **Parity of Total Moves:** If each turn must consume an item and total items is $K$, First wins if $K$ is odd, Second wins if $K$ is even.
2. **Symmetric Strategy:** Second player mirrors First player's moves to maintain a balanced invariant.
3. **Sprague-Grundy Theorem:** Every impartial game is equivalent to a one-pile game of Nim with size equal to its Grundy value ($\text{mex}$).

---

## 6. Solved Problems Catalog & Takeaways

| Problem | Platform | Rating | Solution File | Core Insight / Takeaway |
|---|---|---|---|---|
| [Buttons](https://codeforces.com/problemset/problem/1858/A) | `Codeforces` | `800` | `buttons.js` | Common buttons $c$ are consumed first; parity of $c$ determines which player gains the advantage. |
| [Game with Integers](https://codeforces.com/problemset/problem/1899/A) | `Codeforces` | `800` | `gameWithIntegers.js` | If $n \pmod 3 \ne 0$, Vanya can immediately add or subtract 1 to win on turn 1. |
| [MEX Game (Easy)](https://www.codechef.com) | `CodeChef` | `1200` | `mexGameEasy.js` | Constant MEX preservation invariant: all paths have identical length; winner determined by parity of total valid decrements. |
| [Digit Game](https://codeforces.com/problemset/problem/1419/A) | `Codeforces` | `900` | `digitGame.js` | Key algorithmic application from Day 2026-10-02. |
| [Coin Games](https://codeforces.com/problemset/problem/1972/B) | `Codeforces` | `900` | `coinGames.js` | Key algorithmic application from Day 2026-10-04. |
| [Game of Mathletes](https://codeforces.com/problemset/problem/2060/C) | `Codeforces` | `900` | `gameOfMathletes.js` | Key algorithmic application from Day 2026-10-08. |
| [Removals Game](https://codeforces.com/problemset/problem/2002/B) | `Codeforces` | `1000` | `removalsGame.js` | Key algorithmic application from Day 2026-10-09. |
| [Renako Amaori and XOR Game (easy version)](https://codeforces.com/problemset/problem/2171/C1) | `Codeforces` | `1100` | `renakoAmaoriAndXORGameEasyVersion.js` | Key algorithmic application from Day 2026-10-12. |
| [Matrix Game](https://codeforces.com/problemset/problem/1365/A) | `Codeforces` | `1100` | `matrixGame.js` | Key algorithmic application from Day 2026-10-12. |
| [Swap Game](https://codeforces.com/problemset/problem/1747/C) | `Codeforces` | `1200` | `swapGame.js` | Key algorithmic application from Day 2026-10-17. |
| [Summation Game](https://codeforces.com/problemset/problem/1920/B) | `Codeforces` | `1100` | `summationGame.js` | Key algorithmic application from Day 2026-10-18. |
| [Palindrome Game (easy version)](https://codeforces.com/problemset/problem/1527/B1) | `Codeforces` | `1200` | `palindromeGameEasyVersion.js` | Key algorithmic application from Day 2026-10-18. |
| [Binary String Battle](https://codeforces.com/problemset/problem/2123/D) | `Codeforces` | `1200` | `binaryStringBattle.js` | Key algorithmic application from Day 2026-10-23. |
| [Conan and Agasa play a Card Game](https://codeforces.com/problemset/problem/914/B) | `Codeforces` | `1200` | `conanAndAgasaPlayACardGame.js` | Key algorithmic application from Day 2026-10-24. |
| [Hot Potatoes at the Fairy Warehouse](https://codeforces.com/problemset/problem/2255/A) | `Codeforces` | `1200` | `hotPotatoesAtTheFairyWarehouse.js` | Key algorithmic application from Day 2026-10-25. |
| [Doors Breaking and Repairing](https://codeforces.com/problemset/problem/1102/C) | `Codeforces` | `1200` | `doorsBreakingAndRepairing.js` | Key algorithmic application from Day 2026-10-26. |
| [Training Before the Olympiad](https://codeforces.com/problemset/problem/1916/C) | `Codeforces` | `1200` | `trainingBeforeTheOlympiad.js` | Key algorithmic application from Day 2026-10-27. |
| [Not Sitting](https://codeforces.com/problemset/problem/1627/B) | `Codeforces` | `1300` | `notSitting.js` | Key algorithmic application from Day 2026-10-27. |
| [Game with a Fraction](https://codeforces.com/problemset/problem/2196/A) | `Codeforces` | `1200` | `gameWithAFraction.js` | Key algorithmic application from Day 2026-10-28. |
| [Jellyfish and Game](https://codeforces.com/problemset/problem/1874/A) | `Codeforces` | `1200` | `jellyfishAndGame.js` | Key algorithmic application from Day 2026-10-28. |
| [Little Girl and Game](https://codeforces.com/problemset/problem/276/B) | `Codeforces` | `1300` | `littleGirlAndGame.js` | Key algorithmic application from Day 2026-10-29. |
| [Salyg1n and the MEX Game](https://codeforces.com/problemset/problem/1867/C) | `Codeforces` | `1300` | `salyg1nAndTheMEXGame.js` | Key algorithmic application from Day 2026-10-30. |
| [Soldier and Cards](https://codeforces.com/problemset/problem/546/C) | `Codeforces` | `1400` | `soldierAndCards.js` | Key algorithmic application from Day 2026-10-31. |
| [MEX Game 1](https://codeforces.com/problemset/problem/1943/A) | `Codeforces` | `1300` | `mEXGame1.js` | Key algorithmic application from Day 2026-11-01. |
| [Game with Marbles (Easy Version)](https://codeforces.com/problemset/problem/1914/E1) | `Codeforces` | `1400` | `gameWithMarblesEasyVersion.js` | Key algorithmic application from Day 2026-11-01. |
| [Playing Cubes](https://codeforces.com/problemset/problem/257/B) | `Codeforces` | `1300` | `playingCubes.js` | Key algorithmic application from Day 2026-11-02. |
| [Catching the Krug](https://codeforces.com/problemset/problem/2152/B) | `Codeforces` | `1300` | `catchingTheKrug.js` | Key algorithmic application from Day 2026-11-03. |
| [Game on Permutation](https://codeforces.com/problemset/problem/1860/C) | `Codeforces` | `1400` | `gameOnPermutation.js` | Key algorithmic application from Day 2026-11-03. |
| [Brand New Tatar TV Show](https://codeforces.com/problemset/problem/2236/D) | `Codeforces` | `1300` | `brandNewTatarTVShow.js` | Key algorithmic application from Day 2026-11-05. |
| [Game with Marbles (Hard Version)](https://codeforces.com/problemset/problem/1914/E2) | `Codeforces` | `1400` | `gameWithMarblesHardVersion.js` | Key algorithmic application from Day 2026-11-06. |
| [Bricks and Bags](https://codeforces.com/problemset/problem/1740/C) | `Codeforces` | `1400` | `bricksAndBags.js` | Key algorithmic application from Day 2026-11-06. |
| [Arena of Greed](https://codeforces.com/problemset/problem/1425/A) | `Codeforces` | `1400` | `arenaOfGreed.js` | Key algorithmic application from Day 2026-11-06. |
| [Put Knight!](https://codeforces.com/problemset/problem/120/E) | `Codeforces` | `1400` | `putKnight.js` | Key algorithmic application from Day 2026-11-07. |
| [Anna and the Valentine's Day Gift](https://codeforces.com/problemset/problem/1931/E) | `Codeforces` | `1400` | `annaAndTheValentineSDayGift.js` | Key algorithmic application from Day 2026-11-07. |
| [Everything Nim](https://codeforces.com/problemset/problem/1965/A) | `Codeforces` | `1400` | `everythingNim.js` | Key algorithmic application from Day 2026-11-07. |
| [Game on Tree (Easy)](https://codeforces.com/problemset/problem/1970/C1) | `Codeforces` | `1400` | `gameOnTreeEasy.js` | Key algorithmic application from Day 2026-11-08. |
| [Win or Freeze](https://codeforces.com/problemset/problem/150/A) | `Codeforces` | `1400` | `winOrFreeze.js` | Key algorithmic application from Day 2026-11-09. |
| [A Compatible Pair](https://codeforces.com/problemset/problem/934/A) | `Codeforces` | `1400` | `aCompatiblePair.js` | Key algorithmic application from Day 2026-11-12. |
| [Ela and Crickets](https://codeforces.com/problemset/problem/1737/C) | `Codeforces` | `1500` | `elaAndCrickets.js` | Key algorithmic application from Day 2026-11-14. |
| [Even Number Addicts](https://codeforces.com/problemset/problem/1738/C) | `Codeforces` | `1500` | `evenNumberAddicts.js` | Key algorithmic application from Day 2026-11-15. |
| [Eat the Chip](https://codeforces.com/problemset/problem/1921/E) | `Codeforces` | `1600` | `eatTheChip.js` | Key algorithmic application from Day 2026-11-15. |
| [Plate Game](https://codeforces.com/problemset/problem/197/A) | `Codeforces` | `1600` | `plateGame.js` | Key algorithmic application from Day 2026-11-23. |
| [Game On Leaves](https://codeforces.com/problemset/problem/1363/C) | `Codeforces` | `1600` | `gameOnLeaves.js` | Key algorithmic application from Day 2026-12-02. |
| [Weird Game](https://codeforces.com/problemset/problem/293/A) | `Codeforces` | `1500` | `weirdGame.js` | Key algorithmic application from Day 2026-12-03. |
| [Pie Rules](https://codeforces.com/problemset/problem/859/C) | `Codeforces` | `1500` | `pieRules.js` | Key algorithmic application from Day 2026-12-03. |
| [Bonus Project](https://codeforces.com/problemset/problem/2038/A) | `Codeforces` | `1400` | `bonusProject.js` | Key algorithmic application from Day 2026-12-04. |
| [Number Game](https://codeforces.com/problemset/problem/1370/C) | `Codeforces` | `1400` | `numberGame.js` | Key algorithmic application from Day 2026-12-04. |
| [Nim Game Is XOR Game](https://codeforces.com/problemset/problem/2239/A) | `Codeforces` | `1300` | `nimGameIsXORGame.js` | Key algorithmic application from Day 2026-12-08. |
| [Battle of Arrays](https://codeforces.com/problemset/problem/2181/B) | `Codeforces` | `1400` | `battleOfArrays.js` | Key algorithmic application from Day 2026-12-08. |
| [Deleting Divisors](https://codeforces.com/problemset/problem/1537/D) | `Codeforces` | `1700` | `deletingDivisors.js` | Key algorithmic application from Day 2026-12-11. |
| [Iris and Game on the Tree](https://codeforces.com/problemset/problem/2006/A) | `Codeforces` | `1700` | `irisAndGameOnTheTree.js` | Key algorithmic application from Day 2026-12-13. |
| [1-2-K Game](https://codeforces.com/problemset/problem/1194/D) | `Codeforces` | `1700` | `p12KGame.js` | Key algorithmic application from Day 2026-12-17. |
| [Substring Game in the Lesson](https://codeforces.com/problemset/problem/1220/C) | `Codeforces` | `1300` | `substringGameInTheLesson.js` | Key algorithmic application from Day 2026-12-18. |
| [Sorting Game](https://codeforces.com/problemset/problem/2190/A) | `Codeforces` | `1200` | `sortingGame.js` | Key algorithmic application from Day 2026-12-19. |
| [One Night At Freddy's](https://codeforces.com/problemset/problem/2207/B) | `Codeforces` | `1600` | `oneNightAtFreddyS.js` | Key algorithmic application from Day 2026-12-20. |
| [Divisive Battle](https://codeforces.com/problemset/problem/2200/E) | `Codeforces` | `1500` | `divisiveBattle.js` | Key algorithmic application from Day 2026-12-20. |
| [Fragmented Nim](https://codeforces.com/problemset/problem/2181/F) | `Codeforces` | `1600` | `fragmentedNim.js` | Key algorithmic application from Day 2026-12-21. |
| [Renako Amaori and XOR Game (hard version)](https://codeforces.com/problemset/problem/2171/C2) | `Codeforces` | `1400` | `renakoAmaoriAndXorGameHardVersion.js` | Key algorithmic application from Day 2026-12-21. |
| [Annoying Game](https://codeforces.com/problemset/problem/2158/C) | `Codeforces` | `1400` | `annoyingGame.js` | Key algorithmic application from Day 2026-12-21. |
| [Ultimate Value](https://codeforces.com/problemset/problem/2140/C) | `Codeforces` | `1500` | `ultimateValue.js` | Key algorithmic application from Day 2026-12-22. |
| [Trip Shopping](https://codeforces.com/problemset/problem/2127/C) | `Codeforces` | `1400` | `tripShopping.js` | Key algorithmic application from Day 2026-12-22. |
| [Hamiiid, Haaamid... Hamid?](https://codeforces.com/problemset/problem/2127/B) | `Codeforces` | `1300` | `hamiiidHaaamidHamid.js` | Key algorithmic application from Day 2026-12-22. |
| [Sasha and the Casino](https://codeforces.com/problemset/problem/1929/C) | `Codeforces` | `1400` | `sashaAndTheCasino.js` | Key algorithmic application from Day 2026-12-23. |
| [Game with Reversing](https://codeforces.com/problemset/problem/1834/C) | `Codeforces` | `1200` | `gameWithReversing.js` | Key algorithmic application from Day 2026-12-24. |
| [Remilia Plays Soku](https://codeforces.com/problemset/problem/2228/B) | `Codeforces` | `1100` | `remiliaPlaysSoku.js` | Key algorithmic application from Day 2026-12-25. |
| [Cyclists](https://codeforces.com/problemset/problem/2208/B) | `Codeforces` | `1100` | `cyclists.js` | Key algorithmic application from Day 2026-12-25. |
| [A Bit Odd](https://codeforces.com/problemset/problem/2241/F) | `Codeforces` | `1700` | `aBitOdd.js` | Key algorithmic application from Day 2026-12-26. |
| [Divisibility Game](https://codeforces.com/problemset/problem/2203/D) | `Codeforces` | `1700` | `divisibilityGame.js` | Key algorithmic application from Day 2026-12-26. |
| [Division Versus Addition](https://codeforces.com/problemset/problem/2152/D) | `Codeforces` | `1700` | `divisionVersusAddition.js` | Key algorithmic application from Day 2026-12-26. |
| [Game on Array](https://codeforces.com/problemset/problem/2147/D) | `Codeforces` | `1700` | `gameOnArray.js` | Key algorithmic application from Day 2026-12-26. |
| [Apples in Boxes](https://codeforces.com/problemset/problem/2107/B) | `Codeforces` | `1100` | `applesInBoxes.js` | Key algorithmic application from Day 2026-12-27. |
| [Unexpected Precipitation](https://codeforces.com/problemset/problem/2292/D) | `Codeforces` | `1200` | `unexpectedPrecipitation.js` | Key algorithmic application from Day 2026-12-28. |
| [Avalanche](https://codeforces.com/problemset/problem/2290/E) | `Codeforces` | `1300` | `avalanche.js` | Key algorithmic application from Day 2026-12-28. |
| [A TRUE Battle](https://codeforces.com/problemset/problem/2030/C) | `Codeforces` | `1100` | `aTrueBattle.js` | Key algorithmic application from Day 2026-12-28. |
| [Replacement](https://codeforces.com/problemset/problem/2029/B) | `Codeforces` | `1100` | `replacement2.js` | Key algorithmic application from Day 2026-12-28. |
| [Splitting Items](https://codeforces.com/problemset/problem/2004/C) | `Codeforces` | `1100` | `splittingItems.js` | Key algorithmic application from Day 2026-12-28. |
| [Game on Tree (Medium)](https://codeforces.com/problemset/problem/1970/C2) | `Codeforces` | `1700` | `gameOnTreeMedium.js` | Key algorithmic application from Day 2026-12-29. |
| [Permutation Game](https://codeforces.com/problemset/problem/1968/D) | `Codeforces` | `1300` | `permutationGame2.js` | Key algorithmic application from Day 2026-12-29. |
| [Final Answer](https://codeforces.com/problemset/problem/2296/F) | `Codeforces` | `1500` | `finalAnswer.js` | Key algorithmic application from Day 2026-12-30. |
| [Mad City](https://codeforces.com/problemset/problem/1873/H) | `Codeforces` | `1700` | `madCity.js` | Key algorithmic application from Day 2026-12-30. |

---

## 7. Common Pitfalls & Anti-Patterns
- **Assuming Greedy Play:** Optimal play means players play to WIN, which may involve making a seemingly suboptimal local move to force the opponent into a terminal trap.
