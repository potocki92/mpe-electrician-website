import { NextRequest, NextResponse } from "next/server";

import { storeAnalyticsEvents } from "@/lib/analytics/server/analytics.server";
import { withApiHandler } from "@/lib/api/api-handler";
import { AnalyticsAPI } from "@/lib/api/types";
import { createAppError } from "@/lib/error/error.utils";

export const runtime = "nodejs";

export const POST = withApiHandler<AnalyticsAPI.Response>(
  async (req: NextRequest) => {
    const events: AnalyticsAPI.Request = await req.json();

    if (!Array.isArray(events)) {
      throw createAppError({
        code: "ANALYTICS_BAD_REQUEST",
        message: "Invalid analytics payload",
      });
    }

    await storeAnalyticsEvents(events);

    return NextResponse.json({ success: true }, { status: 200 });
  },
);
