import { useRef } from 'react'
import { MediaSelection } from './MediaSelection'
import { WelcomeSection } from './WelcomeSection'
import { useMediaSelection } from './useMediaSelection'

export function MediaWorkspace() {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const {
    mediaItems,
    selectionError,
    handleMediaSelection,
    moveMediaItem,
    removeMediaItem,
    setVideoDuration,
    setVideoDurationError,
    updateTrimStart,
    updateTrimEnd,
  } = useMediaSelection()

  return (
    <>
      <WelcomeSection onChooseMedia={() => fileInputRef.current?.click()} />
      <input
        ref={fileInputRef}
        className="visually-hidden"
        type="file"
        accept="image/*,video/*"
        multiple
        aria-label="Local media files"
        onChange={handleMediaSelection}
      />
      <MediaSelection
        items={mediaItems}
        error={selectionError}
        onMove={moveMediaItem}
        onRemove={removeMediaItem}
        onDurationLoaded={setVideoDuration}
        onDurationError={setVideoDurationError}
        onTrimStart={updateTrimStart}
        onTrimEnd={updateTrimEnd}
      />
    </>
  )
}
