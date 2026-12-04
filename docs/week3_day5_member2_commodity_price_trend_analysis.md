\# Week 3 Day 5 – Commodity Price Trend Analysis



\## Objective



Analyze daily commodity price changes across Hyderabad and Vijayawada markets using the existing commodity price dataset.



\## Implementation



Created:



`src/atmosync/analyze\_commodity\_trends.py`



The analysis:



\- Loads the commodity price CSV dataset.

\- Groups records by commodity and market.

\- Compares each day's price with the previous available day.

\- Calculates price change per kilogram.

\- Calculates percentage price change.

\- Identifies the trend as:

&#x20; - INCREASE

&#x20; - DECREASE

&#x20; - NO\_CHANGE



\## Dataset



Input file:



`data/commodity\_prices.csv`



Commodities analyzed:



\- Avocado

\- Banana

\- Mango



Markets analyzed:



\- Hyderabad

\- Vijayawada



\## Validation



Created:



`tests/test\_commodity\_trends.py`



Validation covers:



\- Successful dataset loading.

\- Expected number of trend records.

\- Avocado price increase validation.

\- Banana price decrease validation.



\## Test Result



```text

10 passed in 0.09s

