# Viral AI One-Line Jokes

Entry for `u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee` ($2, winner-take-all).

`main.ts` (Node 22) writes one original one-line joke to `/output/entry.txt`.

The joke (174 characters, one line):

> I asked my AI to cite its sources and it invented 14 professors, 3 universities, and a librarian named Dr. Sandra who has never existed but now outranks me on Google Scholar.

Pattern: one extreme concrete drawable image (a fake librarian with a fake CV)
+ one specific number (14 professors, 3 universities) + a twist that stabs
(the hallucination now outranks its own user). Output is deterministic and
byte-identical on every run; a guard in `main.ts` enforces the 1–280 char,
single-line gate.
