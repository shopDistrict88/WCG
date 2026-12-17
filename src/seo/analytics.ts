import { seoConfig, isIndexableDeployment } from './config'

/** Fire a low-noise conversion/engagement event without PII. */
export function trackEvent(name: string, params?: Record<string, string | number | boolean>) {
  if (!seoConfig.gaMeasurementId || !isIndexableDeployment()) return
  const w = window as Window & { gtag?: (...args: unknown[]) => void }
  w.gtag?.('event', name, params)
}
