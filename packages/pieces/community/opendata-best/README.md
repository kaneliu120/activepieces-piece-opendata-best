# OpenData Best

Structured Public Web Data API for Activepieces. Collect rows from 100+ public websites (e-commerce, jobs,
real estate, travel, local businesses, B2B suppliers) inside your flows.

## Actions

| Action | What it does |
|---|---|
| Search Sources | Find sources by keyword and category |
| Describe Source | Endpoints, JSON input schema, row price and row limits of one source |
| Collect Rows | Collect rows from one endpoint, billed per delivered row |
| Get Job Results | Read more rows when Collect Rows returns `done: false` |
| Get Account Usage | Balance and recent usage |

## Connection

Create an API key on the [OpenData Best API keys page](https://shop.opendata.best/pages/account/ai) and paste it into the connection.

## Example

Collect Rows with Site `amazon-com`, Endpoint `search`, Arguments `{"keywords": ["usb hub"], "market": "US"}`
and Max Rows `5` returns up to five product rows with title, price, rating and position.
