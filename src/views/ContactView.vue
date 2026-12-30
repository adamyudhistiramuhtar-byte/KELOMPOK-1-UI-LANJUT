<script setup>
import { computed, reactive, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { usePortfolioData } from '../composables/usePortfolioData'
import { getContactEndpoint, submitContactMessage } from '../services/portfolioApi'
import SectionHeading from '../components/SectionHeading.vue'
import ErrorState from '../components/ErrorState.vue'
import LoadingState from '../components/LoadingState.vue'

const { status, data, error, retry } = usePortfolioData({ resource: 'members' })

const contactEmail = String(import.meta.env?.VITE_CONTACT_EMAIL ?? '').trim()
const contactEndpoint = getContactEndpoint()
const demoContactEndpoint = /^https:\/\/[^/]+\.mockapi\.io(?:\/|$)/i.test(contactEndpoint)

const nameInputRef = ref(null)

const form = reactive({
  name: '',
  email: '',
  subject: '',
  inquiry: '',
  message: '',
})

const errors = reactive({
  name: '',
  email: '',
  subject: '',
  inquiry: '',
  message: '',
})

const inquiryOptions = [
  'Project Collaboration',
  'Creative Partnership',
  'General Inquiry',
  'Just Saying Hi',
  'Something Else',
]

const submitStatus = ref('idle') // idle | validating | loading | success | error | mailto | unconfigured
const submitMessage = ref('')
const canRetrySubmission = computed(
  () =>
    submitStatus.value === 'error' &&
    Boolean(contactEndpoint) &&
    !Object.values(errors).some(Boolean)
)

const loadingMembers = computed(() => status.value === 'loading')

const membersErrorMessage = computed(() =>
  status.value === 'error' && error.value
    ? String(error.value.message || error.value)
    : 'Something went wrong while loading contact links.'
)

const contactMembers = computed(() =>
  data.value.members.map((member) => ({
    ...member,
    displayName: member.preferred_name || member.name || member.slug,
    initials: String(member.name || member.slug || '?')
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((word) => word.charAt(0))
      .join('')
      .toUpperCase(),
  }))
)

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate() {
  errors.name = form.name.trim() ? '' : 'Hold up! Bagian ini masih perlu diisi.'
  errors.subject = form.subject.trim() ? '' : 'Hold up! Bagian ini masih perlu diisi.'
  errors.inquiry = form.inquiry ? '' : 'Hold up! Bagian ini masih perlu diisi.'
  errors.message = form.message.trim() ? '' : 'Hold up! Bagian ini masih perlu diisi.'

  if (!form.email.trim()) {
    errors.email = 'Hold up! Bagian ini masih perlu diisi.'
  } else if (!EMAIL_PATTERN.test(form.email.trim())) {
    errors.email = 'Hmm, format email-nya kayaknya belum benar. Coba cek lagi.'
  } else {
    errors.email = ''
  }

  return Object.values(errors).every((value) => !value)
}

function focusForm() {
  nameInputRef.value?.focus?.({ preventScroll: true })
}

function resetStatus() {
  submitStatus.value = 'idle'
  submitMessage.value = ''
}

async function submitForm() {
  if (submitStatus.value === 'loading') return
  resetStatus()
  if (!validate()) {
    submitStatus.value = 'error'
    submitMessage.value = 'Hold up! Bagian ini masih perlu diisi.'
    return
  }

  const payload = {
    name: form.name.trim(),
    email: form.email.trim(),
    subject: form.subject.trim(),
    inquiry: form.inquiry,
    message: form.message.trim(),
  }

  if (contactEndpoint) {
    submitStatus.value = 'loading'
    submitMessage.value = 'SENDING GOOD VIBES... AND YOUR MESSAGE.'
    try {
      await submitContactMessage(contactEndpoint, payload)
      submitStatus.value = 'success'
      submitMessage.value = "IT'S SENT!"
      form.name = ''
      form.email = ''
      form.subject = ''
      form.inquiry = ''
      form.message = ''
    } catch {
      submitStatus.value = 'error'
      submitMessage.value = "OOPS. THAT WASN'T PART OF THE PLAN."
    }
    return
  }

  if (contactEmail) {
    const subject = encodeURIComponent(`[KELOMPOK 1] ${payload.subject}`)
    const body = encodeURIComponent(
      `Name: ${payload.name}\nEmail: ${payload.email}\nInquiry: ${payload.inquiry}\n\n${payload.message}`
    )
    if (typeof window !== 'undefined') {
      window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`
    }
    submitStatus.value = 'mailto'
    submitMessage.value =
      'We opened your email app with a draft. Nothing is sent until you hit send there — no fake success here.'
    return
  }

  submitStatus.value = 'unconfigured'
  submitMessage.value =
    'Online sending is not configured yet (no submission endpoint or contact email). Please reach out through the direct links below — we did not fake a success message.'
}
</script>

<template>
  <div class="cg-contact-view">
    <section class="cg-band cg-band--hero cg-band--dark">
      <div class="cg-container">
        <header class="cg-page-hero">
          <p class="cg-eyebrow">Contact</p>
          <h1 class="cg-page-hero__title">GOT A GOOD IDEA? DON'T GATEKEEP.</h1>
          <p class="cg-page-hero__lead">
            No awkward introductions. No complicated conversations. Just a good place to start.
            Punya ide yang ingin diwujudkan, pertanyaan, atau peluang kolaborasi? Ceritain ke kami.
          </p>
          <div class="cg-page-hero__meta" aria-label="Contact overview">
            <span>Ideas / Questions / Collaborations</span>
            <span v-if="contactMembers.length"
              >{{ contactMembers.length }} people · direct links</span
            >
          </div>
          <div class="cg-actions">
            <RouterLink
              class="cg-btn cg-btn--inverted"
              :to="{ name: 'contact', hash: '#drop-the-details' }"
              @click="focusForm"
            >
              START A CONVERSATION <span aria-hidden="true">↗</span>
            </RouterLink>
          </div>
        </header>
      </div>
    </section>

    <section class="cg-band cg-band--subtle">
      <div class="cg-container cg-contact-layout">
        <section
          id="drop-the-details"
          class="cg-section cg-contact-panel"
          aria-labelledby="contact-form-title"
        >
          <SectionHeading
            eyebrow="Drop the details"
            title="DROP THE DETAILS. WE'RE LISTENING."
            description="Isi sedikit informasi tentang apa yang ingin dibahas. Nggak perlu formal-formal banget, just tell us what's on your mind."
            title-id="contact-form-title"
          />

          <form class="cg-form" novalidate @submit.prevent="submitForm">
            <p v-if="demoContactEndpoint" class="cg-field__hint">
              Pesan demo dapat dibaca publik di MockAPI. Gunakan data contoh.
            </p>
            <div class="cg-form__grid cg-form__grid--2">
              <div class="cg-field" :class="{ 'cg-field--invalid': errors.name }">
                <label class="cg-field__label" for="contact-name">Your Name</label>
                <input
                  id="contact-name"
                  ref="nameInputRef"
                  v-model="form.name"
                  class="cg-field__control"
                  type="text"
                  placeholder="What should we call you?"
                  autocomplete="name"
                  :aria-invalid="Boolean(errors.name)"
                  :aria-describedby="errors.name ? 'error-name' : undefined"
                />
                <p v-if="errors.name" id="error-name" class="cg-field__error">{{ errors.name }}</p>
              </div>

              <div class="cg-field" :class="{ 'cg-field--invalid': errors.email }">
                <label class="cg-field__label" for="contact-email">Email Address</label>
                <input
                  id="contact-email"
                  v-model="form.email"
                  class="cg-field__control"
                  type="email"
                  placeholder="Where can we reach you?"
                  autocomplete="email"
                  :aria-invalid="Boolean(errors.email)"
                  :aria-describedby="errors.email ? 'error-email' : undefined"
                />
                <p v-if="errors.email" id="error-email" class="cg-field__error">
                  {{ errors.email }}
                </p>
              </div>

              <div class="cg-field" :class="{ 'cg-field--invalid': errors.subject }">
                <label class="cg-field__label" for="contact-subject">Subject</label>
                <input
                  id="contact-subject"
                  v-model="form.subject"
                  class="cg-field__control"
                  type="text"
                  placeholder="What's this about?"
                  :aria-invalid="Boolean(errors.subject)"
                  :aria-describedby="errors.subject ? 'error-subject' : undefined"
                />
                <p v-if="errors.subject" id="error-subject" class="cg-field__error">
                  {{ errors.subject }}
                </p>
              </div>

              <div class="cg-field" :class="{ 'cg-field--invalid': errors.inquiry }">
                <label class="cg-field__label" for="contact-inquiry">Inquiry Type</label>
                <select
                  id="contact-inquiry"
                  v-model="form.inquiry"
                  class="cg-select"
                  :aria-invalid="Boolean(errors.inquiry)"
                  :aria-describedby="errors.inquiry ? 'error-inquiry' : undefined"
                >
                  <option value="">Choose your reason</option>
                  <option v-for="option in inquiryOptions" :key="option" :value="option">
                    {{ option.toUpperCase() }}
                  </option>
                </select>
                <p v-if="errors.inquiry" id="error-inquiry" class="cg-field__error">
                  {{ errors.inquiry }}
                </p>
              </div>
            </div>

            <div class="cg-field" :class="{ 'cg-field--invalid': errors.message }">
              <label class="cg-field__label" for="contact-message">Your Message</label>
              <textarea
                id="contact-message"
                v-model="form.message"
                class="cg-field__control cg-textarea"
                placeholder="Spill the idea. We're listening..."
                :aria-invalid="Boolean(errors.message)"
                :aria-describedby="errors.message ? 'error-message' : undefined"
              ></textarea>
              <p v-if="errors.message" id="error-message" class="cg-field__error">
                {{ errors.message }}
              </p>
            </div>

            <div class="cg-actions">
              <button
                type="submit"
                class="cg-btn cg-btn--primary"
                :disabled="submitStatus === 'loading'"
              >
                SEND IT, LET'S GO ↗
              </button>
            </div>

            <p v-if="!demoContactEndpoint" class="cg-field__hint">
              Informasi yang kamu kirim hanya digunakan untuk menanggapi pesan atau pertanyaan yang
              disampaikan.
            </p>

            <div
              v-if="submitStatus !== 'idle'"
              class="cg-form-status"
              :class="{
                'cg-form-status--loading': submitStatus === 'loading',
                'cg-form-status--success': submitStatus === 'success',
                'cg-form-status--error':
                  submitStatus === 'error' ||
                  submitStatus === 'unconfigured' ||
                  submitStatus === 'mailto',
              }"
              :role="submitStatus === 'error' ? 'alert' : 'status'"
              aria-live="polite"
            >
              <p>{{ submitMessage }}</p>
              <div v-if="canRetrySubmission" class="cg-actions">
                <button type="button" class="cg-btn cg-btn--secondary" @click="submitForm">
                  GIVE IT ANOTHER SHOT ↗
                </button>
              </div>
            </div>
          </form>
        </section>

        <aside class="cg-contact-aside" aria-labelledby="direct-contact-title">
          <SectionHeading
            eyebrow="Direct contact"
            title="NOT INTO FORMS? THAT'S COOL TOO."
            description="Kalau form terasa terlalu panjang, langsung sapa kami lewat kanal di bawah ini."
            title-id="direct-contact-title"
          />

          <LoadingState
            v-if="loadingMembers"
            title="LOADING THE GOOD STUFF..."
            message="Fetching contact links from the data source."
          />

          <ErrorState
            v-else-if="status === 'error'"
            :message="membersErrorMessage"
            @retry="retry"
          />

          <template v-else>
            <div v-if="contactEmail" class="cg-contact-card">
              <p class="cg-contact-card__label">Email</p>
              <a
                class="cg-contact-card__value cg-contact-card__link"
                :href="`mailto:${contactEmail}`"
              >
                {{ contactEmail }}
              </a>
            </div>

            <div v-if="contactMembers.length" class="cg-contact-directory">
              <article
                v-for="member in contactMembers"
                :key="member.slug"
                class="cg-contact-member"
              >
                <div class="cg-contact-member__media" aria-hidden="true">
                  <img
                    v-if="member.photo_url"
                    :src="member.photo_url"
                    :alt="`Portrait of ${member.name}`"
                    loading="lazy"
                  />
                  <span v-else class="cg-contact-member__initials">{{ member.initials }}</span>
                </div>
                <div class="cg-contact-member__body">
                  <h3 class="cg-contact-member__name">
                    <RouterLink :to="`/team/${member.slug}`">{{ member.displayName }}</RouterLink>
                  </h3>
                  <p v-if="member.role" class="cg-contact-member__role">{{ member.role }}</p>
                  <div v-if="member.public_links?.length" class="cg-contact-member__links">
                    <a
                      v-for="link in member.public_links"
                      :key="link.url"
                      class="cg-contact-card__link"
                      :href="link.url"
                      :target="link.url.startsWith('mailto:') ? undefined : '_blank'"
                      :rel="link.url.startsWith('mailto:') ? undefined : 'noopener noreferrer'"
                      :aria-label="`${link.label} ${member.displayName}`"
                    >
                      {{ link.label }}
                      <span v-if="!link.url.startsWith('mailto:')" aria-hidden="true">↗</span>
                    </a>
                  </div>
                </div>
              </article>
            </div>

            <p v-if="!contactEmail && !contactMembers.length" class="cg-muted">
              No public contact links are published yet.
            </p>
          </template>
        </aside>
      </div>
    </section>
  </div>
</template>
