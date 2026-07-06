from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI(title="Tourist Safety AI")


class RiskPayload(BaseModel):
    touristId: str
    speed: float
    hour: int
    inGeoFence: bool
    isStoppedTooLong: bool


@app.post("/evaluate")
def evaluate(payload: RiskPayload):
    score = 15
    reasons = []

    if payload.speed > 18:
        score += 35
        reasons.append("abnormal_speed")
    elif payload.speed < 1 and payload.isStoppedTooLong:
        score += 25
        reasons.append("sudden_stop_or_stagnant")

    if payload.hour >= 22 or payload.hour <= 4:
        score += 20
        reasons.append("night_time_risk")

    if payload.inGeoFence:
        score += 30
        reasons.append("inside_danger_geofence")

    score = max(0, min(100, score))
    return {"touristId": payload.touristId, "riskScore": score, "reasons": reasons}
