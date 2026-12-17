import type { MarkdownRenderer } from 'vitepress'

// Render fenced Mermaid blocks through the shared client component instead of Shiki.
export function mermaidMarkdown(md: MarkdownRenderer): void {
  const fence = md.renderer.rules.fence
  md.renderer.rules.fence = (tokens, index, options, env, self) => {
    const token = tokens[index]
    if (token.info.trim().split(/\s+/)[0]?.toLowerCase() === 'mermaid') {
      // encodeURIComponent keeps quotes, markup and line breaks safe in the static attribute.
      return `<CourseMermaid source="${encodeURIComponent(token.content)}" />\n`
    }
    return fence ? fence(tokens, index, options, env, self) : self.renderToken(tokens, index, options)
  }
}
