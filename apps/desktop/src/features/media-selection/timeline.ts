export const DEFAULT_PHOTO_DURATION_SECONDS = 3
export const CROSSFADE_DURATION_SECONDS = 0.5

export type MediaKind = 'photo' | 'video'
export type TransitionType = 'cut' | 'crossfade'
export type VideoPreviewStatus = 'native' | 'converting' | 'converted' | 'failed'

export type MediaItem = {
  id: number
  file: File
  kind: MediaKind
  previewUrl: string
  previewStatus: VideoPreviewStatus
  previewError: string | null
  photoDuration: number
  duration: number | null
  trimStart: number
  trimEnd: number | null
  durationError: boolean
  transitionBefore: TransitionType
}

export function getMediaDuration(item: MediaItem) {
  if (item.kind === 'photo') return item.photoDuration
  if (item.duration === null || item.trimEnd === null) return null

  return Math.max(0, item.trimEnd - item.trimStart)
}

export function canCrossfade(previous: MediaItem, next: MediaItem) {
  const previousDuration = getMediaDuration(previous)
  const nextDuration = getMediaDuration(next)
  const minimumDuration = CROSSFADE_DURATION_SECONDS * 2

  return (
    previousDuration !== null &&
    nextDuration !== null &&
    previousDuration >= minimumDuration &&
    nextDuration >= minimumDuration
  )
}

export function normalizeTransitions(items: MediaItem[]) {
  return items.map((item, index) => {
    const previous = items[index - 1]

    if (!previous && item.transitionBefore !== 'cut') {
      return { ...item, transitionBefore: 'cut' as const }
    }

    if (previous && item.transitionBefore === 'crossfade' && !canCrossfade(previous, item)) {
      return { ...item, transitionBefore: 'cut' as const }
    }

    return item
  })
}

export function getTimelineDuration(items: MediaItem[]) {
  const durations = items.map(getMediaDuration)
  if (durations.some((duration) => duration === null)) return null

  const totalDuration = durations.reduce<number>((total, duration) => total + (duration ?? 0), 0)
  const transitionsDuration =
    items.filter((item, index) => index > 0 && item.transitionBefore === 'crossfade').length *
    CROSSFADE_DURATION_SECONDS

  return Math.max(0, totalDuration - transitionsDuration)
}

export function formatDuration(seconds: number) {
  return `${seconds.toFixed(2)} s`
}
