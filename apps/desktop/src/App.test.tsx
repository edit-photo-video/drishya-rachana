import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import App from './App'

describe('App', () => {
  beforeEach(() => {
    let nextUrl = 0
    vi.stubGlobal('URL', {
      createObjectURL: vi.fn(() => `blob:local-media-${nextUrl++}`),
      revokeObjectURL: vi.fn(),
    })
    vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => {})
    vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue()
  })

  afterEach(() => {
    cleanup()
    vi.restoreAllMocks()
    vi.unstubAllGlobals()
    vi.useRealTimers()
  })

  it('shows the local-first workspace and media selection action', () => {
    render(<App />)

    expect(screen.getByRole('heading', { name: /make a story/i })).toBeTruthy()
    expect(screen.getByText('On this device')).toBeTruthy()
    expect(screen.getByRole('button', { name: /choose photos and videos/i })).toBeEnabled()
    expect(
      screen.getByText(/Photos: JPG\/JPEG, PNG, GIF, WebP, BMP, AVIF, and SVG/),
    ).toBeInTheDocument()
    expect(screen.getByText(/Other videos can be converted locally/)).toBeInTheDocument()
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

    const photoDuration = screen.getByRole('spinbutton', {
      name: 'Photo duration for sunset.jpg',
    })
    expect(photoDuration).toHaveValue(3)
    fireEvent.change(photoDuration, { target: { value: '2' } })
    expect(photoDuration).toHaveValue(2)

    const mediaList = screen.getByRole('list', { name: 'Selected media in edit order' })
    const selectedItems = within(mediaList).getAllByRole('listitem')
    expect(selectedItems[0]).toHaveTextContent('sunset.jpg')
    expect(selectedItems[1]).toHaveTextContent('clip.mp4')
    expect(screen.getByRole('button', { name: 'Move sunset.jpg up' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Move clip.mp4 down' })).toBeDisabled()
    const transition = screen.getByRole('combobox', { name: 'Transition into clip.mp4' })
    expect(transition).toHaveValue('cut')
    expect(screen.getByRole('option', { name: 'Crossfade · 0.5 s' })).toBeDisabled()
    expect(screen.getByText('Clip durations are still loading.')).toBeInTheDocument()

    const videoPreview = mediaList.querySelector('video')
    if (!videoPreview) throw new Error('Expected a video preview')
    Object.defineProperty(videoPreview, 'duration', { configurable: true, value: 12 })
    fireEvent.loadedMetadata(videoPreview)

    const trimStart = screen.getByRole('spinbutton', { name: 'Trim start for clip.mp4' })
    const trimEnd = screen.getByRole('spinbutton', { name: 'Trim end for clip.mp4' })
    fireEvent.change(trimStart, { target: { value: '2.5' } })
    fireEvent.change(trimEnd, { target: { value: '8.5' } })
    expect(trimStart).toHaveValue(2.5)
    expect(trimEnd).toHaveValue(8.5)
    expect(screen.getByText('Selected 6.00 s of 12.00 s')).toBeInTheDocument()
    expect(screen.getByRole('option', { name: 'Crossfade · 0.5 s' })).toBeEnabled()
    fireEvent.change(transition, { target: { value: 'crossfade' } })
    expect(screen.getByText('Estimated 7.50 s')).toBeInTheDocument()

    fireEvent.change(trimStart, { target: { value: '10' } })
    expect(trimStart).toHaveValue(8.49)
    fireEvent.change(trimEnd, { target: { value: '0' } })
    expect(trimEnd).toHaveValue(8.5)
    expect(transition).toHaveValue('cut')

    fireEvent.click(screen.getByRole('button', { name: 'Move clip.mp4 up' }))
    const reorderedItems = within(mediaList).getAllByRole('listitem')
    expect(reorderedItems[0]).toHaveTextContent('clip.mp4')
    expect(reorderedItems[1]).toHaveTextContent('sunset.jpg')
    expect(screen.getByRole('combobox', { name: 'Transition into sunset.jpg' })).toHaveValue('cut')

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

  it('explains when a HEIC image cannot be previewed in the browser', () => {
    render(<App />)
    const photo = new File(['photo'], 'iphone-photo.HEIC', { type: 'image/heic' })

    fireEvent.change(screen.getByLabelText('Local media files'), {
      target: { files: [photo] },
    })
    fireEvent.error(screen.getByRole('img', { name: 'Preview iphone-photo.HEIC' }))

    expect(
      screen.getByText(/HEIC\/HEIF previews are not supported in this browser/),
    ).toBeInTheDocument()
    expect(screen.getByText(/Your original remains unchanged/)).toBeInTheDocument()
  })

  it('explains that unsupported video conversion requires the desktop app', async () => {
    render(<App />)
    const video = new File(['video'], 'iphone-video.mov', { type: 'video/quicktime' })

    fireEvent.change(screen.getByLabelText('Local media files'), {
      target: { files: [video] },
    })
    fireEvent.error(screen.getByLabelText('Preview iphone-video.mov'))

    expect(
      await screen.findByText(/Open the desktop app with FFmpeg installed to preview it/),
    ).toBeInTheDocument()
  })

  it('plays the full photo sequence using each photo duration', () => {
    vi.useFakeTimers()
    render(<App />)
    const firstPhoto = new File(['first'], 'first.jpg', { type: 'image/jpeg' })
    const secondPhoto = new File(['second'], 'second.jpg', { type: 'image/jpeg' })

    fireEvent.change(screen.getByLabelText('Local media files'), {
      target: { files: [firstPhoto, secondPhoto] },
    })
    fireEvent.change(screen.getByRole('spinbutton', { name: 'Photo duration for first.jpg' }), {
      target: { value: '0.5' },
    })
    fireEvent.change(screen.getByRole('spinbutton', { name: 'Photo duration for second.jpg' }), {
      target: { value: '0.5' },
    })

    fireEvent.click(screen.getByRole('button', { name: 'Select clip 1: first.jpg' }))
    fireEvent.click(screen.getByRole('button', { name: 'Play edit' }))
    act(() => {
      vi.advanceTimersByTime(600)
    })
    expect(screen.getByRole('heading', { name: 'second.jpg' })).toBeInTheDocument()

    act(() => {
      vi.advanceTimersByTime(600)
    })
    expect(screen.getByRole('button', { name: 'Play edit' })).toBeInTheDocument()
  })
})
