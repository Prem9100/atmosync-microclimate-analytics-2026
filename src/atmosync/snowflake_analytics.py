import snowflake.connector

from pathlib import Path


DBT_ACCOUNT = "VUWJNVK-UF35711"
DBT_USER = "ATMOSYNC_DBT_USER"
DBT_PRIVATE_KEY_PATH = (
    Path(__file__).resolve().parents[2]
    / "atmosync_dbt"
    / "dbt_private_key.pem"
)
DBT_WAREHOUSE = "ATMOSYNC_WH"
DBT_DATABASE = "ATMOSYNC_DB"
DBT_SCHEMA = "RAW"
DBT_ROLE = "ATMOSYNC_DBT_ROLE"


def get_commodity_arbitrage_analytics() -> list[dict]:
    """
    Read commodity arbitrage analytics from the Snowflake dbt model.
    """

    conn = snowflake.connector.connect(
        account=DBT_ACCOUNT,
        user=DBT_USER,
        private_key_file=str(DBT_PRIVATE_KEY_PATH),
        warehouse=DBT_WAREHOUSE,
        database=DBT_DATABASE,
        schema=DBT_SCHEMA,
        role=DBT_ROLE,
    )

    cursor = conn.cursor()

    try:
        cursor.execute(
            """
            SELECT
                PRICE_DATE,
                COMMODITY,
                SOURCE_MARKET,
                DESTINATION_MARKET,
                SOURCE_PRICE_PER_KG,
                DESTINATION_PRICE_PER_KG,
                PRICE_DIFFERENCE_PER_KG,
                PRICE_SPREAD_PERCENT,
                QUANTITY_KG,
                AVG_RISK_SCORE,
                RISK_LEVEL,
                ARBITRAGE_STATUS
            FROM RAW.COMMODITY_ARBITRAGE_ANALYTICS
            ORDER BY PRICE_DATE, COMMODITY
            """
        )

        columns = [column[0] for column in cursor.description]

        return [
            dict(zip(columns, row))
            for row in cursor.fetchall()
        ]

    finally:
        cursor.close()
        conn.close()
