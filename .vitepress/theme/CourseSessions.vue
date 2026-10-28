<script setup lang="ts">
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'
import { courseLanguage, courseLocales, coursePath, courseSessions, sessionNumber } from '../course'

const { lang } = useData()
const language = computed(() => courseLanguage(lang.value))
const course = computed(() => courseLocales[language.value])
</script>

<template>
  <p v-if="!courseSessions.length" class="course-sessions-empty">{{ course.sessionsEmpty }}</p>
  <ol v-else class="course-session-list" :aria-label="course.sessionLibrary">
    <li v-for="session in courseSessions" :key="session.path">
      <a class="course-session-entry" :href="withBase(coursePath(session.path, language))">
        <span class="course-session-number" dir="ltr">{{ sessionNumber(session) }}</span>
        <span class="course-session-heading">
          <strong>{{ session.title[language] }}</strong>
          <span v-if="session.status === 'illustrative'" class="course-session-status">{{ course.sampleLabel }}</span>
        </span>
        <span class="course-session-summary">{{ session.summary[language] }}</span>
        <span class="course-arrow" aria-hidden="true">↗</span>
      </a>
    </li>
  </ol>
</template>
