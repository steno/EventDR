"use client";

import {
  MapPin,
  Calendar,
  Clock,
  Building2,
  Mic2,
  UtensilsCrossed,
  Phone,
  Ticket,
  Users,
  BadgeCheck,
  CircleDollarSign,
  ScrollText,
  Heart,
} from "lucide-react";
import { useMemo, useState } from "react";
import type { Event, EventOpinion } from "@/lib/types";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";
import type { EventLiveStatus } from "@/lib/event-status";
import { getDirectionsUrl } from "@/lib/maps";
import { trackEvent } from "@/lib/analytics";
import { IntentLink } from "@/components/IntentLink";
import { EventCategoryLinks } from "@/components/EventCategoryLinks";
import { EventStatusBadge } from "@/components/EventStatusBadge";
import { EventOpinionBlock } from "@/components/EventOpinionBlock";
import { ImageStoryEnlarge } from "@/components/ImageStoryEnlarge";
import { formatEventPlace } from "@/lib/event-location";
import { EventCallLink } from "@/components/EventCallLink";
import {
  eventDetailPath,
  rememberReturnPath,
  venueDetailPath,
} from "@/lib/event-navigation";
import { resolveParticipantLinks } from "@/lib/event-participants";
import {
  RESTAURANT_WEEK_2026_ID,
} from "@/lib/restaurant-week";
import { RestaurantWeekParticipantLogos } from "@/components/RestaurantWeekParticipantLogos";
import { NearbyTonight, PocketPlaceHint } from "@/components/NearbyTonight";
import { VenueOtherNights } from "@/components/VenueOtherNights";
import type { NearbyTonightResult } from "@/lib/nearby-events";
import type { VenueSiblingNight } from "@/lib/venue-recurring-siblings";
import type { WalkablePocket } from "@/lib/walkable-pockets";
import type { ReactNode } from "react";
import { getEventProgramImageUrl } from "@/lib/event-images";
import { shouldShowInterestCount } from "@/lib/event-interest";
import {
  cruiseCallAshoreHref,
  cruiseCallPlanHref,
  isCruiseCallEvent,
} from "@/lib/cruise-call-events";

export interface EventDetailContentProps {
  event: Event;
  dict: Dictionary;
  locale: Locale;
  standalone: boolean;
  dateLabel: string;
  recurrenceLabel: string | null;
  /** Anonymous Save count; null until loaded or when the API is off. */
  interestCount?: number | null;
  liveStatus: EventLiveStatus | null;
  liveStatusLabel: string | null;
  timeLabel: { display: string; full: string };
  isPhysical: boolean;
  venueSlug: string | undefined;
  walkablePocket: WalkablePocket | null;
  onViewVenue: () => void;
  /** Prefetch venue route on press (View venue button). */
  onWarmVenue?: () => void;
  eventOpinion: EventOpinion | null;
  nearbyTonight: NearbyTonightResult | null;
  venueOtherNights?: VenueSiblingNight[];
  ticketUrl: string | undefined;
  showAdmissionVaries: boolean;
  showFreeAdmission: boolean;
  showPaidAdmission: boolean;
  paidAdmissionLabel: string;
  /** Remind / calendar / share / save — sits with this event, before related lists. */
  actionsSlot?: ReactNode;
}

export function EventDetailContent({
  event,
  dict,
  locale,
  standalone,
  dateLabel,
  recurrenceLabel,
  interestCount = null,
  liveStatus,
  liveStatusLabel,
  timeLabel,
  isPhysical,
  venueSlug,
  walkablePocket,
  onViewVenue,
  onWarmVenue,
  eventOpinion,
  nearbyTonight,
  venueOtherNights = [],
  ticketUrl,
  showAdmissionVaries,
  showFreeAdmission,
  showPaidAdmission,
  paidAdmissionLabel,
  actionsSlot,
}: EventDetailContentProps) {
  const TitleTag = standalone ? "h1" : "h2";
  const [venuePending, setVenuePending] = useState(false);
  const returnPath = eventDetailPath(locale, event.id);
  const participantLinks = useMemo(
    () =>
      resolveParticipantLinks(event.participants?.filter(Boolean) ?? [], locale, {
        returnTo: returnPath,
        returnTitle: event.title,
      }),
    [event.participants, event.title, locale, returnPath],
  );
  const hasParticipants = participantLinks.length > 0;
  const useRestaurantWeekLogos =
    event.id === RESTAURANT_WEEK_2026_ID &&
    hasParticipants;
  /** Multi-venue lists are the destination — don't dump users into city-level Maps. */
  const placeIsLinked = isPhysical && Boolean(venueSlug || !hasParticipants);
  const programImageUrl = getEventProgramImageUrl(event.id);
  const cruisePlanHref = isCruiseCallEvent(event)
    ? cruiseCallPlanHref(locale, event.id)
    : null;
  const cruiseAshoreHref = isCruiseCallEvent(event)
    ? cruiseCallAshoreHref(locale, event.id)
    : null;

  return (
    <>
      {event.communitySubmitted && (
        <span className="inline-flex items-center gap-1 rounded-full bg-violet-50 dark:bg-violet-950/50 px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-violet-600 dark:text-violet-400 mb-3">
          <Users className="h-3.5 w-3.5" />
          {dict.detail.community}
        </span>
      )}

      <TitleTag className="text-title font-extrabold leading-snug text-neutral-900 dark:text-neutral-100 lg:text-display">
        {event.title}
      </TitleTag>

      <div className={standalone ? "mt-3 space-y-2" : "mt-4 space-y-3"}>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <div className="inline-flex items-center gap-2.5 text-copy-meta text-neutral-800 dark:text-neutral-200">
            <Calendar className="h-[1.125rem] w-[1.125rem] shrink-0 text-neutral-500 dark:text-neutral-400" />
            <span className="font-medium" suppressHydrationWarning>
              {dateLabel}
            </span>
          </div>
          {liveStatusLabel && liveStatus && (
            <EventStatusBadge label={liveStatusLabel} status={liveStatus} />
          )}
          {shouldShowInterestCount(interestCount) && (
            <span className="inline-flex items-center gap-1.5 text-sm font-bold text-rose-600 dark:text-rose-400">
              <Heart className="h-4 w-4 fill-current" aria-hidden />
              {dict.detail.interestedCount.replace("{count}", String(interestCount))}
            </span>
          )}
        </div>
        {(timeLabel.display || recurrenceLabel) && (
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-copy-meta text-neutral-800 dark:text-neutral-200">
            {timeLabel.display && (
              <span
                className="inline-flex items-center gap-2.5"
                title={
                  timeLabel.full !== timeLabel.display ? timeLabel.full : undefined
                }
              >
                <Clock className="h-[1.125rem] w-[1.125rem] shrink-0 text-neutral-500 dark:text-neutral-400" />
                <span className="font-medium">{timeLabel.display}</span>
              </span>
            )}
            {recurrenceLabel && (
              <span className="inline-flex shrink-0 rounded-full bg-neutral-100 dark:bg-neutral-800 px-2.5 py-1 text-sm font-bold leading-none text-neutral-700 dark:text-neutral-200">
                {recurrenceLabel}
              </span>
            )}
          </div>
        )}
        {placeIsLinked && venueSlug ? (
          <IntentLink
            href={venueDetailPath(locale, venueSlug)}
            onClick={() => {
              rememberReturnPath(eventDetailPath(locale, event.id), event.title);
            }}
            className="group/place flex items-start gap-2.5 text-copy-meta text-neutral-800 dark:text-neutral-200 touch-manipulation"
          >
            <MapPin className="mt-0.5 h-[1.125rem] w-[1.125rem] shrink-0 text-neutral-500 transition-colors group-hover/place:text-orange-600 dark:text-neutral-400" />
            <span className="min-w-0 font-medium leading-snug transition-colors group-hover/place:text-orange-600">
              {formatEventPlace(event)}
              {walkablePocket ? (
                <PocketPlaceHint
                  pocket={walkablePocket}
                  locale={locale}
                  dict={dict}
                />
              ) : null}
            </span>
          </IntentLink>
        ) : placeIsLinked ? (
          <a
            href={getDirectionsUrl(event)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEvent("get_directions", {
                content_type: "event",
                event_id: event.id,
              })
            }
            className="group/place flex items-start gap-2.5 text-copy-meta text-neutral-800 dark:text-neutral-200 touch-manipulation"
          >
            <MapPin className="mt-0.5 h-[1.125rem] w-[1.125rem] shrink-0 text-neutral-500 transition-colors group-hover/place:text-orange-600 dark:text-neutral-400" />
            <span className="min-w-0 font-medium leading-snug transition-colors group-hover/place:text-orange-600">
              {formatEventPlace(event)}
              {walkablePocket ? (
                <PocketPlaceHint
                  pocket={walkablePocket}
                  locale={locale}
                  dict={dict}
                />
              ) : null}
            </span>
          </a>
        ) : (
          <div className="flex items-start gap-2.5 text-copy-meta text-neutral-800 dark:text-neutral-200">
            <MapPin className="mt-0.5 h-[1.125rem] w-[1.125rem] shrink-0 text-neutral-500 dark:text-neutral-400" />
            <span className="min-w-0 font-medium leading-snug">
              {formatEventPlace(event)}
              {walkablePocket ? (
                <PocketPlaceHint
                  pocket={walkablePocket}
                  locale={locale}
                  dict={dict}
                />
              ) : null}
            </span>
          </div>
        )}
        {useRestaurantWeekLogos ? (
          <p className="text-copy">{event.description}</p>
        ) : null}
        {hasParticipants && (
          <div className={useRestaurantWeekLogos ? undefined : "pl-[1.875rem]"}>
            <div className="mb-1.5 flex items-center gap-1.5 text-neutral-500">
              <UtensilsCrossed className="h-3.5 w-3.5 flex-shrink-0" />
              <span className="text-[0.65rem] font-bold uppercase tracking-wide">
                {dict.detail.participants}
              </span>
            </div>
            {useRestaurantWeekLogos ? (
              <RestaurantWeekParticipantLogos
                locale={locale}
                returnTo={returnPath}
                returnTitle={event.title}
                openVenueLabel={dict.events.restaurantWeek.openVenue}
                openEventLabel={dict.events.restaurantWeek.openEvent}
                filterLabel={dict.events.restaurantWeek.filterLabel}
                emptyArea={dict.events.restaurantWeek.emptyArea}
              />
            ) : (
              <ul className="flex flex-wrap gap-1">
                {participantLinks.map(({ name, href }) => (
                  <li key={name}>
                    {href ? (
                      <IntentLink
                        href={href}
                        onClick={() => {
                          rememberReturnPath(returnPath, event.title);
                        }}
                        className="inline-flex rounded-md bg-neutral-100 px-2 py-0.5 text-xs font-medium text-orange-800 touch-manipulation transition-colors hover:bg-orange-50 hover:text-orange-700 dark:bg-neutral-800 dark:text-orange-300 dark:hover:bg-neutral-700 dark:hover:text-orange-200"
                      >
                        {name}
                      </IntentLink>
                    ) : (
                      <span className="inline-flex rounded-md bg-neutral-100 px-2 py-0.5 text-xs font-medium text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300">
                        {name}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            )}
            {event.sourceUrl ? (
              <a
                href={event.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("click_source", { event_id: event.id })
                }
                className="mt-2 inline-block text-xs font-semibold text-orange-700 dark:text-orange-400 touch-manipulation"
              >
                {dict.detail.participantsDirectory}
              </a>
            ) : null}
          </div>
        )}
        {(event.phone || ticketUrl || programImageUrl) && (
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            {event.phone && (
              <div className="group/phone flex items-center gap-2.5 text-copy-meta text-neutral-800 dark:text-neutral-200">
                <Phone className="h-[1.125rem] w-[1.125rem] shrink-0 text-emerald-600 dark:text-emerald-400 group-hover/phone:text-neutral-500 transition-colors" />
                <EventCallLink
                  phone={event.phone}
                  label={dict.detail.call}
                  variant="row"
                />
              </div>
            )}
            {ticketUrl && (
              <a
                href={ticketUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("click_ticket", { event_id: event.id })
                }
                className="group/tickets flex items-center gap-2.5 text-copy-meta touch-manipulation"
              >
                <Ticket className="h-[1.125rem] w-[1.125rem] shrink-0 text-rose-600 dark:text-rose-400 transition-colors group-hover/tickets:text-neutral-500" />
                <span className="font-semibold text-rose-700 dark:text-rose-400 transition-colors group-hover/tickets:text-neutral-700 dark:group-hover/tickets:text-neutral-300">
                  {dict.detail.buyTickets}
                </span>
              </a>
            )}
            {programImageUrl ? (
              <ImageStoryEnlarge
                src={programImageUrl}
                alt={`${event.title} — ${dict.detail.saveProgram}`}
                enlargeLabel={dict.detail.saveProgram}
                closeLabel={dict.detail.close}
                fit="width"
                className="group/program inline-flex items-center gap-2.5 text-copy-meta touch-manipulation"
                trigger={
                  <>
                    <ScrollText className="h-[1.125rem] w-[1.125rem] shrink-0 text-amber-700 dark:text-amber-400 transition-colors group-hover/program:text-neutral-500" />
                    <span className="font-semibold text-amber-800 dark:text-amber-400 transition-colors group-hover/program:text-neutral-700 dark:group-hover/program:text-neutral-300">
                      {dict.detail.saveProgram}
                    </span>
                  </>
                }
              />
            ) : null}
          </div>
        )}
      </div>

      {cruisePlanHref ? (
        <div className={standalone ? "mt-3 flex flex-col gap-2" : "mt-4 flex flex-col gap-2"}>
          <IntentLink
            href={cruisePlanHref}
            className="inline-flex min-h-11 items-center justify-center rounded-2xl bg-sky-600 px-4 text-sm font-bold text-white touch-manipulation hover:bg-sky-700"
          >
            {dict.cruise.planThisShip}
          </IntentLink>
          {cruiseAshoreHref ? (
            <IntentLink
              href={cruiseAshoreHref}
              className="inline-flex min-h-11 items-center justify-center rounded-2xl border border-neutral-300 px-4 text-sm font-bold text-neutral-800 touch-manipulation hover:border-sky-400 hover:text-sky-800 dark:border-neutral-600 dark:text-neutral-100 dark:hover:border-sky-400"
            >
              {dict.cruise.ashoreToday}
            </IntentLink>
          ) : null}
        </div>
      ) : null}

      {liveStatus === "ended" ? (
        <IntentLink
          href={`/${locale}/when/today`}
          className="mt-3 block rounded-2xl bg-orange-50 px-3.5 py-3 text-sm font-bold text-orange-950 ring-1 ring-orange-200 transition-colors hover:bg-orange-100 dark:bg-orange-950/40 dark:text-orange-100 dark:ring-orange-900/60"
        >
          {dict.detail.endedNext}
        </IntentLink>
      ) : null}

      {isCruiseCallEvent(event) ? null : (
        <nav aria-label={dict.browse.ariaLabel}>
          <EventCategoryLinks
            event={event}
            locale={locale}
            dict={dict}
            className={standalone ? "mt-3" : "mt-4"}
            returnTo={returnPath}
            returnTitle={event.title}
          />
        </nav>
      )}

      {!useRestaurantWeekLogos ? (
        <p
          className={
            standalone
              ? "mt-3 text-copy leading-[1.35]"
              : "mt-5 text-copy"
          }
        >
          {event.description}
        </p>
      ) : null}

      {eventOpinion ? (
        <EventOpinionBlock
          opinion={eventOpinion}
          dict={dict}
          locale={locale}
          className={standalone ? "mt-3 mb-1" : "mt-5 mb-1"}
        />
      ) : null}

      {!isCruiseCallEvent(event) && event.lineup && event.lineup.length > 0 && (
        <div className={standalone ? "mt-3" : "mt-5"}>
          <div className="flex items-center gap-2 text-neutral-500 mb-2">
            <Mic2 className="h-4 w-4 flex-shrink-0" />
            <span className="text-xs font-bold uppercase tracking-wide">
              {dict.detail.lineup}
            </span>
          </div>
          <ul className="flex flex-wrap gap-2">
            {event.lineup.map((name) => (
              <li
                key={name}
                className="rounded-full bg-neutral-100 dark:bg-neutral-800 px-3 py-1 text-copy font-medium text-neutral-800 dark:text-neutral-200"
              >
                {name}
              </li>
            ))}
          </ul>
        </div>
      )}

      {(venueSlug ||
        showAdmissionVaries ||
        showFreeAdmission ||
        showPaidAdmission ||
        event.ageHint) && (
        <div
          className={`flex flex-wrap items-center gap-2 ${standalone ? "mt-3" : "mt-5"}`}
        >
          {venueSlug && !isCruiseCallEvent(event) && (
            <button
              type="button"
              aria-busy={venuePending || undefined}
              onClick={() => {
                setVenuePending(true);
                onViewVenue();
              }}
              onPointerDown={onWarmVenue}
              onFocus={onWarmVenue}
              className={`inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-orange-500 via-rose-500 to-fuchsia-500 px-4 py-2.5 text-sm font-bold text-white shadow-sm touch-manipulation transition-transform active:scale-[0.98] ${
                venuePending ? "scale-[0.98] brightness-95" : "hover:brightness-105"
              }`}
            >
              <Building2 className="h-4 w-4 shrink-0" aria-hidden />
              {dict.detail.viewVenue}
            </button>
          )}
          {showAdmissionVaries && (
            <div
              className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-4 py-2.5 text-sm font-bold text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-200"
              role="status"
            >
              <CircleDollarSign className="h-4 w-4 shrink-0" aria-hidden />
              {dict.detail.admissionVaries}
            </div>
          )}
          {showFreeAdmission && (
            <div
              className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-bold text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300"
              role="status"
            >
              <BadgeCheck className="h-4 w-4 shrink-0" aria-hidden />
              {dict.detail.freeAdmission}
            </div>
          )}
          {showPaidAdmission && (
            <div
              className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-4 py-2.5 text-sm font-bold text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-200"
              role="status"
            >
              <CircleDollarSign className="h-4 w-4 shrink-0" aria-hidden />
              {paidAdmissionLabel}
            </div>
          )}
          {event.ageHint ? (
            <div
              className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-neutral-50 px-4 py-2.5 text-sm font-bold text-neutral-700 dark:border-neutral-700 dark:bg-neutral-900/50 dark:text-neutral-200"
              role="status"
            >
              <Users className="h-4 w-4 shrink-0 text-neutral-500 dark:text-neutral-400" aria-hidden />
              {dict.detail.ageHint[event.ageHint]}
            </div>
          ) : null}
        </div>
      )}

      {actionsSlot}

      {venueOtherNights.length > 0 ? (
        <VenueOtherNights
          siblings={venueOtherNights}
          venueName={event.venue}
          locale={locale}
          dict={dict}
          returnTo={eventDetailPath(locale, event.id)}
          returnTitle={event.title}
        />
      ) : null}

      {nearbyTonight && nearbyTonight.hits.length > 0 ? (
        <NearbyTonight
          nearby={nearbyTonight}
          locale={locale}
          dict={dict}
          returnTo={eventDetailPath(locale, event.id)}
          returnTitle={event.title}
          sourceStatus={liveStatus}
          daytimeSource={
            event.recurrence === "daily" || event.recurrence === "weekdays"
          }
        />
      ) : null}
    </>
  );
}
