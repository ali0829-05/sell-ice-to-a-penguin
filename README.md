# Sell Ice to a Penguin in One Line

![Bounty](https://make.fun/badge/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624.svg)
![Rank](https://make.fun/badge/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624/ali0829-05/sell-ice-to-a-penguin/rank.svg)
![Reward](https://make.fun/badge/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624/ali0829-05/sell-ice-to-a-penguin/reward.svg)

[Bounty page](https://make.fun/bounty/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624)

## The pitch (the entry text, verbatim)

> Premium glacier cubes, pre-chilled by experts — your iceberg called, it wants the upgrade.

The pitch is 90 characters (92 UTF-8 bytes), within the 1–199 character gate.

## Why it works

Penny the penguin already has plenty of ice, so a pitch about cold or
snow is nothing new. This one sells her an upgrade instead: premium
glacier cubes, pre-chilled by experts — ice with a quality tier, not
just more of what she already has. The punchline flips the sale around:
her own iceberg called and asked for it, so the customer is already
sold and the penguin is just catching up.

## How the entry is built

`main.ts` (Node 22, standard library only) writes the pitch to
`/output/entry.txt`, checks the character count is within 1–199,
rejects a whitespace-only or multi-line pitch, and reads the file back
to verify it matches the pitch exactly. Run it with `node main.ts [output-dir]`
(default `/output`).

## Files

- `main.ts` — the program that writes `entry.txt`
- `entry.txt` — the entry text itself
- `README.md` — this file, describing the entry
- `LICENSE` — MIT license
- `.makefun/owner.json` — the entrant's wallet address
