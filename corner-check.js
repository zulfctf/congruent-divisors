'use strict';
// Directly compare reduced ratios in the three corners and centre.
// Usage: node corner-check.js [maximum modulus F]
const top=Number(process.argv[2]||10000000);
function check(z){if(!z)throw Error('failed corner test');}
check(Number.isInteger(top)&&top>=31&&top<=10000000);
const comp=new Uint8Array(top+1),spf=new Uint32Array(1+Math.floor((top+1)/4));
for(let n=2;n<=top;n++)if(!comp[n]){
  for(let k=n*n;k<=top;k+=n)comp[k]=1;
  for(let k=n;k<spf.length;k+=n)if(!spf[k])spf[k]=n;
}
function gcd(a,b){while(b)[a,b]=[b,a%b];return a;}
function div(m){
  const ds=[1];
  while(m>1){
    const p=spf[m],n=ds.length;
    let z=1;
    while(m%p===0){
      m/=p;z*=p;
      for(let k=0;k<n;k++)ds.push(z*ds[k]);
    }
  }
  return ds;
}
const out={primes:0,triples:0,cornerPairs:0,boundary:0,deeper:0,centralPairs:[]};
for(let F=3;F<=top;F+=4)if(!comp[F]){
  const M=(F+1)/4,classes=new Map();
  out.primes++;
  for(const s of div(M))for(const i of div(M/s)){
    const c=M/(s*i);
    if(gcd(c,i)!==1)continue;
    out.triples++;
    const A=i>1&&c>1&&16*(i*c)**2<=F;
    const B=16*(i*s)**2<=F;
    const C=16*(c*s)**2<=F;
    const Z=i*i<M&&c*c<M&&s*s<M;
    const corner=A||B||C,r=4*i*i*s%F;
    check((r*c-i)%F===0);
    const item={s,i,c,corner,Z,B,C};
    if(classes.has(r)){
      const t=classes.get(r);
      check(t!==null);classes.set(r,null);
      if(corner&&t.corner)out.cornerPairs++;
      let [a,b]=i<c?[item,t]:[t,item];
      check(a.i<a.c&&b.i>b.c&&a.i===b.c);
      const R=a.i,W=a.c/(4*b.s);
      check(Number.isInteger(W)&&b.i===4*a.s*W);
      check(a.c*b.i-R*R===F);
      if(R===1)out.boundary++;else out.deeper++;
      check(a.Z===(R>1&&a.s>4*b.s));
      check(b.Z===(R>1&&b.s>4*a.s));
      if(a.Z||b.Z){
        check(a.Z?b.C:a.B);
        out.centralPairs.push([F,a.s,b.s,R,W]);
      }
    }else classes.set(r,item);
  }
}
check(!out.cornerPairs);
console.log(out);
