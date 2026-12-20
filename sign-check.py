"""Direct tests for the sign theorem. Python 3.9+, standard library only."""
from collections import Counter
from math import gcd, isqrt, prod

if not __debug__:
    raise RuntimeError("Run without -O")


def threshold(t):
    i, c, h = t
    return min(i*h, c*h, i*c if min(i, c) > 1 else i*c*h+1)


def has_two_primes(n):
    for d in range(2, isqrt(n)+1):
        if n % d == 0:
            while n % d == 0:
                n //= d
            return n > 1
    return False


def check_pair(b, M, eps, a, z, stats):
    F = b*M-eps
    assert prod(a) == prod(z) == M
    if a[0] > a[1]:
        a, z = z, a
    i, c, h = a
    j, d, k = z
    assert i < c and j > d and gcd(i,c) == gcd(j,d) == 1
    assert c*j-i*d == F
    cutoff = max(threshold(a), threshold(z))
    visible = (b*cutoff)**2 <= F
    if eps == 1:
        stats['minus'] += 1
        assert i == d and cutoff == i*max(h,k)
        assert visible == (i > 1 and h == k)
        if visible:
            stats['minus_inside'] += 1
            assert (c-i)*(c+i) == F and gcd(c-i,c+i) <= 2 < c-i
            if F <= 10**7:
                assert has_two_primes(F)
            if F % 2 == 0:
                stats['inside_even'] += 1
    else:
        stats['plus'] += 1
        assert c == j and cutoff == i*h == d*k and visible
    assert threshold(a) == i*h and threshold(z) == d*k


def direct(N, B):
    rows = [[] for _ in range(N+1)]
    for i in range(1, N+1):
        for c in range(1, N//i+1):
            if gcd(i,c) != 1:
                continue
            for h in range(1, N//(i*c)+1):
                rows[i*c*h].append((i,c,h))
    stats = Counter()
    for b in range(2, B+1):
        for M in range(1, N+1):
            for eps in (1,-1):
                F = b*M-eps
                stats['cases'] += 1
                if F == 1:
                    assert rows[M] == [(1,1,1)]
                    continue
                seen = {}
                for t in rows[M]:
                    i,c,h = t
                    r = i*pow(c,-1,F) % F
                    if r in seen:
                        assert seen[r] is not None
                        check_pair(b, M, eps, seen[r], t, stats)
                        seen[r] = None
                    else:
                        seen[r] = t
    print('direct', sorted(stats.items()))


def stress():
    # Exercise unbalanced splits, even moduli and large exact integers.
    n = 0
    for b in (2,3,4,5,8,17,32,101):
        for s,t in ((1,1),(2,2),(3,3),(1,101),(101,1),(32,33),(33,32),(17,17)):
            R = W = 1
            for m in range(9):
                T = R+b*b*s*t*W
                check_pair(b,b*s*t*R*W,1,(R,b*t*W,s),(b*s*W,R,t),Counter())
                check_pair(b,b*s*t*W*T,-1,(b*s*W,T,t),(T,b*t*W,s),Counter())
                n += 2
                R,W = T,W+T
    print('stress', n)


if __name__ == '__main__':
    direct(12000,32)
    stress()
    assert all(6481 % d for d in range(2, isqrt(6481)+1))
    check_pair(4,1620,-1,(4,81,5),(81,20,1),Counter())
    # At the preceding integer cutoff neither member has entered.
    assert threshold((4,81,5)) == threshold((81,20,1)) == 20
