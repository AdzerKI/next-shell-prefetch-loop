With `cacheComponents` and `partialPrefetching`, a visible `<Link>` requests the same runtime shell in an endless loop.

```
npm ci
npx playwright install chromium
npm run build && npm start
npm run check
```

By hand: open `/en/account`, click "Refresh", click "Home", watch the network panel. `/en/account?_rsc=…` with `next-router-prefetch: 3` repeats until the page is left. Expected: one request.

The conditions:

- the root layout reads the root param, the `account` page does not
- the `account` page reads `cookies()` and has a dynamic hole after that
- the shared layout is not in the client cache when the link to the current page is prefetched (`router.refresh()` here, an expired stale time works too)

The static response of `/en/account` is cached under `locale=en`, the runtime shell under any `locale`. The lookup prefers the first one, which still needs a runtime request, so the shell is never found.
