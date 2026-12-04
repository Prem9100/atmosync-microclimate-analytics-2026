from pathlib import Path
from typing import Any

import pandas as pd
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from .api_analytics import get_arbitrage_analytics


app = FastAPI(
    title="AtmoSync Analytics API",
    description="FastAPI backend for AtmoSync analytics and dashboard integration.",
    version="1.1.0",
)


# ============================================================
# CORS CONFIGURATION
# ============================================================

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:3000",
        "http://127.0.0.1:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ============================================================
# DATA FILE
# ============================================================

DATA_FILE = (
    Path(__file__).resolve().parents[2]
    / "data"
    / "commodity_prices.csv"
)


# ============================================================
# LOAD DATA
# ============================================================

def load_commodity_data() -> pd.DataFrame:
    """
    Load commodity price data from CSV.

    Expected columns:
        price_date
        commodity
        market
        price_per_kg
    """

    if not DATA_FILE.exists():
        raise FileNotFoundError(
            f"Commodity dataset not found: {DATA_FILE}"
        )

    df = pd.read_csv(DATA_FILE)

    # Normalize column names
    df.columns = [column.strip().upper() for column in df.columns]

    required_columns = {
        "PRICE_DATE",
        "COMMODITY",
        "MARKET",
        "PRICE_PER_KG",
    }

    missing_columns = required_columns - set(df.columns)

    if missing_columns:
        raise ValueError(
            f"Missing required columns: {sorted(missing_columns)}"
        )

    # Clean data
    df["PRICE_DATE"] = pd.to_datetime(
        df["PRICE_DATE"],
        errors="coerce",
    )

    df["COMMODITY"] = df["COMMODITY"].astype(str).str.strip()
    df["MARKET"] = df["MARKET"].astype(str).str.strip()

    df["PRICE_PER_KG"] = pd.to_numeric(
        df["PRICE_PER_KG"],
        errors="coerce",
    )

    # Remove invalid rows
    df = df.dropna(
        subset=[
            "PRICE_DATE",
            "COMMODITY",
            "MARKET",
            "PRICE_PER_KG",
        ]
    )

    # Convert date back to string for JSON compatibility
    df["PRICE_DATE"] = df["PRICE_DATE"].dt.strftime("%Y-%m-%d")

    return df


# ============================================================
# ROOT
# ============================================================

@app.get("/")
def root():
    return {
        "project": "AtmoSync Microclimate Analytics",
        "service": "Analytics API",
        "status": "running",
        "version": "1.1.0",
    }


# ============================================================
# HEALTH CHECK
# ============================================================

@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "service": "atmosync-api",
    }


# ============================================================
# ARBITRAGE ANALYTICS
# ============================================================

@app.get("/api/v1/analytics/arbitrage")
def arbitrage_analytics():
    """
    Generate commodity arbitrage analytics.

    The response contains:
        - analysis
        - record_count
        - opportunities
        - markets
        - market_summary
        - raw_records
    """

    try:
        df = load_commodity_data()

        # Existing arbitrage calculation
        result = get_arbitrage_analytics(df)

        # ----------------------------------------------------
        # MARKET INFORMATION
        # ----------------------------------------------------

        markets = sorted(
            df["MARKET"].dropna().unique().tolist()
        )

        # ----------------------------------------------------
        # MARKET SUMMARY
        # ----------------------------------------------------

        market_summary_df = (
            df.groupby("MARKET", as_index=False)
            .agg(
                average_price=("PRICE_PER_KG", "mean"),
                minimum_price=("PRICE_PER_KG", "min"),
                maximum_price=("PRICE_PER_KG", "max"),
                records=("PRICE_PER_KG", "count"),
            )
        )

        market_summary_df["average_price"] = (
            market_summary_df["average_price"].round(2)
        )

        market_summary_df["minimum_price"] = (
            market_summary_df["minimum_price"].round(2)
        )

        market_summary_df["maximum_price"] = (
            market_summary_df["maximum_price"].round(2)
        )

        market_summary = market_summary_df.to_dict(
            orient="records"
        )

        # ----------------------------------------------------
        # RAW RECORDS
        # ----------------------------------------------------

        raw_records = df.to_dict(orient="records")

        # ----------------------------------------------------
        # ADD MARKET INFORMATION TO OPPORTUNITIES
        # ----------------------------------------------------

        opportunities = result.get("opportunities", [])

        enriched_opportunities = []

        for opportunity in opportunities:
            item = dict(opportunity)

            # The arbitrage calculation compares the two markets.
            # Keep the actual market names visible in the API.
            item["markets"] = markets

            if len(markets) >= 2:
                item["market_pair"] = (
                    f"{markets[0]} -> {markets[1]}"
                )
            elif len(markets) == 1:
                item["market_pair"] = markets[0]
            else:
                item["market_pair"] = "N/A"

            enriched_opportunities.append(item)

        # ----------------------------------------------------
        # FINAL RESPONSE
        # ----------------------------------------------------

        return {
            "analysis": "commodity_arbitrage",

            "record_count": len(enriched_opportunities),

            "opportunities": enriched_opportunities,

            # Available market/city names
            "markets": markets,

            # Market-level analytics
            "market_summary": market_summary,

            # Original CSV records
            "raw_records": raw_records,
        }

    except FileNotFoundError as exc:
        raise HTTPException(
            status_code=404,
            detail=str(exc),
        )

    except Exception as exc:
        raise HTTPException(
            status_code=500,
            detail=f"Unable to generate arbitrage analytics: {exc}",
        )


# ============================================================
# MARKET ANALYTICS
# ============================================================

@app.get("/api/v1/analytics/markets")
def market_analytics():
    """
    Return market-level analytics directly.

    Useful for dashboard visualizations.
    """

    try:
        df = load_commodity_data()

        summary = (
            df.groupby("MARKET", as_index=False)
            .agg(
                average_price=("PRICE_PER_KG", "mean"),
                minimum_price=("PRICE_PER_KG", "min"),
                maximum_price=("PRICE_PER_KG", "max"),
                record_count=("PRICE_PER_KG", "count"),
            )
        )

        summary["average_price"] = (
            summary["average_price"].round(2)
        )

        summary["minimum_price"] = (
            summary["minimum_price"].round(2)
        )

        summary["maximum_price"] = (
            summary["maximum_price"].round(2)
        )

        return {
            "analysis": "market_analytics",
            "market_count": len(summary),
            "markets": summary.to_dict(
                orient="records"
            ),
        }

    except FileNotFoundError as exc:
        raise HTTPException(
            status_code=404,
            detail=str(exc),
        )

    except Exception as exc:
        raise HTTPException(
            status_code=500,
            detail=f"Unable to generate market analytics: {exc}",
        )


# ============================================================
# RAW DATA
# ============================================================

@app.get("/api/v1/data/commodity-prices")
def commodity_price_data():
    """
    Return all records from commodity_prices.csv.

    This endpoint is useful when the dashboard needs
    the original market-level data.
    """

    try:
        df = load_commodity_data()

        return {
            "record_count": len(df),
            "markets": sorted(
                df["MARKET"].unique().tolist()
            ),
            "commodities": sorted(
                df["COMMODITY"].unique().tolist()
            ),
            "records": df.to_dict(
                orient="records"
            ),
        }

    except FileNotFoundError as exc:
        raise HTTPException(
            status_code=404,
            detail=str(exc),
        )

    except Exception as exc:
        raise HTTPException(
            status_code=500,
            detail=f"Unable to load commodity data: {exc}",
        )
