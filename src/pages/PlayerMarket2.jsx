import React, { useState } from 'react';
import './PlayerMarket2.css';
import sportbitVideo from '../assets/sportbit_dot_black.json';
import Lottie from 'lottie-react';

const players = [
  {
    id: 1,
    name: 'Leo Messi',
    sport: 'Football',
    role: 'Forward',
    age: 36,
    price: 5000000,
    rating: 9.8,
  },
  {
    id: 2,
    name: 'Virat Kohli',
    sport: 'Cricket',
    role: 'Batsman',
    age: 35,
    price: 4500000,
    rating: 9.3,
  },
  {
    id: 3,
    name: 'Neymar Jr',
    sport: 'Football',
    role: 'Midfielder',
    age: 32,
    price: 4000000,
    rating: 9.1,
  },
  {
    id: 4,
    name: 'Jasprit Bumrah',
    sport: 'Cricket',
    role: 'Bowler',
    age: 30,
    price: 3800000,
    rating: 8.8,
  },
  
];

const PlayerMarketplace = () => {
  const [sportFilter, setSportFilter] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [ageFilter, setAgeFilter] = useState(40);
  const [priceFilter, setPriceFilter] = useState(5000000);
  const [ratingFilter, setRatingFilter] = useState(0);

  const filteredPlayers = players.filter((player) => {
    return (
      (sportFilter === '' || player.sport === sportFilter) &&
      (roleFilter === '' || player.role === roleFilter) &&
      player.age <= ageFilter &&
      player.price <= priceFilter &&
      player.rating >= ratingFilter
    );
  });

  return (
    <div className="marketplace">
      <header className="market-header">
        {/* <div className="logo">🏅 SportBit</div> */}
        <div className="logo">
                  <div style={{ width: 130, height: 130 }}>
                    <Lottie animationData={sportbitVideo} loop={true} />
                  </div>
                </div>
        <a href="/" className="home-btn">Home</a>
      </header>

      <div className="filters">
        <select onChange={(e) => setSportFilter(e.target.value)}>
          <option value="">All Sports</option>
          <option value="Football">Football</option>
          <option value="Cricket">Cricket</option>
        </select>

        <select onChange={(e) => setRoleFilter(e.target.value)}>
          <option value="">All Roles</option>
          <option value="Forward">Forward</option>
          <option value="Midfielder">Midfielder</option>
          <option value="Batsman">Batsman</option>
          <option value="Bowler">Bowler</option>
        </select>

        <label>
          Max Age:
          <input type="range" min="20" max="40" value={ageFilter} onChange={(e) => setAgeFilter(e.target.value)} />
          <span>{ageFilter}</span>
        </label>

        <label>
          Max Price:
          <input type="range" min="1000000" max="5000000" step="500000" value={priceFilter} onChange={(e) => setPriceFilter(e.target.value)} />
          <span>${(priceFilter / 1000000).toFixed(1)}M</span>
        </label>

        <label>
          Min Rating:
          <input type="range" min="0" max="10" step="0.1" value={ratingFilter} onChange={(e) => setRatingFilter(e.target.value)} />
          <span>{ratingFilter}</span>
        </label>
      </div>

      <div className="player-list">
        {filteredPlayers.map((player) => (
          <div className="player-card" key={player.id}>
            <h3>{player.name}</h3>
            <p><strong>Sport:</strong> {player.sport}</p>
            <p><strong>Role:</strong> {player.role}</p>
            <p><strong>Age:</strong> {player.age}</p>
            <p><strong>Price:</strong> ${(player.price / 1000000).toFixed(1)}M</p>
            <p><strong>Rating:</strong> {player.rating}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PlayerMarketplace;
