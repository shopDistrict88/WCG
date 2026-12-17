import { useEffect } from 'react'

interface JsonLdProps {
  data: object | object[]
}

export function JsonLd({ data }: JsonLdProps) {
  useEffect(() => {
    const id = 'wcg-json-ld-extra'
    document.getElementById(id)?.remove()
    const script = document.createElement('script')
    script.id = id
    script.type = 'application/ld+json'
    script.textContent = JSON.stringify(Array.isArray(data) ? data : [data])
    document.head.appendChild(script)
    return () => {
      document.getElementById(id)?.remove()
    }
  }, [data])

  return null
}
