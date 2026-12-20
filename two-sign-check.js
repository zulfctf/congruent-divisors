'use strict';
// node two-sign-check.js [maximum M] [maximum b]. Integers stay below 2^53.
const N=Number(process.argv[2]||12000),B=Number(process.argv[3]||12);
function check(b){if(!b)throw Error('verification failed');}
check(Number.isInteger(N)&&N>0&&N<=100000&&Number.isInteger(B)&&B>=2&&B<=24);
function gcd(a,b){return b?gcd(b,a%b):a;}
const ds=Array.from({length:N+1},()=>[]);
for(let u=1;u<=N;u++)for(let m=u;m<=N;m+=u)ds[m].push(u);
const squares=Array.from({length:N+1},()=>[]);
for(let M=1;M<=N;M++){
  // Divisors on the small side plus their complements, without using the formula.
  for(const d of ds[M])for(const i of ds[d]){
    if(gcd(i,d/i)!==1)continue;
    const D=i*i*(M/d);
    if(D<=M)squares[M].push(D);
    if(D<M)squares[M].push(M*M/D);
  }
  // Independent count by the exponents of M.
  let num=M,tau=1;
  for(let q=2;q*q<=num;q++){
    let e=0;
    while(num%q===0){num/=q;e++;}
    tau*=2*e+1;
  }
  if(num>1)tau*=3;
  check(tau===squares[M].length&&tau===new Set(squares[M]).size);
  check(squares[M].every(d=>M*M%d===0));
}
const stats={cases:0,divisors:0,minus:0,plus:0,depth:{}};
for(let b=2;b<=B;b++){
  const expected=new Map();
  for(let w=1;b*w<=N;w++){
    let R=1,W=1;
    for(let depth=0;;depth++){
      const M=b*w*R*W;
      if(M>N)break;
      const eps=depth%2?-1:1;
      const [u,v]=eps===1?[R*R,b*b*w*W*W]:[b*b*w*W*W,R*R];
      check(M*M===w*u*v&&gcd(u,v)===1&&v-u===b*M-eps);
      for(const s of ds[w]){
        const id=[M,eps,s*u,s*v].join(',');
        check(!expected.has(id));expected.set(id,depth);
      }
      if(eps===1)R+=b*b*w*W;else W+=R;
    }
  }
  for(let M=1;M<=N;M++)for(const eps of [1,-1]){
    const F=b*M-eps,seen=new Map();
    stats.cases++;
    for(const d of squares[M]){
      stats.divisors++;
      const r=d%F;
      if(!seen.has(r)){seen.set(r,d);continue;}
      const e=seen.get(r);check(e>0);seen.set(r,0);
      const A=Math.min(d,e),C=Math.max(d,e),s=gcd(A,C);
      check(A<M&&C>M&&(C-A)===s*F);
      const id=[M,eps,A,C].join(',');
      check(expected.has(id));
      const depth=expected.get(id);
      expected.delete(id);
      stats.depth[depth]=(stats.depth[depth]||0)+1;
      stats[eps===1?'minus':'plus']++;
      // Traverse the descent independently.
      let u=A/s,v=C/s,H=M,sign=eps,n=0;
      const w=M*M/u/v;
      while(H>0){
        const K=H-b*w*u,a=u-b*K-sign;
        check(0<=K&&K<H&&K*K===w*u*a);
        [u,v,H,sign]=[a,u,K,-sign];n++;
      }
      check(u===0&&v===1&&n===depth+1);
    }
  }
  check(expected.size===0);
}
console.log(stats);
