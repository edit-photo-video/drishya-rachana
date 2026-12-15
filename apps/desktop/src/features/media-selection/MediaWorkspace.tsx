import { useEffect, useRef, useState } from 'react'
import { EditPreview } from './EditPreview'
import { MediaSelection } from './MediaSelection'
import { WelcomeSection } from './WelcomeSection'
import { useEditPlayback } from './useEditPlayback'
import { useMediaSelection } from './useMediaSelection'

export function MediaWorkspace() {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [selectedItemId, setSelectedItemId] = useState<number | null>(null)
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
    updatePhotoDuration,
    setTransitionBefore,
    timelineDuration,
    prepareVideoPreview,
  } = useMediaSelection()
  const playback = useEditPlayback(mediaItems, selectedItemId, setSelectedItemId)
  const { selectItem } = playback

  useEffect(() => {
    const firstItem = mediaItems[0]
    if (!firstItem) {
      if (selectedItemId !== null) selectItem(null)
    } else if (!mediaItems.some(({ id }) => id === selectedItemId)) {
      selectItem(firstItem.id)
    }
  }, [mediaItems, selectItem, selectedItemId])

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
      <div className="editor-workspace">
        <EditPreview
          items={mediaItems}
          selectedItemId={selectedItemId}
          timelineDuration={timelineDuration}
          playback={playback}
          onPrepareVideoPreview={prepareVideoPreview}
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
          onPhotoDurationChange={updatePhotoDuration}
          onTransitionChange={setTransitionBefore}
          selectedItemId={selectedItemId}
          onSelectItem={playback.selectItem}
        />
      </div>
    </>
  )
}
