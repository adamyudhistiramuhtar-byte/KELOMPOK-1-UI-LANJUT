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
      { key: 'photo_url', label: 'URL foto', kind: 'image', imageName: 'foto', maxEdge: 384 },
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
      { key: 'cover_url', label: 'URL sampul', kind: 'image', imageName: 'sampul', maxEdge: 768 },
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

const IMAGE_SIGNATURES = {
  'image/jpeg': /^ffd8ff/,
  'image/png': /^89504e470d0a1a0a/,
  'image/webp': /^52494646[0-9a-f]{8}57454250/,
}
export const EDITOR_IMAGE_TYPES = Object.keys(IMAGE_SIGNATURES).join(',')
const MAX_IMAGE_BYTES = 10 * 1024 * 1024
const MAX_IMAGE_URL_LENGTH = 64 * 1024

export function isUploadedImage(value) {
  return (
    typeof value === 'string' &&
    value.length <= MAX_IMAGE_URL_LENGTH &&
    /^data:image\/jpeg;base64,[A-Za-z0-9+/]+={0,2}$/.test(value)
  )
}

export async function prepareEditorImage(file, maxEdge) {
  if (!Object.hasOwn(IMAGE_SIGNATURES, file.type) || file.size > MAX_IMAGE_BYTES) {
    throw new Error('Pilih gambar JPG, PNG, atau WebP dengan ukuran maksimal 10 MB.')
  }

  let bitmap
  try {
    const header = new Uint8Array(await file.slice(0, 12).arrayBuffer())
    const signature = Array.from(header, (byte) => byte.toString(16).padStart(2, '0')).join('')
    if (!IMAGE_SIGNATURES[file.type].test(signature)) {
      throw new Error('Format file tidak sesuai dengan jenis gambar.')
    }
    bitmap = await createImageBitmap(file)
  } catch {
    throw new Error('Gambar tidak dapat dibuka. Pilih file JPG, PNG, atau WebP yang valid.')
  }

  try {
    const canvas = document.createElement('canvas')
    const context = canvas.getContext('2d')
    if (!context) throw new Error('Browser tidak dapat memproses gambar ini.')

    const edge = Math.min(maxEdge, Math.max(bitmap.width, bitmap.height))
    for (const targetEdge of [edge, edge * 0.75, edge * 0.5]) {
      const scale = targetEdge / Math.max(bitmap.width, bitmap.height)
      canvas.width = Math.max(1, Math.round(bitmap.width * scale))
      canvas.height = Math.max(1, Math.round(bitmap.height * scale))
      context.fillStyle = '#fff'
      context.fillRect(0, 0, canvas.width, canvas.height)
      context.drawImage(bitmap, 0, 0, canvas.width, canvas.height)

      for (const quality of [0.85, 0.7, 0.55]) {
        const url = canvas.toDataURL('image/jpeg', quality)
        if (isUploadedImage(url)) return url
      }
    }
    throw new Error('Hasil kompresi masih terlalu besar. Pilih gambar yang lebih kecil.')
  } finally {
    bitmap.close()
  }
}

const LOOPBACK_HOSTS = ['localhost', '127.0.0.1', '[::1]']
const PRODUCTION_MOCKAPI_HOSTS = [
  '6b1fcf2d1cafc5cf6f042acb.mockapi.io',
  '6b34fae349844334f9c2ed85.mockapi.io',
]

export function isContentEditorEnabled(
  env = import.meta.env,
  hostname = globalThis.location?.hostname
) {
  return LOOPBACK_HOSTS.includes(hostname) && (env.DEV || env.VITE_ENABLE_CONTENT_EDITOR === 'true')
}

export function isContentEditorApiAllowed(baseUrl) {
  if (!URL.canParse(baseUrl)) return false
  const url = new URL(baseUrl)
  return (
    !url.username &&
    !url.password &&
    !url.search &&
    !url.hash &&
    !PRODUCTION_MOCKAPI_HOSTS.includes(url.hostname.replace(/\.$/, '')) &&
    (url.protocol === 'https:' ||
      (url.protocol === 'http:' && LOOPBACK_HOSTS.includes(url.hostname)))
  )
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

export function isContentFieldUrl(kind, value) {
  return isContentUrl(value, kind === 'image') || (kind === 'image' && isUploadedImage(value))
}

export function contentOverrides(type, record) {
  if (record.content_edited !== true && record.content_edited !== 'true') return {}
  return Object.fromEntries(
    CONTENT_TYPES[type].fields
      .filter(({ key }) => record[key] !== undefined)
      .map(({ key, kind }) => {
        const value = record[key]
        if ((kind === 'image' || kind === 'url') && !isContentFieldUrl(kind, value)) {
          return [key, null]
        }
        return [key, value]
      })
  )
}
