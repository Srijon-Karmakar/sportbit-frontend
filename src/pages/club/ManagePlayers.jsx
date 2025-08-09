import React, { useState } from 'react';
import ClubSidebar from '../../components/ClubSidebar';
import NmdHeader from '../../components/NmdHeader';
import './ManagePlayers.css';

const mockPlayers = [
  {
    id: 1,
    name: 'John Doe',
    position: 'Forward',
    age: 24,
    status: 'Active'
  },
  {
    id: 2,
    name: 'Alex Smith',
    position: 'Defender',
    age: 27,
    status: 'Injured'
  },
  {
    id: 3,
    name: 'Michael Johnson',
    position: 'Goalkeeper',
    age: 22,
    status: 'Active'
  },
];

const ManagePlayers = () => {
  const [search, setSearch] = useState('');

  const filteredPlayers = mockPlayers.filter(player =>
    player.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="dashboard-container">
      <ClubSidebar />
      <div className="main-content">
        <NmdHeader title='Manage Players' />

        <div className="manage-player-header">
          <h2>Manage Players</h2>
          <input
            type="text"
            placeholder="Search player by name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="players-grid">
          {filteredPlayers.map(player => (
            <div className="player-card" key={player.id}>
              <h3>{player.name}</h3>
              <p><strong>Position:</strong> {player.position}</p>
              <p><strong>Age:</strong> {player.age}</p>
              <p><strong>Status:</strong> {player.status}</p>
              <div className="player-actions">
                <button>View</button>
                <button>Edit</button>
                <button className="danger">Remove</button>
              </div>
            </div>
          ))}
          {filteredPlayers.length === 0 && (
            <p className="no-results">No players found</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ManagePlayers;
