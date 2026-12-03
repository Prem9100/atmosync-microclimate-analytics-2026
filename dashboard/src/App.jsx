import React, { useEffect, useMemo, useState } from "react";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  LineChart,
  Line,
} from "recharts";

const API_URL = "http://127.0.0.1:8000";

const COLORS = ["#22d3ee", "#60a5fa", "#34d399", "#f59e0b"];

function App() {
  const [analyticsData, setAnalyticsData] = useState([]);
  const [marketData, setMarketData] = useState([]);
  const [commodityFilter, setCommodityFilter] =
    useState("All Commodities");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // =========================================================
  // LOAD ARBITRAGE ANALYTICS
  // =========================================================
  useEffect(() => {
    fetch(`${API_URL}/api/v1/analytics/arbitrage`)
      .then((response) => {
        if (!response.ok) {
          throw new Error(
            `Analytics API failed: ${response.status}`
          );
        }

        return response.json();
      })
      .then((result) => {
        setAnalyticsData(result.opportunities || []);
      })
      .catch((err) => {
        setError(err.message);
      });
  }, []);

  // =========================================================
  // LOAD RAW MARKET DATA
  // =========================================================
  useEffect(() => {
    fetch(`${API_URL}/api/v1/data/commodity-prices`)
      .then((response) => {
        if (!response.ok) {
          throw new Error(
            `Market API failed: ${response.status}`
          );
        }

        return response.json();
      })
      .then((result) => {
        setMarketData(result.records || []);
      })
      .catch((err) => {
        console.error("Market data error:", err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  // =========================================================
  // COMMODITIES
  // =========================================================
  const commodities = useMemo(() => {
    return [
      ...new Set(
        marketData
          .map((row) => row.COMMODITY)
          .filter(Boolean)
      ),
    ];
  }, [marketData]);

  // =========================================================
  // FILTER MARKET DATA BY COMMODITY
  // =========================================================
  const filteredMarketData = useMemo(() => {
    if (commodityFilter === "All Commodities") {
      return marketData;
    }

    return marketData.filter(
      (row) => row.COMMODITY === commodityFilter
    );
  }, [marketData, commodityFilter]);

  // =========================================================
  // FILTER ARBITRAGE DATA BY COMMODITY
  // =========================================================
  const filteredAnalyticsData = useMemo(() => {
    if (commodityFilter === "All Commodities") {
      return analyticsData;
    }

    const selectedCommodity =
      commodityFilter.toLowerCase();

    return analyticsData.filter((row) => {
      const commodity = String(
        row.COMMODITY ||
          row.commodity ||
          ""
      ).toLowerCase();

      return commodity === selectedCommodity;
    });
  }, [analyticsData, commodityFilter]);

  // =========================================================
  // KPI CALCULATIONS
  // =========================================================
  const metrics = useMemo(() => {
    const opportunities =
      filteredAnalyticsData.filter((row) => {
        const status = String(
          row.ARBITRAGE_STATUS ||
            row.STATUS ||
            row.status ||
            ""
        ).toUpperCase();

        return status === "OPPORTUNITY";
      }).length;

    const spreads = filteredAnalyticsData
      .map((row) =>
        Number(
          row.PRICE_SPREAD_PERCENT ||
            row.SPREAD_PERCENT ||
            row.price_spread_percent ||
            0
        )
      )
      .filter((value) => !Number.isNaN(value));

    const differences = filteredAnalyticsData
      .map((row) =>
        Number(
          row.PRICE_DIFFERENCE_PER_KG ||
            row.PRICE_DIFFERENCE ||
            row.price_difference_per_kg ||
            0
        )
      )
      .filter((value) => !Number.isNaN(value));

    return {
      opportunities,

      avgSpread:
        spreads.length > 0
          ? spreads.reduce(
              (sum, value) => sum + value,
              0
            ) / spreads.length
          : 0,

      avgDifference:
        differences.length > 0
          ? differences.reduce(
              (sum, value) => sum + value,
              0
            ) / differences.length
          : 0,

      marketRecords: filteredMarketData.length,
    };
  }, [
    filteredAnalyticsData,
    filteredMarketData,
  ]);

  // =========================================================
  // STATUS DATA
  // =========================================================
  const statusData = useMemo(() => {
    const grouped = {};

    filteredAnalyticsData.forEach((row) => {
      const status =
        row.ARBITRAGE_STATUS ||
        row.STATUS ||
        row.status ||
        "UNKNOWN";

      grouped[status] =
        (grouped[status] || 0) + 1;
    });

    return Object.entries(grouped).map(
      ([name, value]) => ({
        name,
        value,
      })
    );
  }, [filteredAnalyticsData]);

  // =========================================================
  // COMMODITY SPREAD DATA
  // =========================================================
  const commoditySpreadData = useMemo(() => {
    const grouped = {};

    filteredAnalyticsData.forEach((row) => {
      const commodity =
        row.COMMODITY ||
        row.commodity ||
        "Unknown";

      const spread = Number(
        row.PRICE_SPREAD_PERCENT ||
          row.SPREAD_PERCENT ||
          row.price_spread_percent ||
          0
      );

      if (!grouped[commodity]) {
        grouped[commodity] = {
          total: 0,
          count: 0,
        };
      }

      grouped[commodity].total += spread;
      grouped[commodity].count += 1;
    });

    return Object.entries(grouped).map(
      ([commodity, values]) => ({
        commodity,

        spread:
          values.count > 0
            ? Number(
                (
                  values.total /
                  values.count
                ).toFixed(2)
              )
            : 0,
      })
    );
  }, [filteredAnalyticsData]);

  // =========================================================
  // MARKET AVERAGE DATA
  // =========================================================
  const marketAverageData = useMemo(() => {
    const grouped = {};

    filteredMarketData.forEach((row) => {
      const market = row.MARKET;

      const price = Number(
        row.PRICE_PER_KG || 0
      );

      if (!market) {
        return;
      }

      if (!grouped[market]) {
        grouped[market] = {
          total: 0,
          count: 0,
        };
      }

      grouped[market].total += price;
      grouped[market].count += 1;
    });

    return Object.entries(grouped).map(
      ([market, values]) => ({
        market,

        averagePrice:
          values.count > 0
            ? Number(
                (
                  values.total /
                  values.count
                ).toFixed(2)
              )
            : 0,
      })
    );
  }, [filteredMarketData]);

  // =========================================================
  // PRICE TREND
  // =========================================================
  const priceTrendData = useMemo(() => {
    const grouped = {};

    filteredMarketData.forEach((row) => {
      const date = row.PRICE_DATE;

      if (!date) {
        return;
      }

      const price = Number(
        row.PRICE_PER_KG || 0
      );

      if (!grouped[date]) {
        grouped[date] = {
          date,
          total: 0,
          count: 0,
        };
      }

      grouped[date].total += price;
      grouped[date].count += 1;
    });

    return Object.values(grouped)
      .map((item) => ({
        date: item.date,

        averagePrice:
          item.count > 0
            ? Number(
                (
                  item.total /
                  item.count
                ).toFixed(2)
              )
            : 0,
      }))
      .sort(
        (a, b) =>
          new Date(a.date) -
          new Date(b.date)
      );
  }, [filteredMarketData]);

  // =========================================================
  // LATEST RECORDS
  // =========================================================
  const latestRecords = useMemo(() => {
    return [...filteredMarketData]
      .sort(
        (a, b) =>
          new Date(b.PRICE_DATE) -
          new Date(a.PRICE_DATE)
      )
      .slice(0, 20);
  }, [filteredMarketData]);

  // =========================================================
  // LOADING
  // =========================================================
  if (loading) {
    return (
      <div className="app-shell">
        <main className="main-content">
          <div className="loading-panel">
            Loading AtmoSync Analytics...
          </div>
        </main>
      </div>
    );
  }

  // =========================================================
  // ERROR
  // =========================================================
  if (error) {
    return (
      <div className="app-shell">
        <main className="main-content">
          <div className="error-panel">
            Unable to connect to AtmoSync API.
            <br />
            {error}
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="app-shell">

      {/* =====================================================
          SIDEBAR
      ===================================================== */}
      <aside className="sidebar">

        <div className="brand">
          <div className="brand-logo">
            A
          </div>

          <div>
            <div className="brand-name">
              AtmoSync
            </div>

            <div className="brand-subtitle">
              Microclimate Analytics
            </div>
          </div>
        </div>

        <nav className="sidebar-nav">

          <a
            href="#overview"
            className="sidebar-link active"
          >
            <span>⌂</span>
            Overview
          </a>

          <a
            href="#market"
            className="sidebar-link"
          >
            <span>◈</span>
            Market Intelligence
          </a>

          <a
            href="#analytics"
            className="sidebar-link"
          >
            <span>◉</span>
            Analytics
          </a>

          <a
            href="#records"
            className="sidebar-link"
          >
            <span>▣</span>
            Latest Records
          </a>

        </nav>

        <div className="system-section">

          <div className="section-label">
            SYSTEM
          </div>

          {[
            "Kafka",
            "Python",
            "Snowflake",
            "dbt",
            "FastAPI",
            "React",
          ].map((item) => (
            <div
              className="system-item"
              key={item}
            >
              <span className="status-dot"></span>
              {item}
            </div>
          ))}

        </div>

        <div className="team-section">

          <div className="section-label">
            TEAM
          </div>

          <div className="team-member">
            <div className="member-avatar">
              PK
            </div>

            <div>
              <div className="member-name">
                Miriyala Prem Kumar
              </div>

              <div className="member-role">
                Team Lead · Kafka
              </div>
            </div>
          </div>

          <div className="team-member">
            <div className="member-avatar">
              DS
            </div>

            <div>
              <div className="member-name">
                Mavuri Deepika Sai Sravanti
              </div>

              <div className="member-role">
                Python Analytics
              </div>
            </div>
          </div>

          <div className="team-member">
            <div className="member-avatar">
              PP
            </div>

            <div>
              <div className="member-name">
                Pravallika Priyadharshini
              </div>

              <div className="member-role">
                Snowflake · dbt
              </div>
            </div>
          </div>

          <div className="team-member">
            <div className="member-avatar">
              JM
            </div>

            <div>
              <div className="member-name">
                Killi Jaya Madhuri
              </div>

              <div className="member-role">
                Superset · Dashboard
              </div>
            </div>
          </div>

        </div>

      </aside>

      {/* =====================================================
          MAIN CONTENT
      ===================================================== */}
      <main className="main-content">

        {/* HEADER */}
        <header className="top-header">

          <div>
            <div className="eyebrow">
              ATMOSYNC
            </div>

            <div className="header-title">
              Microclimate Analytics
            </div>
          </div>

          <div className="connection-status">
            <span className="status-dot"></span>
            LIVE ANALYTICS
          </div>

        </header>

        {/* ===================================================
            HERO
        =================================================== */}
        <section
          className="hero-section"
          id="overview"
        >

          <div className="hero-content">

            <div className="hero-left">

              <div className="hero-eyebrow">
                REAL-TIME MARKET INTELLIGENCE
              </div>

              <h1 className="hero-title">
                <span>Market</span>
                <span className="hero-title-accent">
                  Intelligence
                </span>
              </h1>

              <p className="hero-description">
                Monitor commodity price movements,
                arbitrage opportunities and market
                behavior across connected locations.
              </p>

              {/* COMMODITY FILTER */}
              <div
                className="hero-filter"
                id="market"
              >

                <label htmlFor="commodity-select">
                  COMMODITY
                </label>

                <select
                  id="commodity-select"
                  className="market-select"
                  value={commodityFilter}
                  onChange={(event) =>
                    setCommodityFilter(
                      event.target.value
                    )
                  }
                >

                  <option value="All Commodities">
                    All Commodities
                  </option>

                  {commodities.map((commodity) => (
                    <option
                      key={commodity}
                      value={commodity}
                    >
                      {commodity}
                    </option>
                  ))}

                </select>

              </div>

            </div>

            {/* SIGNAL CARD */}
            <div className="hero-signal-card">

              <div className="signal-header">

                <span>
                  MARKET SIGNAL
                </span>

                <span className="signal-active">
                  LIVE
                </span>

              </div>

              <div className="signal-value">
                {metrics.avgSpread.toFixed(2)}%
              </div>

              <div className="signal-description">
                Average price spread
              </div>

              <div className="signal-bars">

                {[42, 64, 51, 78, 60, 88, 70].map(
                  (height, index) => (
                    <span
                      key={index}
                      style={{
                        height: `${height}%`,
                      }}
                    />
                  )
                )}

              </div>

            </div>

          </div>

        </section>

        {/* ===================================================
            KPI CARDS
        =================================================== */}
        <section className="kpi-grid">

          <div className="kpi-card">

            <div className="kpi-label">
              ARBITRAGE OPPORTUNITIES
            </div>

            <div className="kpi-value">
              {metrics.opportunities}
            </div>

            <div className="kpi-footer">
              Detected opportunities
            </div>

          </div>

          <div className="kpi-card">

            <div className="kpi-label">
              AVG PRICE SPREAD
            </div>

            <div className="kpi-value">
              {metrics.avgSpread.toFixed(2)}%
            </div>

            <div className="kpi-footer">
              Average market spread
            </div>

          </div>

          <div className="kpi-card">

            <div className="kpi-label">
              AVG PRICE DIFFERENCE
            </div>

            <div className="kpi-value">
              ₹{metrics.avgDifference.toFixed(2)}
            </div>

            <div className="kpi-footer">
              Average difference per kg
            </div>

          </div>

          <div className="kpi-card">

            <div className="kpi-label">
              MARKET RECORDS
            </div>

            <div className="kpi-value">
              {metrics.marketRecords}
            </div>

            <div className="kpi-footer">
              Raw market price records
            </div>

          </div>

        </section>

        {/* ===================================================
            ANALYTICS
        =================================================== */}
        <section
          className="analytics-grid"
          id="analytics"
        >

          {/* STATUS PANEL */}
          <div className="panel status-panel">

            <div className="panel-header">

              <div>
                <div className="panel-kicker">
                  OPPORTUNITY ANALYSIS
                </div>

                <h2>
                  Arbitrage Status
                </h2>
              </div>

              <div className="panel-badge">
                LIVE
              </div>

            </div>

            <div className="chart-container">

              {statusData.length === 0 ? (
                <div className="empty-chart">
                  No arbitrage data available
                </div>
              ) : (
                <ResponsiveContainer
                  width="100%"
                  height="100%"
                >
                  <PieChart>

                    <Pie
                      data={statusData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      outerRadius={100}
                      innerRadius={58}
                      paddingAngle={3}
                    >

                      {statusData.map(
                        (_, index) => (
                          <Cell
                            key={`cell-${index}`}
                            fill={
                              COLORS[
                                index %
                                  COLORS.length
                              ]
                            }
                          />
                        )
                      )}

                    </Pie>

                    <Tooltip
                      contentStyle={{
                        background:
                          "#071827",
                        border:
                          "1px solid rgba(34,211,238,0.35)",
                        borderRadius:
                          "8px",
                        color: "#fff",
                      }}
                    />

                    <Legend />

                  </PieChart>
                </ResponsiveContainer>
              )}

            </div>

          </div>

          {/* COMMODITY PANEL */}
          <div className="panel commodity-panel">

            <div className="panel-header">

              <div>
                <div className="panel-kicker">
                  COMMODITY ANALYSIS
                </div>

                <h2>
                  Average Price Spread
                </h2>
              </div>

              <div className="panel-badge">
                BY COMMODITY
              </div>

            </div>

            <div className="chart-container">

              {commoditySpreadData.length ===
              0 ? (
                <div className="empty-chart">
                  No commodity data available
                </div>
              ) : (
                <ResponsiveContainer
                  width="100%"
                  height="100%"
                >

                  <BarChart
                    data={commoditySpreadData}
                    margin={{
                      top: 10,
                      right: 20,
                      left: 0,
                      bottom: 10,
                    }}
                  >

                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="rgba(148,163,184,0.15)"
                    />

                    <XAxis
                      dataKey="commodity"
                      tick={{
                        fill: "#8db0bd",
                        fontSize: 11,
                      }}
                    />

                    <YAxis
                      tick={{
                        fill: "#8db0bd",
                        fontSize: 11,
                      }}
                    />

                    <Tooltip
                      contentStyle={{
                        background:
                          "#071827",
                        border:
                          "1px solid rgba(34,211,238,0.35)",
                        borderRadius:
                          "8px",
                      }}
                      formatter={(value) => [
                        `${Number(
                          value
                        ).toFixed(2)}%`,
                        "Average Spread",
                      ]}
                    />

                    <Bar
                      dataKey="spread"
                      fill="#22d3ee"
                      radius={[
                        7,
                        7,
                        0,
                        0,
                      ]}
                    />

                  </BarChart>

                </ResponsiveContainer>
              )}

            </div>

          </div>

        </section>

        {/* ===================================================
            MARKET PRICE TREND
        =================================================== */}
        <section className="trend-panel">

          <div className="panel">

            <div className="panel-header">

              <div>
                <div className="panel-kicker">
                  MARKET ANALYTICS
                </div>

                <h2>
                  Market Price Trend
                </h2>
              </div>

              <div className="record-count">
                {filteredMarketData.length} records
              </div>

            </div>

            <div className="line-chart-container">

              {priceTrendData.length === 0 ? (
                <div className="empty-chart">
                  No market data available
                </div>
              ) : (
                <ResponsiveContainer
                  width="100%"
                  height="100%"
                >

                  <LineChart
                    data={priceTrendData}
                    margin={{
                      top: 10,
                      right: 20,
                      left: 0,
                      bottom: 10,
                    }}
                  >

                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="rgba(148,163,184,0.15)"
                    />

                    <XAxis
                      dataKey="date"
                      tick={{
                        fill: "#8db0bd",
                        fontSize: 10,
                      }}
                    />

                    <YAxis
                      tick={{
                        fill: "#8db0bd",
                        fontSize: 11,
                      }}
                    />

                    <Tooltip
                      contentStyle={{
                        background:
                          "#071827",
                        border:
                          "1px solid rgba(34,211,238,0.35)",
                        borderRadius:
                          "8px",
                      }}
                      formatter={(value) => [
                        `₹${Number(
                          value
                        ).toFixed(2)}`,
                        "Average Price",
                      ]}
                    />

                    <Line
                      type="monotone"
                      dataKey="averagePrice"
                      stroke="#22d3ee"
                      strokeWidth={3}
                      dot={{ r: 3 }}
                    />

                  </LineChart>

                </ResponsiveContainer>
              )}

            </div>

          </div>

        </section>

        {/* ===================================================
            MARKET AVERAGE
        =================================================== */}
        <section className="trend-panel">

          <div className="panel">

            <div className="panel-header">

              <div>
                <div className="panel-kicker">
                  MARKET COMPARISON
                </div>

                <h2>
                  Average Price by Market
                </h2>
              </div>

              <div className="record-count">
                {Object.keys(
                  marketAverageData
                ).length ||
                  marketAverageData.length}{" "}
                markets
              </div>

            </div>

            <div className="chart-container">

              <ResponsiveContainer
                width="100%"
                height="100%"
              >

                <BarChart
                  data={marketAverageData}
                  margin={{
                    top: 10,
                    right: 20,
                    left: 0,
                    bottom: 10,
                  }}
                >

                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="rgba(148,163,184,0.15)"
                  />

                  <XAxis
                    dataKey="market"
                    tick={{
                      fill: "#8db0bd",
                      fontSize: 11,
                    }}
                  />

                  <YAxis
                    tick={{
                      fill: "#8db0bd",
                      fontSize: 11,
                    }}
                  />

                  <Tooltip
                    contentStyle={{
                      background:
                        "#071827",
                      border:
                        "1px solid rgba(34,211,238,0.35)",
                      borderRadius:
                        "8px",
                    }}
                    formatter={(value) => [
                      `₹${Number(
                        value
                      ).toFixed(2)}`,
                      "Average Price",
                    ]}
                  />

                  <Bar
                    dataKey="averagePrice"
                    fill="#22d3ee"
                    radius={[
                      7,
                      7,
                      0,
                      0,
                    ]}
                  />

                </BarChart>

              </ResponsiveContainer>

            </div>

          </div>

        </section>

        {/* ===================================================
            LATEST RECORDS
        =================================================== */}
        <section
          className="records-panel"
          id="records"
        >

          <div className="panel">

            <div className="panel-header">

              <div>
                <div className="panel-kicker">
                  LIVE DATASET
                </div>

                <h2>
                  Latest Analytics Records
                </h2>
              </div>

              <div className="record-count">
                Showing{" "}
                {latestRecords.length} of{" "}
                {filteredMarketData.length}
              </div>

            </div>

            <div className="table-wrapper">

              <table>

                <thead>
                  <tr>
                    <th>
                      DATE
                    </th>

                    <th>
                      COMMODITY
                    </th>

                    <th>
                      MARKET
                    </th>

                    <th>
                      PRICE / KG
                    </th>
                  </tr>
                </thead>

                <tbody>

                  {latestRecords.map(
                    (row, index) => (
                      <tr
                        key={`${row.PRICE_DATE}-${row.COMMODITY}-${row.MARKET}-${index}`}
                      >

                        <td>
                          {row.PRICE_DATE}
                        </td>

                        <td>
                          {row.COMMODITY}
                        </td>

                        <td>
                          <span className="status-badge success">
                            {row.MARKET}
                          </span>
                        </td>

                        <td>
                          ₹
                          {Number(
                            row.PRICE_PER_KG ||
                              0
                          ).toFixed(2)}
                        </td>

                      </tr>
                    )
                  )}

                </tbody>

              </table>

            </div>

          </div>

        </section>

      </main>

    </div>
  );
}

export default App;