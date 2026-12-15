import {
  canCrossfade,
  CROSSFADE_DURATION_SECONDS,
  getMediaDuration,
  type MediaItem,
  type TransitionType,
} from './timeline'

type TransitionControlProps = {
  item: MediaItem
  previousItem: MediaItem
  onChange: (id: number, transition: TransitionType) => void
}

export function TransitionControl({ item, previousItem, onChange }: TransitionControlProps) {
  const crossfadeAvailable = canCrossfade(previousItem, item)
  const durationsReady = getMediaDuration(previousItem) !== null && getMediaDuration(item) !== null
  const hint = durationsReady
    ? 'Both clips need at least 1 second after trimming.'
    : 'Clip durations are still loading.'

  return (
    <div className="transition-control">
      <label htmlFor={`transition-${item.id}`}>Transition into {item.file.name}</label>
      <select
        id={`transition-${item.id}`}
        value={item.transitionBefore}
        onChange={(event) => {
          const value = event.currentTarget.value
          if (value === 'cut' || value === 'crossfade') onChange(item.id, value)
        }}
      >
        <option value="cut">Cut</option>
        <option value="crossfade" disabled={!crossfadeAvailable}>
          Crossfade · {CROSSFADE_DURATION_SECONDS.toFixed(1)} s
        </option>
      </select>
      {!crossfadeAvailable && <span className="transition-hint">{hint}</span>}
    </div>
  )
}
