# Week 3 Day 6 – Snowflake/dbt Arbitrage Model Validation

## Objective

Validate the commodity arbitrage analytics model after the Week 3 Day 5 price spread validation.

## Model Validation

The existing model:

`atmosync_dbt/models/analytics/commodity_arbitrage_analytics.sql`

was rebuilt successfully using:

```text
dbt run --select commodity_arbitrage_analytics