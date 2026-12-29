import { useEffect } from 'react';
import '../loading.css';

export default function Loading({
  imageSrc = '/images/chibi.png',
}) {

  return (
    <div className="coding-loader-screen">
      <div className="loader-scene">
        <div className="scene-glow" />
        <div className="floor-ring" />

        <div className="code-bubble">&lt;/&gt;</div>
        <span className="star star-left">★</span>
        <span className="star star-right">★</span>
        <span className="burst burst-1" />
        <span className="burst burst-2" />
        <span className="burst burst-3" />

        <img
          src={imageSrc}
          alt="Loading character"
          className="chibi-avatar"
        />
      </div>
    </div>
  );
}