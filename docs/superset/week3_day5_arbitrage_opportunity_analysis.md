# Week 3 Day 5 – Superset Arbitrage Opportunity Analysis

## Objective

Analyze commodity arbitrage opportunities and associated risk using the existing commodity arbitrage analytics table.

## Source

The analysis uses:

`ATMOSYNC_DB.RAW.COMMODITY_ARBITRAGE_ANALYTICS`

## Analysis

The query focuses on records where:

- `ARBITRAGE_STATUS = 'OPPORTUNITY'`
- `ARBITRAGE_STATUS = 'HIGH_RISK'`

The analysis includes:

- Commodity
- Price date
- Source market
- Destination market
- Source price per kg
- Destination price per kg
- Price difference
- Price spread percentage
- Quantity
- Average risk score
- Risk level
- Arbitrage status

## Query

The SQL query is stored in:

`docs/superset/week3_day5_arbitrage_opportunity_analysis.sql`

## Result

The query provides a focused dataset for creating a Superset visualization of commodity arbitrage opportunities and high-risk opportunities between Hyderabad and Vijayawada.

This can be used to identify profitable price differences while considering associated sensor risk.