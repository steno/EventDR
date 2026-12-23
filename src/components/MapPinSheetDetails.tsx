"use client";

import {
  BadgeCheck,
  CircleDollarSign,
  Mic2,
  Phone,
  Ticket,
  Users,
} from "lucide-react";
import { EventCardMeta } from "@/components/EventCardMeta";
import { EventCallLink } from "@/components/EventCallLink";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";
import { trackEvent } from "@/lib/analytics";
import {
  formatPaidAdmissionLabel,
  isEventFree,
  resolveAdmissionPrice,
  resolveTicketUrl,
  showsAdmissionVaries,
  showsPaidAdmission,
} from "@/lib/event-tickets";
import type { Event } from "@/lib/types";

export function MapPinSheetDetails({
  event,
  pinEvents,
  locale,
  dict,
}: {
  event: Event;
  /** Sibling listings on the same pin — borrow a street if this event lacks one. */
  pinEvents: Event[];
  locale: Locale;
  dict: Dictionary;
}) {
  const placeEvent =
    event.address?.trim()
      ? event
      : {
          ...event,
          address:
            pinEvents.find((e) => e.address?.trim())?.address ?? event.address,
        };
  const description = event.description?.trim() ?? "";
  const ticketUrl = resolveTicketUrl(event);
  const admissionPrice = resolveAdmissionPrice(event);
  const showFreeAdmission = isEventFree(event);
  const showAdmissionVaries = showsAdmissionVaries(event);
  const showPaidAdmission = showsPaidAdmission(event);
  const paidAdmissionLabel = admissionPrice
    ? formatPaidAdmissionLabel(admissionPrice, dict)
    : dict.detail.paidAdmissionUnknown;
  const lineup = event.lineup?.map((name) => name.trim()).filter(Boolean) ?? [];
  const showPriceRow =
    showAdmissionVaries ||
    showFreeAdmission ||
    showPaidAdmission ||
    Boolean(event.ageHint);

  return (
    <div className="mt-2 space-y-2.5 border-t border-neutral-200/80 pt-2 dark:border-neutral-800 sm:mt-3 sm:space-y-3 sm:pt-3">
      {/* Status badge already sits on the media card above — don't repeat it. */}
      <EventCardMeta
        event={placeEvent}
        locale={locale}
        dict={dict}
        dense
      />
      {showPriceRow ? (
        <div className="flex flex-wrap items-center gap-1.5">
          {showAdmissionVaries ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 text-xs font-bold text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-200">
              <CircleDollarSign className="h-3.5 w-3.5 shrink-0" aria-hidden />
              {dict.detail.admissionVaries}
            </span>
          ) : null}
          {showFreeAdmission ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300">
              <BadgeCheck className="h-3.5 w-3.5 shrink-0" aria-hidden />
              {dict.detail.freeAdmission}
            </span>
          ) : null}
          {showPaidAdmission ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 text-xs font-bold text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-200">
              <CircleDollarSign className="h-3.5 w-3.5 shrink-0" aria-hidden />
              {paidAdmissionLabel}
            </span>
          ) : null}
          {event.ageHint ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-neutral-50 px-2.5 py-1 text-xs font-bold text-neutral-700 dark:border-neutral-700 dark:bg-neutral-900/50 dark:text-neutral-200">
              <Users className="h-3.5 w-3.5 shrink-0 text-neutral-500 dark:text-neutral-400" aria-hidden />
              {dict.detail.ageHint[event.ageHint]}
            </span>
          ) : null}
        </div>
      ) : null}
      {event.phone || ticketUrl ? (
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          {event.phone ? (
            <div className="flex items-center gap-2 text-sm text-neutral-800 dark:text-neutral-200">
              <Phone className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden />
              <EventCallLink
                phone={event.phone}
                label={dict.detail.call}
                variant="row"
              />
            </div>
          ) : null}
          {ticketUrl ? (
            <a
              href={ticketUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent("click_ticket", { event_id: event.id })
              }
              className="inline-flex items-center gap-2 text-sm font-semibold text-rose-700 touch-manipulation dark:text-rose-400"
            >
              <Ticket className="h-4 w-4 shrink-0" aria-hidden />
              {dict.detail.buyTickets}
            </a>
          ) : null}
        </div>
      ) : null}
      {description ? (
        <p className="whitespace-pre-line text-sm leading-snug text-neutral-700 dark:text-neutral-200">
          {description}
        </p>
      ) : null}
      {lineup.length > 0 ? (
        <div>
          <div className="mb-1.5 flex items-center gap-1.5 text-neutral-500 dark:text-neutral-400">
            <Mic2 className="h-3.5 w-3.5 shrink-0" aria-hidden />
            <span className="text-[10px] font-bold uppercase tracking-wide">
              {dict.detail.lineup}
            </span>
          </div>
          <ul className="flex flex-wrap gap-1.5">
            {lineup.map((name) => (
              <li
                key={name}
                className="rounded-full bg-neutral-100 px-2.5 py-1 text-xs font-medium text-neutral-800 dark:bg-neutral-800 dark:text-neutral-200"
              >
                {name}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
