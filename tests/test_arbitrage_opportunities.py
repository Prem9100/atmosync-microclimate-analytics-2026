import pandas as pd

from src.atmosync.analyze_arbitrage_opportunities import (
    analyze_arbitrage_opportunities
)


def test_arbitrage_opportunity():

    df = pd.DataFrame({
        "PRICE_DATE": ["2026-01-01", "2026-01-01"],
        "COMMODITY": ["Rice", "Rice"],
        "MARKET": ["Hyderabad", "Vijayawada"],
        "PRICE_PER_KG": [50, 55]
    })

    result = analyze_arbitrage_opportunities(df)

    assert result.iloc[0]["PRICE_DIFFERENCE_PER_KG"] == 5
    assert result.iloc[0]["PRICE_SPREAD_PERCENT"] == 10
    assert result.iloc[0]["ARBITRAGE_STATUS"] == "OPPORTUNITY"
