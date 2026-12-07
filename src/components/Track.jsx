/**
 * The mixtape grammar: every section is a track. The spine on the left is
 * written in marker and sticks while you scroll through the track.
 */
export function Spine({ no, title }) {
  return (
    <div className="spine" aria-hidden="true">
      <div className="spine__label">
        <span className="spine__no">{no}</span>
        <span className="spine__title">{title}</span>
      </div>
    </div>
  );
}

export function Track({ id, no, title, tone = 'lavender', label, children }) {
  return (
    <section id={id} className={`track tone-${tone}`} aria-label={label ?? title}>
      <Spine no={no} title={title} />
      <div className="track__body">{children}</div>
    </section>
  );
}
