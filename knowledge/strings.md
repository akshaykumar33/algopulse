# String Processing & Parsing — Algorithmic Patterns & Knowledge Base

## 1. Core Principles & Mental Model
String problems in competitive programming range from basic character counting and ASCII code manipulation to tokenization, palindrome verification, sliding window search, and pattern matching. In JavaScript, strings are immutable UTF-16 sequences.

---

## 2. Recognition Signals ("When you see X, think Y")
- **"Check if two strings are anagrams":** $\implies$ Character frequency count array (`new Int32Array(26)`).
- **"Compare strings case-insensitively / lexicographically":** $\implies$ `.toLowerCase()` + comparison (`<`, `>`).
- **"Abbreviate words longer than 10 characters":** $\implies$ Length check and format string: `$S[0]${len - 2}$S[len - 1]`.
- **"Parse encoded symbols (e.g. Borze code)":** $\implies$ Linear state machine scan with 1-character or 2-character lookahead.
- **"Find longest palindromic substring":** $\implies$ Expand around center or Manacher's Algorithm.

---

## 3. Key Mathematical Theorems & Invariants
1. **Anagram Equivalence Invariant:**
   Two strings $S_1$ and $S_2$ are anagrams if and only if their multiset of character frequencies is identical:
   $$\forall c \in \Sigma, \quad \text{count}(S_1, c) = \text{count}(S_2, c)$$
2. **Palindrome Parity Invariant:**
   A string can be rearranged into a palindrome if and only if **at most one** character has an odd frequency count.

---

## 4. Node.js / JavaScript Implementation Patterns & Traps

### Pattern 1: Fast Frequency Array for Lowercase English Letters
```javascript
// Fast 26-element array allocation (avoids hash map overhead)
const freq = new Int32Array(26);
for (let i = 0; i < str.length; i++) {
  freq[str.charCodeAt(i) - 97]++; // 97 is 'a'
}
```

### Pattern 2: Multi-Character Lookahead Parsing (Tokenization)
```javascript
// Example: Borze (Codeforces 32B)
// '.' -> '0', '-.' -> '1', '--' -> '2'
let i = 0;
let res = '';
while (i < str.length) {
  if (str[i] === '.') {
    res += '0';
    i++;
  } else if (str[i] === '-' && str[i + 1] === '.') {
    res += '1';
    i += 2;
  } else if (str[i] === '-' && str[i + 1] === '-') {
    res += '2';
    i += 2;
  }
}
```

### Pattern 3: Fast String Palindrome Check
```javascript
function isPalindrome(s) {
  let l = 0, r = s.length - 1;
  while (l < r) {
    if (s.charCodeAt(l) !== s.charCodeAt(r)) return false;
    l++;
    r--;
  }
  return true;
}
```

### Critical Traps:
- **String Concatenation in Tight Loops:** Repeated `str += chunk` in deep loops creates intermediate immutable strings and triggers heavy V8 garbage collection. Buffer into an array: `chunks.push(chunk)` and join once: `chunks.join('')`.
- **Lexicographical Comparison of Numbers:** Strings `"10"` is smaller than `"2"` lexicographically! Always parse to numbers before numeric comparisons.

---

## 5. Sub-Patterns & Archetypes
1. **Character Frequency Mapping:** Counting frequencies for parity, majority element, or anagram verification.
2. **Linear Tokenizer / Scanner:** Parsing formatted strings by scanning indices with conditional stride ($+1$ or $+2$).
3. **Run-Length Encoding (RLE):** Compressing sequences of identical characters.

---

## 6. Solved Problems Catalog & Takeaways

| Problem | Platform | Rating | Solution File | Core Insight / Takeaway |
|---|---|---|---|---|
| [Way Too Long Words](https://codeforces.com/problemset/problem/71/A) | `Codeforces` | `800` | `wayTooLongWords.js` | If length $> 10$, compress to `$s[0]${length - 2}$s[length - 1]`. |
| [Petya and Strings](https://codeforces.com/problemset/problem/112/A) | `Codeforces` | `800` | `petyaAndStrings.js` | Convert both to lowercase; perform standard lexicographical comparison. |
| [Borze](https://codeforces.com/problemset/problem/32/B) | `Codeforces` | `800` | `borze.js` | Prefix code decoding: greedy lookahead on first character determines token length (1 vs 2). |

---
| [Helpful Maths](https://codeforces.com/problemset/problem/339/A) | `undefined` | `800` | `helpfulMaths.js` | Key algorithmic application from Day 2026-09-25. |
| [Word Capitalization](https://codeforces.com/problemset/problem/281/A) | `undefined` | `800` | `wordCapitalization.js` | Key algorithmic application from Day 2026-09-25. |
| [Anton and Danik](https://codeforces.com/problemset/problem/734/A) | `undefined` | `800` | `antonAndDanik.js` | Key algorithmic application from Day 2026-09-26. |
| [Trippi Troppi](https://codeforces.com/problemset/problem/2094/A) | `undefined` | `800` | `trippiTroppi.js` | Key algorithmic application from Day 2026-09-26. |
| [Normal Problem](https://codeforces.com/problemset/problem/2044/B) | `undefined` | `800` | `normalProblem.js` | Key algorithmic application from Day 2026-09-26. |
| [Translation](https://codeforces.com/problemset/problem/41/A) | `undefined` | `800` | `translation.js` | Key algorithmic application from Day 2026-09-27. |
| [Down with Brackets](https://codeforces.com/problemset/problem/2110/B) | `Codeforces` | `900` | `downWithBrackets.js` | Key algorithmic application from Day 2026-09-29. |
| [Skibidus and Ohio](https://codeforces.com/problemset/problem/2065/B) | `Codeforces` | `800` | `skibidusAndOhio.js` | Key algorithmic application from Day 2026-09-30. |
| [Delete from the Left](https://codeforces.com/problemset/problem/1005/B) | `Codeforces` | `900` | `deleteFromTheLeft.js` | Key algorithmic application from Day 2026-10-02. |
| [Move Brackets](https://codeforces.com/problemset/problem/1374/C) | `Codeforces` | `1000` | `moveBrackets.js` | Key algorithmic application from Day 2026-10-04. |
| [Lecture](https://codeforces.com/problemset/problem/499/B) | `Codeforces` | `1000` | `lecture.js` | Key algorithmic application from Day 2026-10-05. |
| [Decoding](https://codeforces.com/problemset/problem/746/B) | `Codeforces` | `900` | `decoding.js` | Key algorithmic application from Day 2026-10-07. |
| [Rudolf and the Ugly String](https://codeforces.com/problemset/problem/1941/C) | `Codeforces` | `900` | `rudolfAndTheUglyString.js` | Key algorithmic application from Day 2026-10-07. |
| [Non-Substring Subsequence](https://codeforces.com/problemset/problem/1451/B) | `Codeforces` | `900` | `nonSubstringSubsequence.js` | Key algorithmic application from Day 2026-10-08. |
| [Palindromic Twist](https://codeforces.com/problemset/problem/1027/A) | `Codeforces` | `1000` | `palindromicTwist.js` | Key algorithmic application from Day 2026-10-08. |
| [Football](https://codeforces.com/problemset/problem/43/A) | `Codeforces` | `1000` | `football.js` | Key algorithmic application from Day 2026-10-09. |
| [Chat room](https://codeforces.com/problemset/problem/58/A) | `Codeforces` | `1000` | `chatRoom.js` | Key algorithmic application from Day 2026-10-10. |
| [String Task](https://codeforces.com/problemset/problem/118/A) | `Codeforces` | `1000` | `stringTask.js` | Key algorithmic application from Day 2026-10-11. |
| [Mike and palindrome](https://codeforces.com/problemset/problem/798/A) | `Codeforces` | `1000` | `mikeAndPalindrome.js` | Key algorithmic application from Day 2026-10-12. |
| [Asterisk-Minor Template](https://codeforces.com/problemset/problem/1796/B) | `Codeforces` | `1000` | `asteriskMinorTemplate.js` | Key algorithmic application from Day 2026-10-13. |
| [Double Strings](https://codeforces.com/problemset/problem/1703/D) | `Codeforces` | `1100` | `doubleStrings.js` | Key algorithmic application from Day 2026-10-13. |
| [Shuffle Hashing](https://codeforces.com/problemset/problem/1278/A) | `Codeforces` | `1000` | `shuffleHashing.js` | Key algorithmic application from Day 2026-10-14. |
| [Diverse Substring](https://codeforces.com/problemset/problem/1073/A) | `Codeforces` | `1000` | `diverseSubstring.js` | Key algorithmic application from Day 2026-10-14. |
| [Double-ended Strings](https://codeforces.com/problemset/problem/1506/C) | `Codeforces` | `1000` | `doubleEndedStrings.js` | Key algorithmic application from Day 2026-10-14. |
| [XOR Palindromes](https://codeforces.com/problemset/problem/1867/B) | `Codeforces` | `1100` | `xORPalindromes.js` | Key algorithmic application from Day 2026-10-19. |
| [Turtle and Good Pairs](https://codeforces.com/problemset/problem/2003/C) | `Codeforces` | `1200` | `turtleAndGoodPairs.js` | Key algorithmic application from Day 2026-10-20. |
| [Misha and Changing Handles](https://codeforces.com/problemset/problem/501/B) | `Codeforces` | `1100` | `mishaAndChangingHandles.js` | Key algorithmic application from Day 2026-10-21. |
| [AccurateLee](https://codeforces.com/problemset/problem/1369/B) | `Codeforces` | `1200` | `accurateLee.js` | Key algorithmic application from Day 2026-10-22. |
| [A-B Palindrome](https://codeforces.com/problemset/problem/1512/C) | `Codeforces` | `1200` | `aBPalindrome.js` | Key algorithmic application from Day 2026-10-24. |
| [Removal of Unattractive Pairs](https://codeforces.com/problemset/problem/1907/C) | `Codeforces` | `1200` | `removalOfUnattractivePairs.js` | Key algorithmic application from Day 2026-10-24. |
| [Count Magical Substring Pairs I](https://leetcode.com/problems/count-magical-substring-pairs-i/) | `LeetCode` | `Medium` | `countMagicalSubstringPairs.js` | Adjacent substring boundary decomposition: precompute distinct character counts via 26-bit bitmasks, matching left and right distinct frequencies across split points. |
| [Count Magical Substring Pairs II](https://leetcode.com/problems/count-magical-substring-pairs-ii/) | `LeetCode` | `Hard` | `countMagicalSubstringPairsII.js` | Full linear-scale O(26N) adjacent distinct counting: maintain sorted last/first occurrence arrays of size <= 26 via insertion sort to compute interval lengths in O(1) per distinct level. |
| [Needle in a Haystack](https://codeforces.com/problemset/problem/2174/A) | `Codeforces` | `1200` | `needleInAHaystack.js` | Key algorithmic application from Day 2026-10-24. |
| [Common Prefixes](https://codeforces.com/problemset/problem/1384/A) | `Codeforces` | `1200` | `commonPrefixes.js` | Key algorithmic application from Day 2026-10-24. |
| [Kuroni and Simple Strings](https://codeforces.com/problemset/problem/1305/B) | `Codeforces` | `1200` | `kuroniAndSimpleStrings.js` | Key algorithmic application from Day 2026-10-24. |
| [Bit Flipping](https://codeforces.com/problemset/problem/1659/B) | `Codeforces` | `1300` | `bitFlipping.js` | Key algorithmic application from Day 2026-10-25. |
| [Phone Numbers](https://codeforces.com/problemset/problem/151/B) | `Codeforces` | `1200` | `phoneNumbers.js` | Key algorithmic application from Day 2026-10-26. |
| [Center Alignment](https://codeforces.com/problemset/problem/5/B) | `Codeforces` | `1200` | `centerAlignment.js` | Key algorithmic application from Day 2026-10-26. |
| [Petya and Java](https://codeforces.com/problemset/problem/66/A) | `Codeforces` | `1300` | `petyaAndJava.js` | Key algorithmic application from Day 2026-10-26. |
| [Remove Two Letters](https://codeforces.com/problemset/problem/1800/D) | `Codeforces` | `1200` | `removeTwoLetters.js` | Key algorithmic application from Day 2026-10-27. |
| [A and B](https://codeforces.com/problemset/problem/2149/D) | `Codeforces` | `1200` | `aAndB.js` | Key algorithmic application from Day 2026-10-27. |
| [Train and Peter](https://codeforces.com/problemset/problem/8/A) | `Codeforces` | `1200` | `trainAndPeter.js` | Key algorithmic application from Day 2026-10-27. |
| [Monocarp's String](https://codeforces.com/problemset/problem/2145/C) | `Codeforces` | `1300` | `monocarpSString.js` | Key algorithmic application from Day 2026-10-27. |
| [Single Wildcard Pattern Matching](https://codeforces.com/problemset/problem/1023/A) | `Codeforces` | `1200` | `singleWildcardPatternMatching.js` | Key algorithmic application from Day 2026-10-28. |
| [Substring and Subsequence](https://codeforces.com/problemset/problem/1989/B) | `Codeforces` | `1200` | `substringAndSubsequence.js` | Key algorithmic application from Day 2026-10-28. |
| [From S To T](https://codeforces.com/problemset/problem/1194/C) | `Codeforces` | `1300` | `fromSToT.js` | Key algorithmic application from Day 2026-10-28. |
| [WOW Factor](https://codeforces.com/problemset/problem/1178/B) | `Codeforces` | `1300` | `wOWFactor.js` | Key algorithmic application from Day 2026-10-28. |
| [A Tide of Riverscape](https://codeforces.com/problemset/problem/989/B) | `Codeforces` | `1200` | `aTideOfRiverscape.js` | Key algorithmic application from Day 2026-10-29. |
| [Mike and strings](https://codeforces.com/problemset/problem/798/B) | `Codeforces` | `1300` | `mikeAndStrings.js` | Key algorithmic application from Day 2026-10-30. |
| [Oh Those Palindromes](https://codeforces.com/problemset/problem/1063/A) | `Codeforces` | `1300` | `ohThosePalindromes.js` | Key algorithmic application from Day 2026-10-31. |
| [Make a Power of Two](https://codeforces.com/problemset/problem/1560/D) | `Codeforces` | `1300` | `makeAPowerOfTwo.js` | Key algorithmic application from Day 2026-10-31. |
| [Strings of Power](https://codeforces.com/problemset/problem/318/B) | `Codeforces` | `1300` | `stringsOfPower.js` | Key algorithmic application from Day 2026-10-31. |
| [Equalize](https://codeforces.com/problemset/problem/1037/C) | `Codeforces` | `1300` | `equalize.js` | Key algorithmic application from Day 2026-11-01. |
| [Replace To Make Regular Bracket Sequence](https://codeforces.com/problemset/problem/612/C) | `Codeforces` | `1400` | `replaceToMakeRegularBracketSequence.js` | Key algorithmic application from Day 2026-11-01. |
| [Binary Palindromes](https://codeforces.com/problemset/problem/1251/B) | `Codeforces` | `1400` | `binaryPalindromes.js` | Key algorithmic application from Day 2026-11-01. |
| [Prime Permutation](https://codeforces.com/problemset/problem/123/A) | `Codeforces` | `1300` | `primePermutation.js` | Key algorithmic application from Day 2026-11-02. |
| [Tear It Apart](https://codeforces.com/problemset/problem/1821/C) | `Codeforces` | `1300` | `tearItApart.js` | Key algorithmic application from Day 2026-11-02. |
| [Plus from Picture](https://codeforces.com/problemset/problem/1182/B) | `Codeforces` | `1300` | `plusFromPicture.js` | Key algorithmic application from Day 2026-11-02. |
| [Reverse String](https://codeforces.com/problemset/problem/1553/B) | `Codeforces` | `1300` | `reverseString.js` | Key algorithmic application from Day 2026-11-02. |
| [Common Divisors](https://codeforces.com/problemset/problem/182/D) | `Codeforces` | `1400` | `commonDivisors.js` | Key algorithmic application from Day 2026-11-02. |
| [Chef and Cook-Off](https://www.codechef.com/problems/CCOOK) | `CodeChef` | `961` | `chefAndCookOff.js` | Key algorithmic application from Day 2026-11-02. |
| [Many Equal Substrings](https://codeforces.com/problemset/problem/1029/A) | `Codeforces` | `1300` | `manyEqualSubstrings.js` | Key algorithmic application from Day 2026-11-04. |
| [Bear and String Distance](https://codeforces.com/problemset/problem/628/C) | `Codeforces` | `1300` | `bearAndStringDistance.js` | Key algorithmic application from Day 2026-11-04. |
| [String Modification](https://codeforces.com/problemset/problem/1316/B) | `Codeforces` | `1400` | `stringModification.js` | Key algorithmic application from Day 2026-11-05. |
| [Two Substrings](https://codeforces.com/problemset/problem/550/A) | `Codeforces` | `1500` | `twoSubstrings.js` | Key algorithmic application from Day 2026-11-06. |
| [Unforgivable Curse (hard version)](https://codeforces.com/problemset/problem/1800/E2) | `Codeforces` | `1500` | `unforgivableCurseHardVersion.js` | Key algorithmic application from Day 2026-11-06. |
| [Suffix Structures](https://codeforces.com/problemset/problem/448/B) | `Codeforces` | `1400` | `suffixStructures.js` | Key algorithmic application from Day 2026-11-07. |
| [Kolya and Tandem Repeat](https://codeforces.com/problemset/problem/443/B) | `Codeforces` | `1500` | `kolyaAndTandemRepeat.js` | Key algorithmic application from Day 2026-11-07. |
| [Subsequence Hate](https://codeforces.com/problemset/problem/1363/B) | `Codeforces` | `1400` | `subsequenceHate.js` | Key algorithmic application from Day 2026-11-08. |
| [Three Strings](https://codeforces.com/problemset/problem/2050/E) | `Codeforces` | `1500` | `threeStrings.js` | Key algorithmic application from Day 2026-11-08. |
| [Backspace](https://codeforces.com/problemset/problem/1553/D) | `Codeforces` | `1500` | `backspace.js` | Key algorithmic application from Day 2026-11-08. |
| [Tanya and Postcard](https://codeforces.com/problemset/problem/518/B) | `Codeforces` | `1400` | `tanyaAndPostcard.js` | Key algorithmic application from Day 2026-11-09. |
| [String Equality](https://codeforces.com/problemset/problem/1451/C) | `Codeforces` | `1400` | `stringEquality.js` | Key algorithmic application from Day 2026-11-09. |
| [Hyperspace Jump (easy)](https://codeforces.com/problemset/problem/958/D1) | `Codeforces` | `1400` | `hyperspaceJumpEasy.js` | Key algorithmic application from Day 2026-11-10. |
| [Prefix-Suffix Palindrome (Easy version)](https://codeforces.com/problemset/problem/1326/D1) | `Codeforces` | `1500` | `prefixSuffixPalindromeEasyVersion.js` | Key algorithmic application from Day 2026-11-10. |
| [Unforgivable Curse (easy version)](https://codeforces.com/problemset/problem/1800/E1) | `Codeforces` | `1400` | `unforgivableCurseEasyVersion.js` | Key algorithmic application from Day 2026-11-12. |
| [Sum of Substrings](https://codeforces.com/problemset/problem/1691/C) | `Codeforces` | `1400` | `sumOfSubstrings.js` | Key algorithmic application from Day 2026-11-12. |
| [Choosing Symbol Pairs](https://codeforces.com/problemset/problem/50/B) | `Codeforces` | `1500` | `choosingSymbolPairs.js` | Key algorithmic application from Day 2026-11-13. |
| [Alternating String](https://codeforces.com/problemset/problem/2008/E) | `Codeforces` | `1500` | `alternatingString.js` | Key algorithmic application from Day 2026-11-13. |
| [Santa Claus and Keyboard Check](https://codeforces.com/problemset/problem/748/B) | `Codeforces` | `1500` | `santaClausAndKeyboardCheck.js` | Key algorithmic application from Day 2026-11-14. |
| [Lucky Transformation](https://codeforces.com/problemset/problem/121/B) | `Codeforces` | `1500` | `luckyTransformation.js` | Key algorithmic application from Day 2026-11-14. |
| [Cow and Message](https://codeforces.com/problemset/problem/1307/C) | `Codeforces` | `1500` | `cowAndMessage.js` | Key algorithmic application from Day 2026-11-14. |
| [Smaller](https://codeforces.com/problemset/problem/1742/F) | `Codeforces` | `1500` | `smaller.js` | Key algorithmic application from Day 2026-11-14. |
| [Split a Number](https://codeforces.com/problemset/problem/1181/B) | `Codeforces` | `1500` | `splitANumber.js` | Key algorithmic application from Day 2026-11-14. |
| [Codeforces Subsequences](https://codeforces.com/problemset/problem/1368/B) | `Codeforces` | `1500` | `codeforcesSubsequences.js` | Key algorithmic application from Day 2026-11-14. |
| [Queries for the Array](https://codeforces.com/problemset/problem/1861/C) | `Codeforces` | `1600` | `queriesForTheArray.js` | Key algorithmic application from Day 2026-11-14. |
| [Field of Wonders](https://codeforces.com/problemset/problem/883/E) | `Codeforces` | `1500` | `fieldOfWonders.js` | Key algorithmic application from Day 2026-11-15. |
| [Anagram Search](https://codeforces.com/problemset/problem/144/C) | `Codeforces` | `1500` | `anagramSearch.js` | Key algorithmic application from Day 2026-11-15. |
| [Dima and Text Messages](https://codeforces.com/problemset/problem/358/B) | `Codeforces` | `1500` | `dimaAndTextMessages.js` | Key algorithmic application from Day 2026-11-15. |
| [Interesting Story](https://codeforces.com/problemset/problem/1551/C) | `Codeforces` | `1500` | `interestingStory.js` | Key algorithmic application from Day 2026-11-16. |
| [Replace With the Previous, Minimize](https://codeforces.com/problemset/problem/1675/E) | `Codeforces` | `1500` | `replaceWithThePreviousMinimize.js` | Key algorithmic application from Day 2026-11-16. |
| [Newspaper Headline](https://codeforces.com/problemset/problem/91/A) | `Codeforces` | `1500` | `newspaperHeadline.js` | Key algorithmic application from Day 2026-11-16. |
| [K-Complete Word](https://codeforces.com/problemset/problem/1332/C) | `Codeforces` | `1500` | `kCompleteWord.js` | Key algorithmic application from Day 2026-11-16. |
| [Acacius and String](https://codeforces.com/problemset/problem/1379/A) | `Codeforces` | `1500` | `acaciusAndString.js` | Key algorithmic application from Day 2026-11-17. |
| [New Problem](https://codeforces.com/problemset/problem/278/B) | `Codeforces` | `1500` | `newProblem.js` | Key algorithmic application from Day 2026-11-17. |
| [Vasya and String](https://codeforces.com/problemset/problem/676/C) | `Codeforces` | `1500` | `vasyaAndString.js` | Key algorithmic application from Day 2026-11-18. |
| [Vanya and Label](https://codeforces.com/problemset/problem/677/C) | `Codeforces` | `1500` | `vanyaAndLabel.js` | Key algorithmic application from Day 2026-11-18. |
| [They Are Everywhere](https://codeforces.com/problemset/problem/701/C) | `Codeforces` | `1500` | `theyAreEverywhere.js` | Key algorithmic application from Day 2026-11-19. |
| [s-palindrome](https://codeforces.com/problemset/problem/691/B) | `Codeforces` | `1600` | `sPalindrome.js` | Key algorithmic application from Day 2026-11-20. |
| [Ancient Prophesy](https://codeforces.com/problemset/problem/260/B) | `Codeforces` | `1600` | `ancientProphesy.js` | Key algorithmic application from Day 2026-11-20. |
| [Min Cost String](https://codeforces.com/problemset/problem/1511/D) | `Codeforces` | `1600` | `minCostString.js` | Key algorithmic application from Day 2026-11-20. |
| [Erase and Extend (Easy Version)](https://codeforces.com/problemset/problem/1537/E1) | `Codeforces` | `1600` | `eraseAndExtendEasyVersion.js` | Key algorithmic application from Day 2026-11-20. |
| [Love Rescue](https://codeforces.com/problemset/problem/939/D) | `Codeforces` | `1600` | `loveRescue.js` | Key algorithmic application from Day 2026-11-20. |
| [Grammar Lessons](https://codeforces.com/problemset/problem/113/A) | `Codeforces` | `1600` | `grammarLessons.js` | Key algorithmic application from Day 2026-11-21. |
| [Extract Numbers](https://codeforces.com/problemset/problem/600/A) | `Codeforces` | `1600` | `extractNumbers.js` | Key algorithmic application from Day 2026-11-21. |
| [Character Swap (Hard Version)](https://codeforces.com/problemset/problem/1243/B2) | `Codeforces` | `1600` | `characterSwapHardVersion.js` | Key algorithmic application from Day 2026-11-21. |
| [Decreasing String](https://codeforces.com/problemset/problem/1886/C) | `Codeforces` | `1600` | `decreasingString.js` | Key algorithmic application from Day 2026-11-22. |
| [Phoenix and Distribution](https://codeforces.com/problemset/problem/1348/C) | `Codeforces` | `1600` | `phoenixAndDistribution.js` | Key algorithmic application from Day 2026-11-23. |
| [Shockers](https://codeforces.com/problemset/problem/906/A) | `Codeforces` | `1600` | `shockers.js` | Key algorithmic application from Day 2026-11-23. |
| [Catch Overflow!](https://codeforces.com/problemset/problem/1175/B) | `Codeforces` | `1600` | `catchOverflow.js` | Key algorithmic application from Day 2026-11-24. |
| [Camp Schedule](https://codeforces.com/problemset/problem/1137/B) | `Codeforces` | `1600` | `campSchedule.js` | Key algorithmic application from Day 2026-11-24. |
| [Vitaly and Strings](https://codeforces.com/problemset/problem/518/A) | `Codeforces` | `1600` | `vitalyAndStrings.js` | Key algorithmic application from Day 2026-11-24. |
| [Petya and Exam](https://codeforces.com/problemset/problem/832/B) | `Codeforces` | `1600` | `petyaAndExam.js` | Key algorithmic application from Day 2026-11-25. |
| [Hockey](https://codeforces.com/problemset/problem/95/A) | `Codeforces` | `1600` | `hockey.js` | Key algorithmic application from Day 2026-11-25. |
| [Color with Occurrences](https://codeforces.com/problemset/problem/1714/D) | `Codeforces` | `1600` | `colorWithOccurrences.js` | Key algorithmic application from Day 2026-11-25. |
| [Remove Adjacent](https://codeforces.com/problemset/problem/1321/C) | `Codeforces` | `1600` | `removeAdjacent.js` | Key algorithmic application from Day 2026-11-26. |
| [Binary String Copying](https://codeforces.com/problemset/problem/1849/C) | `Codeforces` | `1600` | `binaryStringCopying.js` | Key algorithmic application from Day 2026-11-26. |
| [An impassioned circulation of affection](https://codeforces.com/problemset/problem/814/C) | `Codeforces` | `1600` | `anImpassionedCirculationOfAffection.js` | Key algorithmic application from Day 2026-11-26. |
| [Palindrome Pairs](https://codeforces.com/problemset/problem/1045/I) | `Codeforces` | `1600` | `palindromePairs.js` | Key algorithmic application from Day 2026-11-26. |
| [Another Problem on Strings](https://codeforces.com/problemset/problem/165/C) | `Codeforces` | `1600` | `anotherProblemOnStrings.js` | Key algorithmic application from Day 2026-11-26. |
| [Hard problem](https://codeforces.com/problemset/problem/706/C) | `Codeforces` | `1600` | `hardProblem.js` | Key algorithmic application from Day 2026-11-27. |
| [Making Anti-Palindromes](https://codeforces.com/problemset/problem/1822/E) | `Codeforces` | `1600` | `makingAntiPalindromes.js` | Key algorithmic application from Day 2026-11-27. |
| [Bill Total Value](https://codeforces.com/problemset/problem/727/B) | `Codeforces` | `1600` | `billTotalValue.js` | Key algorithmic application from Day 2026-11-27. |
| [Flexible String](https://codeforces.com/problemset/problem/1778/C) | `Codeforces` | `1600` | `flexibleString.js` | Key algorithmic application from Day 2026-11-28. |
| [Skibidus and Rizz](https://codeforces.com/problemset/problem/2065/E) | `Codeforces` | `1600` | `skibidusAndRizz.js` | Key algorithmic application from Day 2026-11-30. |
| [Hidden Word](https://codeforces.com/problemset/problem/725/C) | `Codeforces` | `1600` | `hiddenWord.js` | Key algorithmic application from Day 2026-11-30. |
| [Text Messaging](https://codeforces.com/problemset/problem/70/B) | `Codeforces` | `1600` | `textMessaging.js` | Key algorithmic application from Day 2026-11-29. |
| [Equal Frequencies](https://codeforces.com/problemset/problem/1781/C) | `Codeforces` | `1600` | `equalFrequencies.js` | Key algorithmic application from Day 2026-11-29. |
| [Game with String](https://codeforces.com/problemset/problem/930/B) | `Codeforces` | `1600` | `gameWithString.js` | Key algorithmic application from Day 2026-12-01. |
| [Sysadmin Bob](https://codeforces.com/problemset/problem/31/B) | `Codeforces` | `1500` | `sysadminBob.js` | Key algorithmic application from Day 2026-12-02. |
| [Title](https://codeforces.com/problemset/problem/59/C) | `Codeforces` | `1600` | `title.js` | Key algorithmic application from Day 2026-12-02. |
| [Say No to Palindromes](https://codeforces.com/problemset/problem/1555/D) | `Codeforces` | `1600` | `sayNoToPalindromes.js` | Key algorithmic application from Day 2026-12-03. |
| [Pasha and String](https://codeforces.com/problemset/problem/525/B) | `Codeforces` | `1400` | `pashaAndString.js` | Key algorithmic application from Day 2026-12-04. |
| [Message Transmission Error (easy version)](https://codeforces.com/problemset/problem/2010/C1) | `Codeforces` | `1400` | `messageTransmissionErrorEasyVersion.js` | Key algorithmic application from Day 2026-12-04. |
| [awoo's Favorite Problem](https://codeforces.com/problemset/problem/1697/C) | `Codeforces` | `1400` | `awooSFavoriteProblem.js` | Key algorithmic application from Day 2026-12-04. |
| [Palindromifier](https://codeforces.com/problemset/problem/1421/C) | `Codeforces` | `1400` | `palindromifier.js` | Key algorithmic application from Day 2026-12-05. |
| [Saraga](https://codeforces.com/problemset/problem/2045/C) | `Codeforces` | `1400` | `saraga.js` | Key algorithmic application from Day 2026-12-05. |
| [Unstable String](https://codeforces.com/problemset/problem/1535/C) | `Codeforces` | `1400` | `unstableString.js` | Key algorithmic application from Day 2026-12-06. |
| [Row Major](https://codeforces.com/problemset/problem/1844/D) | `Codeforces` | `1400` | `rowMajor.js` | Key algorithmic application from Day 2026-12-07. |
| [Masha and the Garland](https://codeforces.com/problemset/problem/2244/E) | `Codeforces` | `1400` | `mashaAndTheGarland.js` | Key algorithmic application from Day 2026-12-08. |
| [Sub-RBS (Easy Version)](https://codeforces.com/problemset/problem/2190/B1) | `Codeforces` | `1400` | `subRBSEasyVersion.js` | Key algorithmic application from Day 2026-12-08. |
| [Alphabet City](https://codeforces.com/problemset/problem/2181/A) | `Codeforces` | `1300` | `alphabetCity.js` | Key algorithmic application from Day 2026-12-08. |
| [The Text Splitting](https://codeforces.com/problemset/problem/612/A) | `Codeforces` | `1300` | `theTextSplitting.js` | Key algorithmic application from Day 2026-12-09. |
| [Obtain The String](https://codeforces.com/problemset/problem/1295/C) | `Codeforces` | `1600` | `obtainTheString.js` | Key algorithmic application from Day 2026-12-10. |
| [Password](https://codeforces.com/problemset/problem/126/B) | `Codeforces` | `1700` | `password.js` | Key algorithmic application from Day 2026-12-10. |
| [Prefix Flip (Hard Version)](https://codeforces.com/problemset/problem/1381/A2) | `Codeforces` | `1700` | `prefixFlipHardVersion.js` | Key algorithmic application from Day 2026-12-10. |
| [Spy-string](https://codeforces.com/problemset/problem/1360/F) | `Codeforces` | `1700` | `spyString.js` | Key algorithmic application from Day 2026-12-11. |
| [String Game](https://codeforces.com/problemset/problem/778/A) | `Codeforces` | `1700` | `stringGame778a.js` | Key algorithmic application from Day 2026-12-11. |
| [Tandem Repeats?](https://codeforces.com/problemset/problem/1948/D) | `Codeforces` | `1700` | `tandemRepeats.js` | Key algorithmic application from Day 2026-12-11. |
| [Peculiar Movie Preferences](https://codeforces.com/problemset/problem/1628/B) | `Codeforces` | `1700` | `peculiarMoviePreferences.js` | Key algorithmic application from Day 2026-12-11. |
| [Equivalent Strings](https://codeforces.com/problemset/problem/559/B) | `Codeforces` | `1700` | `equivalentStrings.js` | Key algorithmic application from Day 2026-12-11. |
| [Program](https://codeforces.com/problemset/problem/1473/D) | `Codeforces` | `1700` | `program.js` | Key algorithmic application from Day 2026-12-12. |
| [String Transformation 1](https://codeforces.com/problemset/problem/1383/A) | `Codeforces` | `1700` | `stringTransformation1.js` | Key algorithmic application from Day 2026-12-12. |
| [The Smallest String Concatenation](https://codeforces.com/problemset/problem/632/C) | `Codeforces` | `1700` | `theSmallestStringConcatenation.js` | Key algorithmic application from Day 2026-12-12. |
| [Novice's Mistake](https://codeforces.com/problemset/problem/1992/E) | `Codeforces` | `1700` | `noviceSMistake.js` | Key algorithmic application from Day 2026-12-12. |
| [Long Beautiful Integer](https://codeforces.com/problemset/problem/1268/A) | `Codeforces` | `1700` | `longBeautifulInteger.js` | Key algorithmic application from Day 2026-12-13. |
| [Periodic integer number](https://codeforces.com/problemset/problem/1219/C) | `Codeforces` | `1700` | `periodicIntegerNumber.js` | Key algorithmic application from Day 2026-12-13. |
| [Correct Bracket Sequence Editor](https://codeforces.com/problemset/problem/670/E) | `Codeforces` | `1700` | `correctBracketSequenceEditor.js` | Key algorithmic application from Day 2026-12-13. |
| [Serval and Parenthesis Sequence](https://codeforces.com/problemset/problem/1153/C) | `Codeforces` | `1700` | `servalAndParenthesisSequence.js` | Key algorithmic application from Day 2026-12-13. |
| [Smallest Balanced Split Queries](https://leetcode.com/problems/smallest-balanced-split-queries/) | `LeetCode` | `Hard` | `smallestBalancedSplitQueries.js` | Only 351 distinct letter ranges exist, so memoize per range. For a range, f(i) = leftDistinct - rightDistinct is nondecreasing and only jumps at first/last occurrences, so the smallest zero lies in {0, first[c], last[c]}: O(351 * 52 * 26) total, independent of q. |
| [Promising String (easy version)](https://codeforces.com/problemset/problem/1660/F1) | `Codeforces` | `1700` | `promisingStringEasyVersion.js` | Key algorithmic application from Day 2026-12-14. |
| [Wizards and Minimal Spell](https://codeforces.com/problemset/problem/168/B) | `Codeforces` | `1700` | `wizardsAndMinimalSpell.js` | Key algorithmic application from Day 2026-12-15. |
| [Corporation Mail](https://codeforces.com/problemset/problem/56/C) | `Codeforces` | `1700` | `corporationMail.js` | Key algorithmic application from Day 2026-12-15. |
| [Sequence Formatting](https://codeforces.com/problemset/problem/81/B) | `Codeforces` | `1700` | `sequenceFormatting.js` | Key algorithmic application from Day 2026-12-15. |
| [No to Palindromes!](https://codeforces.com/problemset/problem/464/A) | `Codeforces` | `1700` | `noToPalindromes.js` | Key algorithmic application from Day 2026-12-15. |
| [Hacking Cypher](https://codeforces.com/problemset/problem/490/C) | `Codeforces` | `1700` | `hackingCypher.js` | Key algorithmic application from Day 2026-12-16. |
| [Message Transmission Error (hard version)](https://codeforces.com/problemset/problem/2010/C2) | `Codeforces` | `1700` | `messageTransmissionErrorHardVersion.js` | Key algorithmic application from Day 2026-12-16. |
| [Minimal string](https://codeforces.com/problemset/problem/797/C) | `Codeforces` | `1700` | `minimalString.js` | Key algorithmic application from Day 2026-12-16. |
| [Catching Cheaters](https://codeforces.com/problemset/problem/1446/B) | `Codeforces` | `1800` | `catchingCheaters.js` | Key algorithmic application from Day 2026-12-16. |
| [Marina and Vasya](https://codeforces.com/problemset/problem/584/C) | `Codeforces` | `1700` | `marinaAndVasya.js` | Key algorithmic application from Day 2026-12-17. |
| [Manipulating History](https://codeforces.com/problemset/problem/1688/C) | `Codeforces` | `1700` | `manipulatingHistory.js` | Key algorithmic application from Day 2026-12-17. |
| [Balanced Ternary String](https://codeforces.com/problemset/problem/1102/D) | `Codeforces` | `1500` | `balancedTernaryString.js` | Key algorithmic application from Day 2026-12-17. |
| [Cloud of Hashtags](https://codeforces.com/problemset/problem/777/D) | `Codeforces` | `1800` | `cloudOfHashtags.js` | Key algorithmic application from Day 2026-12-17. |
| [Good Substrings](https://codeforces.com/problemset/problem/2276/E) | `Codeforces` | `1800` | `goodSubstrings.js` | Key algorithmic application from Day 2026-12-18. |
| [Dr. Agos's Dark Mode](https://codeforces.com/problemset/problem/2264/D) | `Codeforces` | `1900` | `drAgosSDarkMode.js` | Key algorithmic application from Day 2026-12-18. |
| [Substring Game in the Lesson](https://codeforces.com/problemset/problem/1220/C) | `Codeforces` | `1300` | `substringGameInTheLesson.js` | Key algorithmic application from Day 2026-12-18. |
| [Substring Removal](https://codeforces.com/problemset/problem/1096/B) | `Codeforces` | `1300` | `substringRemoval.js` | Key algorithmic application from Day 2026-12-18. |
| [Homecoming](https://codeforces.com/problemset/problem/1315/B) | `Codeforces` | `1300` | `homecoming.js` | Key algorithmic application from Day 2026-12-18. |
| [Kevin and Binary Strings](https://codeforces.com/problemset/problem/2048/C) | `Codeforces` | `1200` | `kevinAndBinaryStrings.js` | Key algorithmic application from Day 2026-12-19. |
| [Two Digit Strings](https://codeforces.com/problemset/problem/2242/D) | `Codeforces` | `1600` | `twoDigitStrings.js` | Key algorithmic application from Day 2026-12-20. |
| [Sponsor of Your Problems](https://codeforces.com/problemset/problem/2121/E) | `Codeforces` | `1500` | `sponsorOfYourProblems.js` | Key algorithmic application from Day 2026-12-22. |
| [Digital string maximization](https://codeforces.com/problemset/problem/2050/D) | `Codeforces` | `1300` | `digitalStringMaximization.js` | Key algorithmic application from Day 2026-12-23. |
| [Sort](https://codeforces.com/problemset/problem/1996/C) | `Codeforces` | `1200` | `sort.js` | Key algorithmic application from Day 2026-12-23. |
| [Nearly Shortest Repeating Substring](https://codeforces.com/problemset/problem/1950/E) | `Codeforces` | `1500` | `nearlyShortestRepeatingSubstring.js` | Key algorithmic application from Day 2026-12-23. |
| [Did We Get Everything Covered?](https://codeforces.com/problemset/problem/1924/A) | `Codeforces` | `1500` | `didWeGetEverythingCovered.js` | Key algorithmic application from Day 2026-12-23. |
| [Strong Password](https://codeforces.com/problemset/problem/1845/C) | `Codeforces` | `1400` | `strongPassword.js` | Key algorithmic application from Day 2026-12-24. |
| [Game with Reversing](https://codeforces.com/problemset/problem/1834/C) | `Codeforces` | `1200` | `gameWithReversing.js` | Key algorithmic application from Day 2026-12-24. |
| [Diverse String](https://codeforces.com/problemset/problem/2285/B) | `Codeforces` | `1100` | `diverseString.js` | Key algorithmic application from Day 2026-12-25. |
| [Always Changing](https://codeforces.com/problemset/problem/2252/B) | `Codeforces` | `1100` | `alwaysChanging.js` | Key algorithmic application from Day 2026-12-25. |
| [Medical Parity](https://codeforces.com/problemset/problem/2181/M) | `Codeforces` | `1700` | `medicalParity.js` | Key algorithmic application from Day 2026-12-26. |
| [Unpleasant Strings](https://codeforces.com/problemset/problem/2104/E) | `Codeforces` | `1700` | `unpleasantStrings.js` | Key algorithmic application from Day 2026-12-27. |
| [Tung Tung Sahur](https://codeforces.com/problemset/problem/2094/D) | `Codeforces` | `1100` | `tungTungSahur.js` | Key algorithmic application from Day 2026-12-27. |
| [Even String](https://codeforces.com/problemset/problem/2086/D) | `Codeforces` | `1700` | `evenString.js` | Key algorithmic application from Day 2026-12-27. |
| [Letters Down](https://codeforces.com/problemset/problem/2290/D) | `Codeforces` | `1100` | `lettersDown.js` | Key algorithmic application from Day 2026-12-28. |
| [Replacement](https://codeforces.com/problemset/problem/2029/B) | `Codeforces` | `1100` | `replacement2.js` | Key algorithmic application from Day 2026-12-28. |
| [Slavic's Exam](https://codeforces.com/problemset/problem/1999/D) | `Codeforces` | `1100` | `slavicSExam.js` | Key algorithmic application from Day 2026-12-28. |
| [Binary Cut](https://codeforces.com/problemset/problem/1971/D) | `Codeforces` | `1100` | `binaryCut.js` | Key algorithmic application from Day 2026-12-29. |
| [Erase First or Second Letter](https://codeforces.com/problemset/problem/1917/B) | `Codeforces` | `1100` | `eraseFirstOrSecondLetter.js` | Key algorithmic application from Day 2026-12-29. |
| [Largest Subsequence](https://codeforces.com/problemset/problem/1905/C) | `Codeforces` | `1400` | `largestSubsequence2.js` | Key algorithmic application from Day 2026-12-29. |
| [Ooowl](https://codeforces.com/problemset/problem/2302/A) | `Codeforces` | `1100` | `ooowl.js` | Key algorithmic application from Day 2026-12-30. |
| [Swap and Reverse](https://codeforces.com/problemset/problem/1864/B) | `Codeforces` | `1100` | `swapAndReverse.js` | Key algorithmic application from Day 2026-12-30. |
| [JoJo's Incredible Adventures](https://codeforces.com/problemset/problem/1820/B) | `Codeforces` | `1100` | `jojoSIncredibleAdventures.js` | Key algorithmic application from Day 2026-12-31. |
| [Double Lexicographically Minimum](https://codeforces.com/problemset/problem/1799/C) | `Codeforces` | `1700` | `doubleLexicographicallyMinimum.js` | Key algorithmic application from Day 2026-12-31. |


## 7. Common Pitfalls & Anti-Patterns
- **Regex Re-Compilation:** Creating `new RegExp(...)` inside a loop is slow. Pre-compile regexes outside loops.
- **Char Code Range:** Remember `'A'` is 65, `'a'` is 97, `'0'` is 48.
