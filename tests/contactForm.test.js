import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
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
    const wrapper = await mountContact()

    await fillValidForm(wrapper)
    await wrapper.find('form').trigger('submit')

    expect(wrapper.text()).toContain('Online sending is not configured')
    expect(wrapper.text()).not.toContain("IT'S SENT!")
  })

  it('menampilkan direct contact links aktual (GitHub) dari data members', async () => {
    const wrapper = await mountContact()

    expect(wrapper.text()).toContain("NOT INTO FORMS? THAT'S COOL TOO.")
    const githubLinks = wrapper.findAll('a[href^="https://github.com/"]')
    expect(githubLinks.length).toBeGreaterThan(0)
  })
})
