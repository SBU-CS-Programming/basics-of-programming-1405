<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import type { PDFDocumentLoadingTask, PDFDocumentProxy, RenderTask, TextLayer } from 'pdfjs-dist'
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url'
import { courseLocales, type CourseLanguage } from '../course'

const props = defineProps<{ src: string; label: string; locale: CourseLanguage; language: CourseLanguage }>()
const words = computed(() => props.locale === 'fa' ? {
  controls: 'ابزارهای مطالعهٔ پی‌دی‌اف', previous: 'صفحهٔ قبلی', next: 'صفحهٔ بعدی', page: 'صفحه', of: 'از',
  zoomOut: 'کوچک‌نمایی', zoomIn: 'بزرگ‌نمایی', fit: 'اندازهٔ عرض', fullscreen: 'تمام‌صفحه', exit: 'خروج از تمام‌صفحه',
  loading: 'در حال بارگذاری پی‌دی‌اف…', rendering: 'در حال نمایش صفحه…', error: 'نمایش پی‌دی‌اف ممکن نشد. فایل اصلی را باز یا دریافت کنید.',
  empty: 'این پی‌دی‌اف صفحه‌ای برای نمایش ندارد.', retry: 'تلاش دوباره', screenError: 'نمایش تمام‌صفحه در دسترس نیست.'
} : {
  controls: 'PDF reading controls', previous: 'Previous page', next: 'Next page', page: 'Page', of: 'of',
  zoomOut: 'Zoom out', zoomIn: 'Zoom in', fit: 'Fit to width', fullscreen: 'Full screen', exit: 'Exit full screen',
  loading: 'Loading PDF…', rendering: 'Rendering page…', error: 'The PDF could not be displayed. Open or download the original file.',
  empty: 'This PDF has no pages to display.', retry: 'Try again', screenError: 'Full screen is unavailable.'
})
const pdfWords = computed(() => courseLocales[props.locale].pdf)
const root = ref<HTMLElement>()
const scrollport = ref<HTMLElement>()
const stage = ref<HTMLElement>()
const screenButton = ref<HTMLButtonElement>()
const pageNumber = ref(1)
const pageCount = ref(0)
const zoom = ref(1)
const scale = ref(1)
const fit = ref(true)
const width = ref(0)
const loading = ref(true)
const rendering = ref(false)
const failed = ref(false)
const fullscreen = ref(false)
const canFullscreen = ref(false)
const screenError = ref(false)
const progress = ref(0)
const ready = computed(() => !loading.value && !failed.value && pageCount.value > 0)
const statusText = computed(() => {
  if (screenError.value) return words.value.screenError
  if (loading.value) return progress.value ? `${words.value.loading} ${progress.value}%` : words.value.loading
  if (rendering.value) return words.value.rendering
  return ready.value ? `${words.value.page} ${pageNumber.value} ${words.value.of} ${pageCount.value}` : ''
})
const filename = computed(() => props.src.split('/').at(-1)?.split('?')[0])
let api: typeof import('pdfjs-dist') | undefined
let loadingTask: PDFDocumentLoadingTask | undefined
let pdf: PDFDocumentProxy | undefined
let renderTask: RenderTask | undefined
let textLayer: TextLayer | undefined
let documentVersion = 0
let renderVersion = 0
let frame = 0
let observer: ResizeObserver | undefined

function cancelRender() {
  renderVersion++
  renderTask?.cancel()
  textLayer?.cancel()
  renderTask = undefined
  textLayer = undefined
}
function queueRender() {
  cancelAnimationFrame(frame)
  frame = requestAnimationFrame(() => { void renderPage() })
}
async function renderPage() {
  if (!pdf || !api || !stage.value || !scrollport.value || failed.value) return
  cancelRender()
  const version = renderVersion
  const currentPdf = pdf
  rendering.value = true
  try {
    const page = await currentPdf.getPage(pageNumber.value)
    if (version !== renderVersion) return
    const base = page.getViewport({ scale: 1 })
    const padding = getComputedStyle(scrollport.value)
    const available = Math.max(1, scrollport.value.clientWidth - parseFloat(padding.paddingLeft) - parseFloat(padding.paddingRight))
    scale.value = fit.value ? available / base.width : zoom.value
    const viewport = page.getViewport({ scale: scale.value })
    // Bound the backing canvas on high-DPI/mobile displays; the text layer stays vector text.
    const ratio = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(8_000_000 / (viewport.width * viewport.height)))
    const shell = document.createElement('div')
    shell.className = 'course-pdf-page'
    shell.style.width = `${viewport.width}px`
    shell.style.height = `${viewport.height}px`
    shell.style.setProperty('--total-scale-factor', String(viewport.scale))
    const canvas = document.createElement('canvas')
    canvas.width = Math.ceil(viewport.width * ratio)
    canvas.height = Math.ceil(viewport.height * ratio)
    canvas.setAttribute('aria-hidden', 'true')
    const text = document.createElement('div')
    text.className = 'course-pdf-text-layer'
    text.lang = props.language
    shell.append(canvas, text)
    stage.value.replaceChildren(shell)
    renderTask = page.render({ canvas, viewport, transform: ratio === 1 ? undefined : [ratio, 0, 0, ratio, 0, 0] })
    textLayer = new api.TextLayer({ container: text, viewport, textContentSource: page.streamTextContent() })
    await Promise.all([renderTask.promise, textLayer.render()])
  } catch (error) {
    if (version === renderVersion && (error as Error).name !== 'RenderingCancelledException') {
      failed.value = true
      cancelRender()
      stage.value?.replaceChildren()
    }
  } finally {
    if (version === renderVersion || failed.value) rendering.value = false
  }
}
async function load() {
  const version = ++documentVersion
  cancelAnimationFrame(frame)
  cancelRender()
  const previous = loadingTask
  loadingTask = undefined
  pdf = undefined
  stage.value?.replaceChildren()
  pageCount.value = 0
  pageNumber.value = 1
  fit.value = true
  failed.value = false
  loading.value = true
  rendering.value = false
  progress.value = 0
  try {
    await previous?.destroy()
    api ??= await import('pdfjs-dist')
    if (version !== documentVersion) return
    api.GlobalWorkerOptions.workerSrc = workerUrl
    const assets = `${import.meta.env.BASE_URL}assets/pdfjs/`
    // Range requests fetch only what pages need on GitHub Pages; servers without
    // byte ranges still fall back to a regular streaming download.
    loadingTask = api.getDocument({ url: props.src, cMapUrl: `${assets}cmaps/`, cMapPacked: true,
      standardFontDataUrl: `${assets}standard_fonts/`, wasmUrl: `${assets}wasm/`, isEvalSupported: false,
      disableStream: true, disableAutoFetch: true, rangeChunkSize: 32_768 })
    loadingTask.onProgress = ({ loaded, total }) => {
      if (version !== documentVersion || !total) return
      progress.value = Math.min(100, Math.round((loaded / total) * 100))
    }
    const document = await loadingTask.promise
    if (version !== documentVersion) return
    pdf = document
    pageCount.value = document.numPages
    loading.value = false
    if (pageCount.value) queueRender()
  } catch {
    if (version === documentVersion) { loading.value = false; failed.value = true }
  }
}
function movePage(value: number) {
  pageNumber.value = Math.min(pageCount.value, Math.max(1, value))
  scrollport.value?.scrollTo({ top: 0, left: 0, behavior: 'instant' })
}
function pageInput(event: Event) {
  const input = event.target as HTMLInputElement
  const value = Number(input.value)
  if (Number.isInteger(value)) movePage(value)
  input.value = String(pageNumber.value)
}
function changeZoom(delta: number) {
  zoom.value = Math.min(3, Math.max(.25, Math.round((scale.value + delta) * 100) / 100))
  fit.value = false
}
async function toggleFullscreen() {
  screenError.value = false
  try {
    if (document.fullscreenElement === root.value) await document.exitFullscreen()
    else await root.value?.requestFullscreen()
  } catch { screenError.value = true }
}
function fullscreenChanged() {
  const wasFullscreen = fullscreen.value
  fullscreen.value = document.fullscreenElement === root.value
  if (wasFullscreen && !fullscreen.value) screenButton.value?.focus()
}
onMounted(() => {
  canFullscreen.value = !!document.fullscreenEnabled && typeof root.value?.requestFullscreen === 'function'
  document.addEventListener('fullscreenchange', fullscreenChanged)
  observer = new ResizeObserver(() => { width.value = scrollport.value?.clientWidth || 0 })
  if (scrollport.value) observer.observe(scrollport.value)
  watch(() => props.src, load, { immediate: true })
  watch([pageNumber, zoom, fit, width], queueRender)
})
onBeforeUnmount(() => {
  documentVersion++
  cancelAnimationFrame(frame)
  cancelRender()
  observer?.disconnect()
  document.removeEventListener('fullscreenchange', fullscreenChanged)
  if (document.fullscreenElement === root.value) void document.exitFullscreen().catch(() => {})
  void loadingTask?.destroy().catch(() => {})
})
</script>

<template>
  <section id="course-pdf-viewer" ref="root" class="course-pdf-viewer" :aria-label="label" :dir="locale === 'fa' ? 'rtl' : 'ltr'">
    <div class="course-pdf-controls" role="group" :aria-label="words.controls">
      <div class="course-pdf-control-group">
        <button type="button" :disabled="!ready || pageNumber <= 1" :title="words.previous" :aria-label="words.previous" @click="movePage(pageNumber - 1)"><span aria-hidden="true">{{ locale === 'fa' ? '→' : '←' }}</span></button>
        <label class="course-pdf-page-number">{{ words.page }} <input type="number" min="1" :max="pageCount || 1" step="1" :value="pageNumber" :disabled="!ready" :aria-label="words.page" @change="pageInput" /> {{ words.of }} <bdi>{{ pageCount || '—' }}</bdi></label>
        <button type="button" :disabled="!ready || pageNumber >= pageCount" :title="words.next" :aria-label="words.next" @click="movePage(pageNumber + 1)"><span aria-hidden="true">{{ locale === 'fa' ? '←' : '→' }}</span></button>
      </div>
      <div class="course-pdf-control-group">
        <button type="button" :disabled="!ready || scale <= .25" :title="words.zoomOut" :aria-label="words.zoomOut" @click="changeZoom(-.25)"><span aria-hidden="true">−</span></button>
        <output class="course-pdf-zoom" dir="ltr">{{ Math.round(scale * 100) }}%</output>
        <button type="button" :disabled="!ready || scale >= 3" :title="words.zoomIn" :aria-label="words.zoomIn" @click="changeZoom(.25)"><span aria-hidden="true">+</span></button>
        <button type="button" :disabled="!ready" :aria-pressed="fit" @click="fit = true">{{ words.fit }}</button>
      </div>
      <div class="course-pdf-control-group">
        <a class="no-icon" :href="src" :download="filename"><span aria-hidden="true">↓</span> {{ pdfWords.download }}</a>
        <button v-if="canFullscreen" ref="screenButton" type="button" :title="fullscreen ? words.exit : words.fullscreen" :aria-label="fullscreen ? words.exit : words.fullscreen" :aria-pressed="fullscreen" @click="toggleFullscreen"><span aria-hidden="true">⛶</span></button>
      </div>
    </div>
    <div ref="scrollport" class="course-pdf-scrollport" tabindex="0" :aria-label="label" :aria-busy="loading || rendering" dir="ltr">
      <div v-show="!failed && pageCount > 0" ref="stage" class="course-pdf-stage" />
      <div v-if="failed || (!loading && !pageCount)" class="course-pdf-state" :dir="locale === 'fa' ? 'rtl' : 'ltr'">
        <p role="alert">{{ failed ? words.error : words.empty }}</p>
        <a class="no-icon" :href="src" target="_blank" rel="noopener">{{ pdfWords.open }} ↗</a>
        <button v-if="failed" type="button" @click="load">{{ words.retry }}</button>
      </div>
    </div>
    <p class="course-pdf-status" role="status" aria-live="polite" aria-atomic="true">{{ statusText }}</p>
  </section>
</template>
