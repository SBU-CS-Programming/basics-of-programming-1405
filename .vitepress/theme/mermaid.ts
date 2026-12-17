import type { MermaidConfig } from 'mermaid'

let mermaidApi: typeof import('mermaid').default | undefined
let queue: Promise<unknown> = Promise.resolve()

function palette(dark: boolean, fontFamily: string): NonNullable<MermaidConfig['themeVariables']> {
  const styles = getComputedStyle(document.documentElement)
  const token = (name: string, fallback: string) => styles.getPropertyValue(name).trim() || fallback
  const background = token('--vp-code-block-bg', dark ? '#092551' : '#ffffff')
  const ink = token('--course-ink', dark ? '#e7effc' : '#092551')
  const blue = token('--course-blue', dark ? '#77bdff' : '#005bcb')
  const soft = token('--vp-c-brand-soft', dark ? '#163657' : '#eaf2ff')
  const paper = token('--course-paper', dark ? '#0b1b32' : '#f6f8fc')
  const line = token('--course-line', dark ? '#283d59' : '#d7dfea')
  const muted = token('--course-muted', dark ? '#a4b6d0' : '#4a5e79')
  return {
    darkMode: dark,
    background,
    fontFamily,
    primaryColor: soft,
    primaryTextColor: ink,
    primaryBorderColor: blue,
    secondaryColor: token('--vp-c-bg-soft', dark ? '#12253d' : '#f3f6fb'),
    secondaryTextColor: ink,
    secondaryBorderColor: line,
    tertiaryColor: paper,
    tertiaryTextColor: ink,
    tertiaryBorderColor: line,
    mainBkg: soft,
    nodeBorder: blue,
    nodeTextColor: ink,
    textColor: ink,
    titleColor: ink,
    lineColor: muted,
    edgeLabelBackground: background,
    clusterBkg: paper,
    clusterBorder: line,
    actorBkg: soft,
    actorBorder: blue,
    actorTextColor: ink,
    actorLineColor: line,
    signalColor: ink,
    signalTextColor: ink,
    labelBoxBkgColor: soft,
    labelBoxBorderColor: blue,
    labelTextColor: ink,
    loopTextColor: ink,
    noteBkgColor: token('--vp-c-bg-soft', dark ? '#12253d' : '#f3f6fb'),
    noteBorderColor: line,
    noteTextColor: ink,
    activationBkgColor: soft,
    activationBorderColor: blue,
    sequenceNumberColor: background,
    classText: ink,
    labelColor: ink,
    commitLabelColor: ink,
    commitLabelBackground: background
  }
}

// Mermaid rendering mutates shared DOM/state, so diagrams render one at a time.
export function renderMermaidDiagram(id: string, source: string, dark: boolean): Promise<string> {
  const task = async () => {
    const module = await import('mermaid')
    mermaidApi ??= module.default
    const styles = getComputedStyle(document.documentElement)
    const fontFamily = styles.getPropertyValue('--vp-font-family-base').trim() || 'sans-serif'
    if (document.fonts) {
      await document.fonts.ready
      const primaryFamily = fontFamily.split(',')[0].trim()
      await document.fonts.load(`16px ${primaryFamily}`, source).catch(() => undefined)
      await document.fonts.ready
    }
    mermaidApi.initialize({
      startOnLoad: false,
      securityLevel: 'strict',
      suppressErrorRendering: true,
      theme: 'base',
      fontFamily,
      themeVariables: palette(dark, fontFamily)
    })
    const { svg } = await mermaidApi.render(id, source)
    return svg
  }
  const pending = queue.then(task, task)
  queue = pending.catch(() => undefined)
  return pending
}
