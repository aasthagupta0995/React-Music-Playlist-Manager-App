import { useState } from 'react';
import Playlist from './components/Playlist';
import SearchBar from './components/SearchBar.jsx';
import Player from './components/Player.tsx';
import useLocalStorage from './hooks/useLocalStorage';
import './App.css';

export default function App() {
  const [songs, setSongs] = useLocalStorage('songs', []);
  const [search, setSearch] = useState('');
  const [currentVideo, setCurrentVideo] = useState(null);

  const extractVideoId = (url) => {
    const regExp = /(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&]+)/;
    const match = url.match(regExp);
    return match ? match[1] : null;
  };

  const addSong = (url) => {
    const videoId = extractVideoId(url);
    if (!videoId) return alert('Invalid YouTube link');

    const newSong = {
      id: Date.now(),
      title: 'YouTube Song',
      videoId,
      favorite: false,
    };

    setSongs([newSong, ...songs]);
  };

  const deleteSong = (id) => {
    setSongs(songs.filter((s) => s.id !== id));
  };

  const toggleFavorite = (id) => {
    setSongs(
      songs.map((s) => (s.id === id ? { ...s, favorite: !s.favorite } : s))
    );
  };

  return (
    <div className="container">
      <h1>🎧 YouTube Playlist</h1>

      <SearchBar addSong={addSong} />

      <Player videoId={currentVideo} />

      <Playlist
        songs={songs}
        deleteSong={deleteSong}
        toggleFavorite={toggleFavorite}
        setCurrentVideo={setCurrentVideo}
      />
    </div>
  );
}
