# Session Publisher

The Session Publisher is a local form for preparing both language versions of a Basics of Programming session and publishing it to the course site.

1. Double-click `Start-Session-Publisher.cmd` in the repository folder. The launcher needs Git and Node.js 24 or later. It installs the project dependencies with npm on the first run if needed.
2. Use **English** in the header to switch to English. Use **فارسی** to switch back. The browser remembers your language and each session draft.
3. Choose **New session** or select a published session. Fill in the Persian and English content requested by the checklist. The English title suggests a session slug such as `s03-cpp-syntax`. You can edit it before the first publication. Keep the next session number at the beginning and use lowercase English letters, numbers and hyphens.
4. Select only the resources you plan to publish. For a PDF, select an existing file from the Release or choose a file from your computer. For workshops, weekly exercises and notes, write in the form or choose an existing Markdown file for each language. Confirm public release if you include new or edited solutions.
5. Click **Check and prepare**. Review the checklist and the list of files ready to publish. Click **Publish to site**, confirm, and follow the GitHub Pages status in the form. Publishing uses your Git access to the course repository.

## PDF filenames and uploads

- Choosing a local PDF suggests a versioned name, for example `cpp-1405-1406-s03-cpp-syntax-presentation-en-v1.pdf`. The suggested version accounts for existing files in the Release and the currently published version.
- Edit **PDF filename for the Release** to choose a different valid name. Keep the session slug, resource type, and language in the name. For a different file, choose an unused version. **Use suggestion** restores the proposed name.
- Click **Download PDF with this name**, upload that file to the annual GitHub Release, then click **Refresh Release files**. The checker verifies that the public file has the chosen name and matches the selected PDF. You can publish a PDF in one language when only that version is available.

[Annual GitHub Release](https://github.com/SBU-CS-Programming/basics-of-programming-1405/releases/tag/course-materials-1405)

## Markdown names and paths

The form shows the published path for each language, for example `sessions/s03-cpp-syntax/workshop.md` and `fa/sessions/s03-cpp-syntax/workshop.md`. The slug and resource type determine these paths so the course site can find the pages.

You can import Markdown under any source filename. **Download Markdown** exports the page the form generates. The default download name matches the resource type, such as `workshop.md` or `weekly-questions.md`. You can type your own filename ending in `.md` for the downloaded copy. Use the two languages’ folders or distinct download names when saving both copies in the same place.

[Persian guide](session-publisher.fa.md) · [Maintenance guide](maintenance.md)
