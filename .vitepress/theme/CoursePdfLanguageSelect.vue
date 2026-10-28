<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import type { CourseLanguage } from '../course'

const props = defineProps<{
  modelValue?: CourseLanguage
  options: { language: CourseLanguage; label: string }[]
}>()
const emit = defineEmits<{ 'update:modelValue': [value: CourseLanguage] }>()
const root = ref<HTMLElement>()
const open = ref(false)
const selectedIndex = computed(() => Math.max(0, props.options.findIndex(option => option.language === props.modelValue)))
const active = ref(0)
let typed = ''
let typedAt = 0

function show() { active.value = selectedIndex.value; open.value = true }
function choose(index: number) {
  const option = props.options[index]
  if (option) emit('update:modelValue', option.language)
  open.value = false
}
function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Tab') {
    if (open.value) choose(active.value)
    return
  }
  if (event.key === 'Escape') {
    if (open.value) { event.preventDefault(); event.stopPropagation(); open.value = false }
    return
  }
  if (['Enter', ' '].includes(event.key)) {
    event.preventDefault()
    if (open.value) choose(active.value)
    else show()
    return
  }
  if (['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) {
    event.preventDefault()
    if (!open.value) show()
    else if (event.key === 'ArrowDown') active.value = Math.min(props.options.length - 1, active.value + 1)
    else if (event.key === 'ArrowUp') active.value = Math.max(0, active.value - 1)
    if (event.key === 'Home') active.value = 0
    if (event.key === 'End') active.value = props.options.length - 1
    return
  }
  if (event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
    event.preventDefault()
    if (!open.value) show()
    typed = Date.now() - typedAt > 700 ? event.key : typed + event.key
    typedAt = Date.now()
    const index = props.options.findIndex(option => option.label.toLocaleLowerCase().startsWith(typed.toLocaleLowerCase()))
    if (index >= 0) active.value = index
  }
}
function outside(event: PointerEvent) {
  if (!root.value?.contains(event.target as Node)) open.value = false
}
function blur(event: FocusEvent) {
  if (!root.value?.contains(event.relatedTarget as Node | null)) open.value = false
}
watch([() => props.modelValue, () => props.options], () => { active.value = selectedIndex.value; open.value = false })
onMounted(() => document.addEventListener('pointerdown', outside))
onBeforeUnmount(() => document.removeEventListener('pointerdown', outside))
</script>

<template>
  <div ref="root" class="course-pdf-locale" @focusout="blur">
    <button id="course-pdf-language" type="button" class="course-pdf-locale-trigger" role="combobox"
      aria-haspopup="listbox" :aria-expanded="open" aria-controls="course-pdf-language-options"
      aria-labelledby="course-pdf-language-label course-pdf-language-value"
      :aria-activedescendant="open ? `course-pdf-option-${active}` : undefined"
      @click="open ? open = false : show()" @keydown="onKeydown">
      <span class="course-pdf-locale-value">
        <span v-for="option in options" :key="option.language"
          :id="option.language === modelValue ? 'course-pdf-language-value' : undefined"
          :aria-hidden="option.language !== modelValue" :style="{ visibility: option.language === modelValue ? 'visible' : 'hidden' }"
          :lang="option.language" :dir="option.language === 'fa' ? 'rtl' : 'ltr'">{{ option.label }}</span>
      </span>
      <span class="vpi-chevron-down course-pdf-locale-caret" aria-hidden="true" />
    </button>
    <div v-if="open" id="course-pdf-language-options" class="course-pdf-locale-options" role="listbox"
      aria-labelledby="course-pdf-language-label">
      <div v-for="(option, index) in options" :id="`course-pdf-option-${index}`" :key="option.language"
        role="option" :aria-selected="option.language === modelValue" :class="{ active: active === index }"
        :lang="option.language" :dir="option.language === 'fa' ? 'rtl' : 'ltr'"
        @pointermove="active = index" @mousedown.prevent @click="choose(index)">
        {{ option.label }} <span aria-hidden="true">{{ option.language === modelValue ? '✓' : '' }}</span>
      </div>
    </div>
  </div>
</template>
