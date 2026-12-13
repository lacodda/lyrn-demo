import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { App } from '@/App'

function renderApp() {
  const app = <App />
  render(app)
}

describe('App', () => {
  it('opens on the home screen', async () => {
    renderApp()
    expect(await screen.findByRole('heading', { name: 'Lyrn Demo' })).toBeTruthy()
  })
})
