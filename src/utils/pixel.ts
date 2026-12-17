import type {PixelEventName} from '../types/builder';

declare global {
  interface Window {
    fbq?: ((...args: unknown[]) => void) & {
      callMethod?: (...args: unknown[]) => void;
      queue?: unknown[];
      loaded?: boolean;
      version?: string;
      push?: (...args: unknown[]) => void;
    };
    _fbq?: unknown;
  }
}

export interface PixelDiagnosticEvent {
  id: string;
  pixelId: string;
  event: string;
  params?: Record<string, unknown>;
  timestamp: string;
}

const initializedPixels = new Set<string>();
let diagnosticListener: ((evt: PixelDiagnosticEvent) => void) | null = null;

export function setPixelDiagnosticListener(
  listener: ((evt: PixelDiagnosticEvent) => void) | null,
): void {
  diagnosticListener = listener;
}

export function isValidPixelId(pixelId: string): boolean {
  return /^\d{10,20}$/.test(pixelId.trim());
}

export function normalizePixelIds(input: string | string[] | undefined): string[] {
  if (!input) {
    return [];
  }
  const rawList = Array.isArray(input) ? input : input.split(/[\s,;]+/);
  const seen = new Set<string>();
  const valid: string[] = [];
  for (const item of rawList) {
    const clean = item.trim();
    if (isValidPixelId(clean) && !seen.has(clean)) {
      seen.add(clean);
      valid.push(clean);
    }
  }
  return valid;
}

function ensureFbqLoaded(): void {
  if (typeof window === 'undefined') {
    return;
  }
  if (!window.fbq) {
    const fbqStub = function (...args: unknown[]) {
      if (fbqStub.callMethod) {
        fbqStub.callMethod(...args);
      } else {
        fbqStub.queue?.push(args);
      }
    } as NonNullable<Window['fbq']>;

    fbqStub.push = fbqStub;
    fbqStub.loaded = true;
    fbqStub.version = '2.0';
    fbqStub.queue = [];
    window.fbq = fbqStub;
    if (!window._fbq) {
      window._fbq = fbqStub;
    }

    const existingScript = document.getElementById('facebook-pixel-sdk');
    if (!existingScript) {
      const script = document.createElement('script');
      script.id = 'facebook-pixel-sdk';
      script.async = true;
      script.src = 'https://connect.facebook.net/en_US/fbevents.js';
      document.head.appendChild(script);
    }
  }
}

export function initFacebookPixels(pixelInput: string | string[]): void {
  const validIds = normalizePixelIds(pixelInput);
  if (validIds.length === 0 || typeof window === 'undefined') {
    return;
  }

  ensureFbqLoaded();

  for (const cleanId of validIds) {
    if (!initializedPixels.has(cleanId)) {
      window.fbq?.('init', cleanId);
      initializedPixels.add(cleanId);
    }
    window.fbq?.('trackSingle', cleanId, 'PageView');
    if (diagnosticListener) {
      diagnosticListener({
        id: `${Date.now()}-${cleanId.slice(-4)}-pv`,
        pixelId: cleanId,
        event: 'PageView',
        timestamp: new Date().toLocaleTimeString(),
      });
    }
  }
}

export function initFacebookPixel(pixelId: string): void {
  initFacebookPixels([pixelId]);
}

export function trackFacebookEvent(
  pixelInput: string | string[],
  eventName: PixelEventName | string,
  value?: string,
  currency?: string,
): void {
  if (!eventName || eventName === 'None' || typeof window === 'undefined') {
    return;
  }

  const validIds = normalizePixelIds(pixelInput);
  const params: Record<string, unknown> = {};
  const numericValue = value ? Number(value) : NaN;
  if (!Number.isNaN(numericValue) && numericValue > 0) {
    params.value = numericValue;
    params.currency = currency || 'MAD';
  }

  if (validIds.length > 0) {
    ensureFbqLoaded();
    for (const cleanId of validIds) {
      if (!initializedPixels.has(cleanId)) {
        window.fbq?.('init', cleanId);
        initializedPixels.add(cleanId);
      }
      if (Object.keys(params).length > 0) {
        window.fbq?.('trackSingle', cleanId, eventName, params);
      } else {
        window.fbq?.('trackSingle', cleanId, eventName);
      }
      if (diagnosticListener) {
        diagnosticListener({
          id: `${Date.now()}-${cleanId.slice(-4)}-${Math.random().toString(36).slice(2, 6)}`,
          pixelId: cleanId,
          event: eventName,
          params: Object.keys(params).length > 0 ? params : undefined,
          timestamp: new Date().toLocaleTimeString(),
        });
      }
    }
  } else if (diagnosticListener) {
    diagnosticListener({
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      pixelId: 'Aucun pixel actif',
      event: eventName,
      params: Object.keys(params).length > 0 ? params : undefined,
      timestamp: new Date().toLocaleTimeString(),
    });
  }
}
