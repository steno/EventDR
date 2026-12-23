"use client";

import { applyCruiseSlate, type DatedCruiseCall } from "@/lib/cruise";

export type CruiseSlateClient = {
  months: readonly string[];
  calls: readonly DatedCruiseCall[];
};

/**
 * Applies the request-time cruise slate before child cruise helpers run.
 * The bundled seed stays the fallback when the server has not loaded a store.
 */
export function CruiseSlateProvider({
  slate,
  children,
}: {
  slate: CruiseSlateClient;
  children: React.ReactNode;
}) {
  applyCruiseSlate(slate);
  return children;
}
