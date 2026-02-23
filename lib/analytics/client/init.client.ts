"use client";

import { registerSender } from "@/lib/analytics/core/sender";

import { apiAnalyticsSender } from "./sender.client";

/**
 * Rejestruje klientowy sender analityczny podczas inicjalizacji modułu.
 *
 * Moduł działa po stronie klienta i przekazuje implementację wysyłki
 * do warstwy core, tak aby `sendBatch` korzystało z API aplikacji.
 */
registerSender(apiAnalyticsSender);
