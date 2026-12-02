\# Week 4 Day 2 - FastAPI Analytics and Superset Validation



\## Objective



Validate the AtmoSync FastAPI analytics endpoint against the existing Snowflake/dbt analytics data used by the Superset risk-summary analysis.



\## FastAPI Endpoint Tested



Endpoint:



`GET /api/v1/analytics/arbitrage`



The endpoint was successfully started using the AtmoSync FastAPI application.



\### FastAPI Result



The endpoint returned:



\- Analysis: `commodity\_arbitrage`

\- Record count: `15`

\- Commodities: Avocado, Banana, Mango

\- Dates: 2026-11-20 to 2026-11-24

\- Arbitrage records: `15`

\- Arbitrage status: `OPPORTUNITY`



The API calculates price differences and price spread percentages between Hyderabad and Vijayawada using the commodity price dataset.



\## Snowflake / Superset Validation



The existing Superset risk-summary analysis uses:



`ATMOSYNC\_DB.RAW.COMMODITY\_ARBITRAGE\_ANALYTICS`



The validation query checked the `ARBITRAGE\_STATUS` values present in the Snowflake analytics table.



Result:



```text

ARBITRAGE STATUS SUMMARY

=========================

('NO\_SENSOR\_DATA', 15)

