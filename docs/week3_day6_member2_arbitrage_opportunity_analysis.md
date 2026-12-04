# Week 3 Day 6 – Arbitrage Opportunity Analysis

## Objective

Analyze commodity price differences between Hyderabad and Vijayawada markets and identify potential arbitrage opportunities.

## Implementation

Created:

- src/atmosync/analyze_arbitrage_opportunities.py
- 	ests/test_arbitrage_opportunities.py

The analysis calculates:

- Price difference per kg
- Price spread percentage
- Arbitrage opportunity status

## Logic

The Vijayawada price is compared with the Hyderabad price for the same commodity and date.

If the Vijayawada price is higher than the Hyderabad price, the result is classified as:

OPPORTUNITY

Otherwise:

NO_OPPORTUNITY

## Testing

Test command:

pytest tests/test_arbitrage_opportunities.py -v

Result:

1 passed

## Status

Week 3 Day 6 Member 2 Python arbitrage opportunity analysis completed successfully.
