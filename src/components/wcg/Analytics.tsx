import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { seoConfig, isIndexableDeployment } from '../../seo/config'

/**
 * Optional GA4 loader. Only runs when VITE_GA_MEASUREMENT_ID is set,
 * the deployment is production-indexable, and the user is not on localhost.
 * Does not send form field values or PII as event parameters.
 */
export default function Analytics() {
  const location = useLocation()
  const id = seoConfig.gaMeasurementId

  useEffect(() => {
    if (!id || !isIndexableDeployment()) return
    if (typeof window === 'undefined') return

    const w = window as Window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void }
    if (!w.gtag) {
      const script = document.createElement('script')
      script.async = true
      script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`
      document.head.appendChild(script)
      w.dataLayer = w.dataLayer || []
      w.gtag = function gtag(...args: unknown[]) {
        w.dataLayer?.push(args)
      }
      w.gtag('js', new Date())
      w.gtag('config', id, { send_page_view: false, anonymize_ip: true })
    }
  }, [id])

  useEffect(() => {
    if (!id || !isIndexableDeployment()) return
    const w = window as Window & { gtag?: (...args: unknown[]) => void }
    w.gtag?.('event', 'page_view', {
      page_path: location.pathname + location.search,
      page_title: document.title,
    })
  }, [id, location.pathname, location.search])

  return null
}
