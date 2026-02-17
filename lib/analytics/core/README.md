## Analytics Core Layer
The core layer of the analytics system serves as the central engine for processing, queueing, enriching, and dispatching analytics events. It bridges the gap between client-side tracking and backend storage, ensuring reliable data delivery with built-in retry mechanisms, payload enrichment, and dependency injection for the sender function.

## Table of Contents
- [Overview](#overview)
- [Structure](#structure)
- [Architecture](#architecture)
- [Modules](#modules)
   - [events.ts](#eventsts)
   - [queue.ts](#queuets)
   - [sender.ts](#senderts)
   - [enrich.ts](#enrichts)
- [Error Handling & Resiliency](#error-handling--resiliency)
- [Best Practices](#best-practices)

## Overview
The core analytics layer is designed to be highly resilient and non-blocking. It handles event aggregation into batches, interval-based processing, and automatic retries upon network or server failures. By decoupling the queue logic from the actual dispatch logic (registerSender), it maintains strict separation of concerns and allows for flexible server/client boundaries.

## Structure
```
core/
├─ enrich.ts        # Payload enrichment (geo, timestamp, sessionId)
├─ events.ts        # Public API wrapper: trackEvent()
├─ queue.ts         # In-memory queue, batching, and interval processing
├─ sender.ts        # Batch dispatching with retry logic and error reporting
└─ types.ts         # TypeScript definitions (payloads, geo info)
```
## Architecture
The lifecycle of an analytics event within the core layer follows a clear, asynchronous pipeline:
```
Client / Component
       ↓
trackEvent(payload)      [events.ts]
       ↓
enqueueEvent()           [queue.ts]
       ↓
processQueue()           [queue.ts] -> Batches of 10, every 2000ms
       ↓
sendBatch(batch)         [sender.ts] -> Retries up to 3 times on failure
       ↓
storeAnalyticsBackend()  [Backend Storage]
```

## Modules

### events.ts
- **Description**: Exposes the primary public function for tracking events.
- **Responsibilities**: Acts as a simple wrapper that pipes incoming event payloads directly into the `queue.ts` engine via `enqueueEvent`.

### queue.ts
- **Description**: The stateful queue engine responsible for batching and scheduling.
- **Mechanics**:
   - Naintains an in-memory `eventQueue`.
   - Processes events in batches of 10 (BATCH_SIZE).
   - Automatically attempts to clear the queue every 2000ms (BATCH_INTERVAL).
- **Dependency Injection**:
   - Uses `registerSender(fn)` to allow the environment (e.g., server/client setup) to define how events are sent, keeping the queue agnostic of the network layer.
- **Fail-safes**: If the registered sender function throws an error, the batch is safely unshifted back to the front of the queue to prevent data loss.

### sender.ts
- **Description**: Handles the actual network transmission of batched events to the backend store (storeAnalyticsBackend).
- **Mechanics**:
  - Implements a recursive retry mechanism.
  - If a request fails, it waits 500ms (RETRY_DELAY) and tries again.
  - Limits retries to a maximum of 3 attempts (MAX_RETRIES).
- **Error Handling**: If all retries are exhausted, it utilizes createAppError to log a detailed error with `ErrorCode.ANALYTICS_ERROR`, capturing the failed events and attempt count.

### enrich.ts
- **Description**: A utility module to standardize and enrich event data before final storage.
- **Mechanics**:
   - **enrichEventsWithGeo**: Maps over a batch of events and injects spatial and temporal context.
   - Adds a fresh ISO timestamp.
   - Injects geo data (e.g., country, city).
   - Ensures a sessionId is present, falling back to "::1" (localhost/fallback IPv6) if missing.

## Error Handling & Resiliency
This layer is built to withstand network instability:
 - **Immediate Retry**: `sender.ts` intercepts transport failures and immediately retries up to 3 times with a delay.
 - **Queue Fallback**: If the sender ultimately fails (or throws an unhandled exception before retries complete), queue.ts catches the failure and returns the un-sent batch to the beginning of the queue for the next interval cycle.
 - **Graceful Logging**: Complete failures are passed to the centralized error handler (`createAppError`), preventing unhandled promise rejections and ensuring they are visible in your logging provider without utilizing `console.error`.

## Best Practices
- **Sender Registration**: Always ensure `registerSender` is called during app initialization (usually with sendBatch) so the queue has a valid dispatch mechanism.
- **Event Structure**: Rely on enrich.ts for timestamps rather than the client; this prevents clock skew issues between client devices.
- **Queue Configuration**: The `BATCH_SIZE` and `BATCH_INTERVAL` can be tuned based on traffic, but a 10-event/2-second balance is highly optimized for standard web traffic.