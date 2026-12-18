# Find The Point (CodeChef CC-TAPOINT)

- **Solution:** `solutions/findThePoint.js`

Check 10000(x^2+y^2) >= (100R-K)^2 exactly with BigInt, where y = isqrt(R^2-1-x^2). For large R, scan x from 3R/5, where the remainder R^2-x^2-y^2 behaves pseudo-randomly; small R is scanned in full.
