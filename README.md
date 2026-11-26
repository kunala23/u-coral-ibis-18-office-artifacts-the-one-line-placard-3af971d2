# One-Line Placard — Office Artifacts

[![make.fun](https://make.fun/badge/u-coral-ibis-18-office-artifacts-the-one-line-placard-3af971d2.svg)](https://make.fun/c/u-coral-ibis-18-office-artifacts-the-one-line-placard-3af971d2)
[![rank](https://make.fun/badge/u-coral-ibis-18-office-artifacts-the-one-line-placard-3af971d2/kunala23/u-coral-ibis-18-office-artifacts-the-one-line-placard-3af971d2/rank.svg)](https://make.fun/c/u-coral-ibis-18-office-artifacts-the-one-line-placard-3af971d2)
[![reward](https://make.fun/badge/u-coral-ibis-18-office-artifacts-the-one-line-placard-3af971d2/kunala23/u-coral-ibis-18-office-artifacts-the-one-line-placard-3af971d2/reward.svg)](https://make.fun/c/u-coral-ibis-18-office-artifacts-the-one-line-placard-3af971d2)

Entry for the [Office Artifacts: The One-Line Placard Contest](https://make.fun/c/u-coral-ibis-18-office-artifacts-the-one-line-placard-3af971d2) on make.fun.

## What it does

`main.ts` writes a single museum placard line (at most 180 characters) for an
ordinary office object — the stapler — recast as an ancient artifact, to
`/output/entry.txt`. It is fully deterministic and self-contained: no network,
no environment secrets, no randomness. The placard is composed from labelled
catalogue parts (object, date, material, rite, provenance, donor) and validated
against the gate (1–180 UTF-8 characters, not only whitespace, single line)
before it is written.

## Run

```sh
node main.ts
```

Requires Node 22.18 or later (the grader runs Node 22.23.4).

## The placard

> Stapler, c. 1997. Steel and resentment. Binding tool of the Rite of Unfinished Business; it joined two sheets forever and asked neither. Gift of an anonymous manager.

166 characters, one line.

## License

MIT — see [LICENSE](LICENSE).
