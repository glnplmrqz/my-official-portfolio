import '../loading.css';

export default function Loading() {
  return (
    <div className="loading-screen" role="status" aria-label="Loading portfolio">
      <div className="loader" aria-hidden="true">
        <svg viewBox="0 0 80 80">
          <circle r="32" cy="40" cx="40" id="test"></circle>
        </svg>
      </div>

      <div className="loader triangle" aria-hidden="true">
        <svg viewBox="0 0 86 80">
          <polygon points="43 8 79 72 7 72"></polygon>
        </svg>
      </div>

      <div className="loader" aria-hidden="true">
        <svg viewBox="0 0 80 80">
          <rect height="64" width="64" y="8" x="8"></rect>
        </svg>
      </div>
      <span className="visually-hidden">Loading portfolio...</span>
    </div>
  );
}