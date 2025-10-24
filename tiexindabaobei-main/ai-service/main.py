import os
import time
from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

app = FastAPI(title="Yuexi AI Service", version="0.1.0")

# Basic CORS for development; tighten in production
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.middleware("http")
async def logging_middleware(request: Request, call_next):
    start = time.time()
    try:
        response = await call_next(request)
        duration = (time.time() - start) * 1000
        # Simple access log
        print(f"{request.method} {request.url.path} {response.status_code} {duration:.2f}ms")
        return response
    except Exception as exc:  # noqa: BLE001
        duration = (time.time() - start) * 1000
        print(f"ERROR {request.method} {request.url.path} {duration:.2f}ms -> {exc}")
        return JSONResponse(
            status_code=500,
            content={
                "code": 500,
                "message": "Internal server error",
                "data": None,
                "timestamp": __import__("datetime").datetime.utcnow().isoformat() + "Z",
            },
        )


@app.get("/health")
def health_check():
    return {"status": "ok"}


if __name__ == "__main__":
    import uvicorn

    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=int(os.getenv("AI_SERVICE_PORT", "8000")),
        reload=True,
    )


