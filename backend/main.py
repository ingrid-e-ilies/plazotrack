from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers import cases, deadlines

app = FastAPI(title="PlazoTrack API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(cases.router, prefix="/cases", tags=["cases"])
app.include_router(deadlines.router, prefix="/deadlines", tags=["deadlines"])


@app.get("/health")
def health():
    return {"status": "ok"}
