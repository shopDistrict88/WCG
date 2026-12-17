import { useRef, useState } from 'react'
import type { UploadedAsset } from '../../../content/entertainment/types'
import type { IntakeSession } from '../../../entertainment/draftStore'
import { removeAsset, uploadAsset } from '../../../entertainment/intakeClient'
import { RecordLabel } from '../ArchiveComponents'

const ACCEPT =
  'image/jpeg,image/png,image/gif,image/webp,image/heic,image/avif,application/pdf,audio/mpeg,audio/wav,audio/mp4,audio/aac,audio/ogg,audio/flac,video/mp4,video/webm,video/quicktime'

interface IntakeUploadsProps {
  session: IntakeSession
  assets: UploadedAsset[]
  onChange: (assets: UploadedAsset[]) => void
  disabled?: boolean
}

export function IntakeUploads({ session, assets, onChange, disabled }: IntakeUploadsProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [busy, setBusy] = useState(false)
  const [status, setStatus] = useState('')
  const [error, setError] = useState('')

  const unavailable = session.persistence === 'local'

  const handleFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return
    setError('')
    setBusy(true)

    for (const file of Array.from(files)) {
      setStatus(`Uploading ${file.name}…`)
      const result = await uploadAsset(session, file, file.name)
      if (result.ok) {
        onChange(result.assets)
      } else {
        setError(result.message)
        break
      }
    }

    setBusy(false)
    setStatus('')
    if (inputRef.current) inputRef.current.value = ''
  }

  const handleRemove = async (path: string) => {
    setError('')
    const next = await removeAsset(session, path)
    if (next) {
      onChange(next)
    } else {
      setError('That file could not be removed. Try again.')
    }
  }

  return (
    <section className="border border-mineral bg-paper-warm p-6 md:p-8" aria-labelledby="uploads-heading">
      <RecordLabel>Attachments</RecordLabel>
      <h3 id="uploads-heading" className="mt-2 font-display text-lg text-ink">
        Upload references
      </h3>
      <p className="mt-2 wcg-caption text-muted max-w-xl">
        Moodboards, photos, artwork, demos, screenshots, existing branding. Images, PDFs, audio, and
        video up to 25 MB each. Everything here is private to WCG.
      </p>

      {unavailable ? (
        <p className="mt-6 wcg-caption text-muted border-l border-mineral-dark pl-3">
          File uploads are unavailable in this environment. You can paste links in the field above
          instead.
        </p>
      ) : (
        <>
          <div className="mt-6">
            <label htmlFor="intake-upload" className="block wcg-meta mb-2">
              Choose files
            </label>
            <input
              ref={inputRef}
              id="intake-upload"
              type="file"
              multiple
              accept={ACCEPT}
              disabled={busy || disabled}
              onChange={(event) => void handleFiles(event.target.files)}
              className="block w-full text-sm text-charcoal file:mr-4 file:border file:border-mineral-dark file:bg-paper file:px-4 file:py-2 file:text-sm file:text-charcoal hover:file:border-accent file:cursor-pointer wcg-focus disabled:opacity-60"
            />
          </div>

          <div aria-live="polite" className="min-h-[1.25rem] mt-3">
            {busy && <p className="wcg-caption text-muted">{status}</p>}
          </div>
        </>
      )}

      {error && (
        <p role="alert" className="mt-2 wcg-caption text-red-800">
          {error}
        </p>
      )}

      {assets.length > 0 && (
        <ul className="mt-6 space-y-0">
          {assets.map((asset) => (
            <li
              key={asset.path}
              className="flex items-baseline justify-between gap-4 py-3 border-t border-mineral"
            >
              <div className="min-w-0">
                <p className="wcg-caption text-charcoal truncate">{asset.label}</p>
                <p className="wcg-meta mt-1">{asset.sizeLabel}</p>
              </div>
              <button
                type="button"
                onClick={() => void handleRemove(asset.path)}
                disabled={disabled}
                className="wcg-caption text-muted hover:text-red-800 underline underline-offset-4 wcg-focus shrink-0 disabled:opacity-60"
              >
                Remove
                <span className="sr-only"> {asset.label}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
