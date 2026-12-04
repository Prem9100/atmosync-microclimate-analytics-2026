from src.atmosync.analyze_commodity_trends import (
    calculate_price_trends,
    load_prices,
)


def test_load_prices_returns_records():
    rows = load_prices()

    assert rows
    assert len(rows) == 100


def test_calculate_price_trends_returns_expected_records():
    rows = load_prices()
    trends = calculate_price_trends(rows)

    assert len(trends) == 94


def test_avocado_hyderabad_first_trend():
    rows = load_prices()
    trends = calculate_price_trends(rows)

    result = next(
        item
        for item in trends
        if item["commodity"] == "Avocado"
        and item["market"] == "Hyderabad"
        and item["price_date"] == "2026-11-21"
    )

    assert result["previous_price_per_kg"] == 180.0
    assert result["current_price_per_kg"] == 185.0
    assert result["price_change_per_kg"] == 5.0
    assert result["percentage_change"] == 2.78
    assert result["trend"] == "INCREASE"


def test_banana_hyderabad_decrease_trend():
    rows = load_prices()
    trends = calculate_price_trends(rows)

    result = next(
        item
        for item in trends
        if item["commodity"] == "Banana"
        and item["market"] == "Hyderabad"
        and item["price_date"] == "2026-11-22"
    )

    assert result["price_change_per_kg"] == -1.0
    assert result["percentage_change"] == -1.75
    assert result["trend"] == "DECREASE"
