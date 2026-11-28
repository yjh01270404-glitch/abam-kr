export const ABAM_AW_ID = 'AW-17531598852';
export const ABAM_AW_SEND_TO = 'AW-17531598852/I8qyCL-Vg7odEITw26dB';

export function fireAbamConversion(method: string, value = 110000) {
  try {
    if (typeof window !== 'undefined') {
      const w = window as unknown as { gtag?: (...args: unknown[]) => void };
      if (typeof w.gtag === 'function') {
        w.gtag('event', 'conversion', {
          send_to: ABAM_AW_SEND_TO,
          event_category: 'lead',
          event_label: `abam_${method}`,
          value,
          currency: 'KRW',
        });
        w.gtag('event', 'generate_lead', {
          method,
          value,
          currency: 'KRW',
        });
      }
    }
  } catch {}
}
