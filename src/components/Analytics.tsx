"use client";
import { useEffect } from "react";
import { initAnalytics_RudderStack } from "@/lib/analytics/analytics-rudderstack";

export default function Analytics() {
  useEffect(() => { initAnalytics_RudderStack(); }, []);
  return null;
}
