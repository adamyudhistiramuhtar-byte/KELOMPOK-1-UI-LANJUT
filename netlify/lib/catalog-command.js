import { CONTENT_TYPES, isContentFieldUrl, isUploadedImage } from '../../src/data/contentEditor.js'
import { getLocalProjectBySlug } from '../../src/data/mockPortfolio.js'
import { ApiError } from '../../src/services/portfolioApi.js'
import { removeContentEntry, saveContentEntry } from '../../src/services/portfolioData.js'

const MAX_BODY_BYTES = 96 * 1024
const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
const isRecord = (value) => value && typeof value === 'object' && !Array.isArray(value)

function invalid(message) {
  return new ApiError(message, { status: 400 })
}

function isJpeg(value) {
  const bytes = Buffer.from(value.slice('data:image/jpeg;base64,'.length), 'base64')
  return (
    bytes.subarray(0, 3).toString('hex') === 'ffd8ff' &&
    bytes.subarray(-2).toString('hex') === 'ffd9'
  )
}

function validateField(field, value) {
  if (
    value === null &&
    !field.required &&
    !field.options &&
    field.kind !== 'list' &&
    field.kind !== 'checkbox'
  ) {
    return true
  }
  if (field.kind === 'checkbox') return typeof value === 'boolean'
  if (field.kind === 'list') {
    return (
      Array.isArray(value) &&
      value.length <= 100 &&
      value.every((item) => typeof item === 'string' && item.trim() && item.length <= 150)
    )
  }
  if (typeof value !== 'string' || !value.trim()) return false
  if (field.options) return field.options.some((option) => option.value === value)
  if (field.kind === 'image' || field.kind === 'url') {
    if (field.kind === 'image' && isUploadedImage(value)) return isJpeg(value)
    return value.length <= 2048 && !/\s/u.test(value) && isContentFieldUrl(field.kind, value)
  }
  return value.length <= (field.kind === 'textarea' ? 8000 : 500)
}

function validateValues(resource, values) {
  if (!isRecord(values)) throw invalid('Data entri tidak valid.')
  const fields = CONTENT_TYPES[resource].fields
  const allowed = new Set(fields.map(({ key }) => key))
  if (resource === 'projects') allowed.add('projectLeadIds')
  if (Object.keys(values).some((key) => !allowed.has(key))) {
    throw invalid('Data memuat kolom yang tidak dapat diubah.')
  }
  for (const field of fields) {
    if (
      (field.required || Object.hasOwn(values, field.key)) &&
      !validateField(field, values[field.key])
    ) {
      throw invalid(`${field.label} tidak valid.`)
    }
  }
  if (
    resource === 'projects' &&
    (!Array.isArray(values.projectLeadIds) ||
      values.projectLeadIds.length > 100 ||
      !values.projectLeadIds.every(
        (id) => typeof id === 'string' && id.length > 0 && id.length <= 128
      ))
  ) {
    throw invalid('Pemilik proyek tidak valid.')
  }
}

export async function runCatalogCommand(request, store) {
  if (
    request.headers.get('content-type')?.split(';')[0].trim().toLowerCase() !== 'application/json'
  ) {
    throw new ApiError('Kirim data dalam format JSON.', { status: 415 })
  }
  if (Number(request.headers.get('content-length')) > MAX_BODY_BYTES) {
    throw new ApiError('Data entri terlalu besar.', { status: 413 })
  }
  const body = await request.arrayBuffer()
  if (body.byteLength > MAX_BODY_BYTES) {
    throw new ApiError('Data entri terlalu besar.', { status: 413 })
  }
  let command
  try {
    command = JSON.parse(new TextDecoder().decode(body))
  } catch {
    throw invalid('Isi JSON tidak valid.')
  }

  const { action, resource, slug, id, values } = command ?? {}
  if (
    !isRecord(command) ||
    typeof resource !== 'string' ||
    !Object.hasOwn(CONTENT_TYPES, resource) ||
    !['create', 'update', 'delete'].includes(action) ||
    typeof slug !== 'string' ||
    slug.length > 120 ||
    !SLUG_PATTERN.test(slug) ||
    (id != null && (typeof id !== 'string' || !id || id.length > 128)) ||
    (action === 'create' && id != null)
  ) {
    throw invalid('Operasi atau entri tidak valid.')
  }
  if (action !== 'delete') validateValues(resource, values)
  if (action === 'create') return saveContentEntry(store, resource, null, { ...values, slug })

  const isProject = resource === 'projects'
  const current = isProject ? await store.getProject(slug) : await store.getMember(slug)
  const entry = current ?? (isProject ? getLocalProjectBySlug(slug) : null)
  if (!entry || entry.status === 'archived' || (id != null && String(current?.id ?? '') !== id)) {
    throw new ApiError('Entri berubah atau sudah tidak tersedia. Muat ulang daftar.', {
      status: 409,
    })
  }
  if (action === 'delete') return removeContentEntry(store, resource, entry)
  return saveContentEntry(store, resource, entry, { ...values, slug })
}
