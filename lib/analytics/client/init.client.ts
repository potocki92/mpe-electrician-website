"use client";

import { registerSender } from "@/lib/analytics/core/sender";

import { apiAnalyticsSender } from "./sender.client";

registerSender(apiAnalyticsSender);
