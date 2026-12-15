import { PreviewMediaLayer } from './PreviewMediaLayer'
import { TimelineStrip } from './TimelineStrip'
import type { EditPlayback } from './useEditPlayback'
import { formatDuration, getMediaDuration, type MediaItem } from './timeline'

type EditPreviewProps = {
  items: MediaItem[]
  selectedItemId: number | null
  timelineDuration: number | null
  playback: EditPlayback
  onPrepareVideoPreview: (id: number) => void
}

export function EditPreview({
  items,
  selectedItemId,
  timelineDuration,
  playback,
  onPrepareVideoPreview,
}: EditPreviewProps) {
  const item = playback.currentItem
  const duration = item ? getMediaDuration(item) : null
  const outgoing = playback.outgoingItem

  return (
    <section className="edit-preview" aria-label="Edit preview">
      <div className="preview-heading">
        <div>
          <div className="eyebrow">PREVIEW</div>
          <h2>{item?.file.name ?? 'Your edit'}</h2>
        </div>
        <span className="preview-duration" role="status">
          {timelineDuration === null
            ? 'Waiting for clip details'
            : `Estimated ${formatDuration(timelineDuration)}`}
        </span>
      </div>
      <div className="preview-frame">
        {item ? (
          <>
            {outgoing && (
              <PreviewMediaLayer
                key={outgoing.id}
                item={outgoing}
                opacity={1 - playback.transitionProgress}
                isOutgoing
                isPlaying={playback.isPlaying}
                registerVideoElement={playback.registerVideoElement}
                onVideoLoaded={playback.handleVideoLoaded}
                onVideoTimeUpdate={playback.handleVideoTimeUpdate}
                onVideoError={onPrepareVideoPreview}
                onPlaybackError={playback.handleVideoError}
                onRetryVideoPreview={onPrepareVideoPreview}
              />
            )}
            <PreviewMediaLayer
              key={item.id}
              item={item}
              opacity={outgoing ? playback.transitionProgress : 1}
              isOutgoing={false}
              isPlaying={playback.isPlaying}
              registerVideoElement={playback.registerVideoElement}
              onVideoLoaded={playback.handleVideoLoaded}
              onVideoTimeUpdate={playback.handleVideoTimeUpdate}
              onVideoError={onPrepareVideoPreview}
              onPlaybackError={playback.handleVideoError}
              onRetryVideoPreview={onPrepareVideoPreview}
            />
          </>
        ) : (
          <p className="preview-empty">Choose photos and videos to preview your edit.</p>
        )}
      </div>
      <div className="preview-controls">
        <div className="preview-buttons">
          <button
            className="preview-step"
            type="button"
            aria-label="Previous clip"
            disabled={playback.currentIndex <= 0}
            onClick={() => playback.stepSelection(-1)}
          >
            ‹
          </button>
          <button
            className="preview-play"
            type="button"
            disabled={!item}
            onClick={playback.togglePlayback}
          >
            {playback.isPlaying ? 'Pause edit' : 'Play edit'}
          </button>
          <button
            className="preview-step"
            type="button"
            aria-label="Next clip"
            disabled={playback.currentIndex < 0 || playback.currentIndex >= items.length - 1}
            onClick={() => playback.stepSelection(1)}
          >
            ›
          </button>
        </div>
        <span className="preview-time">
          {formatDuration(playback.elapsed)} / {duration === null ? '--' : formatDuration(duration)}
        </span>
      </div>
      {item && duration !== null && (
        <input
          className="preview-scrubber"
          type="range"
          min={0}
          max={duration}
          step={0.01}
          value={Math.min(playback.elapsed, duration)}
          aria-label={`Preview position for ${item.file.name}`}
          onChange={(event) => playback.seek(event.currentTarget.valueAsNumber)}
        />
      )}
      {playback.playbackError && (
        <p className="preview-error" role="alert">
          {playback.playbackError}
        </p>
      )}
      <TimelineStrip
        items={items}
        selectedItemId={selectedItemId}
        onSelectItem={playback.selectItem}
      />
      <p className="preview-note">
        Play the full edit in order. Crossfades blend the adjacent clips.
      </p>
    </section>
  )
}
