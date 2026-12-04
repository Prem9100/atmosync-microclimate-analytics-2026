# Week 4 Day 1 – AtmoSync Dashboard Analytics Requirements

## Objective

Define the analytics requirements for the final AtmoSync custom web dashboard based on the existing Superset analytics and validated dbt data models.

## Dashboard Scope

The custom AtmoSync dashboard will provide a web-based view of:

- Sensor event analytics
- Commodity price analytics
- Commodity arbitrage analytics
- Arbitrage risk analysis

## Commodity Arbitrage Analytics

The dashboard should support the following metrics:

- Number of arbitrage opportunities
- Average price spread percentage
- Average price difference per kg
- Average risk score
- Total quantity in kg

## Dashboard Dimensions

Analytics should be available by:

- Commodity
- Risk level
- Arbitrage status

## Risk-Oriented View

The dashboard should highlight:

- OPPORTUNITY records
- HIGH_RISK records
- Relationship between price spread and risk
- Quantity associated with arbitrage opportunities

## Data Sources

The dashboard will consume analytics prepared through the existing AtmoSync pipeline:

Kafka ? Python ? Snowflake ? dbt ? FastAPI ? React

Superset remains available for analytics validation and comparison.

## Custom Dashboard Requirements

The React dashboard should provide:

- Summary KPI cards
- Commodity analytics
- Arbitrage opportunity summary
- Risk-level analysis
- Price spread visualization
- Quantity and opportunity analysis
- Clear AtmoSync branding and layout

## Integration Readiness

The requirements defined here will guide the FastAPI backend and React dashboard implementation during Week 4 Days 2–4.

## Day 1 Status

- Existing Superset analytics reviewed
- Existing arbitrage risk analysis identified
- Dashboard metrics defined
- Dashboard dimensions defined
- FastAPI and React integration requirements documented

## Next Step

Validate the required analytics through the FastAPI backend during Week 4 Day 2.
