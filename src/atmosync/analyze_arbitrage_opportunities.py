import pandas as pd


def analyze_arbitrage_opportunities(df):
    """
    Analyze commodity price differences between
    Hyderabad and Vijayawada.
    """

    price_data = df.pivot_table(
        index=["PRICE_DATE", "COMMODITY"],
        columns="MARKET",
        values="PRICE_PER_KG",
        aggfunc="mean"
    ).reset_index()

    price_data["PRICE_DIFFERENCE_PER_KG"] = (
        price_data["Vijayawada"] - price_data["Hyderabad"]
    )

    price_data["PRICE_SPREAD_PERCENT"] = (
        price_data["PRICE_DIFFERENCE_PER_KG"]
        / price_data["Hyderabad"]
        * 100
    ).round(2)

    price_data["ARBITRAGE_STATUS"] = price_data[
        "PRICE_DIFFERENCE_PER_KG"
    ].apply(
        lambda x: "OPPORTUNITY"
        if x > 0
        else "NO_OPPORTUNITY"
    )

    return price_data[
        [
            "PRICE_DATE",
            "COMMODITY",
            "PRICE_DIFFERENCE_PER_KG",
            "PRICE_SPREAD_PERCENT",
            "ARBITRAGE_STATUS",
        ]
    ]
