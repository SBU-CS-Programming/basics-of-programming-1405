<script setup lang="ts">
import { computed } from 'vue'
import { useData } from 'vitepress'
import { courseLanguage, courseLocales, courseTeamFor } from '../course'

const { lang } = useData()
const text = computed(() => courseLocales[courseLanguage(lang.value)].team)
const team = computed(() => courseTeamFor(courseLanguage(lang.value)))
const groups = computed(() => [
  { id: 'instructor', label: text.value.instructor, members: [team.value.instructor] },
  { id: 'head-ta', label: text.value.headTA, members: [team.value.headTA] },
  { id: 'teaching-assistants', label: text.value.assistants, members: team.value.assistants }
])
</script>

<template>
  <div class="course-team">
    <section v-for="group in groups" :key="group.id" :aria-labelledby="group.id">
      <h2 :id="group.id">{{ group.label }}</h2>
      <p v-if="group.id === 'teaching-assistants'" class="course-team-sorting">{{ text.sorting }}</p>
      <ul class="course-team-list">
        <li v-for="person in group.members" :key="person.url">
          <a class="course-team-profile" :href="person.url" :aria-label="`${text.profileLabel} ${person.name}`">
            <bdi :dir="lang === 'fa' ? 'rtl' : 'ltr'" class="course-team-name">{{ person.name }}</bdi>
            <span class="course-team-profile-label">{{ text.profile }} <span aria-hidden="true" dir="ltr">↗</span></span>
          </a>
        </li>
      </ul>
    </section>
  </div>
</template>
