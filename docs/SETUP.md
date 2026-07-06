# Setup Guide (Student-Friendly)

## 1) Prerequisites
- Node.js 18+
- Python 3.10+
- MetaMask browser extension
- MongoDB local (optional for this MVP; in-memory store is used for incidents)

## 2) One-command startup (recommended for demo)
From project root:
```bash
npm run setup
npm run dev
```
This starts:
- AI service on `http://localhost:8000`
- Backend on `http://localhost:5000`
- Frontend on `http://localhost:5173`

## 3) Run AI service (manual way)
```bash
cd ai_module
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

## 4) Run backend
```bash
cd backend
npm install
copy .env.example .env
npm run dev
```

## 5) Run frontend
```bash
cd frontend
npm install
npm run dev
```

Frontend: http://localhost:5173
Backend: http://localhost:5000
AI: http://localhost:8000

## 6) Blockchain setup (Polygon testnet via Remix)
1. Open Remix IDE.
2. Create file and paste code from `contracts/TouristDigitalID.sol`.
3. Compile with Solidity 0.8.20.
4. Deploy using "Injected Provider - MetaMask" on Polygon Amoy.
5. Copy deployed contract address.
6. In frontend blockchain service, use the contract address when calling `registerDigitalId`.

## 7) Demo flow
- Login as Tourist role.
- Watch moving marker + risk score changes.
- Click SOS button and confirm.
- Open Authority role and watch incident feed update in real time.
- Risk score rises at night, geofence hit, abnormal speed, or long stop.
- Copy live location link from Emergency Contacts panel and share it.
- Observe heatmap-style risk circles that appear from recent risk points.

## Implemented Unique Features
- AI Risk Score system (0-100)
- Safe Route suggestion (`/api/map/safe-route`)
- Offline SOS simulation (local save when backend unavailable)
- Emergency contact live location link sharing
- Heatmap-like risk intensity circles on map

## Optional Next Enhancements
- Add Firebase Cloud Messaging tokens and push endpoints.
- Persist alerts/incidents in MongoDB.
- Add full Leaflet heatmap plugin layer.
