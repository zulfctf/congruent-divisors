# Congruent divisors of a square

**Syed Ali Hyder** · Mathematical preprint · Six pages · [Release v1.0](https://github.com/zulfctf/congruent-divisors/releases/tag/v1.0)

[Read the paper](https://github.com/zulfctf/congruent-divisors/blob/v1.0/congruent-divisors.pdf) · [Download PDF](https://github.com/zulfctf/congruent-divisors/releases/download/v1.0/congruent-divisors.pdf) · [Verification package](https://github.com/zulfctf/congruent-divisors/archive/refs/tags/v1.0.zip) · [Cite this work](#citation)

## What the paper proves

When can two distinct positive divisors of $M^2$ agree modulo $bM-1$ or $bM+1$? For example, $80$ and $6561$ both divide $1620^2$, and their difference is the prime $6481=4\cdot1620+1$.

Theorem 1 classifies these pairs by a recurrence that alternates the sign. Theorem 3 gives the first cutoff at which both associated triples occur in the union of three Type II sieve regions. The sign matters at $X=\sqrt F/b$. For a prime power $F=bM-1$ the classes in the union are distinct. For $F=bM+1$ every coincident pair is present by that cutoff.

The proofs are unconditional and self-contained with respect to the computations. This result concerns repetitions among congruences. The Erdős–Straus conjecture remains open in this work.

## Citation

Hyder, Syed Ali (2026). *Congruent divisors of a square*. Preprint, v1.0. [GitHub release](https://github.com/zulfctf/congruent-divisors/releases/tag/v1.0).

The manuscript header says **Revision 2**. The PDF in **v1.0** is that revision with the author byline. [CITATION.cff](CITATION.cff) provides a machine-readable citation for the paper and identifies the verification programs separately.

## Reproduce Section 9

For the fixed inputs used in the paper, download the [v1.0 source archive](https://github.com/zulfctf/congruent-divisors/archive/refs/tags/v1.0.zip), extract it and open the folder containing [verify.py](verify.py). Python 3.9+ suffices for the first command. The second also requires Node.js 20+. Both run offline with no third-party packages.

~~~sh
python verify.py --quick
python verify.py
~~~

The quick check validates the file hashes and enumerates the pairs and entry thresholds for three small examples. A full run ends with `PASS all four computations in Section 9`. Run Python without the `-O` flag.

| Check | Range | Expected result |
|---|---|---|
| [Two signs](two-sign-check.js) | $2\le b\le12$, $1\le M\le12000$ | 264,000 cases, 203,680 minus pairs and 334 plus pairs |
| [Fixed factor](fixed-factor-check.js) | $b=4$, minus sign, $M\le2{,}000{,}000$ | 161,230,030 divisors and 6,638,485 pairs |
| [Three regions](corner-check.js) | Prime $F=4M-1$ through ten million | 332,398 primes, zero collisions inside the union, four oriented centre overlaps |
| [Cutoffs](sign-check.py) | $2\le b\le32$, $1\le M\le12000$, both signs | 744,000 cases, 7 minus and 348 plus pairs in the union at the cutoff |

These finite checks can expose errors. The general claims depend on the proofs in the manuscript.

## Reading guide

- **Pages 1–3** give the descent, reconstruction and counting argument. A useful point to check is where coprimality of the original pair forces the terminal parameter to equal one.
- **Page 4** translates between divisors and reduced triples.
- **Page 5** derives the entry thresholds and the prime-power distinction. The example at 6481 illustrates the plus sign.
- **Page 6** compares the recurrence with the [coincidences of Bhattacharjee and Bhattacharya](https://github.com/anaxia-research/ErdosProblem1/blob/1cf6a9976e44fde1ed386fb9ceb3968e21371f8d/exceptional/paper/main.tex#L390-L403) and [Trybushnyi’s example](https://arxiv.org/pdf/2611.14167v2#page=17). The manuscript makes no priority claim.

A correction or earlier reference is welcome. Please identify the page, formula and relevant parameters.

## Optional PDF rebuild

The reference PDF was built with Tectonic 0.17.0. A first TeX build may need network access to fetch resources. Build separately so the frozen PDF stays intact.

~~~sh
mkdir rebuilt
tectonic --untrusted --keep-logs --outdir rebuilt congruent-divisors.tex
~~~

Build timestamps can vary. Compare text and page renderings. The v1.0 PDF has SHA-256 `809afda684d70225760f5243d864a29c334ad4e9a1cd30e8e23295f237726414`. Use [the tagged checksums](https://github.com/zulfctf/congruent-divisors/blob/v1.0/SHA256SUMS) for v1.0. The [current manifest](SHA256SUMS) also covers the citation file and updated documentation on the default branch.

The [anonymous review copy](https://github.com/zulfctf/congruent-divisors/tree/fa819e665308dd7ca4eab098b348f01c9462c888) is preserved. Release v1.0 adds the author byline and PDF metadata and moves the AI disclosure to page 6. The mathematical text and verification programs are unchanged.
