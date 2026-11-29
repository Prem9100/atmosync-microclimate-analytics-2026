# Week 3 Day 4 - Superset Price Spread Percentage

## Objective

Prepare a Superset analysis query for visualizing the percentage price spread between Hyderabad and Vijayawada.

## Dataset

The analysis uses:

ATMOSYNC_DB.RAW.COMMODITY_ARBITRAGE_ANALYTICS

## Selected Fields

- PRICE_DATE
- COMMODITY
- SOURCE_MARKET
- DESTINATION_MARKET
- SOURCE_PRICE_PER_KG
- DESTINATION_PRICE_PER_KG
- PRICE_DIFFERENCE_PER_KG
- PRICE_SPREAD_PERCENT
- ARBITRAGE_STATUS

## Dashboard Purpose

The query supports a Superset visualization that can compare the percentage price spread for each commodity across dates.

A positive PRICE_SPREAD_PERCENT indicates that the destination price is higher than the source price.

## Week 3 Integration

The query uses PRICE_SPREAD_PERCENT added to the dbt commodity arbitrage analytics model during Week 3 Day 4.

## Superset Visualization

Recommended visualization:

- X-axis: PRICE_DATE
- Metric: PRICE_SPREAD_PERCENT
- Dimension/Series: COMMODITY
- Filters: COMMODITY, PRICE_DATE, ARBITRAGE_STATUS

## Status

The Superset SQL definition is prepared and aligned with the updated dbt analytics model. Live dashboard execution remains dependent on the Superset database connection and dataset availability.
