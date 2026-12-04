# Week 3 Day 6 - Team Lead Arbitrage Analytics Validation

## Objective

Validate the integrated commodity arbitrage analytics model using the actual Snowflake/dbt output.

## dbt Build Validation

The model was rebuilt using:

dbt build --project-dir atmosync_dbt --select commodity_arbitrage_analytics

Result:

- Table model: SUCCESS
- Data tests executed: 10
- Data tests passed: 10
- Errors: 0
- Overall result: PASS=11 WARN=0 ERROR=0 SKIP=0 NO-OP=0 REUSED=0 TOTAL=11

## Analytics Output Validation

The generated model was inspected using:

dbt show --project-dir atmosync_dbt --select commodity_arbitrage_analytics --limit 30 --output json

The output confirmed that the model correctly calculates:

- SOURCE_PRICE_PER_KG
- DESTINATION_PRICE_PER_KG
- PRICE_DIFFERENCE_PER_KG
- PRICE_SPREAD_PERCENT
- ARBITRAGE_STATUS
- RISK_LEVEL

## Price Spread Validation

The inspected records showed positive price differences between Hyderabad and Vijayawada.

Examples:

- Avocado: ?180/kg to ?195/kg = ?15/kg difference and 8.33% spread
- Banana: ?55/kg to ?62/kg = ?7/kg difference and 12.73% spread
- Mango: ?95/kg to ?110/kg = ?15/kg difference and 15.79% spread
- Avocado on 2026-11-24: ?190/kg to ?210/kg = ?20/kg difference and 10.53% spread
- Banana on 2026-11-24: ?60/kg to ?69/kg = ?9/kg difference and 15.00% spread
- Mango on 2026-11-24: ?105/kg to ?122/kg = ?17/kg difference and 16.19% spread

## Sensor Data Integration Finding

The inspected commodity price records returned:

- QUANTITY_KG: NULL
- AVG_RISK_SCORE: NULL
- RISK_LEVEL: NULL
- ARBITRAGE_STATUS: NO_SENSOR_DATA

This is because the available commodity price dates are 2026-11-20 through 2026-11-24, while the available sensor telemetry covers an earlier date range.

The model therefore correctly prevents an arbitrage opportunity from being declared when matching sensor data is unavailable.

## Conclusion

Week 3 Day 6 validation confirms that the integrated analytics model successfully calculates commodity price differences and percentage spreads.

The validation also identified a valid cross-source data alignment gap: matching sensor telemetry is required for the commodity price dates before risk-aware arbitrage opportunities can be classified.

The existing dbt deprecation warning did not affect model execution or test results.
