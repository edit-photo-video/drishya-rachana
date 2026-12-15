import { useEffect, useRef, useState, type ChangeEvent } from 'react'

export type MediaKind = 'photo' | 'video'

export type MediaItem = {
  id: number
  file: File
  kind: MediaKind
  previewUrl: string
  duration: number | null
  trimStart: number
  trimEnd: number | null
  durationError: boolean
}

const MIN_TRIM_DURATION = 0.01

export function formatFileSize(size: number) {
  if (size < 1024) return `${size} B`

  const units = ['KB', 'MB', 'GB', 'TB']
  let value = size / 1024
  let unitIndex = 0

  while (value >= 1024 && unitIndex < units.length - 1) {
    value /= 1024
    unitIndex += 1
  }

  return `${value.toFixed(value < 10 ? 1 : 0)} ${units[unitIndex]}`
}

export function useMediaSelection() {
  const [mediaItems, setMediaItems] = useState<MediaItem[]>([])
  const [selectionError, setSelectionError] = useState('')
  const nextId = useRef(0)
  const previewUrls = useRef(new Set<string>())

  useEffect(
    () => () => {
      previewUrls.current.forEach((url) => URL.revokeObjectURL(url))
    },
    [],
  )

  function handleMediaSelection(event: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.currentTarget.files ?? [])
    const supportedFiles = files.filter(
      (file) => file.size > 0 && (file.type.startsWith('image/') || file.type.startsWith('video/')),
    )
    const newItems = supportedFiles.map((file) => {
      const previewUrl = URL.createObjectURL(file)
      previewUrls.current.add(previewUrl)
      const kind: MediaKind = file.type.startsWith('video/') ? 'video' : 'photo'

      return {
        id: nextId.current++,
        file,
        kind,
        previewUrl,
        duration: null,
        trimStart: 0,
        trimEnd: null,
        durationError: false,
      }
    })

    setMediaItems((currentItems) => [...currentItems, ...newItems])
    setSelectionError(
      supportedFiles.length === files.length
        ? ''
        : 'Some files were skipped. Choose non-empty photo or video files.',
    )
    event.currentTarget.value = ''
  }

  function moveMediaItem(id: number, direction: -1 | 1) {
    setMediaItems((currentItems) => {
      const index = currentItems.findIndex((item) => item.id === id)
      const destination = index + direction

      if (index < 0 || destination < 0 || destination >= currentItems.length) {
        return currentItems
      }

      const reordered = [...currentItems]
      const [item] = reordered.splice(index, 1)

      if (!item) return currentItems

      reordered.splice(destination, 0, item)
      return reordered
    })
  }

  function removeMediaItem(item: MediaItem) {
    URL.revokeObjectURL(item.previewUrl)
    previewUrls.current.delete(item.previewUrl)
    setMediaItems((currentItems) => currentItems.filter(({ id }) => id !== item.id))
  }

  function setVideoDuration(id: number, duration: number) {
    if (!Number.isFinite(duration) || duration <= 0) {
      setVideoDurationError(id)
      return
    }

    setMediaItems((currentItems) =>
      currentItems.map((item) =>
        item.id === id ? { ...item, duration, trimEnd: duration, durationError: false } : item,
      ),
    )
  }

  function setVideoDurationError(id: number) {
    setMediaItems((currentItems) =>
      currentItems.map((item) => (item.id === id ? { ...item, durationError: true } : item)),
    )
  }

  function updateTrimStart(id: number, value: number) {
    if (!Number.isFinite(value)) return

    setMediaItems((currentItems) =>
      currentItems.map((item) => {
        if (item.id !== id || item.duration === null || item.trimEnd === null) return item

        const minimumDuration = Math.min(MIN_TRIM_DURATION, item.duration)
        const latestStart = Math.max(0, item.trimEnd - minimumDuration)
        return { ...item, trimStart: Math.min(Math.max(value, 0), latestStart) }
      }),
    )
  }

  function updateTrimEnd(id: number, value: number) {
    if (!Number.isFinite(value)) return

    setMediaItems((currentItems) =>
      currentItems.map((item) => {
        if (item.id !== id || item.duration === null) return item

        const minimumDuration = Math.min(MIN_TRIM_DURATION, item.duration)
        const earliestEnd = Math.min(item.duration, item.trimStart + minimumDuration)
        return { ...item, trimEnd: Math.max(earliestEnd, Math.min(value, item.duration)) }
      }),
    )
  }

  return {
    mediaItems,
    selectionError,
    handleMediaSelection,
    moveMediaItem,
    removeMediaItem,
    setVideoDuration,
    setVideoDurationError,
    updateTrimStart,
    updateTrimEnd,
  }
}
