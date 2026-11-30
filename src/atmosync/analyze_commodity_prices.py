import csv
from collections import defaultdict
from pathlib import Path


DATA_FILE = Path("data/commodity_prices.csv")


def load_prices():
    with DATA_FILE.open("r", newline="", encoding="utf-8") as file:
        return list(csv.DictReader(file))


def summarize_prices(rows):
    summary = defaultdict(list)

    for row in rows:
        key = (row["commodity"], row["market"])
        summary[key].append(float(row["price_per_kg"]))

    results = []

    for (commodity, market), prices in sorted(summary.items()):
        results.append({
            "commodity": commodity,
            "market": market,
            "records": len(prices),
            "average_price_per_kg": round(sum(prices) / len(prices), 2),
            "minimum_price_per_kg": round(min(prices), 2),
            "maximum_price_per_kg": round(max(prices), 2),
        })

    return results


def calculate_price_differences(rows):
    prices_by_key = defaultdict(list)

    for row in rows:
        key = (row["price_date"], row["commodity"], row["market"])
        prices_by_key[key].append(float(row["price_per_kg"]))

    results = []

    dates_and_commodities = sorted(
        {(row["price_date"], row["commodity"]) for row in rows}
    )

    for price_date, commodity in dates_and_commodities:
        source_key = (price_date, commodity, "Hyderabad")
        destination_key = (price_date, commodity, "Vijayawada")

        source_prices = prices_by_key.get(source_key, [])
        destination_prices = prices_by_key.get(destination_key, [])

        if not source_prices or not destination_prices:
            continue

        source_price = source_prices[0]
        destination_price = destination_prices[0]
        difference = destination_price - source_price

        results.append({
            "price_date": price_date,
            "commodity": commodity,
            "source_price_per_kg": source_price,
            "destination_price_per_kg": destination_price,
            "price_difference_per_kg": round(difference, 2),
        })

    return results


def main():
    if not DATA_FILE.exists():
        raise FileNotFoundError(f"Dataset not found: {DATA_FILE}")

    rows = load_prices()

    if not rows:
        raise ValueError("Commodity price dataset is empty")

    summary = summarize_prices(rows)
    differences = calculate_price_differences(rows)

    print("Commodity Price Summary")
    print("-" * 70)

    for item in summary:
        print(
            f"{item['commodity']:10} | "
            f"{item['market']:12} | "
            f"Records: {item['records']:2} | "
            f"Avg: {item['average_price_per_kg']:6.2f} | "
            f"Min: {item['minimum_price_per_kg']:6.2f} | "
            f"Max: {item['maximum_price_per_kg']:6.2f}"
        )

    print()
    print("Hyderabad to Vijayawada Price Difference")
    print("-" * 70)

    for item in differences:
        print(
            f"{item['price_date']} | "
            f"{item['commodity']:10} | "
            f"Hyderabad: {item['source_price_per_kg']:6.2f} | "
            f"Vijayawada: {item['destination_price_per_kg']:6.2f} | "
            f"Difference: {item['price_difference_per_kg']:6.2f}/kg"
        )


if __name__ == "__main__":
    main()
