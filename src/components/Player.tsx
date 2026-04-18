import React from 'react';

export default function Player({ videoId }) {
  if (!videoId) return <p>Select a song ▶️</p>;

  return (
    <div className="player">
      <iframe
        width="100%"
        height="250"
        src={`https://www.youtube.com/embed/${videoId}`}
        title="YouTube player"
        allowFullScreen
      />
    </div>
  );
}
