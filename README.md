![Basics of Programming — C++](./public/brand/repository-banner.png)

# Basics of Programming — C++

A bilingual learning resource for the **Basics of Programming (C++)** course at **Shahid Beheshti University**, academic year **1405–1406**.

[Visit the course website](https://sbu-cs-programming.github.io/basics-of-programming-1405/)

The website organizes course sessions, presentations, exercises, solutions, and reference materials in English and Persian.

The website is being prepared for its initial publication. Session materials will be listed after they are approved for publication.

Built with [VitePress](https://vitepress.dev/), the site features responsive layouts, light and dark themes, Persian right-to-left support, Mermaid diagram rendering, and an integrated PDF viewer.

## Purpose and Vision

The project's purpose is to make course materials easier to access, navigate, and review throughout the academic year. By bringing learning resources together in one place, it supports independent study, programming practice, and a clearer path through course topics.

The long-term vision is to maintain a reliable learning resource that can evolve with the course and be handed over to future teaching teams. A structured codebase and organized content make it easier to maintain existing materials, introduce improvements, and preserve continuity across academic years.

<!-- course-team:start — generated from .vitepress/course.ts -->
## Course team

**Instructor:** [Dr. Saeed Reza Kheradpisheh](https://github.com/SRKH)

**Head Teaching Assistant:** [Aryan Ghasemi](https://github.com/AryanGh-imp)

**Teaching Assistants** — listed alphabetically by surname:

- [Mobin Abedian](https://github.com/fermow)
- [Mohammad Matin Ardestani](https://github.com/Matin-Ardestani)
- [Mohammadreza Ashrafian](https://github.com/mohammadrezaashrafian)
- [Fateme Azizi](https://github.com/F4temeAzizi)
- [Meraj Derafshi](https://github.com/MerajDerafshi)
- [AmirHossein Goodarzizadeh](https://github.com/SIZH3N)
- [Bita Hajati](https://github.com/bita-hajati)
- [Alireza Heydari](https://github.com/AlirezaHeydari-Dev)
- [Farnam Jahangard](https://github.com/farnamjhn)
- [Parmis Jamami](https://github.com/parmis-jamami)
<!-- course-team:end -->

## For contributors

### Session Publisher

Use the local Session Publisher to add or update course sessions from a bilingual form. It checks the files, prepares the site pages, and shows what will be published. Install Git and Node.js 24 or later, then run this command from the cloned repository.

```sh
node Start-Session-Publisher.mjs
```

The form opens in English by default. All eight session resources accept PDFs. Workshop and weekly questions and solutions and session notes can also show Markdown or both formats on one page. Upload PDFs to the annual GitHub Release, then use the form to check and publish the session.

- **Windows** · Double-click [Start-Session-Publisher.cmd](Start-Session-Publisher.cmd).
- **macOS** · Double-click [Start-Session-Publisher.command](Start-Session-Publisher.command).
- **Linux** · Run [`./Start-Session-Publisher.sh`](Start-Session-Publisher.sh) from the repository folder.

[English publishing guide](docs/session-publisher.md) · [راهنمای فارسی انتشار](docs/session-publisher.fa.md)

### Develop the course site

Requires Node.js 24 and npm.

```sh
npm ci
npm run docs:dev
``` 

See [CONTRIBUTING.md](CONTRIBUTING.md) for setup instructions and contribution guidelines.

## Rights and attribution

The project's software and associated documentation are licensed under the [MIT License](LICENSE). The self-hosted Vazirmatn font is distributed under the [SIL Open Font License](public/fonts/vazirmatn/OFL.txt).

Educational materials may have separate distribution and attribution requirements. Follow the applicable notices and permissions when using or sharing them.

---

Maintained for current students and future teaching teams.
