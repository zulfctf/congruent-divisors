'use strict';
// node fixed-factor-check.js [bound]. No dependencies.
// Enumerate divisors of M^2 directly, independently of the descent.
const limit=Number(process.argv[2]||500000);
function check(ok){if(!ok)throw Error('check failed');}
check(Number.isInteger(limit)&&limit>=1&&limit<=2000000);
function gcd(a,b){return b?gcd(b,a%b):a;}
const least=new Uint32Array(limit+1);
for(let q=2;q<=limit;q++)if(!least[q])
  for(let k=q;k<=limit;k+=q)if(!least[k])least[k]=q;
function div(n,power){
  const d=[1];
  while(n>1){
    const p=least[n],len=d.length;
    let e=0;
    while(n%p===0){n/=p;e++;}
    for(let k=1,q=p;k<=power*e;k++,q*=p)
      for(let i=0;i<len;i++)d.push(d[i]*q);
  }
  return d;
}
// Predictions for non-boundary depths. Depth zero is checked separately.
const predicted=new Map();
for(let w=1;1024*w*w*w<=limit;w++){
  let R=1,W=1;
  for(let m=1;;m++){
    R+=16*w*W;W+=R;
    const M=4*w*R*W;
    if(M>limit)break;
    const F=4*M-1;
    const list=predicted.get(M)||[];
    for(const s of div(w,1)){
      const t=w/s,c=4*t*W,y=4*s*W;
      check(gcd(c,R)===1&&gcd(y,R)===1&&c*y-R*R===F);
      list.push([R*R*s,y*y*t,m]);
    }
    predicted.set(M,list);
  }
}
let pairs=0,boundary=0,nontrivial=0,divisors=0,classes=0;
const example=[],freq={};
const D=[],seen=new Float64Array(4*limit),stamp=new Uint32Array(4*limit);
for(let M=1;M<=limit;M++){
  const F=4*M-1;
  D.length=0;
  for(const d of div(M,2)){
    divisors++;
    const a=d%F;
    if(stamp[a]===M){
      const e=seen[a];
      check(e>0); // no third divisor can share the residue
      seen[a]=-1;
      D.push([Math.min(d,e),Math.max(d,e)]);
      pairs++;
    }else{stamp[a]=M;seen[a]=d;classes++;}
  }
  const want=predicted.get(M)||[];
  if(M%4===0)for(const s of div(M/4,1))want.push([s,4*M*s,0]);
  check(want.length===D.length);
  for(const [lo,hi,m] of want){
    check(D.some(([a,b])=>a===lo&&b===hi));
    freq[m]=(freq[m]||0)+1;
    if(m===0)boundary++;
    else {
      nontrivial++;
      if(example.length<4||m>=2)example.push({M,F,lo,hi,m});
    }
  }
  check(new Set(want.map(x=>x[0])).size===want.length);
}
check(classes+pairs===divisors&&boundary+nontrivial===pairs);
console.log({limit,divisors,classes,pairs,boundary,nontrivial,freq,example});
// Verify the three-given-parameter constructor and the descent well beyond
// the enumerated range, using unrestricted integer arithmetic.
let deep=0;
for(let s=1n;s<=12n;s++)for(let t=1n;t<=12n;t++){
  let R=1n,W=1n;
  for(let m=0;m<=24;m++){
    const c=4n*t*W,y=4n*s*W,F=4n*c*R*s-1n;
    check(c*y-R*R===F&&gcd(c,R)===1n&&gcd(y,R)===1n);
    let a=c,b=R,u=y,v=R,h=s,l=t;
    for(let n=0;n<=2*m;n++){
      const next=a-4n*l*b,nv=u-4n*h*v;
      check(a*v*h===b*u*l&&b*v-next*u===(n%2?-1n:1n));
      check(n===2*m?(next===0n&&nv===0n&&b===1n&&v===1n):(next>0n&&nv>0n));
      [a,b,u,v,h,l]=[b,next,v,nv,l,h];
    }
    deep++;
    R+=16n*s*t*W;W+=R;
  }
}
console.log({deep});
