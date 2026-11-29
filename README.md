# Activepieces piece: OpenData Best

Activepieces integration for the OpenData Best Structured Public Web Data API.

The piece lives in `packages/pieces/community/opendata-best/`, laid out exactly as in the
[activepieces/activepieces](https://github.com/activepieces/activepieces) monorepo so the folder can be copied
there unchanged. The files at the root of this repository only build and test it on its own against the published
`@activepieces/pieces-framework` and `@activepieces/pieces-common` packages.

```bash
npm install
npm run build      # type-checks and compiles the piece
npm test           # unit tests with a mocked HTTP client
npm run test:live  # adds a live check against the keyless catalog endpoint
```

## Actions

Search Sources, Describe Source, Collect Rows, Get Job Results, Get Account Usage. See the
[piece README](packages/pieces/community/opendata-best/README.md).

## Use it in a self-hosted Activepieces

Copy `packages/pieces/community/opendata-best` into your Activepieces checkout, then follow the Activepieces guide
for building and installing a custom piece.
