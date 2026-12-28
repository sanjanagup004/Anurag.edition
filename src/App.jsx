import React, { useEffect, useRef, useState } from 'react';

/**
 * Paste every video ID from https://vimeo.com/user/257686424/folder/31814168 here.
 * For unlisted videos (URL has ?h=xxxx), put the hash in `hash`.
 * For public videos, leave `hash: ""`.
 */
const REELS = [
  { id: 'REPLACE_WITH_ID_1', hash: '', title: 'Reel 01' },
  { id: 'REPLACE_WITH_ID_2', hash: '', title: 'Reel 02' },
  { id: 'REPLACE_WITH_ID_3', hash: '', title: 'Reel 03' },
  { id: 'REPLACE_WITH_ID_4', hash: '', title: 'Reel 04' },
];

function buildVimeoUrl(id, hash) {
  const params = new URLSearchParams({
    background: '1',      // Disables player UI, enables autoplay + loop + mute
    controls: '0',        // Hides play/pause & playbar
    unmute_button: '0',   // Hides the unmute button
    autoplay: '1',
    loop: '1',
    muted: '1',
    autopause: '0',       // Allows multiple visible reels to play smoothly
    playsinline: '1',
    dnt: '1',             // Skips analytics overhead
  });

  if (hash) {
    return `https://player.vimeo.com/video/${id}?h=${encodeURIComponent(hash)}&${params.toString()}`;
  }
  return `https://player.vimeo.com/video/${id}?${params.toString()}`;
}

function ReelCard({ reel }) {
  const cardRef = useRef(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    // Only mount the iframe when near the viewport to prevent mobile/laptop lag
    const observer = new IntersectionObserver(
      ([entry]) => {
        setShouldLoad(entry.isIntersecting);
      },
      { rootMargin: '250px 0px', threshold: 0.01 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const isPlaceholder = reel.id.startsWith('REPLACE_WITH_ID');

  return (
    <article ref={cardRef} className="reel-card">
      <div className="reel-frame">
        {isPlaceholder ? (
          <div className="reel-placeholder">
            <span>{reel.title}</span>
            <small>Add Vimeo ID in src/App.jsx</small>
          </div>
        ) : shouldLoad ? (
          <iframe
            src={buildVimeoUrl(reel.id, reel.hash)}
            title={reel.title}
            allow="autoplay; fullscreen; picture-in-picture"
            loading="lazy"
            tabIndex={-1}
          />
        ) : (
          <div className="reel-skeleton" aria-hidden="true" />
        )}
        {/* Transparent shield blocks accidental tap overlays/hover buttons */}
        <div className="reel-shield" aria-hidden="true" />
      </div>
      {reel.title && <p className="reel-title">{reel.title}</p>}
    </article>
  );
}

export default function App() {
  return (
    <div className="page">
      <header className="header">
        <h1 className="brand">Anurag.edition</h1>
        <p className="tagline">Reels &amp; Visual Edits</p>
      </header>

      <main className="content">
        <section className="reels-grid" aria-label="Reels gallery">
          {REELS.map((reel, index) => (
            <ReelCard key={`${reel.id}-${index}`} reel={reel} />
          ))}
        </section>
      </main>

      <footer className="footer">
        <p>© {new Date().getFullYear()} Anurag.edition</p>
      </footer>
    </div>
  );
}