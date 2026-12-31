const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let idx = 0;

const nextInt = () => parseInt(input[idx++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = nextInt();
  for (let t = 0; t < T; t++) {
    const n = nextInt();
    const m = nextInt();
    const head = new Int32Array(n + 1).fill(-1);
    const to = new Int32Array(m * 2);
    const wt = new Float64Array(m * 2);
    const nxt = new Int32Array(m * 2);
    let ec = 0;

    for (let i = 0; i < m; i++) {
      const a = nextInt();
      const b = nextInt();
      const d = nextInt();
      to[ec] = b;
      wt[ec] = -d;
      nxt[ec] = head[a];
      head[a] = ec++;

      to[ec] = a;
      wt[ec] = d;
      nxt[ec] = head[b];
      head[b] = ec++;
    }

    const vis = new Uint8Array(n + 1);
    const pos = new Float64Array(n + 1);
    const queue = new Int32Array(n + 1);
    let ok = true;

    for (let i = 1; i <= n && ok; i++) {
      if (vis[i]) continue;
      let qh = 0;
      let qt = 0;
      vis[i] = 1;
      pos[i] = 0;
      queue[qt++] = i;
      while (qh < qt && ok) {
        const u = queue[qh++];
        const pu = pos[u];
        for (let e = head[u]; e !== -1; e = nxt[e]) {
          const v = to[e];
          const np = pu + wt[e];
          if (!vis[v]) {
            vis[v] = 1;
            pos[v] = np;
            queue[qt++] = v;
          } else if (pos[v] !== np) {
            ok = false;
            break;
          }
        }
      }
    }

    print(ok ? 'YES' : 'NO');
  }
}

solve();
printAll();
