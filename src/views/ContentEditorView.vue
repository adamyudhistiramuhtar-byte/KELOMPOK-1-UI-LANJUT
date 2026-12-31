<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import {
  acceptInvite,
  getSettings,
  getUser,
  handleAuthCallback,
  login,
  logout,
  onAuthChange,
  recoverPassword,
} from '@netlify/identity'
import ErrorState from '../components/ErrorState.vue'
import LoadingState from '../components/LoadingState.vue'
import {
  CONTENT_TYPES,
  EDITOR_IMAGE_TYPES,
  isContentFieldUrl,
  isUploadedImage,
  prepareEditorImage,
  toContentSlug,
} from '../data/contentEditor'
import { TEAM_PROJECT_SLUG } from '../data/projectLeads'
import { createPortfolioApi } from '../services/portfolioApi'
import { fetchMemberData, fetchProjectData } from '../services/portfolioData'
import { getAdminSession, submitCatalogCommand } from '../services/adminContent'

const route = useRoute()
const router = useRouter()
const client = createPortfolioApi()
const session = ref({ status: 'loading', writesEnabled: false })
const authError = ref('')
const authPending = ref(false)
const email = ref('')
const password = ref('')
const passwordAction = ref(null)
let unsubscribe
let sessionVersion = 0
let mounted = false
const resource = ref('members')
const records = ref([])
const memberOptions = ref([])
const search = ref('')
const listStatus = ref('loading')
const listError = ref('')
const notice = ref('')
const dialog = ref(null)
const mode = ref('create')
const selected = ref(null)
const draft = ref({})
const formError = ref('')
const pending = ref(false)
const preparingImage = ref(false)
const imageError = ref('')
const addButton = ref(null)
const manualSlug = ref(false)
let loadVersion = 0

const content = computed(() => CONTENT_TYPES[resource.value])
const busy = computed(() => pending.value || preparingImage.value)
const isAdmin = computed(() => session.value.status === 'admin')
const writesEnabled = computed(() => isAdmin.value && session.value.writesEnabled)
const isTeamProject = computed(() => draft.value.slug?.trim() === TEAM_PROJECT_SLUG)
const filtered = computed(() => {
  const query = search.value.trim().toLowerCase()
  return records.value.filter((record) =>
    [record[content.value.name], record.slug, record.role, record.category].some((value) =>
      String(value ?? '')
        .toLowerCase()
        .includes(query)
    )
  )
})

async function loadRecords() {
  if (!isAdmin.value) return
  const version = ++loadVersion
  const key = resource.value
  listStatus.value = 'loading'
  listError.value = ''
  try {
    const [result, members] = await Promise.all([
      key === 'members' ? fetchMemberData(client) : fetchProjectData(client),
      key === 'projects' ? client.listMembers() : [],
    ])
    if (version !== loadVersion) return
    records.value = result[key]
    memberOptions.value = members
      .filter(({ id }) => id != null)
      .map(({ id, name }) => ({ id: String(id), name }))
      .sort((a, b) => a.name.localeCompare(b.name))
    listStatus.value = 'ready'
  } catch (error) {
    if (version !== loadVersion) return
    listError.value = error.message
    listStatus.value = 'error'
  }
}

watch([resource, isAdmin], () => {
  search.value = ''
  notice.value = ''
  if (isAdmin.value) loadRecords()
  else {
    loadVersion++
    records.value = []
    memberOptions.value = []
  }
})

async function checkSession() {
  const version = ++sessionVersion
  try {
    const next = await getAdminSession()
    if (version === sessionVersion) session.value = next
  } catch {
    if (version === sessionVersion) {
      session.value = { status: 'unavailable', writesEnabled: false }
    }
  }
}

onMounted(async () => {
  mounted = true
  try {
    const recoveryToken = new URLSearchParams(route.hash.slice(1)).get('recovery_token')
    if (recoveryToken) {
      passwordAction.value = { type: 'recovery', token: recoveryToken }
    } else {
      const callback = await handleAuthCallback()
      if (callback?.type === 'invite' && callback.token) passwordAction.value = callback
    }
  } catch {
    authError.value = 'Tautan masuk tidak dapat digunakan. Coba masuk atau minta tautan baru.'
  }
  if (route.hash) await router.replace({ name: 'content-editor' })
  if (!passwordAction.value) await getUser()
  if (!mounted) return
  unsubscribe = onAuthChange(() => {
    if (!authPending.value && !passwordAction.value) checkSession()
  })
  await checkSession()
})

onUnmounted(() => {
  mounted = false
  unsubscribe?.()
  sessionVersion++
  loadVersion++
})

function cancelPasswordSetup() {
  passwordAction.value = null
  password.value = ''
}

async function signIn() {
  if (authPending.value) return
  authPending.value = true
  authError.value = ''
  try {
    const action = passwordAction.value
    if (action) {
      const user =
        action.type === 'invite'
          ? await acceptInvite(action.token, password.value)
          : await recoverPassword(action.token, password.value)
      passwordAction.value = null
      email.value = user.email ?? ''
      // These SDK helpers complete the password flow without setting the function session cookie.
      await login(email.value, password.value)
    } else {
      try {
        await getSettings()
      } catch {
        authError.value = 'Layanan masuk pengelola belum tersedia. Hubungi pengelola situs.'
        return
      }
      await login(email.value.trim(), password.value)
    }
    await checkSession()
  } catch (error) {
    authError.value =
      error.status === 429
        ? 'Terlalu banyak percobaan. Tunggu beberapa saat sebelum mencoba lagi.'
        : 'Gagal masuk. Periksa email, kata sandi, atau masa berlaku tautan undangan.'
  } finally {
    password.value = ''
    authPending.value = false
  }
}

async function signOut() {
  if (authPending.value) return
  authPending.value = true
  authError.value = ''
  try {
    await logout()
  } catch {
    authError.value = 'Layanan keluar mengalami gangguan. Periksa status sesi sebelum melanjutkan.'
  } finally {
    await checkSession()
    authPending.value = false
  }
}

async function openEditor(action, entry = null) {
  if (!writesEnabled.value) return
  mode.value = action
  selected.value = entry
  manualSlug.value = false
  formError.value = ''
  imageError.value = ''
  draft.value = { slug: entry?.slug ?? '' }
  if (resource.value === 'projects') {
    const availableIds = new Set(memberOptions.value.map(({ id }) => id))
    const leadIds = (entry?.projectsLead ?? [])
      .map(({ id }) => id)
      .filter((id) => availableIds.has(id))
    draft.value.leadId = leadIds[0] ?? ''
    draft.value.teamLeadIds = leadIds
  }
  for (const field of content.value.fields) {
    const current = entry?.[field.key]
    if (field.options) {
      draft.value[field.key] =
        field.options.find(({ value }) => value === current)?.value ?? field.options[0].value
    } else if (field.kind === 'checkbox') {
      draft.value[field.key] = Boolean(current)
    } else if (field.kind === 'list') {
      draft.value[field.key] = current?.join(', ') ?? ''
    } else {
      draft.value[field.key] = current ?? ''
    }
  }
  await nextTick()
  dialog.value?.showModal()
}

function editName(event, field) {
  draft.value[field] = event.target.value
  if (field === content.value.name && mode.value === 'create' && !manualSlug.value) {
    draft.value.slug = toContentSlug(event.target.value)
  }
}

async function selectImage(event, field) {
  const input = event.target
  const file = input.files[0]
  if (!file || busy.value) return
  input.value = ''
  imageError.value = ''
  preparingImage.value = true
  try {
    draft.value[field.key] = await prepareEditorImage(file, field.maxEdge)
    formError.value = ''
  } catch (error) {
    imageError.value = error.message
  } finally {
    preparingImage.value = false
  }
}

function setImageUrl(key, value) {
  draft.value[key] = value
  imageError.value = ''
}

function buildPayload() {
  const slug = draft.value.slug.trim()
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    throw new Error('Slug harus menggunakan huruf kecil, angka, dan tanda hubung.')
  }
  const values = { slug }
  for (const { key, label, kind, required } of content.value.fields) {
    const raw = draft.value[key]
    const text = String(raw ?? '').trim()
    if (required && !text) throw new Error(`${label} wajib diisi.`)
    if ((kind === 'image' || kind === 'url') && text && !isContentFieldUrl(kind, text)) {
      throw new Error(
        `${label} harus berupa URL HTTP atau HTTPS${kind === 'image' ? ', atau path aset situs' : ''}.`
      )
    }
    if (kind === 'checkbox') values[key] = raw
    else if (kind === 'list')
      values[key] = [
        ...new Set(
          text
            .split(',')
            .map((item) => item.trim())
            .filter(Boolean)
        ),
      ]
    else values[key] = text || null
  }
  if (resource.value === 'projects') {
    values.projectLeadIds = isTeamProject.value
      ? draft.value.teamLeadIds
      : [draft.value.leadId].filter(Boolean)
  }
  return values
}

async function submit() {
  if (!writesEnabled.value || busy.value) return
  formError.value = ''
  pending.value = true
  const entry = selected.value
  const key = resource.value
  const type = content.value
  const action = { create: 'create', edit: 'update', delete: 'delete' }[mode.value]
  const id = entry?.id == null ? undefined : String(entry.id)
  try {
    if (action === 'delete') {
      await submitCatalogCommand({ action, resource: key, slug: entry.slug, id })
      notice.value = `${entry[type.name]} dihapus dari situs.`
    } else {
      const { slug, ...values } = buildPayload()
      await submitCatalogCommand({ action, resource: key, slug, id, values })
      notice.value = `${values[type.name]} berhasil disimpan.`
    }
    dialog.value?.close()
    search.value = ''
  } catch (error) {
    formError.value = error.message
    if ([401, 403, 503].includes(error.status)) {
      await checkSession()
      if (!isAdmin.value) authError.value = 'Sesi pengelola berakhir atau akses berubah.'
    }
    return
  } finally {
    pending.value = false
  }
  await loadRecords()
  await nextTick()
  addButton.value?.focus()
}
</script>

<template>
  <div class="cg-editor">
    <header class="cg-band cg-band--dark cg-editor__header">
      <div class="cg-container">
        <h1 class="cg-page-hero__title">Kelola Konten</h1>
        <p class="cg-page-hero__lead">Perbarui anggota tim dan proyek di portofolio.</p>
      </div>
    </header>

    <section class="cg-band cg-band--subtle cg-editor__section" aria-labelledby="editor-list-title">
      <div class="cg-container">
        <div v-if="session.status === 'loading'" class="cg-editor__panel">
          <h2 id="editor-list-title">Akses pengelola</h2>
          <LoadingState title="Memeriksa sesi…" />
        </div>

        <div v-else-if="passwordAction || !isAdmin" class="cg-editor__panel">
          <h2 id="editor-list-title">
            {{
              passwordAction
                ? 'Atur kata sandi'
                : session.status === 'forbidden'
                  ? 'Akses dibatasi'
                  : 'Masuk sebagai pengelola'
            }}
          </h2>
          <p v-if="authError" class="cg-form-status cg-form-status--error" role="alert">
            {{ authError }}
          </p>
          <template v-if="!passwordAction && session.status === 'forbidden'">
            <p>Akun ini tidak memiliki akses pengelola.</p>
            <button
              type="button"
              class="cg-btn cg-btn--secondary"
              :disabled="authPending"
              @click="signOut"
            >
              Keluar
            </button>
          </template>
          <form v-else class="cg-form" @submit.prevent="signIn">
            <p v-if="session.status === 'unavailable'" class="cg-muted" role="status">
              Layanan verifikasi sesi sedang tidak tersedia.
            </p>
            <label v-if="!passwordAction" class="cg-field">
              <span class="cg-field__label">Email</span>
              <input
                v-model="email"
                class="cg-field__control"
                name="email"
                type="email"
                autocomplete="username"
                required
              />
            </label>
            <label class="cg-field">
              <span class="cg-field__label">Kata sandi</span>
              <input
                v-model="password"
                class="cg-field__control"
                name="password"
                type="password"
                :autocomplete="passwordAction ? 'new-password' : 'current-password'"
                required
              />
            </label>
            <div class="cg-editor__actions">
              <button type="submit" class="cg-btn cg-btn--primary" :disabled="authPending">
                {{ authPending ? 'Memproses…' : passwordAction ? 'Simpan kata sandi' : 'Masuk' }}
              </button>
              <button
                v-if="passwordAction"
                type="button"
                class="cg-btn cg-btn--secondary"
                :disabled="authPending"
                @click="cancelPasswordSetup"
              >
                Batal
              </button>
            </div>
          </form>
        </div>

        <div v-else class="cg-editor__panel">
          <div class="cg-editor__toolbar">
            <div class="cg-editor__switch" role="group" aria-label="Jenis konten">
              <button
                v-for="(type, key) in CONTENT_TYPES"
                :key="key"
                type="button"
                class="cg-btn"
                :class="resource === key ? 'cg-btn--primary' : 'cg-btn--secondary'"
                :aria-pressed="resource === key"
                @click="resource = key"
              >
                {{ type.plural }}
              </button>
            </div>
            <div class="cg-editor__actions">
              <button
                v-if="writesEnabled && listStatus === 'ready'"
                ref="addButton"
                type="button"
                class="cg-btn cg-btn--primary"
                @click="openEditor('create')"
              >
                + Tambah {{ content.singular }}
              </button>
              <button
                type="button"
                class="cg-btn cg-btn--secondary"
                :disabled="authPending || busy"
                @click="signOut"
              >
                Keluar
              </button>
            </div>
          </div>

          <p v-if="authError" class="cg-form-status cg-form-status--error" role="alert">
            {{ authError }}
          </p>
          <p v-if="!writesEnabled" class="cg-muted" role="status">
            Perubahan katalog tersedia setelah proteksi penyimpanan terverifikasi.
          </p>
          <div class="cg-editor__toolbar cg-editor__heading">
            <h2 id="editor-list-title">Daftar {{ content.singular }}</h2>
            <label v-if="listStatus === 'ready'" class="cg-field cg-editor__search">
              <span class="cg-field__label">Cari {{ content.singular }}</span>
              <input
                v-model="search"
                class="cg-field__control"
                type="search"
                placeholder="Nama atau slug"
              />
            </label>
          </div>

          <p v-if="notice" class="cg-form-status cg-form-status--success" role="status">
            {{ notice }}
          </p>
          <LoadingState v-if="listStatus === 'loading'" title="Memuat data…" />
          <ErrorState
            v-else-if="listStatus === 'error'"
            :message="listError"
            @retry="loadRecords"
          />
          <template v-else>
            <p class="cg-muted" aria-live="polite">
              {{ filtered.length }} dari {{ records.length }} {{ content.singular }}
            </p>
            <p v-if="!filtered.length" class="cg-editor__empty">
              {{ search.trim() ? 'Tidak ada hasil yang cocok.' : `Belum ada ${content.singular}.` }}
            </p>
            <ul v-else class="cg-editor__list">
              <li v-for="entry in filtered" :key="entry.slug" class="cg-editor__row">
                <div>
                  <RouterLink class="cg-editor__name" :to="`${content.detailPath}/${entry.slug}`">
                    {{ entry[content.name] }}
                  </RouterLink>
                  <p class="cg-muted">{{ entry.role || entry.category || entry.slug }}</p>
                  <p v-if="entry.projectsLead?.length" class="cg-muted">
                    Pemilik: {{ entry.projectsLead.map(({ name }) => name).join(', ') }}
                  </p>
                </div>
                <div v-if="writesEnabled" class="cg-editor__actions">
                  <button
                    class="cg-btn cg-btn--secondary"
                    type="button"
                    :aria-label="`Ubah ${entry[content.name]}`"
                    @click="openEditor('edit', entry)"
                  >
                    Ubah
                  </button>
                  <button
                    class="cg-btn cg-btn--secondary cg-editor__danger"
                    type="button"
                    :aria-label="`Hapus ${entry[content.name]}`"
                    @click="openEditor('delete', entry)"
                  >
                    Hapus
                  </button>
                </div>
              </li>
            </ul>
          </template>
        </div>
      </div>
    </section>

    <dialog
      v-if="writesEnabled && !passwordAction"
      ref="dialog"
      class="cg-editor__dialog"
      aria-labelledby="content-dialog-title"
      @cancel="busy && $event.preventDefault()"
    >
      <form class="cg-form" @submit.prevent="submit">
        <h2 id="content-dialog-title">
          {{ { create: 'Tambah', edit: 'Ubah', delete: 'Hapus' }[mode] }} {{ content.singular }}
        </h2>
        <div class="cg-editor__dialog-fields">
          <p v-if="mode === 'delete'">
            Hapus <strong>{{ selected?.[content.name] }}</strong> dari portofolio?
          </p>
          <div v-else class="cg-form__grid cg-form__grid--2">
            <template v-for="field in content.fields" :key="field.key">
              <div v-if="field.kind === 'image'" class="cg-field cg-editor__wide">
                <label class="cg-field">
                  <span class="cg-field__label">{{ field.label }}</span>
                  <input
                    class="cg-field__control"
                    :value="isUploadedImage(draft[field.key]) ? '' : draft[field.key]"
                    :placeholder="
                      isUploadedImage(draft[field.key]) ? 'Gambar lokal dipilih' : undefined
                    "
                    :disabled="busy"
                    @input="setImageUrl(field.key, $event.target.value)"
                  />
                </label>
                <label class="cg-field">
                  <span class="cg-field__label">Unggah {{ field.imageName }} dari perangkat</span>
                  <input
                    type="file"
                    class="cg-field__control"
                    :accept="EDITOR_IMAGE_TYPES"
                    :disabled="busy"
                    :aria-describedby="
                      imageError ? 'editor-image-hint editor-image-error' : 'editor-image-hint'
                    "
                    :aria-invalid="imageError ? 'true' : undefined"
                    @change="selectImage($event, field)"
                  />
                  <span id="editor-image-hint" class="cg-field__hint"
                    >JPG, PNG, atau WebP hingga 10 MB.</span
                  >
                </label>
                <p v-if="preparingImage" class="cg-field__hint" role="status">Memproses gambar…</p>
                <p
                  v-if="imageError"
                  id="editor-image-error"
                  class="cg-form-status cg-form-status--error"
                  role="alert"
                >
                  {{ imageError }}
                </p>
                <div v-if="draft[field.key]" class="cg-editor__actions">
                  <img
                    v-if="isUploadedImage(draft[field.key])"
                    class="cg-editor__preview"
                    :class="{ 'cg-editor__preview--cover': resource === 'projects' }"
                    :src="draft[field.key]"
                    :alt="`Pratinjau ${field.imageName} ${content.singular}`"
                  />
                  <button
                    class="cg-btn cg-btn--secondary"
                    type="button"
                    :disabled="busy"
                    @click="setImageUrl(field.key, '')"
                  >
                    Hapus {{ field.imageName }}
                  </button>
                </div>
              </div>
              <label
                v-else
                class="cg-field"
                :class="{
                  'cg-editor__wide': field.kind === 'textarea' || field.kind === 'checkbox',
                }"
              >
                <template v-if="field.kind === 'checkbox'">
                  <span class="cg-editor__check"
                    ><input v-model="draft[field.key]" type="checkbox" /> {{ field.label }}</span
                  >
                </template>
                <template v-else>
                  <span class="cg-field__label"
                    >{{ field.label }}{{ field.required ? ' *' : '' }}</span
                  >
                  <textarea
                    v-if="field.kind === 'textarea'"
                    v-model="draft[field.key]"
                    class="cg-field__control cg-textarea"
                    rows="3"
                    :required="field.required"
                  />
                  <select v-else-if="field.options" v-model="draft[field.key]" class="cg-select">
                    <option
                      v-for="option in field.options"
                      :key="option.value"
                      :value="option.value"
                    >
                      {{ option.label }}
                    </option>
                  </select>
                  <input
                    v-else
                    class="cg-field__control"
                    :value="draft[field.key]"
                    :required="field.required"
                    :placeholder="field.kind === 'list' ? 'Pisahkan dengan koma' : undefined"
                    @input="editName($event, field.key)"
                  />
                </template>
              </label>
            </template>
            <template v-if="resource === 'projects'">
              <fieldset v-if="isTeamProject" class="cg-field cg-editor__wide cg-editor__owners">
                <legend class="cg-field__label">Pemilik proyek tim *</legend>
                <label v-for="option in memberOptions" :key="option.id" class="cg-editor__check">
                  <input v-model="draft.teamLeadIds" type="checkbox" :value="option.id" />
                  {{ option.name }}
                </label>
              </fieldset>
              <label v-else class="cg-field cg-editor__wide">
                <span class="cg-field__label">Pemilik proyek *</span>
                <select v-model="draft.leadId" class="cg-select" required>
                  <option disabled value="">Pilih anggota</option>
                  <option v-for="option in memberOptions" :key="option.id" :value="option.id">
                    {{ option.name }}
                  </option>
                </select>
              </label>
              <p v-if="!memberOptions.length" class="cg-field__hint cg-editor__wide">
                Tambahkan anggota sebelum memilih pemilik proyek.
              </p>
            </template>
            <label class="cg-field cg-editor__wide">
              <span class="cg-field__label">Slug URL *</span>
              <input
                v-model="draft.slug"
                class="cg-field__control"
                :readonly="mode === 'edit'"
                required
                @input="manualSlug = true"
              />
              <span class="cg-field__hint"
                >{{ content.detailPath }}/{{ draft.slug || 'contoh-slug' }}</span
              >
            </label>
          </div>
        </div>
        <div class="cg-editor__dialog-footer">
          <p v-if="formError" class="cg-form-status cg-form-status--error" role="alert">
            {{ formError }}
          </p>
          <div class="cg-editor__actions">
            <button
              class="cg-btn cg-btn--secondary"
              type="button"
              :disabled="busy"
              @click="dialog.close()"
            >
              Batal
            </button>
            <button
              class="cg-btn"
              :class="mode === 'delete' ? 'cg-btn--secondary cg-editor__danger' : 'cg-btn--primary'"
              type="submit"
              :disabled="busy"
            >
              {{ pending ? 'Memproses…' : mode === 'delete' ? 'Hapus' : 'Simpan' }}
            </button>
          </div>
        </div>
      </form>
    </dialog>
  </div>
</template>

<style scoped>
.cg-editor__header,
.cg-editor__section {
  padding-block: clamp(var(--space-8), 6vw, var(--space-16));
}

.cg-editor__header .cg-page-hero__title {
  font-size: var(--text-display);
}

.cg-editor__panel,
.cg-editor__dialog {
  background: var(--color-bg);
  color: var(--color-text);
  border: 1px solid var(--color-border-strong);
  border-radius: var(--radius-lg);
  padding: clamp(var(--space-4), 3vw, var(--space-8));
}

.cg-editor__panel {
  display: grid;
  gap: var(--space-4);
}

.cg-editor__toolbar,
.cg-editor__switch,
.cg-editor__row,
.cg-editor__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-3);
}

.cg-editor__toolbar,
.cg-editor__row {
  justify-content: space-between;
}

.cg-editor__heading {
  padding-top: var(--space-3);
}

.cg-editor__list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.cg-editor__row {
  padding-block: var(--space-4);
  border-top: 1px solid var(--color-border);
}

.cg-editor__row > div:first-child {
  flex: 1 1 14rem;
  min-width: 0;
  overflow-wrap: anywhere;
}

.cg-editor__name {
  font-weight: 700;
  color: var(--color-brand);
}

.cg-editor__empty {
  padding: var(--space-4);
  background: var(--color-surface);
}

.cg-editor__dialog {
  width: min(42rem, calc(100% - var(--space-6)));
  max-height: calc(100dvh - var(--space-6));
  margin: auto;
  padding: 0;
}

.cg-editor__dialog::backdrop {
  background: rgb(0 0 0 / 55%);
}

.cg-editor__dialog .cg-form {
  display: grid;
  grid-template-rows: auto minmax(0, 1fr) auto;
  max-height: calc(100dvh - var(--space-8));
  margin: 0;
  padding: clamp(var(--space-4), 3vw, var(--space-8));
}

.cg-editor__dialog-fields {
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: var(--space-1);
}

.cg-editor__dialog-footer {
  display: grid;
  gap: var(--space-3);
}

.cg-editor__dialog .cg-editor__actions {
  justify-content: flex-end;
}

.cg-editor__danger {
  color: var(--color-error-text);
  border-color: var(--color-error-border);
}

.cg-editor__danger:hover {
  color: var(--color-error-text);
  background: var(--color-error-bg);
}

.cg-editor__wide {
  grid-column: 1 / -1;
}

.cg-editor__preview {
  width: 5rem;
  height: 5rem;
  object-fit: cover;
  border-radius: var(--radius-sm);
}

.cg-editor__preview--cover {
  width: min(12rem, 100%);
  height: auto;
  aspect-ratio: 16 / 9;
}

.cg-editor__owners {
  border: 0;
  margin: 0;
  padding: 0;
  min-inline-size: 0;
}

.cg-editor__check {
  display: flex;
  align-items: center;
  gap: var(--space-2);
}
</style>
