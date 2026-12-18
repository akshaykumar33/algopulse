# Reverse Partition (Codeforces 2285D)

- **Link:** https://codeforces.com/problemset/problem/2285/D
- **Rating:** 1800
- **Solution:** `solutions/reversePartition.js`
- **Stress test:** `stress/reversePartition_stress.js`

## Key idea
p is special iff every cut q has P[q]+P[n-q]=S. With G good cuts the answer is C(G,m-1). An update a_i+=v shifts D[q]=P[q]+P[n-q]-S by v*(cnt-1), where cnt depends on which of three ranges q is in, so count D=0, v or -v per range with value-to-position lists.

## Complexity
O((n+q) log n)
