export const CONTENT_TYPES = {
  members: {
    plural: 'Anggota',
    singular: 'anggota',
    name: 'name',
    detailPath: '/team',
    fields: [
      { key: 'name', label: 'Nama lengkap', required: true },
      { key: 'preferred_name', label: 'Nama panggilan' },
      { key: 'role', label: 'Peran' },
      { key: 'photo_url', label: 'URL foto', kind: 'asset' },
      { key: 'bio', label: 'Bio', kind: 'textarea' },
      { key: 'personality', label: 'Deskripsi singkat' },
      { key: 'experience', label: 'Pengalaman' },
      { key: 'skills', label: 'Keahlian', kind: 'list' },
    ],
  },
  projects: {
    plural: 'Proyek',
    singular: 'proyek',
    name: 'title',
    detailPath: '/projects',
    fields: [
      { key: 'title', label: 'Judul proyek', required: true },
      { key: 'category', label: 'Kategori' },
      { key: 'summary', label: 'Ringkasan', kind: 'textarea', required: true },
      { key: 'cover_url', label: 'URL sampul', kind: 'asset' },
      { key: 'source_url', label: 'URL repositori atau demo', kind: 'url' },
      { key: 'technologies', label: 'Teknologi', kind: 'list' },
      { key: 'year', label: 'Tahun atau tanggal' },
      {
        key: 'status',
        label: 'Status proyek',
        options: [
          { value: 'in_progress', label: 'Sedang dikerjakan' },
          { value: 'completed', label: 'Selesai' },
        ],
      },
      { key: 'featured', label: 'Tampilkan sebagai proyek unggulan', kind: 'checkbox' },
    ],
  },
}

export function isContentEditorEnabled(env = import.meta.env) {
  return Boolean(env.DEV || env.VITE_ENABLE_CONTENT_EDITOR === 'true')
}

export function toContentSlug(value) {
  return value
    .normalize('NFKD')
    .replace(/\p{Mark}/gu, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

export function isContentUrl(value, allowLocalPath = false) {
  if (allowLocalPath && /^\/(?![\\/])/.test(value)) return true
  try {
    const url = new URL(value)
    return (url.protocol === 'https:' || url.protocol === 'http:') && !url.username && !url.password
  } catch {
    return false
  }
}

export function contentOverrides(type, record) {
  if (record.content_edited !== true && record.content_edited !== 'true') return {}
  return Object.fromEntries(
    CONTENT_TYPES[type].fields
      .filter(({ key }) => record[key] !== undefined)
      .map(({ key, kind }) => {
        const value = record[key]
        if ((kind === 'asset' || kind === 'url') && !isContentUrl(value, kind === 'asset')) {
          return [key, null]
        }
        return [key, value]
      })
  )
}
