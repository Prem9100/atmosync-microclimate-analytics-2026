from pathlib import Path

import pandas as pd
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from .api_analytics import get_arbitrage_analytics


app = FastAPI(
    title="AtmoSync Analytics API",
    description="FastAPI backend for AtmoSync analytics and dashboard integration.",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://localhost:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


DATA_FILE = (
    Path(__file__).resolve().parents[2] / "data" / "commodity_prices.csv"
)


def load_commodity_data() -> pd.DataFrame:
    if not DATA_FILE.exists():
        raise FileNotFoundError(
            f"Commodity dataset not found: {DATA_FILE}"
        )

    df = pd.read_csv(DATA_FILE)

    df.columns = [column.upper() for column in df.columns]

    return df


@app.get("/")
def root():
    return {
        "project": "AtmoSync Microclimate Analytics",
        "service": "Analytics API",
        "status": "running",
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "service": "atmosync-api",
    }


@app.get("/api/v1/analytics/arbitrage")
def arbitrage_analytics():
    try:
        df = load_commodity_data()
        return get_arbitrage_analytics(df)
    except FileNotFoundError as exc:
        raise HTTPException(status_code=404, detail=str(exc))
    except Exception as exc:
        raise HTTPException(
            status_code=500,
            detail=f"Unable to generate arbitrage analytics: {exc}",
        )
