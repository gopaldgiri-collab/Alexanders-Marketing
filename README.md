# Alexanders Marketing

This is the standalone Vite frontend for the public website at
`https://alexanders.life`. The authenticated application is maintained and
deployed separately at `https://app.alexanders.life`.

## Local development and build

Install this repository's dependencies with `npm ci`, then run:

```sh
npm run start
npm run build
```

The client uses `VITE_BACKEND_URL` as the origin of the existing backend,
without an `/api` suffix. It defaults to `https://api.alexanders.life` and
appends `/api` for requests. The marketing client calls only public endpoints
for daily questions, city/interest/experience content, invite lookup, and
anonymous invite-open tracking. None requires cookies or an authenticated
session, so API requests do not send credentials. Registration, invite claims,
and other account operations stay on `app.alexanders.life` and use its
authenticated API contract.

`VITE_SITE_URL` is the canonical site origin. It must be
`https://alexanders.life` (a trailing slash is accepted); the SEO module and
prerenderer reject another value so preview hosts cannot become canonical URLs.

## Static output and hosting

`npm run build` writes the standalone site to `dist/`, including
prerendered HTML for stable public pages, `sitemap.xml` and `robots.txt`.
Configure a Hostinger document root dedicated to the marketing domain to serve
this `dist/` output. Keep it separate from the app's document root. No DNS,
hosting or deployment configuration is changed by this project.

The invite route `/join/:code` and public experience route `/e/:experienceId`
are intentionally not prerendered: their content depends on a real invite or
public API response. Configure the separate marketing document root with these
rewrite behaviours:

- Serve an existing file or directory as-is before applying the fallback. This
  includes built assets, prerendered route files, `robots.txt`, and
  `sitemap.xml`.
- For a request that does not match an existing file or directory, internally
  serve `/index.html` with HTTP 200 and leave the browser URL unchanged. Do not
  redirect the browser to `/` or to `index.html`.
- Apply that fallback to `/join/<code>`, `/e/<experienceId>`, application
  redirect paths such as `/experiences/<experienceId>`, and unknown paths, so
  direct navigation and refresh reach the client router.

Do not generate static invite or experience pages from fabricated data. The
fallback renders a branded, `noindex` client-side not-found page for unknown
paths. A host requiring HTTP 404 status codes must separately distinguish
unknown routes from valid client-side routes. No Hostinger routing
configuration is included or assumed active by this project.

The sitemap contains stable, indexable marketing pages only. Invite URLs,
application/account paths, the draft Terms and Privacy pages, and the unpublished
Contact placeholder are excluded from the sitemap. The Terms and Privacy pages
are explicitly drafts requiring final legal review.

## Dependencies

`package.json` and `package-lock.json` declare this frontend's dependencies
independently; this repository does not import or modify the app's package
configuration. Public content may call the existing backend's public
endpoints. Authentication and account operations remain in the app and use its
authenticated API contract.

Before deployment, confirm that backend CORS permits
`https://alexanders.life` and `https://app.alexanders.life`. Marketing API
requests do not send credentials; authenticated requests and OAuth belong to
the app and require separate review.
