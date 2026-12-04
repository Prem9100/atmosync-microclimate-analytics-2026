# AtmoSync – Microclimate Analytics Platform

**Infotact Solutions | Data Analytics Project**

AtmoSync is a microclimate analytics platform designed to demonstrate IoT-based environmental monitoring, real-time data streaming, data transformation, commodity price analysis and interactive dashboard visualization.

The project combines synthetic sensor telemetry with commodity price data to demonstrate how environmental conditions and market prices can be analysed together.

## 1. Project Objectives

- Generate synthetic IoT sensor telemetry for commodity containers.
- Stream telemetry using Apache Kafka.
- Store sensor events in Snowflake.
- Transform raw data using dbt.
- Calculate sensor risk scores and environmental alerts.
- Analyse commodity price trends and arbitrage opportunities.
- Provide analytics through a FastAPI backend and React dashboard.

## 2. System Architecture

**Data flow:**

Python Simulator → Kafka Producer → Apache Kafka → Kafka Consumer → Snowflake → dbt → Analytics

The React dashboard retrieves commodity and arbitrage analytics through FastAPI.

## 3. Technology Stack

| Component | Technology |
|---|---|
| Programming | Python |
| Streaming | Apache Kafka |
| Data warehouse | Snowflake |
| Data transformation | dbt |
| Backend | FastAPI |
| Frontend | React.js |
| Build tool | Vite |
| Visualization | Recharts |
| Containerization | Docker and Docker Compose |
| Testing | Pytest |
| Version control | Git and GitHub |
| BI environment | Apache Superset |

## 4. Project Structure

```text
atmosync-microclimate-analytics/
│
├── config/
│   └── .env.example
│
├── data/
│   └── commodity_prices.csv
│
├── src/
│   └── atmosync/
│       ├── simulator.py
│       ├── producer.py
│       ├── snowflake_consumer.py
│       ├── config.py
│       ├── api.py
│       ├── api_analytics.py
│       ├── analyze_arbitrage_opportunities.py
│       ├── analyze_commodity_trends.py
│       └── validate_commodity_prices.py
│
├── atmosync_dbt/
│   ├── models/
│   │   ├── staging/
│   │   │   ├── stg_commodity_prices.sql
│   │   │   └── stg_sensor_events.sql
│   │   └── analytics/
│   │       ├── sensor_events_analytics.sql
│   │       └── commodity_arbitrage_analytics.sql
│   └── seeds/
│       └── commodity_prices.csv
│
├── dashboard/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── styles.css
│   ├── package.json
│   └── index.html
│
├── tests/
├── docs/
├── docker-compose.yml
├── Dockerfile.superset
├── requirements.txt
├── pyproject.toml
└── README.md
```

## 5. Python IoT Telemetry Simulator

The simulator generates synthetic environmental readings for four containers:

- CONT_001
- CONT_002
- CONT_003
- CONT_004

It generates readings for three commodities: Avocado, Mango and Banana.

Each event contains:

- Event ID
- UTC event timestamp
- Container ID
- Commodity
- Temperature in Celsius
- Humidity percentage
- Vibration in g
- Quantity in kilograms

Approximately 15% of generated events use unusual environmental readings to demonstrate anomaly and risk analysis.

## 6. Kafka Streaming Pipeline

Kafka topic:

`atmosync.sensor.telemetry`

The Python producer:

- Generates telemetry events.
- Serializes events into JSON.
- Uses container ID as the Kafka message key.
- Publishes events to the configured topic.
- Logs delivery results.

The Snowflake consumer:

- Subscribes to the telemetry topic.
- Reads and decodes JSON messages.
- Connects to Snowflake using RSA private-key authentication.
- Inserts sensor events into the SENSOR_EVENTS table.
- Commits the Kafka offset after a successful database commit.

## 7. Snowflake and dbt Analytics

The dbt project contains two staging models and two analytics models.

### Staging models

**stg_commodity_prices**

Reads commodity price records from the dbt seed.

**stg_sensor_events**

Reads raw sensor events from the Snowflake SENSOR_EVENTS source.

### Analytics models

**sensor_events_analytics**

Calculates:

- Temperature status
- Humidity status
- Vibration status
- Overall environmental status
- Risk score
- Risk level

**commodity_arbitrage_analytics**

Compares Hyderabad and Vijayawada commodity prices and calculates:

- Source market price
- Destination market price
- Price difference per kilogram
- Price spread percentage
- Quantity and average sensor risk
- Arbitrage status

Arbitrage classifications include OPPORTUNITY, HIGH_RISK, NO_OPPORTUNITY and NO_SENSOR_DATA.

## 8. Commodity Price Analysis

The Python analytics modules support commodity price trend and arbitrage analysis.

The analysis includes:

- Commodity-wise price comparison
- Market-wise price comparison
- Daily price changes
- Percentage price changes
- Price spread calculation
- Arbitrage opportunity classification

The demonstration dataset contains commodity prices for Hyderabad and Vijayawada.

## 9. FastAPI Backend

The backend application is named **AtmoSync Analytics API**.

Start the backend from the project root:

```powershell
.\.venv\Scripts\python.exe -m uvicorn atmosync.api:app --app-dir src --host 127.0.0.1 --port 8000 --reload
```

API documentation:

- Swagger UI: http://127.0.0.1:8000/docs
- ReDoc: http://127.0.0.1:8000/redoc

### API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/` | API information |
| GET | `/health` | Health check |
| GET | `/api/v1/analytics/arbitrage` | Arbitrage analytics |
| GET | `/api/v1/analytics/markets` | Market-level statistics |
| GET | `/api/v1/data/commodity-prices` | Commodity price records |

## 10. React Analytics Dashboard

The frontend is located in the `dashboard/` directory.

Install dependencies:

```powershell
npm install --prefix dashboard
```

Start the development server:

```powershell
npm run dev --prefix dashboard
```

Open:

http://localhost:5173/

Build for production:

```powershell
npm run build --prefix dashboard
```

The dashboard includes:

- Analytics overview
- Latest commodity records
- Commodity selection filters
- Arbitrage status visualization
- Average price spread comparison
- Market price trend visualization

The dashboard communicates with the FastAPI backend at `http://127.0.0.1:8000`.

## 11. Installation and Setup

### Prerequisites

- Python 3.11 or later
- Node.js and npm
- Git
- Docker Desktop
- Snowflake account and configured RSA key-pair authentication for the ingestion pipeline

### Python environment

```powershell
py -3.11 -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
pip install -r requirements.txt
pip install -e .
```

If PowerShell blocks environment activation:

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
```

### Docker services

```powershell
docker compose up -d --build
docker compose ps
```

The configured service ports are:

- Kafka: `localhost:9092`
- Superset: `http://localhost:8088`

### Kafka topic creation

```powershell
docker compose exec kafka /opt/kafka/bin/kafka-topics.sh --bootstrap-server localhost:9092 --create --if-not-exists --topic atmosync.sensor.telemetry --partitions 3 --replication-factor 1
```

### Configuration and credentials

Use `config/.env.example` as a reference, but check `src/atmosync/config.py` for the actual configuration consumed by the application.

The Snowflake consumer requires:

- Snowflake account identifier
- Snowflake username
- RSA private-key file path
- Warehouse
- Database
- Schema
- Role

Kafka broker and topic are currently defined in the Python configuration module.

Never commit `.env`, private keys, passwords or other credentials.

## 12. Running the Application

Run the services in separate PowerShell terminals.

**Terminal 1 – Kafka and Docker services**

```powershell
docker compose up -d
```

**Terminal 2 – Kafka producer**

```powershell
.\.venv\Scripts\Activate.ps1
python -m atmosync.producer
```

**Terminal 3 – Snowflake consumer**

```powershell
.\.venv\Scripts\Activate.ps1
python -m atmosync.snowflake_consumer
```

**Terminal 4 – FastAPI backend**

```powershell
.\.venv\Scripts\Activate.ps1
uvicorn atmosync.api:app --app-dir src --host 127.0.0.1 --port 8000 --reload
```

**Terminal 5 – React dashboard**

```powershell
npm run dev --prefix dashboard
```

The dashboard can then be opened at `http://localhost:5173/`.

## 13. Testing and Validation

Python test suite:

```powershell
python -m pytest -q
```

React production build:

```powershell
npm run build --prefix dashboard
```

dbt validation:

```powershell
dbt build --project-dir atmosync_dbt
```

### Recorded validation results

| Validation | Result |
|---|---|
| Python automated tests | 13 passed |
| React production build | Successful |
| FastAPI arbitrage endpoint | 50 opportunities returned |
| FastAPI commodity data endpoint | 100 records returned |
| React dashboard | Loaded and commodity filters tested |
| dbt build | 28 resources passed |
| dbt errors | 0 |
| dbt warnings | 0 |

These results represent the recorded project validation runs. They do not imply that every external service integration has been independently revalidated.

## 14. Team Contributions

| Team member | Responsibilities |
|---|---|
| Member 1 – Team Lead | Repository management, Kafka integration, project integration, FastAPI backend and React dashboard integration |
| Member 2 | Python simulator, event validation, commodity price trends and arbitrage analysis |
| Member 3 | Snowflake ingestion, dbt transformations, sensor risk scoring and analytics |
| Member 4 | Superset environment setup, BI planning and dashboard-related integration |

All four members contributed to the project through separate Git branches and integration into the main branch.

## 15. Limitations and Future Enhancements

- Sensor readings are synthetic demonstration data, not real hardware measurements.
- Demonstration anomaly thresholds are not validated food-storage or safety standards.
- The Kafka consumer uses row-by-row Snowflake inserts, which may not be suitable for high-throughput production workloads.
- Production deployment would benefit from stronger duplicate-event handling and monitoring.
- Future work can include real IoT sensor integration, scalable ingestion, improved security, automated deployment and expanded analytics.

## 16. Conclusion

AtmoSync demonstrates an integrated data analytics workflow combining Python, Apache Kafka, Snowflake, dbt, FastAPI and React.

The platform connects synthetic IoT telemetry with commodity market data to demonstrate environmental risk analysis, price comparison and arbitrage analytics through an interactive dashboard.

---

**Project:** AtmoSync – Microclimate Analytics Platform
**Organization:** Infotact Solutions
**Repository:** https://github.com/Prem9100/atmosync-microclimate-analytics-2026
