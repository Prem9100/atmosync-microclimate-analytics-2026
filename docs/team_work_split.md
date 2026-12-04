# AtmoSync – Team Responsibilities and Contributions

## Project Team

AtmoSync was developed by a four-member team as part of the Infotact Solutions Data Analytics project.

Each member was assigned a primary responsibility. The team collaborated through separate Git branches, integration, testing and documentation.

## Team Contributions

### Member 1 – Team Lead and Integration

**Responsibilities:**
- Managed the GitHub repository and project branches.
- Coordinated integration of the four team branches.
- Integrated the Kafka streaming pipeline.
- Worked on FastAPI backend development and integration.
- Integrated the React analytics dashboard with the backend.
- Coordinated project validation and final documentation.

**Evidence:**
- Kafka producer and integration files.
- FastAPI backend files.
- React dashboard.
- GitHub branch and merge history.
- Week 4 integration and validation reports.

### Member 2 – Python Development and Commodity Analytics

**Responsibilities:**
- Developed the Python sensor data simulator.
- Worked on telemetry event generation and validation.
- Implemented commodity price trend analysis.
- Implemented arbitrage opportunity analysis.
- Developed corresponding Python tests.

**Evidence:**
- `src/atmosync/simulator.py`
- `src/atmosync/analyze_commodity_trends.py`
- `src/atmosync/analyze_arbitrage_opportunities.py`
- Python test files.
- Week 2 and Week 3 Python reports.

### Member 3 – Snowflake and dbt Analytics

**Responsibilities:**
- Worked on Snowflake data ingestion and storage.
- Developed dbt staging models.
- Developed sensor event analytics transformations.
- Implemented environmental risk scoring and risk classification.
- Developed commodity arbitrage analytics transformations.
- Performed dbt model and data test validation.

**Evidence:**
- `src/atmosync/snowflake_consumer.py`
- `atmosync_dbt/models/staging/`
- `atmosync_dbt/models/analytics/`
- dbt schema and test files.
- Week 4 Snowflake and dbt validation report.

### Member 4 – Apache Superset and Business Intelligence

**Responsibilities:**
- Worked on Apache Superset environment setup.
- Prepared BI dashboard requirements and chart definitions.
- Worked on analytics dashboard planning and integration.
- Documented the Superset environment and BI workflow.

**Evidence:**
- `docker-compose.yml`
- `Dockerfile.superset`
- `docs/superset_dashboard.md`
- `docs/superset/`
- Week 4 Superset setup report.

## Team Collaboration

- Maintained separate Git branches for individual contributions.
- Integrated completed work into the main branch.
- Performed Python, frontend and dbt validation.
- Maintained weekly progress and validation documentation.
- Collaborated on the final integrated project.

## Conclusion

The four members contributed to different components of the AtmoSync platform. Their combined work demonstrates an integrated workflow involving Python, Apache Kafka, Snowflake, dbt, FastAPI, React and Apache Superset.

*Note: The responsibilities above describe the documented project roles. Individual names should be added only after confirmation from the team.*