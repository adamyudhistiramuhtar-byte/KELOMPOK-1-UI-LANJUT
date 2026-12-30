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

export const MEMBER_PHOTO_TYPES = 'image/jpeg,image/png,image/webp'
const MAX_MEMBER_PHOTO_BYTES = 10 * 1024 * 1024
const MAX_MEMBER_PHOTO_URL_LENGTH = 64 * 1024
const MEMBER_PHOTO_EDGE = 384

export function isUploadedMemberPhoto(value) {
  return (
    typeof value === 'string' &&
    value.length <= MAX_MEMBER_PHOTO_URL_LENGTH &&
    /^data:image\/jpeg;base64,[A-Za-z0-9+/]+={0,2}$/.test(value)
  )
}

export async function prepareMemberPhoto(file) {
  if (!MEMBER_PHOTO_TYPES.split(',').includes(file.type) || file.size > MAX_MEMBER_PHOTO_BYTES) {
    throw new Error('Pilih foto JPG, PNG, atau WebP dengan ukuran maksimal 10 MB.')
  }

  let bitmap
  try {
    bitmap = await createImageBitmap(file)
  } catch {
    throw new Error('Foto tidak dapat dibuka. Pilih file gambar lain.')
  }

  try {
    const scale = Math.min(1, MEMBER_PHOTO_EDGE / Math.max(bitmap.width, bitmap.height))
    const canvas = document.createElement('canvas')
    canvas.width = Math.max(1, Math.round(bitmap.width * scale))
    canvas.height = Math.max(1, Math.round(bitmap.height * scale))
    const context = canvas.getContext('2d')
    if (!context) throw new Error('Browser tidak dapat memproses foto ini.')
    context.fillStyle = '#fff'
    context.fillRect(0, 0, canvas.width, canvas.height)
    context.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
    for (const quality of [0.85, 0.7, 0.55]) {
      const url = canvas.toDataURL('image/jpeg', quality)
      if (isUploadedMemberPhoto(url)) return url
    }
    throw new Error('Hasil kompresi foto masih terlalu besar. Pilih foto yang lebih kecil.')
  } finally {
    bitmap.close()
  }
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

export function isContentFieldUrl(key, kind, value) {
  return (
    isContentUrl(value, kind === 'asset') || (key === 'photo_url' && isUploadedMemberPhoto(value))
  )
}

export function contentOverrides(type, record) {
  if (record.content_edited !== true && record.content_edited !== 'true') return {}
  return Object.fromEntries(
    CONTENT_TYPES[type].fields
      .filter(({ key }) => record[key] !== undefined)
      .map(({ key, kind }) => {
        const value = record[key]
        if ((kind === 'asset' || kind === 'url') && !isContentFieldUrl(key, kind, value)) {
          return [key, null]
        }
        return [key, value]
      })
  )
}
