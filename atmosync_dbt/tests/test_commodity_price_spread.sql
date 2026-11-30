SELECT *
FROM {{ ref('commodity_arbitrage_analytics') }}
WHERE PRICE_SPREAD_PERCENT != CASE
    WHEN SOURCE_PRICE_PER_KG IS NULL
      OR SOURCE_PRICE_PER_KG = 0
    THEN NULL
    ELSE ROUND(
        (
            (DESTINATION_PRICE_PER_KG - SOURCE_PRICE_PER_KG)
            / SOURCE_PRICE_PER_KG
        ) * 100,
        2
    )
END