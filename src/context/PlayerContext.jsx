// src/context/PlayerContext.js
import React, { createContext, useState } from 'react';

export const PlayerContext = createContext();

export const PlayerProvider = ({ children }) => {
  const [marketplacePlayers, setMarketplacePlayers] = useState([]);
  const [clubPlayers, setClubPlayers] = useState([]);

  const sellPlayer = (player) => {
    setMarketplacePlayers(prev => [...prev, player]);
  };

  return (
    <PlayerContext.Provider value={{ clubPlayers, setClubPlayers,marketplacePlayers, sellPlayer }}>
      {children}
    </PlayerContext.Provider>
  );
};
