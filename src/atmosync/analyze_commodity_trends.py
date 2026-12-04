import csv
from collections import defaultdict
from pathlib import Path


DATA_FILE = Path("data/commodity_prices.csv")


def load_prices():
    with DATA_FILE.open("r", newline="", encoding="utf-8") as file:
        return list(csv.DictReader(file))


def calculate_price_trends(rows):
    prices_by_key = defaultdict(list)

    for row in rows:
        key = (row["commodity"], row["market"])
        prices_by_key[key].append(
            (row["price_date"], float(row["price_per_kg"]))
        )

    results = []

    for (commodity, market), prices in sorted(prices_by_key.items()):
        prices.sort(key=lambda item: item[0])

        for index in range(1, len(prices)):
            previous_date, previous_price = prices[index - 1]
            current_date, current_price = prices[index]

            price_change = current_price - previous_price
            percentage_change = (price_change / previous_price) * 100

            if price_change > 0:
                trend = "INCREASE"
            elif price_change < 0:
                trend = "DECREASE"
            else:
                trend = "NO_CHANGE"

            results.append({
                "price_date": current_date,
                "commodity": commodity,
                "market": market,
                "previous_date": previous_date,
                "previous_price_per_kg": previous_price,
                "current_price_per_kg": current_price,
                "price_change_per_kg": round(price_change, 2),
                "percentage_change": round(percentage_change, 2),
                "trend": trend,
            })

    return results


def main():
    if not DATA_FILE.exists():
        raise FileNotFoundError(f"Dataset not found: {DATA_FILE}")

    rows = load_prices()

    if not rows:
        raise ValueError("Commodity price dataset is empty")

    trends = calculate_price_trends(rows)

    print("Commodity Price Trend Analysis")
    print("-" * 90)

    for item in trends:
        print(
            f"{item['price_date']} | "
            f"{item['commodity']:10} | "
            f"{item['market']:12} | "
            f"Previous: {item['previous_price_per_kg']:6.2f} | "
            f"Current: {item['current_price_per_kg']:6.2f} | "
            f"Change: {item['price_change_per_kg']:+6.2f} | "
            f"Change %: {item['percentage_change']:+6.2f}% | "
            f"Trend: {item['trend']}"
        )


if __name__ == "__main__":
    main()