\# Week 3 Day 5 – Snowflake/dbt Price Spread Validation



\## Objective



Validate the price spread percentage calculated by the existing commodity arbitrage analytics model.



\## Implementation



Added:



`atmosync\_dbt/tests/test\_commodity\_price\_spread.sql`



The dbt test validates the `PRICE\_SPREAD\_PERCENT` calculation using:



\- Source market price

\- Destination market price

\- Percentage difference calculation

\- Rounding to two decimal places

\- Zero/null source price handling



\## Existing Model



The validation is performed against:



`commodity\_arbitrage\_analytics`



The model provides:



\- `SOURCE\_PRICE\_PER\_KG`

\- `DESTINATION\_PRICE\_PER\_KG`

\- `PRICE\_DIFFERENCE\_PER\_KG`

\- `PRICE\_SPREAD\_PERCENT`

\- `QUANTITY\_KG`

\- `AVG\_RISK\_SCORE`

\- `RISK\_LEVEL`

\- `ARBITRAGE\_STATUS`



\## Validation



Command:



```text

dbt test --select commodity\_arbitrage\_analytics

