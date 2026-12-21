# Transfer Trace

An analyst can open a flagged forwarding account, follow money across its one-hop network, inspect exact transfers, and compare two methods under the same review budget. All account IDs, transfers and labels are synthetic.

## Try the investigation

Open the [live investigation](https://noahkrynicki-portfolio.vercel.app/demos/transfer-trace/Transfer_Trace.html), or run the command below and open `output/Transfer_Trace.html` locally. Pick a case, click the forwarding account or a sender, then expand **Transfer evidence**. The map groups repeat senders while the table preserves individual transactions. On phones use the review queue dropdown. The report works offline.

## Reproduce the benchmark

Requires Python 3.10+ and its standard library. From this directory run:

```sh
python run.py --seed 42 --output output
python -m unittest -v
```

The command writes the demo for the selected seed and a CSV covering that seed and its four successors. The generator creates a week of ordinary transfers, business settlements and planted mule-like forwarding patterns. Each seed contains 18 planted rings. Each ring has exactly one labeled forwarding account. Simulator labels are passed only to the evaluator.

## Scoring and evaluation

For each outgoing transfer, the detector looks back up to 90 minutes for earlier incoming transfers to the same account. It requires three distinct senders and an outgoing amount between 40% and 125% of those receipts. A candidate's score is:

```text
log2(1 + unique senders) × min(amount ratio, 1 / amount ratio)
                         / (1 + elapsed minutes / 90)
```

The highest-scoring window represents the account. The comparator flags outgoing transfers of at least $1,000 and ranks senders by their largest transfer. Both methods review up to 20 unique accounts per ledger. A hit requires the labeled forwarding account. The baseline and detector use the same transfers and tie-break by account ID.

Across seeds 42–46, the network rule found **41 of 90 rings** with **59 false alerts**. The dollar rule found **27 of 90** with **73 false alerts**. Each reviewed 100 accounts total. See [the benchmark results](benchmark.csv) for the per-seed counts.

## Scope

This is a demonstration of an explainable fan-in/forwarding alert. Matching amounts and timing cannot establish the origin of funds or criminal intent. Legitimate merchants create similar cash flows, and slow or fragmented payouts can be missed. Both the generator and the rule encode similar assumptions. The five seeds measure variability inside this simulator. They do not establish effectiveness on financial institution data. There is no customer data, trained model or external service.

## Project layout

- `simulator.py` generates transfers and separate evaluation labels.
- `detector.py` ranks cases and scores account-level reviews.
- `run.py` exports the interactive report and benchmark.
- `report_template.html` renders case evidence in the browser.
- `test_detector.py` checks time windows, ordering, review units and repeatability.
