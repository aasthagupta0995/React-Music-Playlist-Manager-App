import React from 'react';

export default function SongItem({
  song,
  deleteSong,
  toggleFavorite,
  setCurrentVideo,
}) {
  return (
    <div className="song">
      <span onClick={() => setCurrentVideo(song.videoId)}>▶ {song.title}</span>

      <div>
        <button onClick={() => toggleFavorite(song.id)}>⭐</button>
        <button onClick={() => deleteSong(song.id)}>🗑</button>
      </div>
    </div>
  );
}
