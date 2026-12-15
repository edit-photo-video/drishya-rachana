import { formatFileSize } from './useMediaSelection'
import { PhotoDurationControl } from './PhotoDurationControl'
import { TransitionControl } from './TransitionControl'
import type { MediaItem, TransitionType } from './timeline'
import { VideoTrimControls } from './VideoTrimControls'

type SelectedMediaListProps = {
  items: MediaItem[]
  onMove: (id: number, direction: -1 | 1) => void
  onRemove: (item: MediaItem) => void
  onDurationLoaded: (id: number, duration: number) => void
  onDurationError: (id: number) => void
  onTrimStart: (id: number, value: number) => void
  onTrimEnd: (id: number, value: number) => void
  onPhotoDurationChange: (id: number, duration: number) => void
  onTransitionChange: (id: number, transition: TransitionType) => void
  selectedItemId: number | null
  onSelectItem: (id: number) => void
}

type MediaItemRowProps = {
  item: MediaItem
  previousItem: MediaItem | null
  index: number
  isLast: boolean
  onMove: SelectedMediaListProps['onMove']
  onRemove: SelectedMediaListProps['onRemove']
  onDurationLoaded: SelectedMediaListProps['onDurationLoaded']
  onDurationError: SelectedMediaListProps['onDurationError']
  onTrimStart: SelectedMediaListProps['onTrimStart']
  onTrimEnd: SelectedMediaListProps['onTrimEnd']
  onPhotoDurationChange: SelectedMediaListProps['onPhotoDurationChange']
  onTransitionChange: SelectedMediaListProps['onTransitionChange']
  isSelected: boolean
  onSelectItem: SelectedMediaListProps['onSelectItem']
}

function MediaItemRow({
  item,
  previousItem,
  index,
  isLast,
  onMove,
  onRemove,
  onDurationLoaded,
  onDurationError,
  onTrimStart,
  onTrimEnd,
  onPhotoDurationChange,
  onTransitionChange,
  isSelected,
  onSelectItem,
}: MediaItemRowProps) {
  return (
    <li className={`media-item${isSelected ? ' is-selected' : ''}`} aria-current={isSelected}>
      <span className="media-order" aria-label={`Position ${index + 1}`}>
        {String(index + 1).padStart(2, '0')}
      </span>
      <div className="media-preview">
        {item.kind === 'video' ? (
          <video
            src={item.previewUrl}
            muted
            preload="metadata"
            aria-hidden="true"
            onLoadedMetadata={(event) => onDurationLoaded(item.id, event.currentTarget.duration)}
            onError={() => onDurationError(item.id)}
          />
        ) : (
          <img src={item.previewUrl} alt="" />
        )}
      </div>
      <div className="media-details">
        <button
          className="media-name"
          type="button"
          title={item.file.name}
          aria-pressed={isSelected}
          onClick={() => onSelectItem(item.id)}
        >
          {item.file.name}
        </button>
        <span className="media-description">
          {item.kind === 'video' ? 'Video' : `Photo · ${item.photoDuration.toFixed(1)} s`} ·{' '}
          {formatFileSize(item.file.size)}
        </span>
        {item.kind === 'photo' && (
          <PhotoDurationControl item={item} onChange={onPhotoDurationChange} />
        )}
        {item.kind === 'video' && (
          <VideoTrimControls item={item} onTrimStart={onTrimStart} onTrimEnd={onTrimEnd} />
        )}
        {previousItem && (
          <TransitionControl
            item={item}
            previousItem={previousItem}
            onChange={onTransitionChange}
          />
        )}
      </div>
      <div className="media-actions">
        <button
          className="media-action"
          type="button"
          aria-label={`Move ${item.file.name} up`}
          disabled={index === 0}
          onClick={() => onMove(item.id, -1)}
        >
          ↑
        </button>
        <button
          className="media-action"
          type="button"
          aria-label={`Move ${item.file.name} down`}
          disabled={isLast}
          onClick={() => onMove(item.id, 1)}
        >
          ↓
        </button>
        <button
          className="media-action remove-media"
          type="button"
          aria-label={`Remove ${item.file.name}`}
          onClick={() => onRemove(item)}
        >
          ×
        </button>
      </div>
    </li>
  )
}

export function SelectedMediaList({
  items,
  onMove,
  onRemove,
  onDurationLoaded,
  onDurationError,
  onTrimStart,
  onTrimEnd,
  onPhotoDurationChange,
  onTransitionChange,
  selectedItemId,
  onSelectItem,
}: SelectedMediaListProps) {
  return (
    <ol className="media-list" aria-label="Selected media in edit order">
      {items.map((item, index) => (
        <MediaItemRow
          key={item.id}
          item={item}
          previousItem={items[index - 1] ?? null}
          index={index}
          isLast={index === items.length - 1}
          onMove={onMove}
          onRemove={onRemove}
          onDurationLoaded={onDurationLoaded}
          onDurationError={onDurationError}
          onTrimStart={onTrimStart}
          onTrimEnd={onTrimEnd}
          onPhotoDurationChange={onPhotoDurationChange}
          onTransitionChange={onTransitionChange}
          isSelected={selectedItemId === item.id}
          onSelectItem={onSelectItem}
        />
      ))}
    </ol>
  )
}
