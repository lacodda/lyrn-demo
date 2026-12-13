import { StrictMode, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import { overlayScrollbars } from 'dowel-ui'
import { App } from '@/App'
import '@/styles.css'

const container = document.getElementById('root')
if (!container) {
  throw new Error('The #root element is missing from index.html')
}

// Lets the engine's overlay bar through where it takes no width: a phone, a Mac
// that shows bars while scrolling. Elsewhere the theme's strip stays.
overlayScrollbars()

/*
 * What the application is wrapped in, outermost first. A provider is one line
 * here, so adding or removing one never re-indents the others.
 */
const wrappers: ((children: ReactNode) => ReactNode)[] = [
  (children) => <StrictMode>{children}</StrictMode>,
]

createRoot(container).render(wrappers.reduceRight<ReactNode>((children, wrap) => wrap(children), <App />))
