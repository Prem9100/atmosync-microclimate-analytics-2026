# Week 4 Day 1 – Snowflake and dbt Integration Setup

## Objective

Finalize the existing Snowflake and dbt analytics layer for integration with the AtmoSync FastAPI backend.

## Existing dbt Structure

### Staging Models

- stg_commodity_prices.sql
- stg_sensor_events.sql

### Analytics Models

- commodity_arbitrage_analytics.sql
- sensor_events_analytics.sql

## Integration Flow

Sensor and commodity data are processed through the existing pipeline and stored in Snowflake.

dbt transforms the Snowflake data through staging and analytics models.

The resulting analytics layer will be consumed by the FastAPI backend during Week 4.

## FastAPI Integration Readiness

The following analytics areas are available for API integration:

- Sensor event analytics
- Commodity price analytics
- Commodity arbitrage analytics

The existing dbt models will be retained and used as the data foundation for the final web dashboard.

## Day 1 Status

- Existing dbt project located and verified
- Staging models identified
- Analytics models identified
- Snowflake/dbt integration structure reviewed
- FastAPI integration scope documented

## Next Step

Prepare Snowflake analytics queries for FastAPI consumption during Week 4 Day 2.
