# Another Deli-ceilous problem! (CodeChef CC-DELICEIL)

- **Link:** https://www.codechef.com/problems/DELICEIL
- **Rating:** 2495
- **Solution:** `solutions/anotherDeliCeilousProblem.js`
- **Stress test:** `stress/anotherDeliCeilousProblem_stress.js`

## Key idea
ceil(X/a) takes O(sqrt X) distinct values over contiguous ranges of a. Answer the queries offline by sweeping the index and keeping a Fenwick tree of value counts. Each query is the difference of two prefix evaluations, each summing k * count(a in block_k).

## Complexity
O((N + Q sqrt X) log V)
