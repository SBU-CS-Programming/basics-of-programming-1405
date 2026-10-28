<script setup lang="ts">
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'
import { courseLocales, coursePath, sessionNumber, sessionPage } from '../course'

const { page } = useData()
const context = computed(() => sessionPage(page.value.relativePath))
const course = computed(() => context.value && courseLocales[context.value.language])
</script>

<template>
  <header v-if="context && course" class="course-session-header">
    <nav class="course-breadcrumb" :aria-label="course.session.breadcrumb">
      <a :href="withBase(coursePath('/schedule', context.language))">{{ course.sessionLibrary }}</a>
      <template v-if="context.resource">
        <span aria-hidden="true">/</span>
        <a :href="withBase(coursePath(context.session.path, context.language))">{{ context.session.title[context.language] }}</a>
      </template>
    </nav>
    <p class="course-session-kicker">{{ course.session.label }} <bdi dir="ltr">{{ sessionNumber(context.session) }}</bdi></p>
    <h1 id="session-title">{{ context.resource?.label || context.session.title[context.language] }}</h1>
  </header>
</template>
