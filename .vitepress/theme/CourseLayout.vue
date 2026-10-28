<script setup lang="ts">
import { useData, useRoute } from 'vitepress'
import { computed, nextTick, onMounted, watch } from 'vue'
import VPBackdrop from 'vitepress/dist/client/theme-default/components/VPBackdrop.vue'
import VPContent from 'vitepress/dist/client/theme-default/components/VPContent.vue'
import VPLocalNav from 'vitepress/dist/client/theme-default/components/VPLocalNav.vue'
import VPSidebar from 'vitepress/dist/client/theme-default/components/VPSidebar.vue'
import VPSkipLink from 'vitepress/dist/client/theme-default/components/VPSkipLink.vue'
import { useCloseSidebarOnEscape, useSidebar } from 'vitepress/dist/client/theme-default/composables/sidebar'
import CourseHeader from './CourseHeader.vue'
import CourseIdentity from './CourseIdentity.vue'
import CourseFooter from './CourseFooter.vue'
import { courseLanguage, courseLocales } from '../course'

const { lang, page, frontmatter, theme } = useData()
const route = useRoute()
const { isOpen, open, close, hasSidebar } = useSidebar()
watch(() => route.path, close)
useCloseSidebarOnEscape(isOpen, close)
const persian = computed(() => lang.value === 'fa')
const course = computed(() => courseLocales[courseLanguage(lang.value)])

// VitePress 1.x has a few fixed accessibility/copy labels without locale options.
async function localizeInheritedLabels() {
  await nextTick()
  const fa = persian.value
  const sidebar = document.getElementById('sidebar-aria-label')
  if (sidebar) sidebar.textContent = theme.value.sidebarMenuLabel || (fa ? 'فهرست درس' : 'Course navigation')
  document.querySelectorAll('button.copy').forEach(button => {
    button.setAttribute('title', fa ? 'کپی کد' : 'Copy code')
    button.setAttribute('aria-label', fa ? 'کپی کد' : 'Copy code')
  })
  const mainNav = document.getElementById('main-nav-aria-label')
  if (mainNav) mainNav.textContent = fa ? 'ناوبری اصلی' : 'Main navigation'
}
onMounted(localizeInheritedLabels)
watch([lang, () => page.value.relativePath], localizeInheritedLabels)
</script>

<template>
  <!-- Retain VitePress's content/sidebar scaffold, replacing only its VPNav. -->
  <div v-if="frontmatter.layout !== false" class="Layout course-layout" :class="frontmatter.pageClass">
    <slot name="layout-top" />
    <VPSkipLink />
    <CourseHeader v-if="frontmatter.navbar !== false" />
    <VPBackdrop class="backdrop" :show="isOpen" @click="close" />
    <VPLocalNav :open="isOpen" @open-menu="open" />
    <VPSidebar :open="isOpen">
      <template #sidebar-nav-before>
        <div class="course-sidebar-heading">
          <CourseIdentity />
          <span>{{ course.year }}</span>
        </div>
        <slot name="sidebar-nav-before" />
      </template>
      <template #sidebar-nav-after><slot name="sidebar-nav-after" /></template>
    </VPSidebar>
    <VPContent>
      <template v-for="name in Object.keys($slots).filter(name => !['doc-before', 'layout-top', 'layout-bottom', 'sidebar-nav-before', 'sidebar-nav-after'].includes(name))" :key="name" #[name]="slotProps">
        <slot :name="name" v-bind="slotProps || {}" />
      </template>
      <template #doc-before>
        <div class="course-document-label">
          <span dir="ltr">{{ course.code }}</span><span>{{ course.heading }}</span>
          <span class="course-document-year"><bdi dir="ltr">{{ course.yearNumber }}</bdi></span>
        </div>
        <slot name="doc-before" />
      </template>
    </VPContent>
    <CourseFooter :has-sidebar="hasSidebar" />
    <slot name="layout-bottom" />
  </div>
  <Content v-else />
</template>
