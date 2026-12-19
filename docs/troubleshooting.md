# Troubleshooting Guide: Common Error Codes and Recovery Steps

Use this guide when Ancore or the Stellar network reports an error. Error codes do not expose your
recovery phrase or private keys, so you can safely reference the code and timestamp when asking for help.

> [!WARNING]
> Never share your 12/24-word recovery phrase, private keys, or wallet password with anyone, including support staff.

## Detailed guides

Use the focused guides below for deeper diagnostics and recovery steps:

- [Error codes](troubleshooting/error-codes.md) — explanations, classifications, and recovery actions for SDK, contract, network, and storage errors.
- [Extension build](troubleshooting/extension-build.md) — build failures, extension loading, service workers, and development tooling.
- [Simulation errors](troubleshooting/simulation-errors.md) — Soroban RPC simulation failures, resource limits, footprints, and authorization entries.

---

## Quick Reference Index

| Error Code | Category | Severity | Common Cause |
|------------|----------|----------|--------------|
| [`unlock_rate_limited`](#unlock_rate_limited) | Security / Vault | Medium | Repeated failed password attempts |
| [`insufficient_balance`](#insufficient_balance) | Transactions | Low | Balance below transfer amount + reserve |
| [`memo_required`](#memo_required) | Transactions | Medium | Destination exchange requires deposit memo |
| [`invalid_signature`](#invalid_signature) | Crypto / Auth | Medium | Expired request, altered payload, or signer mismatch |
| [`session_key_expired`](#session_key_expired) | Session Keys | Low | Session validity period elapsed |
| [`session_key_limit_exceeded`](#session_key_limit_exceeded) | Session Keys | Medium | Attempted spend exceeds authorized policy limit |
| [`network_timeout`](#network_timeout) | Network / RPC | Medium | RPC node unresponsive or congested |
| [`rpc_rate_limited`](#rpc_rate_limited) | Network / RPC | Low | Too many RPC requests dispatched |
| [`vault_not_found`](#vault_not_found) | Storage | High | Local storage wiped or fresh browser profile |
| [`contract_not_found`](#contract_not_found) | Smart Contracts | High | Contract not deployed on selected network |
| [`tx_bad_seq`](#tx_bad_seq) | Consensus | Low | Sequence number race from concurrent transactions |

---

## Error Code Guidance

The table above is a quick lookup only. For complete causes, diagnostic context, and recovery
procedures, use the [detailed error-code guide](troubleshooting/error-codes.md). In particular:

- **Wallet access:** `unlock_rate_limited` and `vault_not_found` indicate unlock or local-storage issues.
- **Payments:** `insufficient_balance`, `memo_required`, and `tx_bad_seq` concern payment funding, destination requirements, or sequence synchronization.
- **Signing and sessions:** `invalid_signature`, `session_key_expired`, and `session_key_limit_exceeded` concern authorization and session validity.
- **Network and contracts:** `network_timeout`, `rpc_rate_limited`, and `contract_not_found` concern RPC availability or network deployment.

The detailed guide is the source of truth for full explanations; this index intentionally avoids
repeating those procedures.

---

## Diagnostic Logs & Reporting

When reporting an issue to maintainers:
1. Provide the exact error code and timestamp.
2. Provide your active network (Mainnet, Testnet, or Futurenet).
3. Do **NOT** post private keys, recovery seed words, or plaintext passwords.
4. For developer logs, open Chrome DevTools on the extension popup or background worker (`chrome://extensions` → "Inspect views: service worker").
