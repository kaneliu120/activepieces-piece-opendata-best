# OpenData Best

OpenData Best is a structured public web data API. This piece lets Activepieces flows find a data
source in the catalog and collect rows from it: product prices, marketplace and property listings,
hotel rates, job postings and business directory records, one entity per row.

## Actions

| Action | What it does |
|---|---|
| Search Sources | Find sources by category or source word (free) |
| Describe Source | Endpoints, JSON input schema, row price and row limits of one source (free) |
| Collect Rows | Collect rows from one endpoint, billed per delivered row (up to 20 rows per call) |
| Get Job Results | Read more rows when Collect Rows returns `done: false` |
| Get Account Usage | OpenData balance and recent usage |

## Connection

Create an API key on the [OpenData Best API keys page](https://shop.opendata.best/pages/account/ai)
(it starts with `odk_`) and paste it into the connection.

## Example

1. Search Sources with Query `jobs` and pick a source from the result (its `site` field).
2. Describe Source with that site to see the endpoint arguments.
3. Collect Rows with the site, Endpoint `search`, Arguments such as
   `{"keyword": "data engineer", "location": "Berlin"}` and Max Rows `5`.

## Pricing

Each delivered row is charged to your prepaid OpenData balance at the price shown in the
catalog. Zero-row results, input errors, source errors and timeouts are never charged. If a job
stops partway, you pay only for the rows already delivered. The same balance pays for data file
orders in the shop; top it up on the [Balance page](https://shop.opendata.best/pages/account/balance).
