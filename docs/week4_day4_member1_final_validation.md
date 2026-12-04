# Week 4 Day 4 – Member 1 Final Validation

## Project
AtmoSync – Microclimate Analytics

## Team Member
Member 1 – Team Lead

## Date
04 December 2026

## 1. Objective

Perform final end-to-end validation of the AtmoSync microclimate analytics pipeline, including Python telemetry generation, Kafka message delivery, Snowflake ingestion, and dbt analytics transformations.

## 2. Python Test Validation

Command:

python -m pytest -v

Result:
- Total tests: 8
- Passed: 8
- Failed: 0

Producer and simulator tests completed successfully.

## 3. Docker Services Validation

Services checked using:

docker compose ps

Results:
- Kafka: Running
- Superset: Healthy
- Kafka port: 9092
- Superset port: 8088

## 4. Kafka Validation

Kafka topic:

atmosync.sensor.telemetry

Topic existence was verified successfully.

A telemetry event was published using the Python producer.

Verified event:
- Event ID: 548abb8e-5e8b-4482-bada-e1167ba75b8f
- Topic: atmosync.sensor.telemetry
- Partition: 0
- Offset: 392

The published JSON message was successfully read back from Kafka.

A second event was published for Snowflake ingestion:
- Event ID: 26ed1812-1964-410d-b1f8-edfc12b52542
- Partition: 0
- Offset: 393

## 5. Snowflake Integration Validation

Snowflake connection was verified using RSA private key authentication.

Configuration:
- Database: ATMOSYNC_DB
- Schema: RAW
- Warehouse: ATMOSYNC_WH
- Role: ATMOSYNC_KAFKA_ROLE

The Snowflake consumer successfully connected to Kafka and Snowflake.

The second telemetry event was inserted successfully into:

ATMOSYNC_DB.RAW.SENSOR_EVENTS

The exact event was verified through a Snowflake SQL query using SYSADMIN.

## 6. dbt Model Validation

Command:

dbt run

Results:
- stg_commodity_prices: PASS
- stg_sensor_events: PASS
- sensor_events_analytics: PASS
- commodity_arbitrage_analytics: PASS

Total models: 4
Passed: 4
Failed: 0

## 7. dbt Data Test Validation

Command:

dbt test

Results:
- Total data tests: 22
- Passed: 22
- Failed: 0
- Warnings: 0
- Errors: 0

Custom validations successfully completed:
- Commodity arbitrage status
- Commodity price difference
- Sensor telemetry ranges
- Unique sensor event IDs

## 8. Superset Service Validation

Superset Docker service was verified as healthy.

Port: 8088

Dashboard creation and dashboard integration are assigned to Member 4 and are not claimed as Member 1 deliverables.

## 9. Observations

- Python tests completed successfully.
- Kafka producer successfully published telemetry messages.
- Kafka messages were successfully consumed.
- Snowflake received and stored the verified telemetry event.
- All four dbt models executed successfully.
- All 22 dbt data tests passed.
- Kafka and Superset Docker services were running, with Superset reporting healthy.
- dbt reported a non-blocking deprecated custom configuration key in dbt_project.yml. It did not prevent successful execution.

## 10. Final Conclusion

Member 1 successfully completed the final validation of the AtmoSync Python-to-Kafka-to-Snowflake data pipeline and dbt analytics transformations.

The validated pipeline demonstrates successful telemetry generation, message streaming, cloud data ingestion, and analytical model execution.

Member 1 final validation completed successfully.

