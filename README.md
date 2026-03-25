# Sanity and Next.js

This is a [Sanity.io](https://sanity.io) and [Next.js](https://nextjs.org) project created following a Course on [Sanity Learn](https://sanity.io/learn).

## Getting Started

First, run the development server:

```bash
npm run dev
```

- Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.
- Open [http://localhost:3000/studio](http://localhost:3000/studio) to edit content.

## Smoke Test

A minimal smoke test script is available at `scripts/smoke-test.mjs`.

Run the default check:

```bash
npm run smoke:test
```

Run it against a specific URL:

```bash
npm run smoke:test -- https://example.com
```

The script uses Node's built-in `fetch`, so no extra package is required.