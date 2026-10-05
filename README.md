# IDFF: Indigenous Digital Forensics Framework
> **AI-Powered Sovereign Digital Forensics & Court Admissibility Engine**  
> Compliant with **Bharatiya Sakshya Adhiniyam (BSA) Section 63** & **ISO/IEC 27037**.

---

## 🚀 Quick Start Guide

### 1. Prerequisites
- **Docker Desktop** (running)
- **Python 3.11+**
- **Node.js 18+**

---

### 2. Launch Polyglot Databases
From the project root:
```bash
docker compose -f docker/docker-compose.yml up -d
```
*Initializes ClickHouse (:8123), PostgreSQL+pgvector (:5432), Neo4j (:7687), and MinIO (:9000).*

Initialize schemas & seed default forensic test data:
```bash
python services/database/db_init.py
python seed_demo.py
```

---

### 3. Start Backend Services
```bash
python -m uvicorn services.api.main:app --host 127.0.0.1 --port 8080 --reload
```
*API documentation available at: `http://127.0.0.1:8080/docs`*

---

### 4. Start Web Console
```bash
cd web-console
npm install
npm run dev
```
*Access the workbench at: `http://localhost:3000`*

---

## 🏛️ Core Architectural Modules
1. **Evidence Ingestion & Hasher (`services/ingestion/`)**: Multi-source parsers (PCAP, EVTX, Indian Telecom CDR, NPCI UPI, Linux Auth) with stream-invariant SHA-256 + BLAKE3 dual hashing.
2. **Correlation & Knowledge Graph (`services/analytics/`)**: CASE/UCO 2.0 ontology mapping kill-chains to MITRE ATT&CK techniques.
3. **Super-Timeline Engine (`services/database/`)**: ClickHouse-powered columnar timeline capable of microsecond event playback.
4. **Hypothesis Scorer (F8.7) (`services/analytics/hypothesis_engine.py`)**: Tests investigative theories against timeline evidence to calculate confidence ratings.
5. **Court Admissibility Engine (`services/legal/`)**: Generates official Section 63 BSA certificates and PDF investigation dossiers.
