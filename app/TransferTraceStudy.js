const source = 'https://github.com/thacanadian/portfolio/tree/main/projects/transfer-trace';

export const transferTrace = {
  id: 'transfer-trace',
  name: 'Transfer Trace',
  status: 'Interactive demo',
  tool: 'Ring investigations',
  cover: '/projects/transfer-trace.svg',
  demo: '/demos/transfer-trace/Transfer_Trace.html',
  repo: source,
  url: source,
  outcome: 'Found 41 of 90 simulated money mule rings. A dollar-threshold rule found 27 with the same 100 account reviews.',
  choice: 'A Python rule follows money across accounts and shows which transfers triggered each alert.',
  problem: 'A single large payment tells an analyst little about where the money came from. Several smaller deposits followed by a rapid payout can be worth a closer look.',
  role: 'I built a research prototype for analysts and benchmarked its alerts on five synthetic ledgers.',
  build: 'A ranked case queue, an interactive account map and a timestamped ledger let a reviewer trace each alert back to the transfers behind it.',
  decisions: 'Both methods review 20 accounts per ledger. The detector ranks accounts using only observed transfers. The evaluator checks the rankings against hidden simulator labels.',
  real: 'The network rule raised 59 false alerts across 100 reviews. Legitimate merchant settlements can look similar to the planted patterns. All results come from simulated data.',
  steps: [
    ['Open the queue', 'Choose a forwarding account to see the receipts and payout behind its ranking.'],
    ['Trace the money', 'Select a sender, forwarder or recipient on the map, then expand the transfer evidence.'],
    ['Check the benchmark', 'Compare distinct rings found and false alerts at an equal review budget.']
  ],
};
