import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import App from './App'

describe('App', () => {
  beforeEach(() => {
    let nextUrl = 0
    vi.stubGlobal('URL', {
      createObjectURL: vi.fn(() => `blob:local-media-${nextUrl++}`),
      revokeObjectURL: vi.fn(),
    })
  })

  afterEach(() => {
    cleanup()
    vi.unstubAllGlobals()
  })

  it('shows the local-first workspace and media selection action', () => {
    render(<App />)

    expect(screen.getByRole('heading', { name: /make a story/i })).toBeTruthy()
    expect(screen.getByText('On this device')).toBeTruthy()
    expect(screen.getByRole('button', { name: /choose photos and videos/i })).toBeEnabled()
    expect(
      screen.getByText('Select photos or video clips to start building your edit.'),
    ).toBeTruthy()
  })

  it('adds local photos and videos in the selected order and lets the user reorder them', () => {
    render(<App />)
    const photo = new File(['photo'], 'sunset.jpg', { type: 'image/jpeg' })
    const video = new File(['video'], 'clip.mp4', { type: 'video/mp4' })

    fireEvent.change(screen.getByLabelText('Local media files'), {
      target: { files: [photo, video] },
    })

    const mediaList = screen.getByRole('list', { name: 'Selected media in edit order' })
    const selectedItems = within(mediaList).getAllByRole('listitem')
    expect(selectedItems[0]).toHaveTextContent('sunset.jpg')
    expect(selectedItems[1]).toHaveTextContent('clip.mp4')
    expect(screen.getByRole('button', { name: 'Move sunset.jpg up' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Move clip.mp4 down' })).toBeDisabled()

    fireEvent.click(screen.getByRole('button', { name: 'Move clip.mp4 up' }))
    const reorderedItems = within(mediaList).getAllByRole('listitem')
    expect(reorderedItems[0]).toHaveTextContent('clip.mp4')
    expect(reorderedItems[1]).toHaveTextContent('sunset.jpg')

    fireEvent.click(screen.getByRole('button', { name: 'Remove clip.mp4' }))
    expect(within(mediaList).getAllByRole('listitem')).toHaveLength(1)
    expect(within(mediaList).getByText('sunset.jpg')).toBeInTheDocument()
  })

  it('rejects empty or unsupported files with an accessible message', () => {
    render(<App />)

    fireEvent.change(screen.getByLabelText('Local media files'), {
      target: {
        files: [
          new File(['text'], 'notes.txt', { type: 'text/plain' }),
          new File([], 'empty.jpg', { type: 'image/jpeg' }),
        ],
      },
    })

    expect(screen.getByRole('alert')).toHaveTextContent(
      'Some files were skipped. Choose non-empty photo or video files.',
    )
    expect(screen.queryByRole('list', { name: 'Selected media in edit order' })).toBeNull()
  })
})
