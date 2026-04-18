import React, { useState } from 'react';

export default function SearchBar({ addSong }) {
  const [url, setUrl] = useState('');

  return (
    <div className="search-bar">
      <input
        placeholder="Paste YouTube link..."
        value={url}
        onChange={(e) => setUrl(e.target.value)}
      />

      <button
        onClick={() => {
          addSong(url);
          setUrl('');
        }}
      >
        Add
      </button>
    </div>
  );
}
