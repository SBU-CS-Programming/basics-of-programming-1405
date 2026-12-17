<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, useId, watch } from 'vue'
import { useData } from 'vitepress'
import { courseLanguage, courseLocales } from '../course'
import { renderMermaidDiagram } from './mermaid'
import './mermaid.css'

const props = defineProps<{ source: string }>()
const { isDark, lang } = useData()
const language = computed(() => courseLanguage(lang.value))
const labels = computed(() => courseLocales[language.value].diagram)
const sourceCode = computed(() => {
  try { return decodeURIComponent(props.source) } catch { return props.source }
})
const target = ref<HTMLElement>()
const loading = ref(true)
const failed = ref(false)
const id = useId().replace(/[^a-zA-Z0-9_-]/g, '') || 'diagram'
let version = 0
let active = true

async function renderDiagram() {
  if (!active) return
  const current = ++version
  loading.value = true
  failed.value = false
  try {
    const svg = await renderMermaidDiagram(`course-mermaid-${id}-${current}`, sourceCode.value, isDark.value)
    if (!active || current !== version || !target.value) return
    const template = document.createElement('template')
    template.innerHTML = svg.trim()
    const diagram = template.content.firstElementChild
    if (!diagram || diagram.namespaceURI !== 'http://www.w3.org/2000/svg' || diagram.tagName.toLowerCase() !== 'svg') {
      throw new Error('Mermaid returned invalid SVG')
    }
    diagram.setAttribute('focusable', 'false')
    diagram.setAttribute('aria-label', labels.value.label)
    target.value.replaceChildren(diagram)
    loading.value = false
  } catch {
    if (!active || current !== version) return
    target.value?.replaceChildren()
    loading.value = false
    failed.value = true
  }
}

onMounted(() => { void renderDiagram() })
watch([isDark, language], () => { void renderDiagram() })
onBeforeUnmount(() => {
  active = false
  version++
  target.value?.replaceChildren()
})
</script>

<template>
  <figure class="course-mermaid" :aria-label="labels.label" :aria-busy="loading">
    <div ref="target" class="course-mermaid-diagram" />
    <p v-if="loading" class="course-mermaid-status" role="status">{{ labels.loading }}</p>
    <p v-else-if="failed" class="course-mermaid-error" role="alert">{{ labels.error }}</p>
    <pre v-if="loading || failed" class="course-mermaid-source" dir="ltr"><code>{{ sourceCode }}</code></pre>
  </figure>
</template>
