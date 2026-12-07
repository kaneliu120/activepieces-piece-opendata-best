# Activepieces piece: OpenData Best

Activepieces integration for the OpenData Best structured public web data API: search the source
catalog and collect rows (one row per product, listing, job or company) inside your flows. Each
delivered row is billed to your OpenData Best AI wallet.

## Install

The piece is published on npm as
[`activepieces-piece-opendata-best`](https://www.npmjs.com/package/activepieces-piece-opendata-best).
In Activepieces, open **Settings → My Pieces → Install Piece**, choose npm and enter
`activepieces-piece-opendata-best`. Installing pieces from npm is available on self-hosted
Activepieces and on plans that allow custom pieces.

Then create an API key (`odk_...`) on the
[OpenData Best API keys page](https://shop.opendata.best/pages/account/ai) and paste it into the
connection.

## Actions

Search Sources, Describe Source, Collect Rows, Get Job Results, Get Account Usage. See the
[piece README](packages/pieces/community/opendata-best/README.md).

## Repository layout

The piece lives in `packages/pieces/community/opendata-best/`, laid out as in the
[activepieces/activepieces](https://github.com/activepieces/activepieces) monorepo so the folder can
be copied there unchanged. The files at the root build, test and bundle it on its own against the
published `@activepieces/pieces-framework` and `@activepieces/pieces-common` packages.

```bash
npm ci
npm run build      # type-checks and compiles the piece
npm test           # unit tests with a mocked HTTP client
npm run bundle     # writes dist-npm/, the package that is published to npm
npm run test:live  # adds a live check against the keyless catalog endpoint
```

Releases: bump `version` in `package.json`, push the matching tag (`v0.1.0`), and
`.github/workflows/publish.yml` publishes `dist-npm/` to npm with provenance.

## License

MIT
