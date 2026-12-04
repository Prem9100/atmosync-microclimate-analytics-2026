# AtmoSync Analytics API Documentation

## 1. Overview

The AtmoSync Analytics API is a RESTful backend developed using FastAPI. It provides commodity price data, market-level statistics and arbitrage analytics to the AtmoSync React dashboard.

**API Name:** AtmoSync Analytics API
**Version:** 1.1.0
**Framework:** FastAPI
**Data Source:** `data/commodity_prices.csv`
**Base URL:** `http://127.0.0.1:8000`

## 2. Starting the API Server

Activate the Python virtual environment and execute:

```powershell
.\.venv\Scripts\Activate.ps1
uvicorn atmosync.api:app --app-dir src --host 127.0.0.1 --port 8000 --reload
```

## 3. Interactive API Documentation

FastAPI automatically generates interactive API documentation.

- Swagger UI: http://127.0.0.1:8000/docs
- ReDoc: http://127.0.0.1:8000/redoc

These interfaces allow developers to inspect endpoints and execute API requests.

## 4. API Endpoints

All endpoints currently use the HTTP GET method.

### 4.1 Root Endpoint

**Endpoint:** `/`

**Method:** GET

**Purpose:** Returns basic project and API service information.

Example response:

```json
{
  "project": "AtmoSync Microclimate Analytics",
  "service": "Analytics API",
  "status": "running",
  "version": "1.1.0"
}
```

### 4.2 Health Check

**Endpoint:** `/health`

**Method:** GET

**Purpose:** Checks whether the API service is responding.

Example response:

```json
{
  "status": "healthy",
  "service": "atmosync-api"
}
```

### 4.3 Arbitrage Analytics

**Endpoint:** `/api/v1/analytics/arbitrage`

**Method:** GET

**Purpose:** Generates commodity arbitrage analytics using the available commodity price dataset.

The endpoint returns:

| Response field | Description |
|---|---|
| `analysis` | Analysis identifier |
| `record_count` | Number of returned opportunities |
| `opportunities` | Calculated arbitrage opportunity records |
| `markets` | Available market names |
| `market_summary` | Market-level price statistics |
| `raw_records` | Original cleaned commodity price records |

The market summary contains:

- Average price
- Minimum price
- Maximum price
- Number of records

Example response structure:

```json
{
  "analysis": "commodity_arbitrage",
  "record_count": 0,
  "opportunities": [],
  "markets": [],
  "market_summary": [],
  "raw_records": []
}
```

The empty arrays above illustrate the response structure, not the actual dataset result.

### 4.4 Market Analytics

**Endpoint:** `/api/v1/analytics/markets`

**Method:** GET

**Purpose:** Calculates market-level commodity price statistics.

Response fields:

| Field | Description |
|---|---|
| `analysis` | Analysis identifier |
| `market_count` | Number of markets |
| `markets` | Market-level statistical records |

Each market record contains:

- Market name
- Average price
- Minimum price
- Maximum price
- Record count

Example response structure:

```json
{
  "analysis": "market_analytics",
  "market_count": 0,
  "markets": []
}
```

### 4.5 Commodity Price Data

**Endpoint:** `/api/v1/data/commodity-prices`

**Method:** GET

**Purpose:** Returns the cleaned commodity price records from the CSV dataset.

Response fields:

| Field | Description |
|---|---|
| `record_count` | Total number of valid records |
| `markets` | Available market names |
| `commodities` | Available commodity names |
| `records` | Commodity price records |

Each record contains:

- `PRICE_DATE`
- `COMMODITY`
- `MARKET`
- `PRICE_PER_KG`

Example response structure:

```json
{
  "record_count": 0,
  "markets": [],
  "commodities": [],
  "records": []
}
```

The empty arrays above are illustrative placeholders.

## 5. Data Processing

The API loads the dataset from:

`data/commodity_prices.csv`

The loader performs the following operations:

1. Reads the CSV file using Pandas.
2. Converts column names to uppercase.
3. Checks the required columns.
4. Converts price dates into datetime values.
5. Converts prices into numeric values.
6. Removes records containing invalid required values.
7. Formats dates as `YYYY-MM-DD` for JSON responses.

Required columns:

- `PRICE_DATE`
- `COMMODITY`
- `MARKET`
- `PRICE_PER_KG`

## 6. Error Handling

The API handles the following errors:

| HTTP status | Condition |
|---|---|
| 404 | Commodity dataset not found |
| 500 | Unexpected error while processing analytics or loading data |

Errors are returned with a JSON `detail` message.

## 7. CORS Configuration

Cross-Origin Resource Sharing is enabled for the following development origins:

- `http://localhost:5173`
- `http://127.0.0.1:5173`
- `http://localhost:3000`
- `http://127.0.0.1:3000`

This allows the React frontend to communicate with the FastAPI backend during local development.

## 8. React Dashboard Integration

The React dashboard communicates with the backend using HTTP requests.

The frontend uses these two endpoints:

1. `/api/v1/analytics/arbitrage`
2. `/api/v1/data/commodity-prices`

The returned information supports the dashboard's arbitrage visualizations, commodity records and market analysis.

## 9. Testing the API

Start the FastAPI server and open Swagger UI:

`http://127.0.0.1:8000/docs`

Test each GET endpoint using the interactive interface.

Previously recorded project validation confirmed:

- 50 arbitrage opportunities returned.
- 100 commodity price records returned.
- React dashboard successfully loaded the backend data.

These are results from the recorded validation run.

## 10. Limitations

- The commodity analytics API currently reads from a local CSV dataset.
- The API does not expose a database-backed commodity-price query.
- The API has no authentication layer implemented in the inspected source.
- The configured CORS origins are intended for local development.
- The API's current endpoints are read-only GET operations.

## 11. Conclusion

The AtmoSync Analytics API provides the backend interface between commodity price analytics and the React dashboard. It supports data retrieval, market statistics and arbitrage analysis through a documented REST API built with FastAPI.
