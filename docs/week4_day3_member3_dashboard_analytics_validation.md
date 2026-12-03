# Week 4 Day 3 – Member 3 Dashboard Analytics Data Model Validation

## Objective

Validate the Snowflake and dbt analytics data models required for the AtmoSync dashboard integration.

## Validation Performed

The commodity_arbitrage_analytics dbt model was rebuilt successfully.

Command:
dbt run --select commodity_arbitrage_analytics

Result:
- Model: commodity_arbitrage_analytics
- Materialization: Table
- Snowflake schema: RAW
- Records generated: 15
- Result: PASS

## dbt Data Tests

Command:
dbt test --select commodity_arbitrage_analytics

Result:
- Total tests: 11
- Passed: 11
- Warnings: 0
- Errors: 0
- Skipped: 0

Validated fields include:
- PRICE_DATE
- COMMODITY
- SOURCE_MARKET
- DESTINATION_MARKET
- SOURCE_PRICE_PER_KG
- DESTINATION_PRICE_PER_KG
- PRICE_DIFFERENCE_PER_KG
- ARBITRAGE_STATUS

Additional custom tests for commodity arbitrage status, price difference, and price spread also passed.

## Dashboard Data Model Preview

Command:
dbt show --select commodity_arbitrage_analytics --limit 5

The generated preview successfully returned dashboard-ready records containing price, market, arbitrage, quantity, and sensor risk analytics fields.

Sample records included Avocado, Banana, and Mango across Hyderabad and Vijayawada markets.

## Dashboard Integration Validation

The analytics model successfully provides the structured commodity price and arbitrage fields required by the AtmoSync dashboard.

The model also incorporates available sensor-derived risk information through the sensor_events_analytics model.

## Result

The Snowflake/dbt dashboard analytics data model is validated successfully for Week 4 Day 3.

- dbt model build: PASS
- dbt data tests: 11/11 PASS
- Dashboard data preview: PASS
- Dashboard analytics data model: READY

## Note

dbt reported a CustomKeyInConfigDeprecation warning from the existing dbt_project.yml configuration. This warning did not affect model execution or test results and was not modified as part of this validation task.
