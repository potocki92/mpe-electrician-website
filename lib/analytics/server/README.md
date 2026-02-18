## Analytics Server Layer
The server layer of the analytics system is responsible for the final processing, enrichment, and persistence of tracking data. It acts as the bridge between the analytics pipeline and the Supabase database, providing secure server-side tracking, device detection, and a safe storage wrapper.

## Table of Contents
- [Overview](#overview)
- [Structure](#structure)
- [Architecture](#architecture)
- [Modules](#modules)
  - [analytics.server.ts](#analytics-server-layer)
  - [device.server.ts](#deviceserverts)
  - [enrich.server.ts](#enrichserverts)
  - [sender.server.ts](#senderserverts)
  - [store.server.ts](#storeserverts)
  - [tracking.server.ts](#trackingserverts)
- [Error Handling & Security](#error-handling--security)
- [Best Practices](#best-practices)

## Overview

This layer handles two distinct flows:
1. `Client Batch Processing`: Receiving batched events from the core layer, enriching them with default server data, and safely persisting them to the database.
2. `Server-Side Tracking`: Generating, enriching, and storing distinct events that originate entirely on the backend (e.g., API calls, webhooks, secure actions).

All database interactions utilize the Supabase Admin client to bypass Row Level Security (RLS) for server-side operations safely.

## Structure
```
server/
├─ analytics.server.ts    # Direct Supabase database insertion
├─ device.server.ts       # User-Agent parsing & device detection
├─ enrich.server.ts       # Server-specific payload enrichment
├─ sender.server.ts       # Registration of the core queue sender
├─ store.server.ts        # Error-handling wrapper for database actions
└─ tracking.server.ts     # Public API for backend-originated events

```

## Architecture
The server layer operates via two main pipelines depending on the event origin:

1. Client Events (via Queue)
```
core/queue
       ↓
sender.server.ts (Registered Sender)
       ↓
enrichEventsWithGeo() (Defaults to "unknown")
       ↓
storeAnalyticsBackend() [store.server.ts]
       ↓
storeAnalyticsEvents() [analytics.server.ts] -> Supabase DB

```
2. Server Events (Direct)
```
trackServerEvent(key, options) [tracking.server.ts]
       ↓
SERVER_EVENT_REGISTRY Lookup
       ↓
enrichServerEvent() (Device detection, timestamp)
       ↓
storeAnalyticsBackend() [store.server.ts]
       ↓
storeAnalyticsEvents() [analytics.server.ts] -> Supabase DB

```

## Modules
### analytics.server.ts
- **Description**: The lowest-level database interaction module.
- **Responsibilities**: Maps the internal `TrackEventWithGeo` array to the exact schema of the analytics_events Supabase table.
- **Security**: Uses `createAdminClient(`) to securely insert records without being blocked by RLS policies. Throws raw errors to be caught by higher-level wrappers.
### device.server.ts
- **Description**: A lightweight utility for device detection.
- **Mechanics**: Exports
`getDeviceType(userAgent)`. Parses the incoming user agent string using regex (/Mobi|Android/i) to categorize the device strictly as "mobile" or "desktop".
### enrich.server.ts
- **Description**: Handles the enrichment of payloads for events originating on the server.
- **Mechanics**:
  - Accepts a base payload and optional `EnrichOptions (sessionId, userAgent)`.
  - Uses `device.server.ts` to attach the device type.
  - Generates a fresh ISO timestamp.
  - Fills the geo object with safe "unknown" fallbacks.
### sender.server.ts
- **scription**: Bridges the generic core/queue layer with the server's storage mechanism.
- **Mechanics**: Calls `registerSender(`) to provide the actual async function that processes batched client events. It applies a default "unknown" geo-location and passes the batched events to `storeAnalyticsBackend`.
### store.server.ts
- **Description**: A safe, try-catch wrapper around the raw database functions.
- **Mechanics**: Isolates the `storeAnalyticsEvents` function. If a database error occurs, it catches it and throws a structured `createAppError` with `ErrorCode.ANALYTICS_ERROR`, attaching the failed events in the meta property.
### tracking.server.ts
- **Description**: The public API for tracking server-native events.
- **Mechanics**:
  - Exposes `trackServerEvent(key, options)`.
  - Looks up predefined event factories from the `SERVER_EVENT_REGISTRY` to ensure type safety and consistency.
  - Enriches the event, wraps it in an array, and pipes it directly to `storeAnalyticsBackend`.
  - Catches and logs any errors via `createAppError`.

## Error Handling & Security
- **Supabase Admin Client**: Direct database inserts use the admin service role. This ensures analytics data is reliably recorded without requiring an active user session or complex RLS policies.
- **Isolated Failures**: Database failures in store.server.ts are caught and converted into standard application errors. This prevents DB timeouts or schema mismatches from crashing the entire server process.
- **Strict Registry**: `tracking.server.ts` enforces the use of a registry (`SERVER_EVENT_REGISTRYn`). Attempting to track an arbitrary, unregistered server event key throws an error immediately, preventing garbage data from polluting the database.

## Best Practices
1. **Use the Registry**: Always define new server events in the `SERVER_EVENT_REGISTRY` before attempting to track them with `trackServerEvent`.
2. **Pass User Agents**: When calling `trackServerEvent` from API routes or Server Actions, always try to pass the userAgent in the options to ensure accurate device detection.
3. **No Direct DB Calls**: Never use `storeAnalyticsEvents` directly in your application code. Always route through `trackServerEvent` for server events or `storeAnalyticsBackend` for pre-batched arrays to ensure proper error wrapping.