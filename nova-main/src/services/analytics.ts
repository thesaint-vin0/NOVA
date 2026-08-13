import type { AnalyticsEvent, AnalyticsPayload } from '@/types';

/**
 * Lightweight analytics abstraction.
 *
 * When no provider is configured (VITE_ANALYTICS_PROVIDER is empty),
 * events are logged to the console in development and silently dropped in
 * production. To connect a real provider, set the env var and add a case
 * to `dispatch`.
 */

type Provider = 'ga' | 'plausible' | 'posthog' | 'mixpanel' | 'none';

function resolveProvider(): Provider {
  const raw = import.meta.env.VITE_ANALYTICS_PROVIDER?.toLowerCase().trim();
  if (!raw) return 'none';
  if (['ga', 'plausible', 'posthog', 'mixpanel'].includes(raw)) return raw as Provider;
  return 'none';
}

const provider = resolveProvider();
const isDev = import.meta.env.DEV;

function dispatch(event: AnalyticsEvent, payload?: AnalyticsPayload): void {
  switch (provider) {
    case 'ga':
      // @ts-expect-error gtag is injected by GA at runtime
      if (typeof window.gtag === 'function') window.gtag('event', event, payload);
      break;
    case 'plausible':
      // @ts-expect-error plausible is injected at runtime
      if (typeof window.plausible === 'function') window.plausible(event, { props: payload });
      break;
    case 'posthog':
      // @ts-expect-error posthog is injected at runtime
      if (typeof window.posthog === 'function') window.posthog.capture(event, payload);
      break;
    case 'mixpanel':
      // @ts-expect-error mixpanel is injected at runtime
      if (typeof window.mixpanel?.track === 'function') window.mixpanel.track(event, payload);
      break;
    case 'none':
    default:
      if (isDev) console.debug('[analytics]', event, payload ?? {});
      break;
  }
}

export function track(event: AnalyticsEvent, payload?: AnalyticsPayload): void {
  try {
    dispatch(event, payload);
  } catch {
    // Analytics must never break the UX
    if (isDev) console.warn('[analytics] failed to track', event);
  }
}
