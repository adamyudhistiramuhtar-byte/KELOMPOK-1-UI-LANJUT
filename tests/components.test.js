import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { createMemoryHistory } from 'vue-router'
import SummaryCard from '../src/components/SummaryCard.vue'
import StatePanel from '../src/components/StatePanel.vue'
import { createAppRouter } from '../src/router'

describe('Komponen Reusable (#6)', () => {
  it('SummaryCard merender props judul, metadata, ringkasan, tag, dan tautan', async () => {
    const router = createAppRouter(createMemoryHistory())
    await router.push('/')
    await router.isReady()

    const wrapper = mount(SummaryCard, {
      props: {
        title: 'CommonGround Team Portfolio',
        meta: 'Web Application · in_progress',
        summary: 'Website portofolio kolaboratif.',
        tags: ['Vue 3', 'CSS'],
        tagsLabel: 'Technologies',
        to: '/projects/commonground-portal',
        linkLabel: 'View project',
        headingTag: 'h3',
      },
      global: {
        plugins: [router],
      },
    })

    expect(wrapper.find('h3').text()).toBe('CommonGround Team Portfolio')
    expect(wrapper.text()).toContain('Web Application · in_progress')
    expect(wrapper.text()).toContain('Website portofolio kolaboratif.')
    expect(wrapper.findAll('.cg-tag').map((el) => el.text())).toEqual(['Vue 3', 'CSS'])
    expect(wrapper.find('a[href="/projects/commonground-portal"]').text()).toBe('View project')
  })

  it('SummaryCard menampilkan inisial sebagai placeholder saat foto belum tersedia (#9/#10)', () => {
    const wrapper = mount(SummaryCard, {
      props: { title: 'Sindi Rahmawati', placeholder: true },
    })

    const media = wrapper.find('.cg-card__media--placeholder')
    expect(media.exists()).toBe(true)
    expect(media.attributes('role')).toBe('img')
    expect(wrapper.find('.cg-card__initials').text()).toBe('SR')
  })

  it('SummaryCard tidak menampilkan placeholder saat imageUrl tersedia', () => {
    const wrapper = mount(SummaryCard, {
      props: { title: 'Sindi Rahmawati', imageUrl: '/photo.jpg', placeholder: true },
    })

    expect(wrapper.find('.cg-card__media--placeholder').exists()).toBe(false)
    expect(wrapper.find('img').attributes('src')).toBe('/photo.jpg')
  })

  it('SummaryCard mendukung slot #media, #default, dan #actions', () => {
    const wrapper = mount(SummaryCard, {
      props: { title: 'Custom Card' },
      slots: {
        media: '<div class="custom-media">Preview</div>',
        default: '<p class="custom-body">Konten slot tambahan</p>',
        actions: '<button type="button" class="custom-action">Aksi</button>',
      },
    })

    expect(wrapper.find('.custom-media').text()).toBe('Preview')
    expect(wrapper.find('.custom-body').text()).toBe('Konten slot tambahan')
    expect(wrapper.find('.custom-action').text()).toBe('Aksi')
  })

  it('StatePanel menerapkan role status untuk neutral dan alert untuk error serta slot aksi', () => {
    const neutral = mount(StatePanel, {
      props: {
        title: 'Belum ada data',
        message: 'Data kosong.',
      },
      slots: {
        actions: '<button type="button">Muat Ulang</button>',
      },
    })
    expect(neutral.attributes('role')).toBe('status')
    expect(neutral.classes()).not.toContain('cg-state-box--error')
    expect(neutral.find('button').text()).toBe('Muat Ulang')

    const errorPanel = mount(StatePanel, {
      props: {
        title: 'Gagal memuat',
        message: 'Terjadi gangguan jaringan.',
        variant: 'error',
        headingTag: 'h1',
      },
    })
    expect(errorPanel.attributes('role')).toBe('alert')
    expect(errorPanel.classes()).toContain('cg-state-box--error')
    expect(errorPanel.find('h1').text()).toBe('Gagal memuat')
  })
})
