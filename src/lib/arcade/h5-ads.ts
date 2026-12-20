export type H5BreakType = "preroll" | "start" | "pause" | "next" | "browse" | "reward";

interface AdBreakDoneInfo {
  breakStatus?: string;
  breakType?: string;
  breakFormat?: string;
}

interface AdBreakOptions {
  type: H5BreakType;
  name: string;
  beforeAd?: () => void;
  afterAd?: () => void;
  beforeReward?: (showAdFn: () => void) => void;
  adDismissed?: () => void;
  adViewed?: () => void;
  adBreakDone?: (placementInfo: AdBreakDoneInfo) => void;
}

interface AdConfigOptions {
  preloadAdBreaks: "on" | "auto";
  sound: "on" | "off";
  onReady?: () => void;
}

declare global {
  interface Window {
    adBreak?: (options: AdBreakOptions) => void;
    adConfig?: (options: AdConfigOptions) => void;
  }
}

let configured = false;
let ready = false;

/** Queues configuration through Google's stub; onReady runs only when the H5 API is usable. */
export function configureH5Ads() {
  if (configured || typeof window === "undefined") return;
  configured = true;
  window.adConfig?.({
    preloadAdBreaks: "on",
    sound: "off",
    onReady: () => {
      ready = true;
    },
  });
}

function runBreak(options: AdBreakOptions, onDone: () => void) {
  if (!ready || !window.adBreak) {
    onDone();
    return;
  }

  let settled = false;
  const finish = () => {
    if (settled) return;
    settled = true;
    window.clearTimeout(timeout);
    onDone();
  };
  const timeout = window.setTimeout(finish, 4000);

  try {
    window.adBreak({ ...options, adBreakDone: finish });
  } catch {
    finish();
  }
}

/** A natural game pause. It resolves immediately when H5 ads are unavailable. */
export function showH5Interstitial(name: string, type: Exclude<H5BreakType, "reward"> = "next") {
  return new Promise<void>((resolve) => {
    runBreak({ type, name }, resolve);
  });
}

/** Resolves true only after the rewarded ad was viewed and closed. */
export function showH5Rewarded(name: string) {
  return new Promise<boolean>((resolve) => {
    let viewed = false;
    runBreak(
      {
        type: "reward",
        name,
        beforeReward: (showAdFn) => showAdFn(),
        adViewed: () => {
          viewed = true;
        },
        adDismissed: () => {
          viewed = false;
        },
      },
      () => resolve(viewed),
    );
  });
}
