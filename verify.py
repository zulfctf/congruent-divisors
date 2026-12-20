"""Reproduce the checks for Congruent divisors of a square, revision 2."""
from pathlib import Path
from math import gcd, isqrt
from hashlib import sha256
import sys
import re
import subprocess
import argparse

ROOT = Path(__file__).resolve().parent
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--quick', action='store_true', help='check hashes and small examples in Python only')
args = parser.parse_args()


def require(ok, message):
    if not ok:
        raise SystemExit("FAIL " + message)


def small_examples():
    # Group actual divisors by residue, then recover the reduced triples.
    for M, F, D, E, cutoff in [(4,15,1,16,1),(1224,4895,289,5184,17),
                                 (1620,6481,80,6561,20)]:
        groups = {}
        for d in range(1, M+1):
            if M*M % d:
                continue
            for u in {d, M*M//d}:
                groups.setdefault(u%F, []).append(u)
        require(max(map(len,groups.values()))<=2, "triple collision")
        require(sorted(groups[D%F])==[D,E], "wrong pair")
        first = []
        for u in (D,E):
            g = gcd(u,M)
            i,c = u//g, M//g
            h = M//(i*c)
            require(i*c*h==M and i*i*h==u, "divisor dictionary")
            first.append(min([i*h,c*h]+([i*c] if min(i,c)>1 else [])))
        require(max(first)==cutoff, "entry threshold")
    require(all(6481%q for q in range(2,isqrt(6481)+1)), "6481 is not prime")


def run(cmd, expected):
    print("Running",Path(cmd[0]).name, *cmd[1:],flush=True)
    result = subprocess.run(cmd,cwd=ROOT,check=True,stdout=subprocess.PIPE,text=True)
    output = re.sub(r"\s+", "", result.stdout)
    for field in expected:
        require(field in output, "missing output " + field)
    print(result.stdout.strip())


for row in (ROOT/'SHA256SUMS').read_text('ascii').splitlines():
    digest,name = row.split('  ', 1)
    require(Path(name).name==name and sha256((ROOT/name).read_bytes()).hexdigest()==digest, name)
small_examples()
print("PASS file integrity and three direct examples")
if args.quick:
    sys.exit(0)
require(__debug__, "Use Python without -O")
run(['node','two-sign-check.js','12000','12'],['cases:264000,','minus:203680,','plus:334,'])
run(['node','fixed-factor-check.js','2000000'],['divisors:161230030,','pairs:6638485,',
    'boundary:6638449,',"'1':35,'2':1"])
run(['node','corner-check.js','10000000'],['primes:332398,','triples:37093810,',
    'cornerPairs:0,','deeper:4,','[531359,5,1,81,82]','[1442783,1,7,113,114]'])
run([sys.executable,'-B','sign-check.py'],["('cases',744000)","('minus',278739)",
    "('minus_inside',7)","('plus',348)","stress1152"])
print("PASS all four computations in Section 9")
