"""Reproducible synthetic ledger. Labels never enter the scoring module."""
import random
from detector import Transfer


def simulate(seed):
    rng = random.Random(seed)
    ids = [f'AC-{i:04}' for i in range(1000, 1900)]
    rng.shuffle(ids)
    customers = ids[:720]
    rows = []
    labels = {}
    for _ in range(7200):
        a, b = rng.sample(customers, 2)
        cents = round(rng.lognormvariate(9.1, 1.12))
        rows.append(Transfer(rng.randrange(7 * 1440), a, b, cents))

    # A mix of merchant settlements and planted rings. Some rings fragment their payout.
    hubs = ids[720:792]
    for i, hub in enumerate(hubs):
        planted = i < 18
        if planted:
            labels[hub] = f'R-{i+1:02}'
        minute = rng.randrange(120, 7 * 1440 - 200)
        count = rng.randint(3, 9) if planted else rng.randint(2, 10)
        duration = rng.randint(12, 115) if planted else rng.randint(25, 220)
        depositors = rng.sample(customers, count)
        dest, second = rng.sample([a for a in customers if a not in depositors], 2)
        receipts = []
        for a in depositors:
            t = Transfer(minute + rng.randrange(duration), a, hub, rng.randint(6000, 170000))
            receipts.append(t)
        rows.extend(receipts)
        total = sum(t.cents for t in receipts)
        payout = round(total * (rng.uniform(.83, .99) if planted else rng.uniform(.58, .99)))
        at = max(t.minute for t in receipts) + rng.randint(1, 16)
        if planted and i % 4 == 0:
            rows.extend([Transfer(at, hub, dest, payout // 2),
                         Transfer(at + 2, hub, second, payout - payout // 2)])
        else:
            rows.append(Transfer(at, hub, dest, payout))
    return sorted(rows, key=lambda t: t.minute), labels
