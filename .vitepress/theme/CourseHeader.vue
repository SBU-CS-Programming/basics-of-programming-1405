<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, provide, ref, watch } from 'vue'
import { useData, useRoute, withBase } from 'vitepress'
import { createFocusTrap, type FocusTrap } from 'focus-trap'
// Reuse the installed VitePress 1.6 controls, including its local-search modal.
import VPNavBarMenu from 'vitepress/dist/client/theme-default/components/VPNavBarMenu.vue'
import VPNavBarSearch from 'vitepress/dist/client/theme-default/components/VPNavBarSearch.vue'
import VPNavBarTranslations from 'vitepress/dist/client/theme-default/components/VPNavBarTranslations.vue'
import VPNavBarAppearance from 'vitepress/dist/client/theme-default/components/VPNavBarAppearance.vue'
import VPNavBarSocialLinks from 'vitepress/dist/client/theme-default/components/VPNavBarSocialLinks.vue'
import VPNavBarHamburger from 'vitepress/dist/client/theme-default/components/VPNavBarHamburger.vue'
import VPNavScreen from 'vitepress/dist/client/theme-default/components/VPNavScreen.vue'
import CourseIdentity from './CourseIdentity.vue'
import { courseLanguage, courseLocales, coursePath } from '../course'
import VPImage from 'vitepress/dist/client/theme-default/components/VPImage.vue'

const { lang, theme } = useData()
const route = useRoute()
const persian = computed(() => lang.value === 'fa')
const course = computed(() => courseLocales[courseLanguage(lang.value)])
const header = ref<HTMLElement>()
const open = ref(false)
let focusTrap: FocusTrap | undefined
const menuLabel = computed(() => persian.value
  ? (open.value ? 'بستن فهرست' : 'باز کردن فهرست')
  : (open.value ? 'Close navigation' : 'Open navigation'))

function closeScreen(restoreFocus = false) {
  focusTrap?.deactivate()
  open.value = false
  if (restoreFocus) header.value?.querySelector<HTMLButtonElement>('.VPNavBarHamburger')?.focus()
}
provide('close-screen', () => closeScreen())
watch(() => route.path, () => closeScreen())

async function toggleScreen() {
  if (open.value) return closeScreen(true)
  open.value = true
  await nextTick()
  if (open.value) focusTrap?.activate()
}
function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && open.value) {
    event.preventDefault()
    closeScreen(true)
  } else if (((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') || event.key === '/') {
    closeScreen()
  }
}
let observer: ResizeObserver | undefined
let desktop: MediaQueryList | undefined
const closeOnDesktop = () => {
  if (desktop?.matches && open.value) {
    closeScreen()
    header.value?.querySelector<HTMLAnchorElement>('.course-brand')?.focus()
  }
}
onMounted(() => {
  if (header.value) {
    // The search modal already uses this installed focus-trap dependency.
    focusTrap = createFocusTrap(header.value, {
      escapeDeactivates: false,
      returnFocusOnDeactivate: false,
      initialFocus: () => header.value!.querySelector<HTMLAnchorElement>('.VPNavScreen a')!
    })
  }
  const row = header.value?.querySelector('.course-header-inner')
  if (row) {
    observer = new ResizeObserver(() => {
      document.documentElement.style.setProperty('--vp-nav-height', `${Math.ceil(row.getBoundingClientRect().height)}px`)
    })
    observer.observe(row)
  }
  desktop = window.matchMedia('(min-width: 1280px)')
  desktop.addEventListener('change', closeOnDesktop)
  window.addEventListener('keydown', onKeydown)
})
onUnmounted(() => {
  focusTrap?.deactivate()
  observer?.disconnect()
  desktop?.removeEventListener('change', closeOnDesktop)
  window.removeEventListener('keydown', onKeydown)
  document.documentElement.style.removeProperty('--vp-nav-height')
})
</script>

<template>
  <header ref="header" class="course-header">
    <div class="course-header-inner course-container">
      <a class="course-brand" :href="withBase(coursePath('/', courseLanguage(lang)))"
        :aria-label="`${course.heading} ${course.code} — ${course.pages.course}`">
        <VPImage v-if="theme.logo" :image="theme.logo" />
        <CourseIdentity />
      </a>
      <div class="course-header-controls">
        <VPNavBarMenu />
        <VPNavBarSearch @click.capture="closeScreen()" />
        <VPNavBarTranslations />
        <VPNavBarAppearance />
        <VPNavBarSocialLinks />
        <VPNavBarHamburger :active="open" :aria-label="menuLabel" @click="toggleScreen" />
      </div>
    </div>
    <VPNavScreen :open="open" />
  </header>
</template>
