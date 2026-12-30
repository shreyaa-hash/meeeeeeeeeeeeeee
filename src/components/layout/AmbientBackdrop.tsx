export function AmbientBackdrop() {
  return (
    <div className="rn-backdrop" aria-hidden="true">
      <div className="rn-backdrop-glow rn-backdrop-glow--primary" />
      <div className="rn-backdrop-glow rn-backdrop-glow--secondary" />
      <div className="rn-backdrop-grid" />
      <div className="rn-backdrop-grain" />
    </div>
  );
}
