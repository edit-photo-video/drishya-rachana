import { formatFileSize, type MediaItem } from './useMediaSelection'

type SelectedMediaListProps = {
  items: MediaItem[]
  onMove: (id: number, direction: -1 | 1) => void
  onRemove: (item: MediaItem) => void
}

type MediaItemRowProps = {
  item: MediaItem
  index: number
  isLast: boolean
  onMove: SelectedMediaListProps['onMove']
  onRemove: SelectedMediaListProps['onRemove']
}

function MediaItemRow({ item, index, isLast, onMove, onRemove }: MediaItemRowProps) {
  return (
    <li className="media-item">
      <span className="media-order" aria-label={`Position ${index + 1}`}>
        {String(index + 1).padStart(2, '0')}
      </span>
      <div className="media-preview">
        {item.kind === 'video' ? (
          <video src={item.previewUrl} muted preload="metadata" aria-hidden="true" />
        ) : (
          <img src={item.previewUrl} alt="" />
        )}
      </div>
      <div className="media-details">
        <span className="media-name" title={item.file.name}>
          {item.file.name}
        </span>
        <span className="media-description">
          {item.kind === 'video' ? 'Video' : 'Photo'} · {formatFileSize(item.file.size)}
        </span>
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

export function SelectedMediaList({ items, onMove, onRemove }: SelectedMediaListProps) {
  return (
    <ol className="media-list" aria-label="Selected media in edit order">
      {items.map((item, index) => (
        <MediaItemRow
          key={item.id}
          item={item}
          index={index}
          isLast={index === items.length - 1}
          onMove={onMove}
          onRemove={onRemove}
        />
      ))}
    </ol>
  )
}
