export default function AmbientBackdrop() {
  return (
    <div className="ambient-backdrop" aria-hidden="true">
      <span className="ambient-orb ambient-orb-one" />
      <span className="ambient-orb ambient-orb-two" />
      <span className="ambient-orb ambient-orb-three" />
      <div className="ambient-bars">{Array.from({ length: 24 }, (_, index) => <span key={index} />)}</div>
    </div>
  )
}
