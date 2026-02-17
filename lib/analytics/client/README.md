## Analytics Client Layer

A robust, non-blocking client-side layer responsible for handling analytics events in the browser. Features include in-memory queuing, batching, retry mechanisms, and seamless Google Tag Manager (GTM) integration with minimal impact on user experience.

## Table of Contents
- [Overview](#overview)
- [Structure](#structure)
- [Architecture](#architecture)
- [Modules](#modules)
    - [event.client.ts](#eventclientts)
    - [queue.client.ts](#queueclientts)
    - [session.client.ts](#sessionclientts)
    - [tracking.client.ts](#trackingclientts)
- [Error Handling](#error-handling)
- [Design Decisions](#design-decisions)
- [Best Practices](#best-practices)

## Overview

The client layer is strictly responsible for event collection and delegation. It does not write data directly to the database; instead, it delegates the payload to the core/sender. All queue processing acts asynchronously, ensuring the UI rendering is never blocked.

## Structure

```
client/
├─ event.client.ts       # Public API: trackEvent()
├─ queue.client.ts       # Queue engine + batching + retry
├─ session.client.ts     # Session generation (localStorage)
└─ tracking.client.ts    # GTM integration (dataLayer)
```

## Architecture

The internal flow of an analytics event guarantees a non-blocking UI experience:

```
Component / Hook
       ↓
trackEvent(payload)
       ↓
enqueueEvent()
       ↓
processQueue()
       ↓
sendBatch()
       ↓
storeAnalyticsBackend()

```

## Modules
### event.client.ts
- **Description**: Exposes the public API for tracking events on the client side.
- **Responsibilities**: Routes events to the queue, handles errors via `createAppError`, and prevents direct backend communication.
- Usage:
```ts
trackEvent({
  event: "page_view",
  page: "home",
});

```
### queue.client.ts
- **Description**: The core event queue engine featuring an in-memory eventQueue.
- **Mechanics**:
  - Batches a maximum of 10 events.
  - Dispatches batches every 2000ms.
  - Queue limit capped at 500 events.
  - Retry mechanism handled primarily in core/sender.
- **Fail-safes**:
  - **Queue Limit**: If events exceed `MAX_QUEUE`, new events are dropped and logged.
  - **Retry**: If sendBatch throws an exception, the batch returns to the start of the queue, and the error is reported via `createAppError`.
- **Configuration**:
```ts
const BATCH_INTERVAL = 2000; // ms
const MAX_BATCH = 10;
const MAX_QUEUE = 500;
```
(Note: These can be safely adjusted for higher traffic loads).

### session.client.ts
- **Description**: Generates and persists a unique session identifier.
- **Mechanics**: Checks `localStorage` for an existing `sessionId`. If missing, generates a new one using `crypto.randomUUID()` and saves it.
- **Usage:**
```ts
const sessionId = getSessionId();
```
(Note: `sessionId` can be attached to event payloads).

### tracking.client.ts
- **Description**: Manages integration with Google Tag Manager / dataLayer.
- **Functions**:
`trackContactStep(step)`
```ts
trackContactStep({ step: 1, title: "Kontakt" });

// Dispatches:
// { event: "contact_step_view", step: 1, title: "Kontakt" }

```
`trackContactSubmit()`
```ts
trackContactSubmit();

// Dispatches:
// { event: "contact_submit_success" }
```

## Error Handling
The client layer strictly avoids using console.error. Instead, all errors are routed through a centralized handler:
```ts
createAppError({
  code: ErrorCode.ANALYTICS_ERROR,
})
```
**Benefits**:
- Consistent logging.
- Centralized monitoring capabilities.
- Easy integration with third-party tools (Sentry, Logtail, etc.).

## Design Decisions
Why an In-Memory Queue?

**Pros**:
- Completely non-blocking for the UI.
- Minimal latency overhead.
- Batching drastically reduces the number of network requests.
- Retry mechanics improve overall reliability.
Limitations:
- The queue is cleared upon page reload.
- Lacks offline persistence (can be extended using IndexedDB in the future).

## Best Practices
1. Use Public APIs Only: Only use trackEvent() inside components.
2. Do Not Bypass Queue: Never invoke sendBatch() directly.
3. No Direct DB Writes: Never write data directly from the client to the database.
4. Strict Error Handling: Do not use console.error — always use createAppError.
5. Type Safety: Add new events strictly within core/types.ts, not in the client layer.