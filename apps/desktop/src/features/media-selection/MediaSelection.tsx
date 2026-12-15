import { SelectedMediaList } from './SelectedMediaList'
import type { MediaItem, TransitionType } from './timeline'

type MediaSelectionProps = {
  items: MediaItem[]
  error: string
  onMove: (id: number, direction: -1 | 1) => void
  onRemove: (item: MediaItem) => void
  onDurationLoaded: (id: number, duration: number) => void
  onDurationError: (id: number) => void
  onTrimStart: (id: number, value: number) => void
  onTrimEnd: (id: number, value: number) => void
  onTransitionChange: (id: number, transition: TransitionType) => void
  selectedItemId: number | null
  onSelectItem: (id: number) => void
  onPhotoDurationChange: (id: number, duration: number) => void
}

function EmptyMediaState() {
  return (
    <div className="empty-media">
      <span className="empty-media-icon" aria-hidden="true">
        ▧
      </span>
      <p>Select photos or video clips to start building your edit.</p>
    </div>
  )
}

export function MediaSelection({
  items,
  error,
  onMove,
  onRemove,
  onDurationLoaded,
  onDurationError,
  onTrimStart,
  onTrimEnd,
  onTransitionChange,
  selectedItemId,
  onSelectItem,
  onPhotoDurationChange,
}: MediaSelectionProps) {
  return (
    <section className="media-section" aria-labelledby="media-heading">
      <div className="media-section-heading">
        <div>
          <div className="eyebrow">EDIT ORDER</div>
          <h2 id="media-heading">Your media</h2>
        </div>
        <span className="media-count" aria-live="polite">
          {items.length} {items.length === 1 ? 'item' : 'items'}
        </span>
      </div>
      {error && (
        <p className="selection-error" role="alert">
          {error}
        </p>
      )}
      {items.length === 0 ? (
        <EmptyMediaState />
      ) : (
        <SelectedMediaList
          items={items}
          onMove={onMove}
          onRemove={onRemove}
          onDurationLoaded={onDurationLoaded}
          onDurationError={onDurationError}
          onTrimStart={onTrimStart}
          onTrimEnd={onTrimEnd}
          onPhotoDurationChange={onPhotoDurationChange}
          onTransitionChange={onTransitionChange}
          selectedItemId={selectedItemId}
          onSelectItem={onSelectItem}
        />
      )}
    </section>
  )
}
