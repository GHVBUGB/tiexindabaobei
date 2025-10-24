import asyncio
import time
from typing import AsyncGenerator, Iterable


async def event_stream(messages: Iterable[str], heartbeat_seconds: float = 10.0) -> AsyncGenerator[str, None]:
    last_sent = time.time()
    for msg in messages:
        yield f"data: {msg}\n\n"
        last_sent = time.time()
        await asyncio.sleep(0)
    # keep heartbeat if client keeps connection open while producing
    while True:
        now = time.time()
        if now - last_sent >= heartbeat_seconds:
            yield "event: heartbeat\ndata: ping\n\n"
            last_sent = now
        await asyncio.sleep(heartbeat_seconds / 2)


