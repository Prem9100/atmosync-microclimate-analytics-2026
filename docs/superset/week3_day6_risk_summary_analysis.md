# Week 3 Day 6 – Superset Arbitrage Risk Summary

## Objective

Summarize commodity arbitrage opportunities according to their risk level and arbitrage status.

## Source

The analysis uses:

`ATMOSYNC_DB.RAW.COMMODITY_ARBITRAGE_ANALYTICS`

## Analysis

The query groups arbitrage records by:

- Commodity
- Risk level
- Arbitrage status

The summary calculates:

- Number of opportunities
- Average price spread percentage
- Average price difference per kg
- Average risk score
- Total quantity in kg

## Filtering

The analysis focuses on:

- `OPPORTUNITY`
- `HIGH_RISK`

records.

## Query

The SQL query is stored in:

`docs/superset/week3_day6_risk_summary_analysis.sql`

## Result

The resulting dataset can be used in Superset to create summary visualizations showing the relationship between commodity arbitrage opportunities, price spread, quantity, and associated risk.

This provides a compact risk-oriented view for the commodity arbitrage analytics dashboard.