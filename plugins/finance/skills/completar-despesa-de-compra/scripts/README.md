# nfe-summary

Prints the issuer, the recipient, the items, the totals and the payment type of each NF-e XML it receives, and the sum of the invoice totals when it receives more than one. An agent uses it to compare an invoice with the price paid, instead of reading the XML by hand.

```sh
python3 plugins/finance/skills/completar-despesa-de-compra/scripts/nfe_summary.py nfe-a.xml nfe-b.xml
```

- Input: paths of NF-e XML files, as the marketplace or the issuer provides them.
- Output: one block per file, and `sum of vNF` after them when there is more than one file.
- Exit code: 0 on success, 2 when no file is given.
- Test: `python3 plugins/finance/skills/completar-despesa-de-compra/scripts/test_nfe_summary.py`. Standard library only.
