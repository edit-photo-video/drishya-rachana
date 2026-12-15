import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('App', () => {
  it('shows the local-first workspace and marks project creation as not ready', () => {
    render(<App />)

    expect(screen.getByRole('heading', { name: /make a story/i })).toBeTruthy()
    expect(screen.getByText('On this device')).toBeTruthy()
    expect(screen.getByRole('button', { name: /create a project/i })).toBeDisabled()
  })
})
