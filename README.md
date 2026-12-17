# Fastest Log Secret Redactor — Mask PII & Keys

![make.fun](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f.svg) ![rank](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/gunawanp-ux/log-redactor-20261217/rank.svg) ![reward](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/gunawanp-ux/log-redactor-20261217/reward.svg)

Node program (`main.ts`, plain JavaScript) applying the three replacements in order — API keys, emails, 16-digit cards. The log is processed as a latin1 string (one character per byte), so non-ASCII bytes round-trip byte for byte with no UTF-8 decode/encode pass. Reads `/input/<id>.in`, writes `/output/<id>.out`.

Entered in the [make.fun bounty](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f).
