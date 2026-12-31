# Number Theory — Algorithmic Patterns & Knowledge Base

## 1. Core Principles & Mental Model
Number theory deals with integers, divisibility, prime numbers, modular arithmetic, and arithmetic functions. In competitive programming, the majority of number theory problems rely on Euclidean GCD, prime factorization, the Sieve of Eratosthenes, or modular exponentiation.

---

## 2. Recognition Signals ("When you see X, think Y")
- **"Find GCD or LCM of numbers":** $\implies$ Euclidean algorithm $O(\log(\min(A, B)))$ and $\text{LCM}(A, B) = \frac{A \cdot B}{\text{GCD}(A, B)}$.
- **"Answer modulo $10^9 + 7$ or $998244353$":** $\implies$ Modular arithmetic at every addition and multiplication step.
- **"Count divisors or factorize $N \le 10^{12}$":** $\implies$ Trial division up to $\sqrt{N}$ in $O(\sqrt{N})$.
- **"Primes up to $10^7$":** $\implies$ Sieve of Eratosthenes in $O(N \log \log N)$.
- **"Compute $A^B \pmod M$ for $B \le 10^{18}$":** $\implies$ Fast Binary Exponentiation in $O(\log B)$.

---

## 3. Key Mathematical Theorems & Formulas
1. **Euclidean Algorithm for GCD:**
   $$\gcd(a, b) = \gcd(b, a \pmod b) \quad \text{with } \gcd(a, 0) = a$$
2. **Modular Arithmetic Identities:**
   - $(A + B) \pmod M = ((A \pmod M) + (B \pmod M)) \pmod M$
   - $(A \cdot B) \pmod M = ((A \pmod M) \cdot (B \pmod M)) \pmod M$
   - $(A - B) \pmod M = ((A \pmod M) - (B \pmod M) + M) \pmod M$
3. **Fermat's Little Theorem:**
   If $p$ is prime and $\gcd(a, p) = 1$, then:
   $$a^{p-1} \equiv 1 \pmod p \implies a^{-1} \equiv a^{p-2} \pmod p$$
4. **Last Digits of Powers (Cycles):**
   - For any base ending in 5, $5^n$ ends in $25$ for all $n \ge 2$.

---

## 4. Node.js / JavaScript Implementation Patterns & Traps

### Pattern: Euclidean GCD (Iterative & Fast)
```javascript
function gcd(a, b) {
  while (b !== 0) {
    const t = b;
    b = a % b;
    a = t;
  }
  return a;
}

function lcm(a, b) {
  if (a === 0 || b === 0) return 0;
  return (a / gcd(a, b)) * b;
}
```

### Pattern: Binary Exponentiation with BigInt
```javascript
function powerMod(base, exp, mod) {
  let res = 1n;
  let b = BigInt(base) % BigInt(mod);
  let e = BigInt(exp);
  const m = BigInt(mod);

  while (e > 0n) {
    if (e & 1n) res = (res * b) % m;
    b = (b * b) % m;
    e >>= 1n;
  }
  return Number(res);
}
```

### Pattern: Linear / Standard Sieve of Eratosthenes ($N \le 10^7$)
```javascript
function sieve(maxN) {
  const isPrime = new Uint8Array(maxN + 1);
  isPrime.fill(1);
  isPrime[0] = isPrime[1] = 0;

  for (let p = 2; p * p <= maxN; p++) {
    if (isPrime[p]) {
      for (let i = p * p; i <= maxN; i += p) {
        isPrime[i] = 0;
      }
    }
  }
  return isPrime;
}
```

### Critical Traps:
- **Product Overflow before Modulo:** In JavaScript, `(a * b) % MOD` will silently lose precision if $a, b \approx 10^9$ because $10^{18} > 9 \times 10^{15}$. **Always** cast to `BigInt` when multiplying two large integers before modulo: `Number((BigInt(a) * BigInt(b)) % BigInt(MOD))`.

---

## 5. Sub-Patterns & Archetypes
1. **Coprimality & Reduction:** Reducing fractions $A/B$ by dividing by $\gcd(A, B)$.
2. **Divisor Counting:** Prime factorize $N = p_1^{e_1} p_2^{e_2} \dots p_k^{e_k}$. Total divisors $d(N) = \prod (e_i + 1)$.
3. **Power Cycle Observation:** When computing high powers modulo $10^k$, inspect the periodic cycle of the last digits.

---

## 6. Solved Problems Catalog & Takeaways

| Problem | Platform | Rating | Solution File | Core Insight / Takeaway |
|---|---|---|---|---|
| [Again Twenty Five!](https://codeforces.com/problemset/problem/630/A) | `Codeforces` | `800` | `againTwentyFive.js` | For any $n \ge 2$, $5^n \pmod{100} = 25$. Constant time $O(1)$! |
| [Game with Integers](https://codeforces.com/problemset/problem/1899/A) | `Codeforces` | `800` | `gameWithIntegers.js` | If $n \pmod 3 \ne 0$, Vanya can add/subtract 1 on turn 1 to reach a multiple of 3 and win immediately. |
| [Ordinary Numbers](https://codeforces.com/problemset/problem/1520/B) | `Codeforces` | `800` | `ordinaryNumbers.js` | Key algorithmic application from Day 2026-09-30. |
| [Permutation Swap](https://codeforces.com/problemset/problem/1828/B) | `Codeforces` | `900` | `permutationSwap.js` | Key algorithmic application from Day 2026-10-01. |
| [Minimum LCM](https://codeforces.com/problemset/problem/1765/M) | `Codeforces` | `1000` | `minimumLCM.js` | Key algorithmic application from Day 2026-10-02. |
| [Ilya and Bank Account](https://codeforces.com/problemset/problem/313/A) | `Codeforces` | `900` | `ilyaAndBankAccount.js` | Key algorithmic application from Day 2026-10-03. |
| [Prime Subtraction](https://codeforces.com/problemset/problem/1238/A) | `Codeforces` | `900` | `primeSubtraction.js` | Key algorithmic application from Day 2026-10-04. |
| [Strange Partition](https://codeforces.com/problemset/problem/1471/A) | `Codeforces` | `900` | `strangePartition.js` | Key algorithmic application from Day 2026-10-04. |
| [Yet Another Tetris Problem](https://codeforces.com/problemset/problem/1324/A) | `Codeforces` | `900` | `yetAnotherTetrisProblem.js` | Key algorithmic application from Day 2026-10-05. |
| [Left and Down](https://codeforces.com/problemset/problem/2125/B) | `Codeforces` | `900` | `leftAndDown.js` | Key algorithmic application from Day 2026-10-05. |
| [Fair Numbers](https://codeforces.com/problemset/problem/1411/B) | `Codeforces` | `1000` | `fairNumbers.js` | Key algorithmic application from Day 2026-10-09. |
| [Minimize Equal Sum Subarrays](https://codeforces.com/problemset/problem/1998/B) | `Codeforces` | `1000` | `minimizeEqualSumSubarrays.js` | Key algorithmic application from Day 2026-10-09. |
| [Relatively Prime Pairs](https://codeforces.com/problemset/problem/1051/B) | `Codeforces` | `1000` | `relativelyPrimePairs.js` | Key algorithmic application from Day 2026-10-11. |
| [Non-coprime Split](https://codeforces.com/problemset/problem/1872/C) | `Codeforces` | `1100` | `nonCoprimeSplit.js` | Key algorithmic application from Day 2026-10-11. |
| [Spring](https://codeforces.com/problemset/problem/2204/C) | `Codeforces` | `1000` | `spring.js` | Key algorithmic application from Day 2026-10-12. |
| [GCD Length](https://codeforces.com/problemset/problem/1511/B) | `Codeforces` | `1100` | `gCDLength.js` | Key algorithmic application from Day 2026-10-16. |
| [The 67th OEIS Problem](https://codeforces.com/problemset/problem/2218/D) | `Codeforces` | `1100` | `the67thOEISProblem.js` | Key algorithmic application from Day 2026-10-18. |
| [All are Same](https://codeforces.com/problemset/problem/1593/D1) | `Codeforces` | `1100` | `allAreSame.js` | Key algorithmic application from Day 2026-10-22. |
| [Long Multiplication](https://codeforces.com/problemset/problem/1954/C) | `Codeforces` | `1200` | `longMultiplication.js` | Key algorithmic application from Day 2026-10-22. |
| [Fedya and Maths](https://codeforces.com/problemset/problem/456/B) | `Codeforces` | `1200` | `fedyaAndMaths.js` | Key algorithmic application from Day 2026-10-24. |
| [Divisor Chain](https://codeforces.com/problemset/problem/1864/C) | `Codeforces` | `1300` | `divisorChain.js` | Key algorithmic application from Day 2026-10-24. |
| [Divide and Equalize](https://codeforces.com/problemset/problem/1881/D) | `Codeforces` | `1300` | `divideAndEqualize.js` | Key algorithmic application from Day 2026-10-24. |
| [Playing with GCD](https://codeforces.com/problemset/problem/1736/B) | `Codeforces` | `1200` | `playingWithGCD.js` | Key algorithmic application from Day 2026-10-25. |
| [The Monster](https://codeforces.com/problemset/problem/787/A) | `Codeforces` | `1200` | `theMonster.js` | Key algorithmic application from Day 2026-10-25. |
| [Nastia and a Good Array](https://codeforces.com/problemset/problem/1521/B) | `Codeforces` | `1300` | `nastiaAndAGoodArray.js` | Key algorithmic application from Day 2026-10-25. |
| [Honey Cake](https://codeforces.com/problemset/problem/2181/H) | `Codeforces` | `1200` | `honeyCake.js` | Key algorithmic application from Day 2026-10-26. |
| [A Balanced Problemset?](https://codeforces.com/problemset/problem/1925/B) | `Codeforces` | `1200` | `aBalancedProblemset.js` | Key algorithmic application from Day 2026-10-26. |
| [Add 0 or K](https://codeforces.com/problemset/problem/2134/B) | `Codeforces` | `1200` | `add0OrK.js` | Key algorithmic application from Day 2026-10-26. |
| [Yet Another Array Restoration](https://codeforces.com/problemset/problem/1409/C) | `Codeforces` | `1200` | `yetAnotherArrayRestoration.js` | Key algorithmic application from Day 2026-10-26. |
| [T-primes](https://codeforces.com/problemset/problem/230/B) | `Codeforces` | `1300` | `tPrimes.js` | Key algorithmic application from Day 2026-10-26. |
| [Fox Dividing Cheese](https://codeforces.com/problemset/problem/371/B) | `Codeforces` | `1300` | `foxDividingCheese.js` | Key algorithmic application from Day 2026-10-26. |
| [A Simple GCD Problem (Easy Version)](https://codeforces.com/problemset/problem/2210/C1) | `Codeforces` | `1200` | `aSimpleGCDProblemEasyVersion.js` | Key algorithmic application from Day 2026-10-27. |
| [Make Them Odd](https://codeforces.com/problemset/problem/1277/B) | `Codeforces` | `1200` | `makeThemOdd.js` | Key algorithmic application from Day 2026-10-28. |
| [Heidi Learns Hashing (Easy)](https://codeforces.com/problemset/problem/1184/A1) | `Codeforces` | `1200` | `heidiLearnsHashingEasy.js` | Key algorithmic application from Day 2026-10-29. |
| [Divisor Subtraction](https://codeforces.com/problemset/problem/1076/B) | `Codeforces` | `1200` | `divisorSubtraction.js` | Key algorithmic application from Day 2026-10-29. |
| [Collatz Conjecture](https://codeforces.com/problemset/problem/1982/B) | `Codeforces` | `1200` | `collatzConjecture.js` | Key algorithmic application from Day 2026-10-29. |
| [Omkar and Last Class of Math](https://codeforces.com/problemset/problem/1372/B) | `Codeforces` | `1300` | `omkarAndLastClassOfMath.js` | Key algorithmic application from Day 2026-10-29. |
| [Product of Three Numbers](https://codeforces.com/problemset/problem/1294/C) | `Codeforces` | `1300` | `productOfThreeNumbers.js` | Key algorithmic application from Day 2026-10-29. |
| [Dreaming of Freedom](https://codeforces.com/problemset/problem/1826/C) | `Codeforces` | `1300` | `dreamingOfFreedom.js` | Key algorithmic application from Day 2026-10-30. |
| [Di-visible Confusion](https://codeforces.com/problemset/problem/1603/A) | `Codeforces` | `1300` | `diVisibleConfusion.js` | Key algorithmic application from Day 2026-10-30. |
| [Insane Problem](https://codeforces.com/problemset/problem/2044/E) | `Codeforces` | `1300` | `insaneProblem.js` | Key algorithmic application from Day 2026-10-30. |
| [Ehab and a Special Coloring Problem](https://codeforces.com/problemset/problem/1174/C) | `Codeforces` | `1300` | `ehabAndASpecialColoringProblem.js` | Key algorithmic application from Day 2026-10-30. |
| [Composite Coloring](https://codeforces.com/problemset/problem/1332/B) | `Codeforces` | `1400` | `compositeColoring.js` | Key algorithmic application from Day 2026-10-30. |
| [Subset Multiplication](https://codeforces.com/problemset/problem/2124/C) | `Codeforces` | `1300` | `subsetMultiplication.js` | Key algorithmic application from Day 2026-10-31. |
| [Ice Sculptures](https://codeforces.com/problemset/problem/158/D) | `Codeforces` | `1300` | `iceSculptures.js` | Key algorithmic application from Day 2026-10-31. |
| [Position in Fraction](https://codeforces.com/problemset/problem/900/B) | `Codeforces` | `1300` | `positionInFraction.js` | Key algorithmic application from Day 2026-10-31. |
| [Secret message](https://codeforces.com/problemset/problem/2194/C) | `Codeforces` | `1300` | `secretMessage.js` | Key algorithmic application from Day 2026-11-02. |
| [Prime Permutation](https://codeforces.com/problemset/problem/123/A) | `Codeforces` | `1300` | `primePermutation.js` | Key algorithmic application from Day 2026-11-02. |
| [Number into Sequence](https://codeforces.com/problemset/problem/1454/D) | `Codeforces` | `1300` | `numberIntoSequence.js` | Key algorithmic application from Day 2026-11-02. |
| [Array and GCD](https://codeforces.com/problemset/problem/2104/D) | `Codeforces` | `1400` | `arrayAndGCD.js` | Key algorithmic application from Day 2026-11-02. |
| [Add Modulo 10](https://codeforces.com/problemset/problem/1714/E) | `Codeforces` | `1400` | `addModulo10.js` | Key algorithmic application from Day 2026-11-02. |
| [Bash's Big Day](https://codeforces.com/problemset/problem/757/B) | `Codeforces` | `1400` | `bashSBigDay.js` | Key algorithmic application from Day 2026-11-02. |
| [Leha and Function](https://codeforces.com/problemset/problem/840/A) | `Codeforces` | `1300` | `lehaAndFunction.js` | Key algorithmic application from Day 2026-11-03. |
| [Sasha and Magnetic Machines](https://codeforces.com/problemset/problem/1113/B) | `Codeforces` | `1300` | `sashaAndMagneticMachines.js` | Key algorithmic application from Day 2026-11-03. |
| [Mere Array](https://codeforces.com/problemset/problem/1401/C) | `Codeforces` | `1300` | `mereArray.js` | Key algorithmic application from Day 2026-11-03. |
| [Jellyfish and Green Apple](https://codeforces.com/problemset/problem/1875/C) | `Codeforces` | `1400` | `jellyfishAndGreenApple.js` | Key algorithmic application from Day 2026-11-03. |
| [Strongly Composite](https://codeforces.com/problemset/problem/1823/C) | `Codeforces` | `1300` | `stronglyComposite.js` | Key algorithmic application from Day 2026-11-04. |
| [Alarm Clocks Everywhere](https://codeforces.com/problemset/problem/1155/C) | `Codeforces` | `1300` | `alarmClocksEverywhere.js` | Key algorithmic application from Day 2026-11-04. |
| [Sakurako's Box](https://codeforces.com/problemset/problem/2008/F) | `Codeforces` | `1400` | `sakurakoSBox.js` | Key algorithmic application from Day 2026-11-04. |
| [Interesting Ratio](https://codeforces.com/problemset/problem/2091/E) | `Codeforces` | `1300` | `interestingRatio.js` | Key algorithmic application from Day 2026-11-05. |
| [Bear and Poker](https://codeforces.com/problemset/problem/573/A) | `Codeforces` | `1300` | `bearAndPoker.js` | Key algorithmic application from Day 2026-11-05. |
| [Array Elimination](https://codeforces.com/problemset/problem/1601/A) | `Codeforces` | `1300` | `arrayElimination.js` | Key algorithmic application from Day 2026-11-05. |
| [Reverse Card (Easy Version)](https://codeforces.com/problemset/problem/1967/B1) | `Codeforces` | `1400` | `reverseCardEasyVersion.js` | Key algorithmic application from Day 2026-11-06. |
| [Adding Powers](https://codeforces.com/problemset/problem/1312/C) | `Codeforces` | `1400` | `addingPowers.js` | Key algorithmic application from Day 2026-11-06. |
| [Add to Neighbour and Remove](https://codeforces.com/problemset/problem/1462/D) | `Codeforces` | `1400` | `addToNeighbourAndRemove.js` | Key algorithmic application from Day 2026-11-06. |
| [k-th divisor](https://codeforces.com/problemset/problem/762/A) | `Codeforces` | `1400` | `kThDivisor.js` | Key algorithmic application from Day 2026-11-06. |
| [Zero Quantity Maximization](https://codeforces.com/problemset/problem/1133/D) | `Codeforces` | `1500` | `zeroQuantityMaximization.js` | Key algorithmic application from Day 2026-11-06. |
| [Vasya and Petya's Game](https://codeforces.com/problemset/problem/576/A) | `Codeforces` | `1500` | `vasyaAndPetyaSGame.js` | Key algorithmic application from Day 2026-11-06. |
| [Banknotes](https://codeforces.com/problemset/problem/1606/C) | `Codeforces` | `1400` | `banknotes.js` | Key algorithmic application from Day 2026-11-06. |
| [Almost All Multiples](https://codeforces.com/problemset/problem/1758/C) | `Codeforces` | `1400` | `almostAllMultiples.js` | Key algorithmic application from Day 2026-11-06. |
| [Cows and Primitive Roots](https://codeforces.com/problemset/problem/284/A) | `Codeforces` | `1400` | `cowsAndPrimitiveRoots.js` | Key algorithmic application from Day 2026-11-06. |
| [Power Sequence](https://codeforces.com/problemset/problem/1397/B) | `Codeforces` | `1500` | `powerSequence.js` | Key algorithmic application from Day 2026-11-06. |
| [Dubious Cyrpto](https://codeforces.com/problemset/problem/1379/B) | `Codeforces` | `1500` | `dubiousCyrpto.js` | Key algorithmic application from Day 2026-11-07. |
| [Battling with Numbers](https://codeforces.com/problemset/problem/1866/B) | `Codeforces` | `1400` | `battlingWithNumbers.js` | Key algorithmic application from Day 2026-11-08. |
| [Orac and Models](https://codeforces.com/problemset/problem/1350/B) | `Codeforces` | `1400` | `oracAndModels.js` | Key algorithmic application from Day 2026-11-09. |
| [No Prime Differences](https://codeforces.com/problemset/problem/1838/C) | `Codeforces` | `1400` | `noPrimeDifferences.js` | Key algorithmic application from Day 2026-11-09. |
| [Win or Freeze](https://codeforces.com/problemset/problem/150/A) | `Codeforces` | `1400` | `winOrFreeze.js` | Key algorithmic application from Day 2026-11-09. |
| [Diluc and Kaeya](https://codeforces.com/problemset/problem/1536/C) | `Codeforces` | `1500` | `dilucAndKaeya.js` | Key algorithmic application from Day 2026-11-09. |
| [Complex Market Analysis](https://codeforces.com/problemset/problem/1609/C) | `Codeforces` | `1400` | `complexMarketAnalysis.js` | Key algorithmic application from Day 2026-11-10. |
| [Vlad and an Odd Ordering](https://codeforces.com/problemset/problem/1926/E) | `Codeforces` | `1500` | `vladAndAnOddOrdering.js` | Key algorithmic application from Day 2026-11-10. |
| [Mashmokh and ACM](https://codeforces.com/problemset/problem/414/B) | `Codeforces` | `1400` | `mashmokhAndACM.js` | Key algorithmic application from Day 2026-11-11. |
| [Berland Regional](https://codeforces.com/problemset/problem/1519/C) | `Codeforces` | `1400` | `berlandRegional.js` | Key algorithmic application from Day 2026-11-11. |
| [New Year and the Sphere Transmission](https://codeforces.com/problemset/problem/1091/C) | `Codeforces` | `1400` | `newYearAndTheSphereTransmission.js` | Key algorithmic application from Day 2026-11-11. |
| [Fadi and LCM](https://codeforces.com/problemset/problem/1285/C) | `Codeforces` | `1400` | `fadiAndLCM.js` | Key algorithmic application from Day 2026-11-11. |
| [Make It Round](https://codeforces.com/problemset/problem/1759/D) | `Codeforces` | `1400` | `makeItRound.js` | Key algorithmic application from Day 2026-11-12. |
| [Meaningless Operations](https://codeforces.com/problemset/problem/1110/C) | `Codeforces` | `1500` | `meaninglessOperations.js` | Key algorithmic application from Day 2026-11-12. |
| [Tile Painting](https://codeforces.com/problemset/problem/1242/A) | `Codeforces` | `1500` | `tilePainting.js` | Key algorithmic application from Day 2026-11-13. |
| [Pull Your Luck](https://codeforces.com/problemset/problem/1804/C) | `Codeforces` | `1500` | `pullYourLuck.js` | Key algorithmic application from Day 2026-11-13. |
| [Effects of Anti Pimples](https://codeforces.com/problemset/problem/1876/B) | `Codeforces` | `1500` | `effectsOfAntiPimples.js` | Key algorithmic application from Day 2026-11-13. |
| [Division](https://codeforces.com/problemset/problem/1444/A) | `Codeforces` | `1500` | `division.js` | Key algorithmic application from Day 2026-11-13. |
| [The Walkway](https://codeforces.com/problemset/problem/1858/B) | `Codeforces` | `1500` | `theWalkway.js` | Key algorithmic application from Day 2026-11-14. |
| [Plus and Multiply](https://codeforces.com/problemset/problem/1542/B) | `Codeforces` | `1500` | `plusAndMultiply.js` | Key algorithmic application from Day 2026-11-14. |
| [Living Sequence](https://codeforces.com/problemset/problem/1811/E) | `Codeforces` | `1500` | `livingSequence.js` | Key algorithmic application from Day 2026-11-14. |
| [Good Sequences](https://codeforces.com/problemset/problem/264/B) | `Codeforces` | `1500` | `goodSequences.js` | Key algorithmic application from Day 2026-11-14. |
| [Good Triples](https://codeforces.com/problemset/problem/1907/E) | `Codeforces` | `1600` | `goodTriples.js` | Key algorithmic application from Day 2026-11-14. |
| [Modular Equations](https://codeforces.com/problemset/problem/495/B) | `Codeforces` | `1600` | `modularEquations.js` | Key algorithmic application from Day 2026-11-14. |
| [Multiples of Length](https://codeforces.com/problemset/problem/1396/A) | `Codeforces` | `1600` | `multiplesOfLength.js` | Key algorithmic application from Day 2026-11-14. |
| [Lonely Numbers](https://codeforces.com/problemset/problem/1423/K) | `Codeforces` | `1600` | `lonelyNumbers.js` | Key algorithmic application from Day 2026-11-14. |
| [Restore Sequence](https://www.codechef.com/problems/RESTORE) | `CodeChef` | `1513` | `restoreSequence.js` | Constructive sequence recovery mapping maximal divisibility indices via distinct precomputed primes. |
| [Interesting Function](https://codeforces.com/problemset/problem/1538/F) | `Codeforces` | `1500` | `interestingFunction.js` | Key algorithmic application from Day 2026-11-15. |
| [Dora and C++](https://codeforces.com/problemset/problem/2007/C) | `Codeforces` | `1500` | `doraAndCPlusPlus.js` | Key algorithmic application from Day 2026-11-15. |
| [Orac and LCM](https://codeforces.com/problemset/problem/1349/A) | `Codeforces` | `1600` | `oracAndLCM.js` | Key algorithmic application from Day 2026-11-15. |
| [Almost All Divisors](https://codeforces.com/problemset/problem/1165/D) | `Codeforces` | `1600` | `almostAllDivisors.js` | Key algorithmic application from Day 2026-11-16. |
| [Indivisibility](https://codeforces.com/problemset/problem/630/K) | `Codeforces` | `1500` | `indivisibility.js` | Key algorithmic application from Day 2026-11-18. |
| [Vladik and fractions](https://codeforces.com/problemset/problem/743/C) | `Codeforces` | `1500` | `vladikAndFractions.js` | Key algorithmic application from Day 2026-11-18. |
| [Polycarp and Div 3](https://codeforces.com/problemset/problem/1005/D) | `Codeforces` | `1500` | `polycarpAndDiv3.js` | Key algorithmic application from Day 2026-11-19. |
| [Submarine in the Rybinsk Sea (easy edition)](https://codeforces.com/problemset/problem/1195/D1) | `Codeforces` | `1500` | `submarineInTheRybinskSeaEasyEdition.js` | Key algorithmic application from Day 2026-11-19. |
| [Physical Education Lesson](https://codeforces.com/problemset/problem/1928/C) | `Codeforces` | `1600` | `physicalEducationLesson.js` | Key algorithmic application from Day 2026-11-19. |
| [Quiz](https://codeforces.com/problemset/problem/337/C) | `Codeforces` | `1600` | `quiz.js` | Key algorithmic application from Day 2026-11-19. |
| [D-Function](https://codeforces.com/problemset/problem/1985/G) | `Codeforces` | `1600` | `dFunction.js` | Key algorithmic application from Day 2026-11-20. |
| [Divide Candies](https://codeforces.com/problemset/problem/1056/B) | `Codeforces` | `1600` | `divideCandies.js` | Key algorithmic application from Day 2026-11-21. |
| [X-Magic Pair](https://codeforces.com/problemset/problem/1612/D) | `Codeforces` | `1600` | `xMagicPair.js` | Key algorithmic application from Day 2026-11-21. |
| [Lucky Chains](https://codeforces.com/problemset/problem/1766/D) | `Codeforces` | `1600` | `luckyChains.js` | Key algorithmic application from Day 2026-11-21. |
| [Cave Painting](https://codeforces.com/problemset/problem/922/C) | `Codeforces` | `1600` | `cavePainting.js` | Key algorithmic application from Day 2026-11-21. |
| [Row GCD](https://codeforces.com/problemset/problem/1458/A) | `Codeforces` | `1600` | `rowGCD.js` | Key algorithmic application from Day 2026-11-21. |
| [Nastya Studies Informatics](https://codeforces.com/problemset/problem/992/B) | `Codeforces` | `1600` | `nastyaStudiesInformatics.js` | Key algorithmic application from Day 2026-11-22. |
| [Block Towers](https://codeforces.com/problemset/problem/626/C) | `Codeforces` | `1600` | `blockTowers.js` | Key algorithmic application from Day 2026-11-22. |
| [Round Table Knights](https://codeforces.com/problemset/problem/71/C) | `Codeforces` | `1600` | `roundTableKnights.js` | Key algorithmic application from Day 2026-11-22. |
| [Hossam and Trainees](https://codeforces.com/problemset/problem/1771/C) | `Codeforces` | `1600` | `hossamAndTrainees.js` | Key algorithmic application from Day 2026-11-22. |
| [Rational Resistance](https://codeforces.com/problemset/problem/343/A) | `Codeforces` | `1600` | `rationalResistance.js` | Key algorithmic application from Day 2026-11-23. |
| [Modified GCD](https://codeforces.com/problemset/problem/75/C) | `Codeforces` | `1600` | `modifiedGCD.js` | Key algorithmic application from Day 2026-11-24. |
| [Find Maximum](https://codeforces.com/problemset/problem/353/C) | `Codeforces` | `1600` | `findMaximum.js` | Key algorithmic application from Day 2026-11-24. |
| [Joty and Chocolate](https://codeforces.com/problemset/problem/678/C) | `Codeforces` | `1600` | `jotyAndChocolate.js` | Key algorithmic application from Day 2026-11-24. |
| [Moderate Modular Mode](https://codeforces.com/problemset/problem/1603/B) | `Codeforces` | `1600` | `moderateModularMode.js` | Key algorithmic application from Day 2026-11-24. |
| [Taxes](https://codeforces.com/problemset/problem/735/D) | `Codeforces` | `1600` | `taxes.js` | Key algorithmic application from Day 2026-11-25. |
| [Final Countdown](https://codeforces.com/problemset/problem/1932/E) | `Codeforces` | `1600` | `finalCountdown.js` | Key algorithmic application from Day 2026-11-25. |
| [LCM Challenge](https://codeforces.com/problemset/problem/235/A) | `Codeforces` | `1600` | `lCMChallenge.js` | Key algorithmic application from Day 2026-11-25. |
| [Kuroni and Impossible Calculation](https://codeforces.com/problemset/problem/1305/C) | `Codeforces` | `1600` | `kuroniAndImpossibleCalculation.js` | Key algorithmic application from Day 2026-11-26. |
| [Divisible by Seven](https://codeforces.com/problemset/problem/375/A) | `Codeforces` | `1600` | `divisibleBySeven.js` | Key algorithmic application from Day 2026-11-27. |
| [Primes or Palindromes?](https://codeforces.com/problemset/problem/568/A) | `Codeforces` | `1600` | `primesOrPalindromes.js` | Key algorithmic application from Day 2026-11-27. |
| [Primes on Interval](https://codeforces.com/problemset/problem/237/C) | `Codeforces` | `1600` | `primesOnInterval.js` | Key algorithmic application from Day 2026-11-27. |
| [Yet Another Counting Problem](https://codeforces.com/problemset/problem/1342/C) | `Codeforces` | `1600` | `yetAnotherCountingProblem.js` | Key algorithmic application from Day 2026-11-27. |
| [Partitioning the Array](https://codeforces.com/problemset/problem/1920/C) | `Codeforces` | `1600` | `partitioningTheArray.js` | Key algorithmic application from Day 2026-11-27. |
| [Hilbert's Hotel](https://codeforces.com/problemset/problem/1344/A) | `Codeforces` | `1600` | `hilbertSHotel.js` | Key algorithmic application from Day 2026-11-27. |
| [Colliders](https://codeforces.com/problemset/problem/154/B) | `Codeforces` | `1600` | `colliders.js` | Key algorithmic application from Day 2026-11-29. |
| [Product 1 Modulo N](https://codeforces.com/problemset/problem/1514/C) | `Codeforces` | `1600` | `product1ModuloN.js` | Key algorithmic application from Day 2026-12-01. |
| [Well-known Numbers](https://codeforces.com/problemset/problem/225/B) | `Codeforces` | `1600` | `wellKnownNumbers.js` | Key algorithmic application from Day 2026-12-01. |
| [Weakened Common Divisor](https://codeforces.com/problemset/problem/1025/B) | `Codeforces` | `1600` | `weakenedCommonDivisor.js` | Key algorithmic application from Day 2026-12-01. |
| [Arpa’s obvious problem and Mehrdad’s terrible solution](https://codeforces.com/problemset/problem/742/B) | `Codeforces` | `1500` | `arpaSObviousProblemAndMehrdadSTerribleSolution.js` | Key algorithmic application from Day 2026-12-02. |
| [Balance (Easy version)](https://codeforces.com/problemset/problem/1732/D1) | `Codeforces` | `1500` | `balanceEasyVersion.js` | Key algorithmic application from Day 2026-12-02. |
| [Pythagorean Triples](https://codeforces.com/problemset/problem/707/C) | `Codeforces` | `1500` | `pythagoreanTriples.js` | Key algorithmic application from Day 2026-12-02. |
| [Factorial Divisibility](https://codeforces.com/problemset/problem/1753/B) | `Codeforces` | `1600` | `factorialDivisibility.js` | Key algorithmic application from Day 2026-12-03. |
| [Chilly Willy](https://codeforces.com/problemset/problem/248/B) | `Codeforces` | `1400` | `chillyWilly.js` | Key algorithmic application from Day 2026-12-04. |
| [Diverse Matrix](https://codeforces.com/problemset/problem/1266/C) | `Codeforces` | `1400` | `diverseMatrix.js` | Key algorithmic application from Day 2026-12-04. |
| [Number Game](https://codeforces.com/problemset/problem/1370/C) | `Codeforces` | `1400` | `numberGame.js` | Key algorithmic application from Day 2026-12-04. |
| [GCD-sequence](https://codeforces.com/problemset/problem/1980/D) | `Codeforces` | `1400` | `gCDSequence.js` | Key algorithmic application from Day 2026-12-05. |
| [Not Assigning](https://codeforces.com/problemset/problem/1627/C) | `Codeforces` | `1400` | `notAssigning.js` | Key algorithmic application from Day 2026-12-05. |
| [Prime Matrix](https://codeforces.com/problemset/problem/271/B) | `Codeforces` | `1300` | `primeMatrix.js` | Key algorithmic application from Day 2026-12-06. |
| [New Year's Eve](https://codeforces.com/problemset/problem/912/B) | `Codeforces` | `1300` | `newYearSEve.js` | Key algorithmic application from Day 2026-12-07. |
| [We Were Both Children](https://codeforces.com/problemset/problem/1850/F) | `Codeforces` | `1300` | `weWereBothChildren.js` | Key algorithmic application from Day 2026-12-07. |
| [Row Major](https://codeforces.com/problemset/problem/1844/D) | `Codeforces` | `1400` | `rowMajor.js` | Key algorithmic application from Day 2026-12-07. |
| [Routine Problem](https://codeforces.com/problemset/problem/337/B) | `Codeforces` | `1400` | `routineProblem.js` | Key algorithmic application from Day 2026-12-07. |
| [Disgusting + GCD (Constructive Version)](https://codeforces.com/problemset/problem/2284/C1) | `Codeforces` | `1300` | `disgustingPlusGCDConstructiveVersion.js` | Key algorithmic application from Day 2026-12-08. |
| [Masha and the Garland](https://codeforces.com/problemset/problem/2244/E) | `Codeforces` | `1400` | `mashaAndTheGarland.js` | Key algorithmic application from Day 2026-12-08. |
| [Grid L](https://codeforces.com/problemset/problem/2219/A) | `Codeforces` | `1400` | `gridL.js` | Key algorithmic application from Day 2026-12-08. |
| [Grid Covering](https://codeforces.com/problemset/problem/2217/C) | `Codeforces` | `1300` | `gridCovering.js` | Key algorithmic application from Day 2026-12-08. |
| [Product Queries](https://codeforces.com/problemset/problem/2193/E) | `Codeforces` | `1300` | `productQueries.js` | Key algorithmic application from Day 2026-12-08. |
| [Sherlock and his girlfriend](https://codeforces.com/problemset/problem/776/B) | `Codeforces` | `1200` | `sherlockAndHisGirlfriend.js` | Key algorithmic application from Day 2026-12-09. |
| [Nirvana](https://codeforces.com/problemset/problem/1143/B) | `Codeforces` | `1200` | `nirvana.js` | Key algorithmic application from Day 2026-12-09. |
| [Co-prime Array](https://codeforces.com/problemset/problem/660/A) | `Codeforces` | `1200` | `coPrimeArray.js` | Key algorithmic application from Day 2026-12-09. |
| [Divisiblity of Differences](https://codeforces.com/problemset/problem/876/B) | `Codeforces` | `1300` | `divisiblityOfDifferences.js` | Key algorithmic application from Day 2026-12-09. |
| [Ehab the Xorcist](https://codeforces.com/problemset/problem/1325/D) | `Codeforces` | `1700` | `ehabTheXorcist.js` | Key algorithmic application from Day 2026-12-10. |
| [Another Problem About Dividing Numbers](https://codeforces.com/problemset/problem/1538/D) | `Codeforces` | `1700` | `anotherProblemAboutDividingNumbers.js` | Key algorithmic application from Day 2026-12-10. |
| [Soldier and Number Game](https://codeforces.com/problemset/problem/546/D) | `Codeforces` | `1700` | `soldierAndNumberGame.js` | Key algorithmic application from Day 2026-12-11. |
| [Deleting Divisors](https://codeforces.com/problemset/problem/1537/D) | `Codeforces` | `1700` | `deletingDivisors.js` | Key algorithmic application from Day 2026-12-11. |
| [Quiz Master](https://codeforces.com/problemset/problem/1777/C) | `Codeforces` | `1700` | `quizMaster.js` | Key algorithmic application from Day 2026-12-11. |
| [Even Subarrays](https://codeforces.com/problemset/problem/1731/C) | `Codeforces` | `1700` | `evenSubarrays.js` | Key algorithmic application from Day 2026-12-11. |
| [Maximum modulo equality](https://codeforces.com/problemset/problem/2050/F) | `Codeforces` | `1700` | `maximumModuloEquality.js` | Key algorithmic application from Day 2026-12-11. |
| [Floor and Mod](https://codeforces.com/problemset/problem/1485/C) | `Codeforces` | `1700` | `floorAndMod.js` | Key algorithmic application from Day 2026-12-12. |
| [Multiplicity](https://codeforces.com/problemset/problem/1061/C) | `Codeforces` | `1700` | `multiplicity.js` | Key algorithmic application from Day 2026-12-12. |
| [Beautiful Array](https://codeforces.com/problemset/problem/1986/E) | `Codeforces` | `1700` | `beautifulArray1986e.js` | Key algorithmic application from Day 2026-12-12. |
| [Bear and Prime Numbers](https://codeforces.com/problemset/problem/385/C) | `Codeforces` | `1700` | `bearAndPrimeNumbers.js` | Key algorithmic application from Day 2026-12-12. |
| [Mike and gcd problem](https://codeforces.com/problemset/problem/798/C) | `Codeforces` | `1700` | `mikeAndGcdProblem.js` | Key algorithmic application from Day 2026-12-13. |
| [Shohag Loves GCD](https://codeforces.com/problemset/problem/2039/D) | `Codeforces` | `1700` | `shohagLovesGCD.js` | Key algorithmic application from Day 2026-12-13. |
| [Iterated Linear Function](https://codeforces.com/problemset/problem/678/D) | `Codeforces` | `1700` | `iteratedLinearFunction.js` | Key algorithmic application from Day 2026-12-13. |
| [Short Task](https://codeforces.com/problemset/problem/1512/G) | `Codeforces` | `1700` | `shortTask.js` | Key algorithmic application from Day 2026-12-13. |
| [Chopping Carrots (Easy Version)](https://codeforces.com/problemset/problem/1706/D1) | `Codeforces` | `1700` | `choppingCarrotsEasyVersion.js` | Key algorithmic application from Day 2026-12-14. |
| [Simple Permutation](https://codeforces.com/problemset/problem/2089/A) | `Codeforces` | `1700` | `simplePermutation.js` | Key algorithmic application from Day 2026-12-14. |
| [Beauty of the mountains](https://codeforces.com/problemset/problem/1982/D) | `Codeforces` | `1700` | `beautyOfTheMountains.js` | Key algorithmic application from Day 2026-12-15. |
| [Square-Free Division (easy version)](https://codeforces.com/problemset/problem/1497/E1) | `Codeforces` | `1700` | `squareFreeDivisionEasyVersion.js` | Key algorithmic application from Day 2026-12-15. |
| [Hacking Cypher](https://codeforces.com/problemset/problem/490/C) | `Codeforces` | `1700` | `hackingCypher.js` | Key algorithmic application from Day 2026-12-16. |
| [Candy Store](https://codeforces.com/problemset/problem/1798/C) | `Codeforces` | `1700` | `candyStore.js` | Key algorithmic application from Day 2026-12-16. |
| [Ray Tracing](https://codeforces.com/problemset/problem/724/C) | `Codeforces` | `1800` | `rayTracing.js` | Key algorithmic application from Day 2026-12-16. |
| [Ralph And His Magic Field](https://codeforces.com/problemset/problem/894/B) | `Codeforces` | `1800` | `ralphAndHisMagicField.js` | Key algorithmic application from Day 2026-12-16. |
| [Devu and Partitioning of the Array](https://codeforces.com/problemset/problem/439/C) | `Codeforces` | `1700` | `devuAndPartitioningOfTheArray.js` | Key algorithmic application from Day 2026-12-17. |
| [Disgusting + GCD (Checker Version)](https://codeforces.com/problemset/problem/2284/C2) | `Codeforces` | `1700` | `disgustingGCDCheckerVersion.js` | Key algorithmic application from Day 2026-12-18. |
| [0s and 1s](https://codeforces.com/problemset/problem/2278/G) | `Codeforces` | `2200` | `p0sAnd1s.js` | Key algorithmic application from Day 2026-12-18. |
| [Modulo and Counting](https://codeforces.com/problemset/problem/2278/F) | `Codeforces` | `1900` | `moduloAndCounting.js` | Key algorithmic application from Day 2026-12-18. |
| [Tea Blend](https://codeforces.com/problemset/problem/2275/F) | `Codeforces` | `1800` | `teaBlend.js` | Key algorithmic application from Day 2026-12-18. |
| [Modular Tree](https://codeforces.com/problemset/problem/2266/G) | `Codeforces` | `2200` | `modularTree.js` | Key algorithmic application from Day 2026-12-18. |
| [A Prime Flood (Easy Version)](https://codeforces.com/problemset/problem/2264/E1) | `Codeforces` | `2200` | `aPrimeFloodEasyVersion.js` | Key algorithmic application from Day 2026-12-18. |
| [Penchick and BBQ Buns](https://codeforces.com/problemset/problem/2031/C) | `Codeforces` | `1300` | `penchickAndBBQBuns.js` | Key algorithmic application from Day 2026-12-18. |
| [GCD Treasury](https://codeforces.com/problemset/problem/2267/C) | `Codeforces` | `1200` | `gCDTreasury.js` | Key algorithmic application from Day 2026-12-19. |
| [Yaroslav and Productivity](https://codeforces.com/problemset/problem/2244/D) | `Codeforces` | `1200` | `yaroslavAndProductivity.js` | Key algorithmic application from Day 2026-12-19. |
| [Retaliation](https://codeforces.com/problemset/problem/2117/D) | `Codeforces` | `1200` | `retaliation.js` | Key algorithmic application from Day 2026-12-19. |
| [Shohag Loves XOR (Easy Version)](https://codeforces.com/problemset/problem/2039/C1) | `Codeforces` | `1200` | `shohagLovesXOREasyVersion.js` | Key algorithmic application from Day 2026-12-19. |
| [Bermuda Rectangle](https://codeforces.com/problemset/problem/2257/D) | `Codeforces` | `1600` | `bermudaRectangle.js` | Key algorithmic application from Day 2026-12-20. |
| [Fair and Square](https://codeforces.com/problemset/problem/2241/E) | `Codeforces` | `1600` | `fairAndSquare.js` | Key algorithmic application from Day 2026-12-20. |
| [Storming Arasaka](https://codeforces.com/problemset/problem/2238/D) | `Codeforces` | `1500` | `stormingArasaka.js` | Key algorithmic application from Day 2026-12-20. |
| [XOR, Expression and Two Binary Numbers](https://codeforces.com/problemset/problem/2234/D) | `Codeforces` | `1500` | `xorExpressionAndTwoBinaryNumbers.js` | Key algorithmic application from Day 2026-12-20. |
| [Divisive Battle](https://codeforces.com/problemset/problem/2200/E) | `Codeforces` | `1500` | `divisiveBattle.js` | Key algorithmic application from Day 2026-12-20. |
| [Kanade's Perfect Multiples](https://codeforces.com/problemset/problem/2173/C) | `Codeforces` | `1400` | `kanadeSPerfectMultiples.js` | Key algorithmic application from Day 2026-12-21. |
| [Removal of a Sequence (Easy Version)](https://codeforces.com/problemset/problem/2169/D1) | `Codeforces` | `1500` | `removalOfASequenceEasyVersion.js` | Key algorithmic application from Day 2026-12-21. |
| [Maximum GCD on Whiteboard](https://codeforces.com/problemset/problem/2156/C) | `Codeforces` | `1400` | `maximumGcdOnWhiteboard.js` | Key algorithmic application from Day 2026-12-21. |
| [No Cost Too Great (Easy Version)](https://codeforces.com/problemset/problem/2154/C1) | `Codeforces` | `1400` | `noCostTooGreatEasyVersion.js` | Key algorithmic application from Day 2026-12-21. |
| [G-C-D, Unlucky!](https://codeforces.com/problemset/problem/2126/E) | `Codeforces` | `1400` | `gCDUnlucky.js` | Key algorithmic application from Day 2026-12-22. |
| [Gellyfish and Flaming Peony](https://codeforces.com/problemset/problem/2115/A) | `Codeforces` | `1500` | `gellyfishAndFlamingPeony.js` | Key algorithmic application from Day 2026-12-22. |
| [Maximize Mex](https://codeforces.com/problemset/problem/2021/B) | `Codeforces` | `1200` | `maximizeMex.js` | Key algorithmic application from Day 2026-12-23. |
| [Earning on Bets](https://codeforces.com/problemset/problem/1979/C) | `Codeforces` | `1200` | `earningOnBets.js` | Key algorithmic application from Day 2026-12-23. |
| [Nearly Shortest Repeating Substring](https://codeforces.com/problemset/problem/1950/E) | `Codeforces` | `1500` | `nearlyShortestRepeatingSubstring.js` | Key algorithmic application from Day 2026-12-23. |
| [Turtle Tenacity: Continual Mods](https://codeforces.com/problemset/problem/1933/D) | `Codeforces` | `1200` | `turtleTenacityContinualMods.js` | Key algorithmic application from Day 2026-12-23. |
| [Make Almost Equal With Mod](https://codeforces.com/problemset/problem/1909/B) | `Codeforces` | `1200` | `makeAlmostEqualWithMod.js` | Key algorithmic application from Day 2026-12-24. |
| [Insert and Equalize](https://codeforces.com/problemset/problem/1902/C) | `Codeforces` | `1300` | `insertAndEqualize.js` | Key algorithmic application from Day 2026-12-24. |
| [Yarik and Musical Notes](https://codeforces.com/problemset/problem/1899/D) | `Codeforces` | `1300` | `yarikAndMusicalNotes.js` | Key algorithmic application from Day 2026-12-24. |
| [Joyboard](https://codeforces.com/problemset/problem/1877/C) | `Codeforces` | `1200` | `joyboard.js` | Key algorithmic application from Day 2026-12-24. |
| [Prime Destruction](https://codeforces.com/problemset/problem/2266/E) | `Codeforces` | `1400` | `primeDestruction2.js` | Key algorithmic application from Day 2026-12-25. |
| [Stepan and Permutation](https://codeforces.com/problemset/problem/2244/C) | `Codeforces` | `1100` | `stepanAndPermutation.js` | Key algorithmic application from Day 2026-12-25. |
| [Blackslex and Number Theory](https://codeforces.com/problemset/problem/2179/C) | `Codeforces` | `1100` | `blackslexAndNumberTheory2.js` | Key algorithmic application from Day 2026-12-25. |
| [Elections in Saransk (easy version)](https://codeforces.com/problemset/problem/2236/F1) | `Codeforces` | `1700` | `electionsInSaranskEasyVersion.js` | Key algorithmic application from Day 2026-12-26. |
| [Divisibility Game](https://codeforces.com/problemset/problem/2203/D) | `Codeforces` | `1700` | `divisibilityGame.js` | Key algorithmic application from Day 2026-12-26. |
| [Make it Equal](https://codeforces.com/problemset/problem/2131/C) | `Codeforces` | `1100` | `makeItEqual2.js` | Key algorithmic application from Day 2026-12-26. |
| [Count Good Numbers](https://codeforces.com/problemset/problem/2125/C) | `Codeforces` | `1100` | `countGoodNumbers2.js` | Key algorithmic application from Day 2026-12-27. |
| [Minimize Fixed Points](https://codeforces.com/problemset/problem/2123/F) | `Codeforces` | `1700` | `minimizeFixedPoints.js` | Key algorithmic application from Day 2026-12-27. |
| [Red Light, Green Light (Easy version)](https://codeforces.com/problemset/problem/2118/D1) | `Codeforces` | `1700` | `redLightGreenLightEasyVersion.js` | Key algorithmic application from Day 2026-12-27. |
| [MIN = GCD](https://codeforces.com/problemset/problem/2084/B) | `Codeforces` | `1100` | `minGcd.js` | Key algorithmic application from Day 2026-12-27. |
| [Goodbye, Banker Life](https://codeforces.com/problemset/problem/2072/F) | `Codeforces` | `1700` | `goodbyeBankerLife.js` | Key algorithmic application from Day 2026-12-27. |
| [Skibidus and Capping](https://codeforces.com/problemset/problem/2065/G) | `Codeforces` | `1700` | `skibidusAndCapping.js` | Key algorithmic application from Day 2026-12-27. |
| [Product of Binary Decimals](https://codeforces.com/problemset/problem/1950/D) | `Codeforces` | `1100` | `productOfBinaryDecimals.js` | Key algorithmic application from Day 2026-12-29. |
| [Turtle Fingers: Count the Values of k](https://codeforces.com/problemset/problem/1933/C) | `Codeforces` | `1100` | `turtleFingersCountTheValuesOfK.js` | Key algorithmic application from Day 2026-12-29. |
| [Chaya Calendar](https://codeforces.com/problemset/problem/1932/B) | `Codeforces` | `1100` | `chayaCalendar.js` | Key algorithmic application from Day 2026-12-29. |
| [Divisible Pairs](https://codeforces.com/problemset/problem/1931/D) | `Codeforces` | `1300` | `divisiblePairs2.js` | Key algorithmic application from Day 2026-12-29. |
| [250 Thousand Tons of TNT](https://codeforces.com/problemset/problem/1899/B) | `Codeforces` | `1100` | `p250ThousandTonsOfTnt.js` | Key algorithmic application from Day 2026-12-29. |
| [Cut by GCD](https://codeforces.com/problemset/problem/2297/B) | `Codeforces` | `1100` | `cutByGcd.js` | Key algorithmic application from Day 2026-12-30. |
| [Add and Protect (easy version)](https://codeforces.com/problemset/problem/2297/D1) | `Codeforces` | `1600` | `addAndProtectEasyVersion.js` | Key algorithmic application from Day 2026-12-30. |
| [Lunatic Never Content](https://codeforces.com/problemset/problem/1826/B) | `Codeforces` | `1100` | `lunaticNeverContent.js` | Key algorithmic application from Day 2026-12-31. |
| [Magic Triples (Easy Version)](https://codeforces.com/problemset/problem/1822/G1) | `Codeforces` | `1700` | `magicTriplesEasyVersion.js` | Key algorithmic application from Day 2026-12-31. |
| [Number Factorization](https://codeforces.com/problemset/problem/1787/B) | `Codeforces` | `1100` | `numberFactorization.js` | Key algorithmic application from Day 2026-12-31. |
| [GCD Partition](https://codeforces.com/problemset/problem/1780/B) | `Codeforces` | `1100` | `gcdPartition.js` | Key algorithmic application from Day 2026-12-31. |
| [Koxia and Number Theory](https://codeforces.com/problemset/problem/1770/C) | `Codeforces` | `1700` | `koxiaAndNumberTheory.js` | Key algorithmic application from Day 2026-12-31. |
| [Make Array Good](https://codeforces.com/problemset/problem/1762/B) | `Codeforces` | `1100` | `makeArrayGood.js` | Key algorithmic application from Day 2026-12-31. |

---

## 7. Common Pitfalls & Anti-Patterns
- **LCM Overflow:** Never do `(a * b) / gcd(a, b)`. Always divide first: `(a / gcd(a, b)) * b` to prevent unnecessary overflow.
- **Divisor Enumeration Bound:** Always stop loop at `i * i <= n`, never `i <= n / 2`.
