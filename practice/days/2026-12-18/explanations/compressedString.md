# Compressed String (CodeChef CC-TACHEMIS)

- **Link:** https://www.codechef.com/problems/TACHEMIS
- **Rating:** 2497
- **Solution:** `solutions/compressedString.js`
- **Stress test:** `stress/compressedString_stress.js`

## Key idea
Palindromes inside one run add L(L+1)/2. Any other palindrome is centred on a whole run, so run Manacher over (char, length) pairs. For a centre with radius r, each fully matched pair of runs adds its length, and the first mismatched pair adds min(lengths) if the characters agree. Use BigInt for L up to 1e9.

## Complexity
O(K) per test
