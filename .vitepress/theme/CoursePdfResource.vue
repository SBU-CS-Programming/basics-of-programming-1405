<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useData, withBase } from 'vitepress'
import { courseLocales, releasePdfPreviewDir, sessionPage, sessionResources, type CourseLanguage } from '../course'
import CoursePdfViewer from './CoursePdfViewer.vue'
import CoursePdfLanguageSelect from './CoursePdfLanguageSelect.vue'
import './pdf-viewer.css'

const { page, theme } = useData()
const context = computed(() => sessionPage(page.value.relativePath))
const course = computed(() => context.value && courseLocales[context.value.language])
const resources = computed(() => context.value ? sessionResources(context.value.session, context.value.language,
  theme.value.localPdfPreview ? 'local' : 'release', theme.value.localPdfFiles || []) : [])
const resource = computed(() => resources.value.find(item => item.key === context.value?.resource?.key))
const downloads = computed(() => resource.value?.downloads || [])
const choice = ref<CourseLanguage>()
watch(() => page.value.relativePath, () => { choice.value = undefined })
const selected = computed(() => downloads.value.find(item => item.language === choice.value) || downloads.value[0])
const viewerSrc = computed(() => {
  const download = selected.value
  if (!download) return
  if (theme.value.localPdfPreview) return withBase(download.link)
  if (theme.value.releasePdfPreview && context.value?.session.status === 'approved') {
    return withBase(`/${releasePdfPreviewDir}/${download.link.split('/').at(-1)}`)
  }
})
const selectedLanguage = computed({
  get: () => selected.value?.language,
  set: (language: CourseLanguage | undefined) => { choice.value = language }
})
</script>

<template>
  <section v-if="context && course && resource?.format === 'pdf'" class="course-pdf-resource">
    <template v-if="selected">
      <template v-if="viewerSrc">
        <h2 id="pdf-reader">{{ course.pdf.reader }}</h2>
        <div class="course-pdf-toolbar">
          <template v-if="downloads.length > 1">
            <label id="course-pdf-language-label" for="course-pdf-language">{{ course.pdf.language }}</label>
            <CoursePdfLanguageSelect v-model="selectedLanguage" :options="downloads" />
          </template>
          <p v-else>{{ course.pdf.language }}: <bdi :dir="selected.language === 'fa' ? 'rtl' : 'ltr'">{{ selected.label }}</bdi></p>
        </div>
        <CoursePdfViewer :src="viewerSrc" :label="`${resource.label} — ${selected.label} PDF`"
          :locale="context.language" :language="selected.language" />
        <p class="course-pdf-help">{{ course.pdf.fallback }} <a class="no-icon" :href="withBase(selected.link)" target="_blank" rel="noopener">{{ course.pdf.open }} <span aria-hidden="true">↗</span></a></p>
      </template>
      <h2 id="pdf-downloads">{{ course.pdf.downloads }}</h2>
      <ul class="course-pdf-downloads">
        <li v-for="download in downloads" :key="download.language">
          <a class="no-icon" :href="withBase(download.link)" :download="download.link.split('/').at(-1)">
            <span><bdi :dir="download.language === 'fa' ? 'rtl' : 'ltr'">{{ download.label }} PDF</bdi> — {{ course.pdf.download }} <span aria-hidden="true">↗</span></span>
          </a>
        </li>
      </ul>
    </template>
    <p v-else class="course-unavailable">{{ course.pdf.unavailable }}</p>
  </section>
</template>
