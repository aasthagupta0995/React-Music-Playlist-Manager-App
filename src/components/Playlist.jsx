import React from 'react';
import SongItem from './SongItem';

export default function Playlist({
  songs,
  deleteSong,
  toggleFavorite,
  setCurrentVideo,
}) {
  return songs.map((song) => (
    <SongItem
      key={song.id}
      song={song}
      deleteSong={deleteSong}
      toggleFavorite={toggleFavorite}
      setCurrentVideo={setCurrentVideo}
    />
  ));
}
