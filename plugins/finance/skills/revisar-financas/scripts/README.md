# mercado-pago-balance

Reads the balance, the statement and the money still to be released of a Mercado Pago account through the reports API, so `revisar-financas` does not open the account page in the browser. The browser is the last resort.

It only reads. It calls the report endpoints and nothing that moves money: no Pix, transfer or payment.

```bash
MERCADO_PAGO_ACCESS_TOKEN=... node plugins/finance/skills/revisar-financas/scripts/mercado-pago.ts --from 2026-12-01 --to 2026-12-14
```

The token is the production Access Token of the account owner, from Your integrations in Mercado Pago Developers. The script reads it from `MERCADO_PAGO_ACCESS_TOKEN` and never writes or prints it. Keep it in the environment or a password manager, not in a file of the repository. Without `--from` and `--to`, it reads the last 30 days. The dates are days in Brasília time.

Mercado Pago documents no endpoint for the live balance. The script uses two reports:

- Released money (`/v1/account/release_report`): each row has `BALANCE_AMOUNT`. The file the API serves has no `RECORD_TYPE`: its first row, with no source and no description, is the balance at the start, and its last row, with no date, is the total, with `BALANCE_AMOUNT` 0.00. `balance` is the last `BALANCE_AMOUNT` of a dated row, and `balanceDate` is its date. It is not a live reading. The statement leaves out the `reserve_for_*` rows, which hold and give back the money of the payout or payment that follows them.
- All transactions (`/v1/account/settlement_report`): `IS_RELEASED` false and `MONEY_RELEASE_DATE` give `pendingReleases`, the money still to be released and when.

Each report is created with `POST`, read in `GET .../list` until it is ready (`processed` in the settlement list, `enabled` in the release list, whose ids differ from the one the create call answers, so the script finds the newest file of the same period), with waits that double from 10 seconds, and downloaded by its `file_name`. Each step goes to stderr, such as `release report: pending, read 1 of 8; next read in 10s`, so a wait of up to about 21 minutes does not look like a hang; the JSON goes to stdout. A report that is not ready after 8 reads fails with a message; run again later. `processed but the list has no file_name` means the list did not give the file to download.

A 401 or 403, such as `PA_UNAUTHORIZED_RESULT_FROM_POLICIES`, means the token is a sample, a test token or one of another account: the message asks for the production Access Token of an application created in the account itself.

A report the API refuses does not hide the other: its part is `null`, and `errors` says why; the balance still comes from the released money report.

Each report needs a configuration in the account before its first file. Without one, the API answers 404 `config_not_found_for_user`. Creating it changes the account, so the script does not: with the owner's yes, run once, where the token is loaded, a `POST` to `/v1/account/settlement_report/config` with the columns the script reads, a `file_name_prefix` and the `frequency` the reference requires. The frequency applies only if someone also calls `/schedule`, which the script never does.

```bash
curl -s -w "\n%{http_code}\n" -X POST -H "Authorization: Bearer $MERCADO_PAGO_ACCESS_TOKEN" -H "Content-Type: application/json" https://api.mercadopago.com/v1/account/settlement_report/config -d '{"columns":[{"key":"TRANSACTION_DATE"},{"key":"SOURCE_ID"},{"key":"EXTERNAL_REFERENCE"},{"key":"TRANSACTION_TYPE"},{"key":"TRANSACTION_AMOUNT"},{"key":"SETTLEMENT_NET_AMOUNT"},{"key":"PAYMENT_METHOD"},{"key":"INSTALLMENTS"},{"key":"MONEY_RELEASE_DATE"},{"key":"IS_RELEASED"}],"file_name_prefix":"settlement-report","frequency":{"hour":0,"value":1,"type":"monthly"}}'
```

Scheduled debits do not appear in the API: a report shows a debit only when it is charged.

Test: `node --test plugins/finance/skills/revisar-financas/scripts/mercado-pago.test.ts`. The fixtures follow the shape of the responses in the Mercado Pago reference, with made-up values.
