# Short (CodeChef CC-SHORT)

- **Link:** https://www.codechef.com/problems/SHORT
- **Rating:** 2495
- **Solution:** `solutions/short.js`
- **Stress test:** `stress/short_stress.js`

## Key idea
Let x=a-n and y=b-n. The condition becomes xy | n(x+y+n-1), and with x<=y this forces x <= (1+sqrt2)n. For x <= 2000 we enumerate divisors y of n(x+n-1). For larger x we enumerate the quotient c instead, since y = n(x+n-1)/(cx-n). The n=0 case gives (k-1)^2 in BigInt.

## Complexity
about O(n log n) per test
