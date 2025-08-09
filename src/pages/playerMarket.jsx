import React, { useState, useEffect } from 'react';
import './playerMarket.css';
import { motion, AnimatePresence } from 'framer-motion';
// import FullProfileModal from './FullProfileModal';
import { Sun, Moon } from 'lucide-react';
import VantaDot from "../components/vantaDot"; 

const generatePlayers = (count = 60) => {
  const positions = ['Forward', 'Midfielder', 'Defender', 'Goalkeeper'];
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    name: `Player ${i + 1}`,
    position: positions[i % positions.length],
    age: 18 + (i % 15),
    nationality: ['Spain','Brazil','Germany','India','Argentina'][i % 5],
    rating: 70 + (i % 30),
    value: `${50 + i}L`,
    tags: ['Fast','Skilled','Leader','Aggressive','Tactical']
      .sort(() => 0.5 - Math.random())
      .slice(0, 3),
    image: `https://randomuser.me/api/portraits/${
      i % 2 === 0 ? 'men' : 'women'
    }/${(i % 100) + 1}.jpg`,
  }));
};

const PlayerMarketplace = () => {
  const [players] = useState(generatePlayers());
  const [favIds, setFavIds] = useState([]);
  const [theme, setTheme] = useState('light');
  const [category, setCategory] = useState('All');
  const [sortBy, setSortBy] = useState('Name');
  const [showCount, setShowCount] = useState(12);
  const [selectedPlayer, setSelectedPlayer] = useState(null);

  const filtered = players
    .filter(p => category === 'All' || p.position === category)
    .sort((a, b) => {
      if (sortBy === 'Name') return a.name.localeCompare(b.name);
      if (sortBy === 'Rating') return b.rating - a.rating;
      if (sortBy === 'Age') return a.age - b.age;
      if (sortBy === 'Value') return parseInt(b.value) - parseInt(a.value);
      return 0;
    });

  const visible = filtered.slice(0, showCount);

  useEffect(() => {
    const handler = () => {
      if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 100) {
        setShowCount(prev => Math.min(filtered.length, prev + 6));
      }
    };
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, [filtered]);

  const toggleFav = id => {
    setFavIds(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  return (
    <div className={`marketplace-wrapper ${theme}`}>
      <div style={{ position: 'relative', height: '100vh', overflow: 'hidden' }}>
      <VantaDot />
      <header className="marketplace-header">
        <h1><span>SPORTBIT</span><br />
            Player Marketplace</h1>
        <div className="controls">
          <button onClick={() => setTheme(t => (t === 'light' ? 'dark' : 'light'))}>
            {theme === 'light' ? <Moon /> : <Sun />}
          </button>
          <select value={category} onChange={e => setCategory(e.target.value)}>
            {['All', 'Forward', 'Midfielder', 'Defender', 'Goalkeeper'].map(c => (
              <option key={c}>{c}</option>
            ))}
          </select>
          <select value={sortBy} onChange={e => setSortBy(e.target.value)}>
            {['Name', 'Rating', 'Age', 'Value'].map(s => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>
      </header>

      <motion.div
        layout
        className="player-grid"
        transition={{ duration: 0.4 }}
      >
        {visible.map(player => (
          <motion.div
            key={player.id}
            className="player-card"
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.03 }}
          >
            <img src={player.image} alt={player.name} />
            <h2>{player.name}</h2>
            <p>{player.position} • Age {player.age}</p>
            <p>⭐ {player.rating} • ₹{player.value}</p>
            <div className="tags">
              {player.tags.map((t, i) => <span key={i}>{t}</span>)}
            </div>
            <div className="actions">
              <button onClick={() => toggleFav(player.id)}>
                {favIds.includes(player.id) ? '★ Fav' : '☆ Add Fav'}
              </button>
              <button onClick={() => setSelectedPlayer(player)}>
                Buy Player
              </button>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {filtered.length > visible.length && (
        <motion.button
          className="load-more"
          onClick={() =>
            setShowCount(prev => Math.min(filtered.length, prev + 12))
          }
          whileHover={{ scale: 1.05 }}
        >
          Load More…
        </motion.button>
      )}

      <AnimatePresence>
        {selectedPlayer && (
          <FullProfileModal
            player={selectedPlayer}
            onClose={() => setSelectedPlayer(null)}
            onBuy={() => {
              alert(`❤️ Purchased ${selectedPlayer.name}!`);
              setSelectedPlayer(null);
            }}
          />
        )}
      </AnimatePresence>
    </div>
    </div>
  );
};

export default PlayerMarketplace;
