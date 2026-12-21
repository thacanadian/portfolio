"""Rank accounts from unlabeled transfers. All amounts are integer cents."""
from collections import defaultdict
from dataclasses import dataclass
from math import log2


@dataclass(frozen=True, slots=True)
class Transfer:
    minute: int
    source: str
    target: str
    cents: int


def investigate(transfers, window=90):
    """Return the strongest preceding fan-in window for each forwarding account."""
    incoming = defaultdict(list)
    strongest = {}
    # Equal timestamps have no known causal order. Only strictly earlier receipts count.
    for payment in sorted(transfers, key=lambda t: (t.minute, t.source, t.target, t.cents)):
        history = incoming[payment.source]
        history[:] = [t for t in history if payment.minute - t.minute <= window]
        receipts = [t for t in history if t.minute < payment.minute]
        senders = {t.source for t in receipts}
        total = sum(t.cents for t in receipts)
        if len(senders) >= 3 and total:
            ratio = payment.cents / total
            if 0.40 <= ratio <= 1.25:
                span = payment.minute - receipts[0].minute
                score = log2(1 + len(senders)) * min(ratio, 1 / ratio) / (1 + span / window)
                case = dict(account=payment.source, score=score, ratio=ratio, span=span,
                            senders=len(senders), received=total, receipts=receipts, payment=payment)
                if payment.source not in strongest or score > strongest[payment.source]['score']:
                    strongest[payment.source] = case
        incoming[payment.target].append(payment)
    return sorted(strongest.values(), key=lambda c: (-c['score'], c['account']))


def dollar_baseline(transfers, threshold=100_000):
    """Flag senders of transfers >= $1,000, ranked by largest single outgoing transfer."""
    peaks = defaultdict(int)
    for t in transfers:
        if t.cents >= threshold:
            peaks[t.source] = max(peaks[t.source], t.cents)
    return sorted(peaks, key=lambda account: (-peaks[account], account))


def evaluate(accounts, gateway_labels, budget):
    reviewed = list(dict.fromkeys(accounts))[:budget]
    hits = [gateway_labels[a] for a in reviewed if a in gateway_labels]
    return dict(reviewed=len(reviewed), found=len(set(hits)), false=len(reviewed) - len(hits))
