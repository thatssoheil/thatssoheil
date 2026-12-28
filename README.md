# Soheil Fakour

I’m a frontend engineer at [iToll](https://itoll.com/) in Tehran. I work on the web app drivers use to pay tolls, check fines and renew insurance. iToll has [over eight million registered users](https://itoll.com/annual-report-of-itoll-1404) in Iran.

Before iToll, I was the only frontend engineer on an eight-person team at [Climic](https://thatssoheil.website/resume). We built an app that drafts clinical notes from conversations between doctors and patients. I kept recordings in sync across browser tabs and made sure the doctor’s last edit was saved before sign-off.

## What I’m building

I build tools for reviewing code written by agents. Right now I’m working on the second pass. When an agent revises a patch, I want to see each review comment next to the change that addresses it and the evidence that it worked.

I used [Libforge](https://github.com/thatssoheil/libforge) to build [schemaflint](https://github.com/thatssoheil/schemaflint), a small JSON Schema validator. An independent review caught a bug in the date check. It accepted February 30 because it matched `YYYY-MM-DD`. [The fix](https://github.com/thatssoheil/schemaflint/commit/8df9a1a8d4fdf8a45cd179f3982250eba815c87f) includes a regression test for that date.

## Selected contributions

- [Hermes Agent](https://github.com/NousResearch/hermes-agent/commit/65e005d0e73ce00dd6337064c226d2bc5f0e7d33): Background agents can finish saving their transcripts after the parent session ends.
- [OpenNext for Cloudflare](https://github.com/opennextjs/opennextjs-cloudflare/pull/1289): Clearing several cache tags at once no longer leaves readers with stale pages.
- [Plate](https://github.com/udecode/plate/pull/5481): Co-authored the fix for an editor bug that could delete the author’s text when someone rejected a suggestion. [Original patch](https://github.com/udecode/plate/pull/5477).
- [DuckDB](https://github.com/duckdb/duckdb/pull/25142): `list_sort` and `ORDER BY` now agree on how to compare time intervals.

I also keep my [playlists under version control](https://github.com/thatssoheil/spotify). The [brief for Drift](https://github.com/thatssoheil/spotify/blob/6138f016d3855ba95d66bca5fd2c0d2adfaac65b/tools/lanes.json#L279) calls for “late-night horns, bowed strings, tape hiss”.

[Website](https://thatssoheil.website) · [Resume](https://thatssoheil.website/resume) · [Email](mailto:soheil.fakour@gmail.com) · [LinkedIn](https://linkedin.com/in/soheilfakour)

## Playground

The projects use live data and explain how each works.

- [Tokenized assets tracker](https://dev.preview.thatssoheil.website/playground/rwa): the real-world-asset sector as it actually trades, refreshed about every 30 minutes.
- [BTC and ETH macro notes](https://dev.preview.thatssoheil.website/playground/macro): a weekly regime read from a backtested macro model.
