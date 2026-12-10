export const askAI = (question?: string) => window.dispatchEvent(new CustomEvent('ask-ai', { detail: question ?? '' }))
export const openPalette = () => window.dispatchEvent(new CustomEvent('open-palette'))
export const openProject = (slug: string) => window.dispatchEvent(new CustomEvent('open-project', { detail: slug }))
