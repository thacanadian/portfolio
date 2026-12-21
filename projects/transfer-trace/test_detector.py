import unittest
from detector import Transfer, investigate, dollar_baseline, evaluate
from simulator import simulate


class DetectorTests(unittest.TestCase):
    def setUp(self):
        self.inflows = [Transfer(m, account, 'H', 10000) for m, account in enumerate('ABC')]

    def test_evidence_and_time_order(self):
        rows = self.inflows + [Transfer(10, 'H', 'D', 29000), Transfer(11, 'X', 'H', 15000)]
        case, = investigate(list(reversed(rows)))
        self.assertEqual((case['account'], case['received'], case['span']), ('H', 30000, 10))
        self.assertEqual(case['receipts'], self.inflows)

    def test_window_boundary(self):
        self.assertTrue(investigate(self.inflows + [Transfer(90, 'H', 'D', 30000)]))
        self.assertFalse(investigate(self.inflows + [Transfer(91, 'H', 'D', 30000)]))

    def test_simultaneous_is_not_preceding(self):
        self.assertFalse(investigate(self.inflows + [Transfer(2, 'H', 'D', 30000)]))

    def test_repeated_sender_is_not_three_senders(self):
        rows = [Transfer(m, 'A', 'H', 10000) for m in range(3)]
        self.assertFalse(investigate(rows + [Transfer(4, 'H', 'D', 30000)]))

    def test_review_units_and_baseline(self):
        rows = [Transfer(1, 'A', 'B', 120000), Transfer(2, 'A', 'B', 130000),
                Transfer(3, 'B', 'C', 220000), Transfer(4, 'C', 'A', 99999)]
        self.assertEqual(dollar_baseline(rows), ['B', 'A'])
        self.assertEqual(evaluate(['B','B','A','C'], {'A':'R'}, 2),
                         dict(reviewed=2, found=1, false=1))

    def test_reproducibility(self):
        self.assertEqual(simulate(42), simulate(42))


if __name__ == '__main__':
    unittest.main()
