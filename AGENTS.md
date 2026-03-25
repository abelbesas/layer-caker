# Agent Notes

## Smoke Test

- This repo includes a minimal smoke test at `scripts/smoke-test.mjs`.
- Run it with `npm run smoke:test`.
- To test a specific URL, run `npm run smoke:test -- https://example.com`.
- The script exits with code `0` on success and `1` on failure.
- Default target is `https://google.com` when no URL argument is provided.
- No extra package is required; it uses Node's built-in `fetch`.

## When To Use

- Use the smoke test as a quick outbound connectivity or endpoint availability check.
- Prefer passing the actual deployment or preview URL when validating app availability in automation.
