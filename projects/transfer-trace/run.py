"""Generate a self-contained investigation report and benchmark."""
import argparse
import csv
import json
from dataclasses import asdict
from pathlib import Path
from detector import investigate, dollar_baseline, evaluate
from simulator import simulate

BUDGET = 20


def run(seed, output):
    rows, labels = simulate(seed)
    cases = investigate(rows)
    graph = evaluate([c['account'] for c in cases], labels, BUDGET)
    baseline = evaluate(dollar_baseline(rows), labels, BUDGET)
    sample = []
    for case in cases[:BUDGET]:
        sample.append({**case, 'receipts': [asdict(t) for t in case['receipts']],
                       'payment': asdict(case['payment'])})
    payload = dict(seed=seed, transfers=len(rows), accounts=len({a for t in rows for a in (t.source,t.target)}),
                   rings=len(labels), graph=graph, baseline=baseline, cases=sample, budget=BUDGET)
    output.mkdir(exist_ok=True, parents=True)
    template = Path(__file__).with_name('report_template.html').read_text()
    (output / 'Transfer_Trace.html').write_text(template.replace('/*PAYLOAD*/null', json.dumps(payload)))
    with (output / 'benchmark.csv').open('w', newline='') as f:
        writer = csv.writer(f)
        writer.writerow(['seed', 'method', 'total_rings', 'alerts_reviewed', 'distinct_rings_found', 'false_alerts'])
        for trial in range(seed, seed + 5):
            ledger, truth = simulate(trial)
            for method, ranked in [('network', [c['account'] for c in investigate(ledger)]),
                                   ('dollar', dollar_baseline(ledger))]:
                result = evaluate(ranked, truth, BUDGET)
                writer.writerow([trial, method, len(truth), result['reviewed'], result['found'], result['false']])
    return graph, baseline


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--seed', type=int, default=42)
    parser.add_argument('--output', type=Path, default=Path('output'))
    args = parser.parse_args()
    print(run(args.seed, args.output))
