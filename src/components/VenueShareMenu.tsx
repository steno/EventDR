"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import { Link2, Mail, Share2 } from "lucide-react";
import { ActionSheet, ActionSheetTile } from "@/components/ActionSheet";
import {
  FacebookIcon,
  InstagramIcon,
  TelegramIcon,
  WhatsAppIcon,
  XIcon,
} from "@/components/ShareBrandIcons";
import type { Venue } from "@/lib/types";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";
import {
  canUseNativeShare,
  getVenueShareUrl,
  isExternalSharePlatform,
  openExternalShare,
  openFacebookApp,
  shareVenueToFacebook,
  shareVenueToInstagram,
  shareVenueViaPlatform,
  type SharePlatform,
} from "@/lib/share";
import { trackEvent } from "@/lib/analytics";
import { recordVenuePageShare } from "@/lib/venue-engagement-client";

interface VenueShareMenuProps {
  venue: Venue;
  locale: Locale;
  dict: Dictionary;
  onClose: () => void;
  onFeedback: (message: string) => void;
}

const SOCIAL: {
  id: SharePlatform;
  labelKey:
    | "shareWhatsapp"
    | "shareFacebook"
    | "shareInstagram"
    | "shareX"
    | "shareTelegram";
  well: string;
  icon: ReactNode;
}[] = [
  {
    id: "whatsapp",
    labelKey: "shareWhatsapp",
    well: "bg-[#25D366] text-white",
    icon: <WhatsAppIcon className="h-5 w-5" />,
  },
  {
    id: "facebook",
    labelKey: "shareFacebook",
    well: "bg-[#1877F2] text-white",
    icon: <FacebookIcon className="h-5 w-5" />,
  },
  {
    id: "instagram",
    labelKey: "shareInstagram",
    well: "bg-gradient-to-br from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] text-white",
    icon: <InstagramIcon className="h-5 w-5" />,
  },
  {
    id: "x",
    labelKey: "shareX",
    well: "bg-neutral-950 text-white dark:bg-white dark:text-neutral-950",
    icon: <XIcon className="h-4 w-4" />,
  },
  {
    id: "telegram",
    labelKey: "shareTelegram",
    well: "bg-[#26A5E4] text-white",
    icon: <TelegramIcon className="h-5 w-5" />,
  },
];

const UTILITY: {
  id: SharePlatform;
  labelKey: "shareEmail" | "shareCopyLink";
  icon: ReactNode;
}[] = [
  {
    id: "email",
    labelKey: "shareEmail",
    icon: <Mail className="h-5 w-5" strokeWidth={2} />,
  },
  {
    id: "copy",
    labelKey: "shareCopyLink",
    icon: <Link2 className="h-5 w-5" strokeWidth={2} />,
  },
];

const utilityWell =
  "bg-white text-orange-950 ring-1 ring-orange-200/70 dark:bg-white/10 dark:text-orange-50 dark:ring-white/15";

export function VenueShareMenu({
  venue,
  locale,
  dict,
  onClose,
  onFeedback,
}: VenueShareMenuProps) {
  const nativeShareAvailable = useSyncExternalStore(
    () => () => {},
    () => canUseNativeShare(),
    () => false,
  );

  async function handlePlatform(platform: SharePlatform) {
    trackEvent("share", {
      method: platform,
      content_type: "venue",
      venue_slug: venue.slug,
    });
    const creditShare = () => recordVenuePageShare(venue.slug);

    if (isExternalSharePlatform(platform)) {
      if (platform === "facebook") {
        const result = await shareVenueToFacebook(venue, locale);
        onClose();
        if (result === "copied") {
          creditShare();
          const msg = dict.detail.facebookCopied;
          onFeedback(msg);
          window.alert(msg);
          openFacebookApp();
        } else if (result === "failed") {
          const msg = dict.detail.facebookCopyFailed;
          onFeedback(msg);
          window.alert(msg);
          openFacebookApp();
        } else {
          creditShare();
        }
        return;
      }
      if (platform === "instagram") {
        try {
          const result = await shareVenueToInstagram(venue);
          onClose();
          if (result === "copied") {
            creditShare();
            onFeedback(
              typeof window !== "undefined" && !window.isSecureContext
                ? dict.detail.instagramCopiedInsecure
                : dict.detail.instagramCopied,
            );
          } else {
            onFeedback(dict.detail.instagramCopyFailed);
          }
        } catch {
          onClose();
          onFeedback(dict.detail.instagramCopyFailed);
        }
        return;
      }
      const href = getVenueShareUrl(platform, venue, locale);
      if (href) {
        creditShare();
        openExternalShare(href);
        onClose();
      }
      return;
    }

    const result = await shareVenueViaPlatform(platform, venue, locale);
    if (result === "shared") {
      creditShare();
      onFeedback(dict.detail.shared);
      onClose();
    } else if (result === "copied") {
      creditShare();
      onFeedback(dict.detail.linkCopied);
      onClose();
    } else if (result === "opened") {
      creditShare();
      onClose();
    }
  }

  return (
    <ActionSheet title={dict.detail.shareVia}>
      <div className="grid auto-rows-fr grid-cols-4 gap-x-1 gap-y-2.5 sm:gap-x-2">
        {nativeShareAvailable && (
          <ActionSheetTile
            label={dict.detail.shareMore}
            onClick={() => handlePlatform("native")}
            wellClassName="bg-gradient-to-br from-orange-500 to-rose-600 text-white"
            icon={<Share2 className="h-5 w-5" strokeWidth={2.25} />}
          />
        )}
        {SOCIAL.map((platform) => (
          <ActionSheetTile
            key={platform.id}
            label={dict.detail[platform.labelKey]}
            onClick={() => handlePlatform(platform.id)}
            wellClassName={platform.well}
            icon={platform.icon}
          />
        ))}
        {UTILITY.map((platform) => (
          <ActionSheetTile
            key={platform.id}
            label={dict.detail[platform.labelKey]}
            onClick={() => handlePlatform(platform.id)}
            wellClassName={utilityWell}
            icon={platform.icon}
          />
        ))}
      </div>
    </ActionSheet>
  );
}
