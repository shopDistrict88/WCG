import type { LivingServiceCategory } from '../../../content/living/types'

interface LivingServiceGridProps {
  services: LivingServiceCategory[]
}

export function LivingServiceGrid({ services }: LivingServiceGridProps) {
  return (
    <div className="space-y-0">
      {services.map((service, i) => (
        <article
          key={service.id}
          className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-10 border-t border-mineral"
        >
          <div className="md:col-span-1 wcg-meta">{String(i + 1).padStart(2, '0')}</div>
          <div className="md:col-span-3">
            <h3 className="font-display text-xl text-ink">{service.name}</h3>
            <p className="mt-3 wcg-caption text-muted">{service.description}</p>
          </div>
          <ul className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2">
            {service.items.map((item) => (
              <li key={item} className="wcg-body text-charcoal text-sm border-b border-mineral/60 pb-2">
                {item}
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  )
}
