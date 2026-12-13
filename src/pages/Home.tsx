import { useState } from 'react'
import { Button } from '@/components/ui/button'

export function Home() {
  const [count, setCount] = useState(0)

  return (
    <main className="flex min-h-full flex-col items-center justify-center gap-6 p-8">
      <h1 className="text-xl font-semibold text-text">Lyrn Demo</h1>
      <p className="max-w-prose text-center text-dim">What lyrn new writes: the spa form, written again by every release of lyrn</p>
      <Button variant="primary" onClick={() => setCount((value) => value + 1)}>
        Clicked {count} times
      </Button>
      <p className="text-sm text-dim">
        Add a primitive with <code className="font-mono">npx shadcn add https://lacodda.github.io/dowel/r/badge.json</code>
      </p>
    </main>
  )
}
