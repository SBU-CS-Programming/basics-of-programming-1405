<script setup lang="ts">
import { computed } from 'vue'
import { useData } from 'vitepress'
import { courseLanguage, courseLocales } from '../course'

const { lang } = useData()
const course = computed(() => courseLocales[courseLanguage(lang.value)])
</script>

<template>
  <span class="course-identity" :dir="course.dir">
    <span class="course-identity-context">{{ course.identity }}</span>
    <span class="course-identity-course">
      <span class="course-identity-separator">{{ ' ' }}</span><bdi class="course-identity-code" dir="ltr">{{ course.code }}</bdi>
    </span>
  </span>
</template>
