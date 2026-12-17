# Session Publisher

The Session Publisher is a local form for preparing both language versions of a Basics of Programming session and publishing it to the course site.

1. Install Git and Node.js 24 or later. From the repository folder, run `node Start-Session-Publisher.mjs` on Windows, macOS, or Linux. You can also double-click `Start-Session-Publisher.cmd` on Windows, double-click `Start-Session-Publisher.command` on macOS, or run `./Start-Session-Publisher.sh` on Linux. The launcher installs the project dependencies with npm if needed.
2. The form opens in English by default. Use **فارسی** in the header to switch to Persian. The browser remembers your language and each session draft.
3. Choose **New session** or select a published session. Fill in the Persian and English content requested by the checklist. The English title suggests a session slug such as `s03-cpp-syntax`. You can edit it before the first publication. Keep the next session number at the beginning and use lowercase English letters, numbers and hyphens.
4. Select the resources you plan to publish. For workshop and weekly questions and solutions and for session notes, choose **Markdown**, **PDF**, or **Markdown and PDF** under **Content format**. For Markdown, write in the form or import a file for each language. For PDF, choose a Release file or a file from your computer. Confirm public release when adding or editing solutions.
5. Click **Check and prepare**. Review the checklist and the list of files ready to publish. Click **Publish to site**, confirm, and follow the GitHub Pages status in the form. Publishing uses your Git access to the course repository.

## PDF filenames and uploads

All eight resource categories accept PDFs. The course page opens the files in its reader and links to the original downloads. In the combined format, the reader follows the Markdown body.

- Choosing a local PDF suggests a versioned name, for example `cpp-1405-1406-s03-cpp-syntax-presentation-en-v1.pdf`. The suggested version accounts for existing files in the Release and the currently published version.
- Edit **PDF filename for the Release** to choose a different valid name. Keep the session slug, resource type, and language in the name. For a different file, choose an unused version. **Use suggestion** restores the proposed name.
- Click **Download PDF with this name**, upload that file to the annual GitHub Release, then click **Refresh Release files**. The checker verifies that the public file has the chosen name and matches the selected PDF. When a PDF is available in one language, both site pages show that file.
- Include the matching questions when publishing solutions in any format. Upload solution PDFs to the public Release when they are ready for students, then confirm publication in the form.

[Annual GitHub Release](https://github.com/SBU-CS-Programming/basics-of-programming-1405/releases/tag/course-materials-1405)

## Markdown names and paths

To add a PDF alongside a published Markdown resource, choose **Markdown and PDF** and **Keep the published text**. For a PDF-only resource, the form generates both site pages with the reader.

The form shows the published path for each language, for example `sessions/s03-cpp-syntax/workshop.md` and `fa/sessions/s03-cpp-syntax/workshop.md`. The slug and resource type determine these paths so the course site can find the pages.

You can import Markdown under any source filename. **Download Markdown** exports the page the form generates. The default download name matches the resource type, such as `workshop.md` or `weekly-questions.md`. You can type your own filename ending in `.md` for the downloaded copy. Use the two languages’ folders or distinct download names when saving both copies in the same place.

Fenced code blocks with the `mermaid` language render as diagrams on the site. Write diagram labels in the page language and check both themes after publishing.

## Removing resources or a session

You can remove published content from the form without editing files by hand.

- **Remove a resource:** select the session, clear the checkbox of the resource you want to remove, and click **Check and prepare**. The review list marks deleted files with `−`. Publishing removes the resource from `.vitepress/course.ts` and deletes its Persian and English pages. Solutions require their matching questions, so to remove the questions resource you must also clear its solutions resource; the checklist flags this dependency otherwise.
- **Remove a whole session:** select the session, enable **Remove this session completely**, and click **Check and prepare**. Publishing deletes the overview and all resource pages in both languages, removes any extra files beneath that session's folders, and removes the session entry from `courseSessions`. Page numbers and sidebar entries are derived from the registry, so remaining sessions stay consistent.
- The checker runs `check-course.mjs`, TypeScript and a test build against the deletion before you can publish, and the confirmation prompt and file list show exactly what will be removed. PDF binaries stay in the annual GitHub Release; the form removes site references and repository pages, not Release uploads. Delete or replace Release assets manually if needed.

[Persian guide](session-publisher.fa.md) · [Maintenance guide](maintenance.md)
