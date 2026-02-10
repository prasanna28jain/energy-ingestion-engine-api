
# ⚡ High-Scale Energy Ingestion Engine

A high-throughput backend system designed to ingest, correlate, and analyze real-time energy telemetry from **Smart Meters (AC)** and **EV Vehicles (DC)** at scale.

This project is built as part of a backend engineering assignment to demonstrate **system design, data modeling, ingestion strategies, and analytical querying** under high data volume constraints.

---

## 📌 Problem Statement

The Fleet platform manages **10,000+ Smart Meters and EV fleets**, each emitting telemetry **every 60 seconds**.

Two independent streams must be ingested and correlated:

- **Smart Meter (Grid Side – AC)**
  - kwhConsumedAc
  - Voltage
- **Vehicle / Charger (Vehicle Side – DC)**
  - kwhDeliveredDc
  - Battery temperature
  - State of Charge (SoC)

Due to AC → DC conversion loss, **AC consumed is always higher than DC delivered**.  
The system must detect inefficiencies and provide **fast analytics without scanning massive datasets**.

---

## 🏗️ System Architecture Overview

- Polymorphic ingestion endpoint
- Hot vs Cold data separation
- Explicit vehicle ↔ meter correlation
- Time-bounded analytics queries

---

## 🧠 Key Design Decisions

### 1️⃣ Polymorphic Ingestion

A single ingestion endpoint processes both meter and vehicle telemetry based on payload structure.

### 2️⃣ Hot vs Cold Data Strategy

| Store | Purpose | Strategy |
|-----------|--------------|--------|
| Hot Store | Latest state | UPSERT |
| Cold Store | Historical data | INSERT-only |

### 3️⃣ Explicit AC ↔ DC Correlation

A dedicated mapping table ensures correct energy correlation and prevents incorrect analytics.

### 4️⃣ Efficient Analytics

All aggregations are time-bounded and index-supported to avoid full table scans.

---

## 🗄️ Database Schema

### HOT Tables

- vehicle_live_status
- meter_live_status

### COLD Tables

- vehicle_telemetry
- meter_telemetry

### Mapping Table

- vehicle_meter_map

---

## 🚀 API Endpoints

### Ingest Telemetry

POST /v1/ingest

### Analytics Endpoint

GET /v1/analytics/performance/:vehicleId

---

## 🌱 Seed Data

A seed script is provided to populate:

- Vehicle ↔ Meter mappings
- 24 hours of telemetry data (1-minute intervals)

Run:

```bash
npm run seed
```

---

## 🐳 Docker Setup

PostgreSQL runs via Docker Compose.

```bash
docker compose up -d
```

---

## 🛠️ Tech Stack

- Node.js / NestJS
- PostgreSQL
- TypeORM
- Docker
- TypeScript

---

## 📈 Scalability

- Designed for 14.4M+ records/day
- Append-only cold tables
- Index-based analytics
- Partition-ready schema

---

## 🧪 Local Setup

```bash
npm install
docker compose up -d
npm run seed
npm run start:dev
```

---

## 🎯 Conclusion

This project demonstrates a production-oriented backend architecture for high-scale telemetry ingestion and analytics.

---

### Author

## Prasanna Jain
