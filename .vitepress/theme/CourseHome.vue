<script setup lang="ts">
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'
import { courseLanguage, courseLocales, courseLogo, coursePath, courseSessions } from '../course'
import CourseSessions from './CourseSessions.vue'

const { lang } = useData()
const language = computed(() => courseLanguage(lang.value))
const course = computed(() => courseLocales[language.value])
const href = (path: string) => withBase(coursePath(path, language.value))
const text = computed(() => language.value === 'fa' ? {
  intro: 'از فهم یک مسئله تا نوشتن برنامه‌ای روشن و درست. یادداشت‌ها را بخوانید، راه‌حل را طراحی کنید و با تمرین آن را بیازمایید.',
  library: 'موضوع را انتخاب کنید؛ معرفی، یادداشت‌ها و فعالیت‌های هر جلسه در یک مسیر قرار دارند.',
  guide: 'چگونه مطالعه کنیم',
  steps: [
    { title: 'هدف را بشناسید', description: 'هدف‌های جلسه را مرور کنید و بدانید قرار است چه چیزی بیاموزید.' },
    { title: 'بخوانید', description: 'یادداشت‌ها و مثال‌ها را بخوانید و مراحل را دنبال کنید.' },
    { title: 'تمرین کنید', description: 'ابتدا پرسش‌ها را خودتان حل کنید؛ سپس با پاسخ‌ها مقایسه کنید.' }
  ],
  formats: 'ارائه و خلاصهٔ نکات به صورت PDF؛ پرسش‌ها و پاسخ‌ها برای مطالعه در وب.',
  guideLink: 'راهنمای مطالعه و تمرین'
} : {
  intro: 'From understanding a problem to writing a clear, correct program. Read the notes, design a solution, and put it to the test through practice.',
  library: 'Choose a topic. Its overview, notes, and activities stay together in one place.',
  guide: 'A rhythm for learning',
  steps: [
    { title: 'Orient', description: 'Review the session goals so you know what to look for.' },
    { title: 'Read', description: 'Read the notes and follow the worked examples.' },
    { title: 'Practice', description: 'Try the questions yourself, then compare with the solutions.' }
  ],
  formats: 'Slides and cheat sheets are PDFs; questions and solutions are readable web pages.',
  guideLink: 'Reading and practice guide'
})
</script>

<template>
  <main class="course-home course-container">
    <header class="course-intro">
      <div class="course-intro-content">
        <p class="course-eyebrow">{{ course.organization }}<span aria-hidden="true"> / </span>{{ course.year }}</p>
        <h1 id="course-title">{{ course.heading }} <bdi class="course-title-code" dir="ltr">{{ course.code }}</bdi></h1>
        <p class="course-description">{{ text.intro }}</p>
        <a class="course-text-link" href="#session-library">{{ course.sessionLibrary }} <span class="course-arrow" aria-hidden="true">↓</span></a>
      </div>
      <img class="course-logo" :src="withBase(courseLogo.src)" :alt="courseLogo.alt" width="1254" height="1254" />
    </header>

    <section class="course-library" aria-labelledby="session-library">
      <div class="course-section-heading">
        <h2 id="session-library">{{ course.sessionLibrary }}</h2>
        <p v-if="courseSessions.length">{{ text.library }}</p>
      </div>
      <CourseSessions />
    </section>

    <aside class="course-study-guide" aria-labelledby="study-guide-title">
      <h2 id="study-guide-title">{{ text.guide }}</h2>
      <ol class="course-study-flow">
        <li v-for="step in text.steps" :key="step.title">
          <strong>{{ step.title }}</strong>
          <p>{{ step.description }}</p>
        </li>
      </ol>
      <div class="course-study-meta">
        <p class="course-format-note">{{ text.formats }}</p>
        <a class="course-text-link" :href="href('/resources')">{{ text.guideLink }} <span class="course-arrow" aria-hidden="true">↗</span></a>
      </div>
    </aside>
  </main>
</template>
