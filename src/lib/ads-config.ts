export const ABAM_AW_ID = 'AW-17531598852';
export const ABAM_AW_SEND_TO = 'AW-17531598852/I8qyCL-Vg7odEITw26dB';
export const ABAM_AW_SMS_SEND_TO = 'AW-17531598852/sDwJCJbYltIdEITw26dB';
export const ABAM_AW_TEL_SEND_TO = 'AW-17531598852/RcGcCP63l9IdEITw26dB';

const CONV_DEDUP_MS = 30000;
const CONV_STORAGE_KEY = 'abam_last_conv_at';

function readStoredConvAt(): number {
  try {
    const raw = typeof sessionStorage !== 'undefined' ? sessionStorage.getItem(CONV_STORAGE_KEY) : null;
    const parsed = raw ? Number(raw) : 0;
    return Number.isFinite(parsed) ? parsed : 0;
  } catch {
    return 0;
  }
}

function writeStoredConvAt(ts: number): void {
  try {
    if (typeof sessionStorage !== 'undefined') {
      sessionStorage.setItem(CONV_STORAGE_KEY, String(ts));
    }
  } catch {}
}

export function fireAbamConversion(method: string, value = 110000, prefilledText?: string): boolean {
  try {
    if (typeof window === 'undefined') return false;
    if ((method === 'sms' || method.startsWith('sms') || method.startsWith('quick_sms')) && prefilledText !== undefined && prefilledText.trim().length < 8) {
      return false;
    }
    const w = window as unknown as {
      gtag?: (...args: unknown[]) => void;
      __abamLastConvAt?: number;
    };
    const now = Date.now();
    const lastAt = Math.max(typeof w.__abamLastConvAt === 'number' ? w.__abamLastConvAt : 0, readStoredConvAt());
    if (lastAt > 0 && now - lastAt < CONV_DEDUP_MS) {
      return false;
    }
    w.__abamLastConvAt = now;
    writeStoredConvAt(now);
    if (typeof w.gtag === 'function') {
      const txId = `abam_${method}_${now}`;
      w.gtag('event', 'conversion', {
        send_to: ABAM_AW_SEND_TO,
        transaction_id: txId,
        event_category: 'lead',
        event_label: `abam_${method}`,
        value,
        currency: 'KRW',
      });
      if (method === 'sms' || method.startsWith('sms') || method.startsWith('quick_sms')) {
        w.gtag('event', 'conversion', {
          send_to: ABAM_AW_SMS_SEND_TO,
          transaction_id: `abam_sms_sec_${now}`,
        });
      } else if (method === 'tel' || method === 'phone' || method.startsWith('tel')) {
        w.gtag('event', 'conversion', {
          send_to: ABAM_AW_TEL_SEND_TO,
          transaction_id: `abam_tel_sec_${now}`,
        });
      }
      w.gtag('event', 'generate_lead', {
        method,
        value,
        currency: 'KRW',
      });
      return true;
    }
  } catch {}
  return false;
}
