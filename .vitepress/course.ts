// Shared course metadata, team, and session navigation. Lesson bodies stay in Markdown.
export const courseLogo = { src: '/brand/cpp-logo.png', alt: 'C++' }
export const courseRepository = 'https://github.com/sbu-cs-programming/basics-of-programming-1405'
export const courseBase = '/basics-of-programming-1405/'
// VitePress's sidebar normalizer does not add the base to non-HTML assets.
export const courseAssetLink = (url: string) => url.startsWith('/') && !url.startsWith('//') && !url.startsWith(courseBase) ? courseBase.slice(0, -1) + url : url

export const courseLocales = {
  en: {
    lang: 'en', dir: 'ltr', label: 'English', code: 'C++',
    title: 'Basics of Programming — C++', heading: 'Basics of Programming',
    description: 'Sessions, practice, and learning resources for Basics of Programming, academic year 1405–1406.',
    identity: 'Computer Science', organization: 'Computer Science · Shahid Beheshti University', university: 'Shahid Beheshti University',
    year: 'Academic year 1405–1406', yearNumber: '1405–1406',
    repositoryLabel: 'Course repository on GitHub',
    sampleLabel: 'Experimental sample',
    sessionLibrary: 'Session library', sessionsEmpty: 'No sessions have been published yet.',
    pages: { course: 'Course', schedule: 'Session library', resources: 'Learning guide', team: 'Course Team' },
    session: { notes: 'Session notes', materials: 'Materials', read: 'Read online', missing: 'Not provided', label: 'Session', breadcrumb: 'Session navigation' },
    pdf: { language: 'Reading language', reader: 'Read online', downloads: 'Downloads', download: 'Download', open: 'Open PDF in a new tab', fallback: 'If the PDF does not appear, open it in a new tab or use a download link below.', unavailable: 'No PDF version is available here.' },
    diagram: { label: 'Diagram', loading: 'Rendering diagram…', error: 'The diagram could not be rendered. Showing its source instead.' },
    team: { instructor: 'Course Instructor', headTA: 'Head Teaching Assistant', assistants: 'Teaching Assistants', sorting: 'Team members are listed in alphabetical order by surname.', profile: 'GitHub profile', profileLabel: 'GitHub profile of', footerNavigation: 'Course team and repository', repository: 'GitHub Repository' },
    materialNames: ['Presentation', 'Instructor’s PDF', 'Cheat sheet', 'Workshop questions', 'Workshop solutions', 'Weekly questions', 'Weekly solutions']
  },
  fa: {
    lang: 'fa', dir: 'rtl', label: 'فارسی', code: 'C++',
    title: 'مبانی برنامه‌سازی — ++C', heading: 'مبانی برنامه‌سازی',
    description: 'جلسه‌ها، تمرین‌ها و منابع یادگیری درس مبانی برنامه‌سازی، سال تحصیلی ۱۴۰۵–۱۴۰۶.',
    identity: 'علوم کامپیوتر', organization: 'علوم کامپیوتر · دانشگاه شهید بهشتی', university: 'دانشگاه شهید بهشتی',
    year: 'سال تحصیلی ۱۴۰۵–۱۴۰۶', yearNumber: '1405–1406',
    repositoryLabel: 'مخزن درس در گیت‌هاب',
    sampleLabel: 'نمونهٔ آزمایشی',
    sessionLibrary: 'مجموعهٔ جلسه‌ها', sessionsEmpty: 'هنوز جلسه‌ای منتشر نشده است.',
    pages: { course: 'درس', schedule: 'مجموعهٔ جلسه‌ها', resources: 'راهنمای یادگیری', team: 'تیم درس' },
    session: { notes: 'یادداشت‌های جلسه', materials: 'منابع جلسه', read: 'مطالعه در وب', missing: 'ارائه نشده', label: 'جلسه', breadcrumb: 'مسیر جلسه' },
    pdf: { language: 'زبان مطالعه', reader: 'مطالعه در وب', downloads: 'دریافت فایل', download: 'دریافت', open: 'باز کردن پی‌دی‌اف در زبانهٔ جدید', fallback: 'اگر پی‌دی‌اف نمایش داده نشد، آن را در زبانهٔ جدید باز کنید یا از پیوندهای دریافت فایل استفاده کنید.', unavailable: 'در اینجا نسخه‌ای از پی‌دی‌اف در دسترس نیست.' },
    diagram: { label: 'نمودار', loading: 'در حال رسم نمودار…', error: 'رسم نمودار ممکن نشد. کد منبع آن نمایش داده می‌شود.' },
    team: { instructor: 'استاد درس', headTA: 'سرپرست دستیاران آموزشی', assistants: 'دستیاران آموزشی', sorting: 'اعضای تیم بر اساس ترتیب الفبایی نام خانوادگی مرتب شده‌اند.', profile: 'پروفایل گیت‌هاب', profileLabel: 'پروفایل گیت‌هابِ', footerNavigation: 'تیم درس و مخزن', repository: 'مخزن گیت‌هاب' },
    materialNames: ['ارائهٔ جلسه', 'پی‌دی‌اف استاد', 'خلاصهٔ نکات', 'پرسش‌های کارگاه', 'پاسخ کارگاه', 'پرسش‌های هفتگی', 'پاسخ‌های هفتگی']
  }
} as const

export type CourseLanguage = keyof typeof courseLocales
export const courseLanguage = (lang: string): CourseLanguage => lang === 'fa' ? 'fa' : 'en'
export const coursePath = (path: string, lang: CourseLanguage) => `${lang === 'fa' ? '/fa' : ''}${path}`

// Also consumed by scripts/update-team-readme.mjs; edit people here, then regenerate.
export const courseTeam = {
  instructor: { name: { en: 'Dr. Saeed Reza Kheradpisheh', fa: 'دکتر سعیدرضا خردپیشه' }, surname: { en: 'Kheradpisheh', fa: 'خردپیشه' }, url: 'https://github.com/SRKH' },
  headTA: { name: { en: 'Aryan Ghasemi', fa: 'آرین قاسمی' }, surname: { en: 'Ghasemi', fa: 'قاسمی' }, url: 'https://github.com/AryanGh-imp' },
  assistants: [
    { name: { en: 'Alireza Heydari', fa: 'علیرضا حیدری' }, surname: { en: 'Heydari', fa: 'حیدری' }, url: 'https://github.com/AlirezaHeydari-Dev' },
    { name: { en: 'AmirHossein Goodarzizadeh', fa: 'امیرحسین گودرزی' }, surname: { en: 'Goodarzizadeh', fa: 'گودرزی' }, url: 'https://github.com/SIZH3N' },
    { name: { en: 'Bita Hajati', fa: 'بیتا حاجتی' }, surname: { en: 'Hajati', fa: 'حاجتی' }, url: 'https://github.com/bita-hajati' },
    { name: { en: 'Farnam Jahangard', fa: 'فرنام جهانگرد' }, surname: { en: 'Jahangard', fa: 'جهانگرد' }, url: 'https://github.com/farnamjhn' },
    { name: { en: 'Fateme Azizi', fa: 'فاطمه عزیزی' }, surname: { en: 'Azizi', fa: 'عزیزی' }, url: 'https://github.com/F4temeAzizi' },
    { name: { en: 'Meraj Derafshi', fa: 'معراج درفشی' }, surname: { en: 'Derafshi', fa: 'درفشی' }, url: 'https://github.com/MerajDerafshi' },
    { name: { en: 'Mobin Abedian', fa: 'مبین عابدیان' }, surname: { en: 'Abedian', fa: 'عابدیان' }, url: 'https://github.com/fermow' },
    { name: { en: 'Mohammad Matin Ardestani', fa: 'متین اردستانی' }, surname: { en: 'Ardestani', fa: 'اردستانی' }, url: 'https://github.com/Matin-Ardestani' },
    { name: { en: 'Mohammadreza Ashrafian', fa: 'محمدرضا اشرفیان' }, surname: { en: 'Ashrafian', fa: 'اشرفیان' }, url: 'https://github.com/mohammadrezaashrafian' },
    { name: { en: 'Parmis Jamami', fa: 'پارمیس جمامی' }, surname: { en: 'Jamami', fa: 'جمامی' }, url: 'https://github.com/parmis-jamami' }
  ]
}

export function courseTeamFor(language: CourseLanguage) {
  const collator = new Intl.Collator(language, { sensitivity: 'base' })
  const localize = (person: typeof courseTeam.instructor) => ({ name: person.name[language], url: person.url })
  return {
    instructor: localize(courseTeam.instructor),
    headTA: localize(courseTeam.headTA),
    assistants: [...courseTeam.assistants].sort((a, b) =>
      collator.compare(a.surname[language], b.surname[language]) || collator.compare(a.name[language], b.name[language])
    ).map(localize)
  }
}

// Presentations, instructor slides, and cheat sheets are PDF-only. The other resources also accept Markdown.
export const materialTypes = [
  { key: 'presentation', format: 'pdf' },
  { key: 'instructor', format: 'pdf' },
  { key: 'cheat-sheet', format: 'pdf' },
  { key: 'workshop', format: 'markdown' },
  { key: 'workshop-solutions', format: 'markdown' },
  { key: 'weekly-questions', format: 'markdown' },
  { key: 'weekly-solutions', format: 'markdown' }
] as const
export const resourceTypes = [{ key: 'notes', format: 'markdown' }, ...materialTypes] as const
type ResourceType = typeof resourceTypes[number]
export type ResourceKey = ResourceType['key']
export type MaterialKey = typeof materialTypes[number]['key']
type FlexibleMaterialKey = Extract<ResourceType, { format: 'markdown' }>['key']
type PdfMaterialKey = Extract<ResourceType, { format: 'pdf' }>['key']
export type PdfMode = 'local' | 'release'
export const releasePdfPreviewDir = 'materials/release'
export type PdfAsset = { file: string; release?: string }
export type PdfMaterial = Partial<Record<CourseLanguage, PdfAsset>>
export type FlexibleMaterial = boolean | { pdf: PdfMaterial; markdown?: true }
export const pdfLanguageLabels = { en: 'English', fa: 'فارسی' } as const
export function pdfLink(asset: PdfAsset | undefined, mode: PdfMode, localFiles?: readonly string[]) {
  if (!asset) return undefined
  return mode === 'local'
    ? (!localFiles || localFiles.includes(asset.file) ? `/materials/experimental/${asset.file}` : undefined)
    : asset.release
}
export type CourseSession = {
  path: string
  status: 'illustrative' | 'approved'
  title: Record<CourseLanguage, string>
  summary: Record<CourseLanguage, string>
  notes?: FlexibleMaterial
  materials: Partial<Record<Exclude<FlexibleMaterialKey, 'notes'>, FlexibleMaterial>> & Partial<Record<PdfMaterialKey, PdfMaterial>>
}

// Only register sessions intended for publication, with paired source pages.
// Array order controls numbering; stable paths survive later reordering.
const orientationPresentation = {
  en: 'cpp-1405-1406-s01-orientation-presentation-en-v1.pdf',
  fa: 'cpp-1405-1406-s01-orientation-presentation-fa-v1.pdf'
}

const problemSolvingPdfs = {
  presentationEn: 'cpp-1405-1406-s02-problem-solving-presentation-en-v1.pdf',
  instructorEn: 'cpp-1405-1406-s02-problem-solving-instructor-en-v1.pdf',
  cheatSheetEn: 'cpp-1405-1406-s02-problem-solving-cheat-sheet-en-v1.pdf',
  cheatSheetFa: 'cpp-1405-1406-s02-problem-solving-cheat-sheet-fa-v1.pdf'
}

export const courseSessions: CourseSession[] = [
  {
    path: '/sessions/s01-orientation',
    status: 'approved',
    title: { en: 'Course orientation', fa: 'معارفهٔ درس' },
    summary: {
      en: 'Course schedule, assignments, workshops, assessment, and how to get started.',
      fa: 'برنامهٔ جلسه‌ها، تمرین‌ها، کارگاه‌ها، شیوهٔ ارزیابی و آماده‌شدن برای شروع درس.'
    },
    materials: {
      presentation: {
        en: {
          file: orientationPresentation.en,
          release: `${courseRepository}/releases/download/course-materials-1405/${orientationPresentation.en}`
        },
        fa: {
          file: orientationPresentation.fa,
          release: `${courseRepository}/releases/download/course-materials-1405/${orientationPresentation.fa}`
        }
      }
    }
  },
  {
    path: '/sessions/s02-problem-solving',
    status: 'approved',
    title: { en: 'Problem Solving', fa: 'حل مسئله' },
    summary: {
      en: 'Define a problem, design an algorithm with flowcharts and pseudocode, and check it by tracing examples.',
      fa: 'تعریف مسئله، طراحی الگوریتم با فلوچارت و شبه‌کد و بررسی آن با ردگیری مثال‌ها.'
    },
    materials: {
      "presentation": {
        "en": {
          "file": "cpp-1405-1406-s02-problem-solving-presentation-en-v1.pdf",
          "release": "https://github.com/sbu-cs-programming/basics-of-programming-1405/releases/download/course-materials-1405/cpp-1405-1406-s02-problem-solving-presentation-en-v1.pdf"
        }
      },
      "instructor": {
        "en": {
          "file": "cpp-1405-1406-s02-problem-solving-instructor-en-v1.pdf",
          "release": "https://github.com/sbu-cs-programming/basics-of-programming-1405/releases/download/course-materials-1405/cpp-1405-1406-s02-problem-solving-instructor-en-v1.pdf"
        }
      },
      "cheat-sheet": {
        "en": {
          "file": "cpp-1405-1406-s02-problem-solving-cheat-sheet-en-v1.pdf",
          "release": "https://github.com/sbu-cs-programming/basics-of-programming-1405/releases/download/course-materials-1405/cpp-1405-1406-s02-problem-solving-cheat-sheet-en-v1.pdf"
        },
        "fa": {
          "file": "cpp-1405-1406-s02-problem-solving-cheat-sheet-fa-v1.pdf",
          "release": "https://github.com/sbu-cs-programming/basics-of-programming-1405/releases/download/course-materials-1405/cpp-1405-1406-s02-problem-solving-cheat-sheet-fa-v1.pdf"
        }
      },
      "workshop": true,
      "workshop-solutions": {
        "pdf": {
          "en": {
            "file": "cpp-1405-1406-s02-problem-solving-workshop-solutions-en-v1.pdf",
            "release": "https://github.com/sbu-cs-programming/basics-of-programming-1405/releases/download/course-materials-1405/cpp-1405-1406-s02-problem-solving-workshop-solutions-en-v1.pdf"
          }
        }
      },
      "weekly-questions": true,
      "weekly-solutions": true
    }
  },
  {
    "path": "/sessions/s03-basics-of-cpp",
    "status": "approved",
    "title": {
      "fa": "مبانی C++‎",
      "en": "Basics of C++"
    },
    "summary": {
      "fa": "با ساختار کلی یک برنامهٔ C++‎ آشنا شوید، متغیرها و انواع داده را بشناسید و ورودی و خروجی ساده را پیاده‌سازی کنید.",
      "en": "Learn the basic structure of a C++ program, understand variables and data types, and implement simple input and output."
    },
    "materials": {
      "presentation": {
        "en": {
          "file": "cpp-1405-1406-s03-basics-of-cpp-presentation-en-v1.pdf",
          "release": "https://github.com/sbu-cs-programming/basics-of-programming-1405/releases/download/course-materials-1405/cpp-1405-1406-s03-basics-of-cpp-presentation-en-v1.pdf"
        }
      },
      "instructor": {
        "en": {
          "file": "cpp-1405-1406-s03-basics-of-cpp-instructor-en-v1.pdf",
          "release": "https://github.com/sbu-cs-programming/basics-of-programming-1405/releases/download/course-materials-1405/cpp-1405-1406-s03-basics-of-cpp-instructor-en-v1.pdf"
        }
      },
      "workshop": true,
      "workshop-solutions": true
    },
    notes: true
  },
  {
    "path": "/sessions/s04-data-types",
    "status": "approved",
    "title": {
      "fa": "انواع داده",
      "en": "Data Types"
    },
    "summary": {
      "fa": "انواع دادهٔ پایه، اندازهٔ حافظه و محدودهٔ مقادیر آن‌ها را بشناسید و تبدیل نوع و سرریز عددی را به‌درستی مدیریت کنید.",
      "en": "Understand fundamental data types, memory sizes, and value ranges, and handle type conversion and numeric overflow properly."
    },
    "materials": {
      "presentation": {
        "en": {
          "file": "cpp-1405-1406-s04-data-types-presentation-en-v1.pdf",
          "release": "https://github.com/sbu-cs-programming/basics-of-programming-1405/releases/download/course-materials-1405/cpp-1405-1406-s04-data-types-presentation-en-v1.pdf"
        }
      },
      "workshop": true,
      "workshop-solutions": true,
      "weekly-questions": true,
      "weekly-solutions": true
    }
  },
  {
    "path": "/sessions/s05-conditions",
    "status": "approved",
    "title": {
      "fa": "دستورهای شرطی",
      "en": "Conditions"
    },
    "summary": {
      "fa": "با ساختارهای تصمیم‌گیری در C++‎ آشنا شوید و اجرای برنامه را بر اساس شرط‌های منطقی و رابطه‌ای کنترل کنید.",
      "en": "Learn decision-making constructs in C++ and control program execution using relational and logical conditions."
    },
    "materials": {
      "presentation": {
        "en": {
          "file": "cpp-1405-1406-s05-conditions-presentation-en-v1.pdf",
          "release": "https://github.com/sbu-cs-programming/basics-of-programming-1405/releases/download/course-materials-1405/cpp-1405-1406-s05-conditions-presentation-en-v1.pdf"
        }
      },
      "instructor": {
        "en": {
          "file": "cpp-1405-1406-s05-conditions-instructor-en-v1.pdf",
          "release": "https://github.com/sbu-cs-programming/basics-of-programming-1405/releases/download/course-materials-1405/cpp-1405-1406-s05-conditions-instructor-en-v1.pdf"
        }
      },
      "workshop": true,
      "workshop-solutions": true
    }
  },
  {
    "path": "/sessions/s06-loops-and-debugging",
    "status": "approved",
    "title": {
      "fa": "حلقه‌ها و خطایابی",
      "en": "Loops and Debugging"
    },
    "summary": {
      "fa": "با ساختارهای تکرار در C++‎ آشنا شوید، حلقه‌های مناسب بسازید و خطاهای منطقی و اجرایی برنامه را به‌کمک دیباگر پیدا و برطرف کنید.",
      "en": "Master repetition constructs in C++, build effective loops, and use debugging tools to locate and fix runtime and logic errors."
    },
    "materials": {
      "presentation": {
        "en": {
          "file": "cpp-1405-1406-s06-loops-and-debugging-presentation-en-v1.pdf",
          "release": "https://github.com/sbu-cs-programming/basics-of-programming-1405/releases/download/course-materials-1405/cpp-1405-1406-s06-loops-and-debugging-presentation-en-v1.pdf"
        }
      },
      "instructor": {
        "en": {
          "file": "cpp-1405-1406-s06-loops-and-debugging-instructor-en-v1.pdf",
          "release": "https://github.com/sbu-cs-programming/basics-of-programming-1405/releases/download/course-materials-1405/cpp-1405-1406-s06-loops-and-debugging-instructor-en-v1.pdf"
        }
      },
      "workshop": true,
      "weekly-questions": true,
      "workshop-solutions": true
    }
  },
  {
    "path": "/sessions/s07-functions-1",
    "status": "approved",
    "title": {
      "fa": "توابع ۱",
      "en": "Functions 1"
    },
    "summary": {
      "fa": "برنامه‌ها را با توابع قابل‌استفادهٔ مجدد سازمان‌دهی کنید: توابع را اعلان و فراخوانی کنید، پارامترها را با مقدار یا مرجع بفرستید و دامنه و مقدار بازگشتی را مدیریت کنید.",
      "en": "Organize programs into reusable functions: declare and call them, pass parameters by value or by reference, and manage scope and return values."
    },
    "materials": {
      "presentation": {
        "en": {
          "file": "cpp-1405-1406-s07-functions-1-presentation-en-v1.pdf",
          "release": "https://github.com/sbu-cs-programming/basics-of-programming-1405/releases/download/course-materials-1405/cpp-1405-1406-s07-functions-1-presentation-en-v1.pdf"
        }
      },
      "instructor": {
        "en": {
          "file": "cpp-1405-1406-s07-functions-1-instructor-en-v1.pdf",
          "release": "https://github.com/sbu-cs-programming/basics-of-programming-1405/releases/download/course-materials-1405/cpp-1405-1406-s07-functions-1-instructor-en-v1.pdf"
        }
      },
      "workshop": true
    }
  },
  {
    "path": "/sessions/s08-functions-2-recursion",
    "status": "approved",
    "title": {
      "fa": "توابع ۲ (بازگشت)",
      "en": "Functions 2 (Recursion)"
    },
    "summary": {
      "fa": "مسائل را با تعریف توابع بازگشتی حل کنید: حالت پایه را مشخص کنید، از پیشرفت به سمت آن مطمئن شوید و مسیر فراخوانی‌ها و بازگشت‌ها را دنبال کنید.",
      "en": "Solve problems by defining recursive functions: identify base cases, make progress toward them, and trace calls and returns."
    },
    "materials": {
      "presentation": {
        "en": {
          "file": "cpp-1405-1406-s08-functions-2-recursion-presentation-en-v1.pdf",
          "release": "https://github.com/sbu-cs-programming/basics-of-programming-1405/releases/download/course-materials-1405/cpp-1405-1406-s08-functions-2-recursion-presentation-en-v1.pdf"
        }
      },
      "workshop": true
    }
  }
]

export const sessionNumber = (session: CourseSession) => String(courseSessions.indexOf(session) + 1).padStart(2, '0')
export const sessionLabel = (session: CourseSession, language: CourseLanguage) => `${sessionNumber(session)} — ${session.title[language]}`
export const materialLabel = (key: MaterialKey, language: CourseLanguage) => courseLocales[language].materialNames[materialTypes.findIndex(type => type.key === key)]
export function sessionResourceValue(session: CourseSession, key: ResourceKey) {
  return key === 'notes' ? session.notes : session.materials[key]
}
export function sessionResourceContent(session: CourseSession, key: ResourceKey) {
  const value = sessionResourceValue(session, key)
  const record = value && typeof value === 'object' ? value : undefined
  return {
    markdown: value === true || Boolean(record && 'markdown' in record && record.markdown),
    pdf: record && ('pdf' in record ? record.pdf : record)
  }
}

function localizedResource(session: CourseSession, key: ResourceKey, language: CourseLanguage, mode: PdfMode, localFiles?: readonly string[]) {
  const { markdown, pdf } = sessionResourceContent(session, key)
  const locales: CourseLanguage[] = [language, language === 'en' ? 'fa' : 'en']
  const downloads = locales.flatMap(locale => {
    const link = pdfLink(pdf?.[locale], mode, localFiles)
    return link ? [{ language: locale, label: pdfLanguageLabels[locale], link }] : []
  })
  return {
    key, label: key === 'notes' ? courseLocales[language].session.notes : materialLabel(key, language),
    hasMarkdown: markdown, hasPdf: Boolean(pdf), downloads,
    link: markdown || pdf ? coursePath(`${session.path}/${key}`, language) : undefined
  }
}

export function sessionMaterials(session: CourseSession, language: CourseLanguage, mode: PdfMode = 'release', localFiles?: readonly string[]) {
  return materialTypes.map(({ key }) => localizedResource(session, key, language, mode, localFiles))
}
export function sessionResources(session: CourseSession, language: CourseLanguage, mode: PdfMode = 'release', localFiles?: readonly string[]) {
  return resourceTypes.flatMap(({ key }) => {
    const resource = localizedResource(session, key, language, mode, localFiles)
    return resource.link ? [{ ...resource, link: resource.link }] : []
  })
}
export function sessionPage(relativePath: string) {
  const language = courseLanguage(relativePath.startsWith('fa/') ? 'fa' : 'en')
  const route = '/' + relativePath.replace(/^fa\//, '').replace(/\.md$/, '')
  const session = courseSessions.find(item => route === item.path || route.startsWith(item.path + '/'))
  if (!session) return undefined
  const resource = route === session.path ? undefined : sessionResources(session, language).find(item => coursePath(route, language) === item.link)
  if (route !== session.path && !resource) return undefined
  return { session, language, resource }
}
