import DefaultTheme from 'vitepress/theme-without-fonts'
import type { Theme } from 'vitepress'
import CourseLayout from './CourseLayout.vue'
import CourseHome from './CourseHome.vue'
import CourseSessions from './CourseSessions.vue'
import CourseTeam from './CourseTeam.vue'
import CourseSessionHeader from './CourseSessionHeader.vue'
import CourseSessionMaterials from './CourseSessionMaterials.vue'
import CoursePdfResource from './CoursePdfResource.vue'
import CourseMermaid from './CourseMermaid.vue'
import './style.css'

export default {
  extends: DefaultTheme,
  Layout: CourseLayout,
  enhanceApp({ app }) {
    app.component('CourseHome', CourseHome)
    app.component('CourseSessions', CourseSessions)
    app.component('CourseTeam', CourseTeam)
    app.component('CourseSessionHeader', CourseSessionHeader)
    app.component('CourseSessionMaterials', CourseSessionMaterials)
    app.component('CoursePdfResource', CoursePdfResource)
    app.component('CourseMermaid', CourseMermaid)
  }
} satisfies Theme
