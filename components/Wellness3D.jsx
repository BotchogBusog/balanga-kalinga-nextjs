export default function Wellness3D() {
  return (
    <div className="wellness-3d" aria-hidden="true">
      <div className="wellness-3d-orbit wellness-3d-orbit-back" />
      <div className="wellness-3d-orbit wellness-3d-orbit-front" />
      <div className="wellness-3d-orb" />
      <div className="wellness-3d-card wellness-3d-card-back">
        <span className="wellness-3d-card-dot" />
        <span className="wellness-3d-card-line" />
        <span className="wellness-3d-card-line wellness-3d-card-line-short" />
      </div>
      <div className="wellness-3d-card wellness-3d-card-front">
        <span className="wellness-3d-check">✓</span>
        <span>
          <strong>Small steps count</strong>
          <small>Your well-being matters</small>
        </span>
      </div>
    </div>
  );
}
