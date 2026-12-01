<script setup lang="ts">
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'
import { courseLocales, sessionMaterials, sessionPage, sessionResources } from '../course'

const props = defineProps<{ hideUnavailable?: boolean }>()
const { page } = useData()
const context = computed(() => sessionPage(page.value.relativePath))
const course = computed(() => context.value && courseLocales[context.value.language])
const resources = computed(() => context.value ? sessionResources(context.value.session, context.value.language) : [])
const missing = computed(() => context.value ? sessionMaterials(context.value.session, context.value.language).filter(item => !item.link).map(item => item.label).join(context.value.language === 'fa' ? '، ' : ', ') : '')
</script>

<template>
  <div v-if="course" class="course-session-materials">
    <ul class="course-resource-list">
      <li v-for="resource in resources" :key="resource.key">
        <a :href="withBase(resource.link)">
          <span>{{ resource.label }}</span>
          <span class="course-resource-format">{{ course.session.read }} <span aria-hidden="true" dir="ltr">↗</span></span>
        </a>
      </li>
    </ul>
    <p v-if="!props.hideUnavailable && missing" class="course-unavailable">{{ course.session.missing }}: {{ missing }}.</p>
  </div>
</template>
