type WelcomeSectionProps = {
  onChooseMedia: () => void
}

export function WelcomeSection({ onChooseMedia }: WelcomeSectionProps) {
  return (
    <section className="welcome">
      <div className="eyebrow">YOUR CREATIVE WORKSPACE</div>
      <h1>
        Make a story
        <br />
        <em>worth watching.</em>
      </h1>
      <p className="intro">
        Bring your photos and videos together. Shape the moments, set the pace, and make the final
        cut yours.
      </p>
      <button className="primary-button" type="button" onClick={onChooseMedia}>
        <span aria-hidden="true">＋</span> Choose photos and videos
      </button>
      <p className="setup-note">
        Selections last for this workspace session. Your originals stay on this device and are never
        modified.
      </p>
    </section>
  )
}
