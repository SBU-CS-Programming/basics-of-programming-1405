<script setup lang="ts">
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'
import { courseLanguage, courseLocales, coursePath, courseRepository, courseTeamFor } from '../course'

const { lang, frontmatter } = useData()
const course = computed(() => courseLocales[courseLanguage(lang.value)])
const instructor = computed(() => courseTeamFor(courseLanguage(lang.value)).instructor)
defineProps<{ hasSidebar?: boolean }>()
</script>

<template>
  <footer v-if="frontmatter.footer !== false" class="course-footer" :class="{ 'has-sidebar': hasSidebar }">
    <div class="course-container course-footer-inner">
      <p class="course-footer-identity" :dir="course.dir"><strong>{{ course.heading }} <bdi dir="ltr">{{ course.code }}</bdi></strong><span>{{ course.university }}</span></p>
      <div class="course-footer-meta" :dir="course.dir">
        <p>{{ course.team.instructor }}: <a :href="instructor.url"><bdi :dir="course.dir">{{ instructor.name }}</bdi></a></p>
        <nav class="course-footer-links" :aria-label="course.team.footerNavigation">
          <a :href="withBase(coursePath('/team', courseLanguage(lang)))">{{ course.pages.team }}</a>
          <span aria-hidden="true">·</span>
          <a :href="courseRepository"><span>{{ course.team.repository }} <span aria-hidden="true" dir="ltr">↗</span></span></a>
        </nav>
      </div>
    </div>
  </footer>
</template>
