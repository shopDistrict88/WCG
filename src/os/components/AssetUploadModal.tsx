import { useState, type FormEvent } from 'react'
import Modal from './Modal'
import { useData } from '../store/DataContext'
import { useAuth } from '../auth'
import { supabase } from '../supabase/client'

const ASSET_TYPES = ['Logo', 'Font', 'Mockup', 'Photo', 'Video', 'Design', 'Document'] as const

interface Props {
  open: boolean
  onClose: () => void
  defaultType?: 'Design' | 'Photo' | (typeof ASSET_TYPES)[number]
}

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

export default function AssetUploadModal({ open, onClose, defaultType = 'Design' }: Props) {
  const { brands, addAsset } = useData()
  const { user } = useAuth()
  const [form, setForm] = useState({
    name: '',
    type: defaultType as (typeof ASSET_TYPES)[number],
    brandId: '',
  })
  const [file, setFile] = useState<File | null>(null)
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError('')
    if (!form.name.trim() || !form.brandId || !user) return

    let url = ''
    let size = '—'

    if (file && supabase) {
      setUploading(true)
      try {
        const ext = file.name.split('.').pop() || 'bin'
        const path = `${form.brandId}/${Date.now()}_${form.name.replace(/[^a-z0-9.-]/gi, '_')}.${ext}`
        const { data, error: uploadErr } = await supabase.storage
          .from('assets')
          .upload(path, file, { upsert: false })
        if (uploadErr) throw uploadErr
        const { data: urlData } = supabase.storage.from('assets').getPublicUrl(data.path)
        url = urlData.publicUrl
        size = formatSize(file.size)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Upload failed. Run supabase/storage-setup.sql first.')
        setUploading(false)
        return
      }
      setUploading(false)
    }

    addAsset({
      name: form.name.trim(),
      type: form.type,
      brandId: form.brandId,
      url,
      uploadedBy: user.id,
      uploadedAt: new Date().toLocaleDateString(),
      size,
    })
    setForm({ name: '', type: defaultType as (typeof ASSET_TYPES)[number], brandId: form.brandId })
    setFile(null)
    onClose()
  }

  return (
    <Modal open={open} onClose={onClose} title="Upload Asset">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-medium text-white/50 mb-1.5">Name *</label>
          <input
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/20 focus:border-white/20 outline-none"
            placeholder="Asset name"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-white/50 mb-1.5">Type</label>
          <select
            value={form.type}
            onChange={(e) => setForm((f) => ({ ...f, type: e.target.value as (typeof ASSET_TYPES)[number] }))}
            className="w-full px-4 py-2.5 bg-white text-zinc-900 border border-white/10 rounded-xl focus:border-white/20 outline-none"
          >
            {ASSET_TYPES.map((t) => (
              <option key={t} value={t} className="bg-white text-zinc-900">{t}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-white/50 mb-1.5">File (optional)</label>
          <input
            type="file"
            accept="image/*,video/*,.mov,.avi,.mkv,.pdf,.svg,.woff,.woff2"
            onChange={(e) => setFile(e.target.files?.[0] ?? null)}
            className="w-full text-sm text-white/70 file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-white/10 file:text-white file:text-sm file:cursor-pointer"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-white/50 mb-1.5">Brand *</label>
          <select
            required
            value={form.brandId}
            onChange={(e) => setForm((f) => ({ ...f, brandId: e.target.value }))}
            className="w-full px-4 py-2.5 bg-white text-zinc-900 border border-white/10 rounded-xl focus:border-white/20 outline-none"
          >
            <option value="" className="bg-white text-zinc-900">Select brand...</option>
            {brands.map((b) => (
              <option key={b.id} value={b.id} className="bg-white text-zinc-900">{b.name}</option>
            ))}
          </select>
        </div>
        {error && <p className="text-xs text-red-400">{error}</p>}
        {!supabase && <p className="text-[10px] text-amber-400/80">Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to enable file uploads.</p>}
        <div className="flex gap-2 pt-2">
          <button type="button" onClick={onClose} className="flex-1 px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white/60 hover:bg-white/10 transition-colors">
            Cancel
          </button>
          <button type="submit" disabled={brands.length === 0 || uploading} className="flex-1 px-4 py-2.5 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white rounded-xl font-medium transition-colors">
            {uploading ? 'Uploading...' : 'Add Asset'}
          </button>
        </div>
      </form>
    </Modal>
  )
}
