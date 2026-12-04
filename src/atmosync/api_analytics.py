from typing import Any

import pandas as pd

from .analyze_arbitrage_opportunities import analyze_arbitrage_opportunities


def get_arbitrage_analytics(df: pd.DataFrame) -> dict[str, Any]:
    """
    Prepare arbitrage analytics in an API-ready response format.
    """

    result = analyze_arbitrage_opportunities(df)

    return {
        "analysis": "commodity_arbitrage",
        "record_count": len(result),
        "opportunities": result.to_dict(orient="records"),
    }
