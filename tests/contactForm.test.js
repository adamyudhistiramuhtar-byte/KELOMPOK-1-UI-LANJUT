import { afterEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { createMemoryHistory } from 'vue-router'
import ContactView from '../src/views/ContactView.vue'
import { createAppRouter } from '../src/router'

async function mountContact() {
  const router = createAppRouter(createMemoryHistory())
  await router.push('/contact')
  await router.isReady()
  return mount(ContactView, { global: { plugins: [router] } })
}

async function fillValidForm(wrapper) {
  await wrapper.find('#contact-name').setValue('Raka')
  await wrapper.find('#contact-email').setValue('raka@example.com')
  await wrapper.find('#contact-subject').setValue('Kolaborasi')
  await wrapper.find('#contact-inquiry').setValue('Project Collaboration')
  await wrapper.find('#contact-message').setValue('Kami punya ide seru untuk dikerjakan.')
}

describe('Contact form — validation & no fake success', () => {
  afterEach(() => {
    vi.unstubAllEnvs()
    vi.unstubAllGlobals()
  })

  it('menolak submit kosong dengan pesan required', async () => {
    const wrapper = await mountContact()

    await wrapper.find('form').trigger('submit')

    expect(wrapper.text()).toContain('Hold up! Bagian ini masih perlu diisi.')
    expect(wrapper.find('#error-name').exists()).toBe(true)
    expect(wrapper.find('#error-message').exists()).toBe(true)
  })

  it('memvalidasi format email', async () => {
    const wrapper = await mountContact()

    await fillValidForm(wrapper)
    await wrapper.find('#contact-email').setValue('bukan-email')
    await wrapper.find('form').trigger('submit')

    expect(wrapper.text()).toContain('Hmm, format email-nya kayaknya belum benar.')
  })

  it('tidak menampilkan success palsu saat endpoint/email belum dikonfigurasi', async () => {
    vi.stubEnv('VITE_CONTACT_ENDPOINT', '')
    vi.stubEnv('VITE_CONTACT_RESOURCE', '')
    vi.stubEnv('VITE_CONTACT_EMAIL', '')
    const wrapper = await mountContact()

    await fillValidForm(wrapper)
    await wrapper.find('form').trigger('submit')

    expect(wrapper.text()).toContain('Online sending is not configured')
    expect(wrapper.text()).not.toContain("IT'S SENT!")
  })

  it('menautkan CTA ke formulir yang dapat dibuka langsung', async () => {
    const wrapper = await mountContact()
    expect(wrapper.get('a[href="/contact#drop-the-details"]').text()).toContain(
      'START A CONVERSATION'
    )
    expect(wrapper.get('#drop-the-details form').exists()).toBe(true)
  })

  it('menampilkan GitHub, LinkedIn, dan email di direktori keenam anggota', async () => {
    const wrapper = await mountContact()

    expect(wrapper.text()).toContain("NOT INTO FORMS? THAT'S COOL TOO.")
    const entries = wrapper.findAll('.cg-contact-member')
    expect(entries).toHaveLength(6)
    for (const entry of entries) {
      expect(entry.find('.cg-contact-member__media img').exists()).toBe(true)
      expect(entry.find('.cg-contact-member__name').text()).toBeTruthy()
      expect(entry.find('.cg-contact-member__role').text()).toBeTruthy()
      expect(entry.find('a[href^="https://github.com/"]').exists()).toBe(true)
      expect(entry.get('a[href^="https://www.linkedin.com/in/"]').attributes('target')).toBe(
        '_blank'
      )
      expect(entry.get('a[href^="mailto:"]').attributes('target')).toBeUndefined()
    }
  })

  it('mengirim payload ke endpoint pesan dan mempertahankan draf sampai API berhasil', async () => {
    const baseUrl = 'https://6b34fae349844334f9c2ed85.mockapi.io/'
    const endpoint = `${baseUrl}message`
    vi.stubEnv('VITE_CONTACT_ENDPOINT', baseUrl)
    vi.stubEnv('VITE_CONTACT_RESOURCE', '')
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(
        new Response('<html>MockAPI</html>', { headers: { 'Content-Type': 'text/html' } })
      )
      .mockResolvedValueOnce(
        new Response('{}', { status: 201, headers: { 'Content-Type': 'application/json' } })
      )
    vi.stubGlobal('fetch', fetchMock)
    const wrapper = await mountContact()
    await fillValidForm(wrapper)

    await wrapper.find('form').trigger('submit')
    await flushPromises()
    expect(wrapper.text()).toContain('OOPS.')
    expect(wrapper.text()).toContain('Gunakan data contoh.')
    expect(wrapper.get('#contact-message').element.value).toContain('Kami punya')
    expect(fetchMock).toHaveBeenCalledWith(endpoint, expect.objectContaining({ method: 'POST' }))
    expect(JSON.parse(fetchMock.mock.calls[0][1].body)).toEqual({
      name: 'Raka',
      email: 'raka@example.com',
      subject: 'Kolaborasi',
      inquiry: 'Project Collaboration',
      message: 'Kami punya ide seru untuk dikerjakan.',
      your_message: 'Kami punya ide seru untuk dikerjakan.',
    })

    await wrapper.find('form').trigger('submit')
    await flushPromises()
    expect(wrapper.text()).toContain("IT'S SENT!")
    expect(wrapper.get('#contact-message').element.value).toBe('')
  })
})
