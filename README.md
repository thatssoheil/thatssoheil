# Soheil Fakour

**I build software and the systems that build software.**

*An abundance of capability, governed by an economy of taste.*

I'm a frontend engineer. I work on the details people notice when software gets them wrong, like what disappears when you reject an edit.

## Field note: what should “reject” undo?

In [Plate](https://github.com/udecode/plate/pull/5477), a suggestion could insert text and an inline element together. Rejecting it sometimes kept the element and deleted the next piece of the author's original text.

The editor remembered **where** the element was. Removing the inserted text changed that address. My fix matched **what** belonged to the suggestion instead. [See the fix I co-authored for Plate 53.](https://github.com/udecode/plate/pull/5481)

That's the kind of check I want a coding agent to learn: **after you undo a suggestion, is the author's work still intact?**

## How I work

I give agents a narrow task and a way to prove it worked. Then I separate two reviews: does the change fit the codebase, and does it solve the right problem? My favorite question comes last: *What did the code decide that nobody asked it to?*

Two more fixes I contributed:

- [DuckDB](https://github.com/duckdb/duckdb/pull/25142): `list_sort` put 31 days before one month. I made it use the same interval rules as `ORDER BY`.
- [Hermes Agent](https://github.com/NousResearch/hermes-agent/commit/1dc3edf627580945795497123724ca26159136b6): Refreshing one terminal could undo another's work. I changed the order so all terminals clear their shared glyph cache before any of them redraw.

## Questions I build things to answer

- [Music discovery](https://github.com/thatssoheil/spotify): What do my skips and replays say about my taste that my favorite genres miss?
- [Market research](https://github.com/thatssoheil/crypto-macro-analysis): When a trading rule softens a crash, how much of the recovery does it miss?

[Website](https://thatssoheil.website) · [Resume](https://thatssoheil.website/resume) · [Email](mailto:soheil.fakour@gmail.com) · [LinkedIn](https://linkedin.com/in/soheilfakour)

## Playground

The projects use live data and explain how each works.

- [Tokenized assets tracker](https://dev.preview.thatssoheil.website/playground/rwa): the real-world-asset sector as it actually trades, refreshed about every 30 minutes.
- [BTC and ETH macro notes](https://dev.preview.thatssoheil.website/playground/macro): a weekly regime read from a backtested macro model.
