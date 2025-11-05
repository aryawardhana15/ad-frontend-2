import React, { useEffect, useState } from 'react';
import useWatchlistStore from '/src/store/store.js';

const WatchlistDisplay = ({ title = "Daftar Saya", watchlist: propWatchlist, onRemove }) => {
  const { watchlist, getWatchlistByUser, removeFromWatchlist, userId } = useWatchlistStore();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!propWatchlist) {
      const currentUserId = userId || localStorage.getItem("userId");
      if (currentUserId) {
        setLoading(true);
        getWatchlistByUser(currentUserId).finally(() => setLoading(false));
      }
    }
  }, [propWatchlist, userId, getWatchlistByUser]);

  const listToShow = propWatchlist || watchlist;
  const handleRemove = onRemove || removeFromWatchlist;

  if (loading) {
    return (
      <section className="watchlist-page">
        <h2 className="watchlist-title">{title}</h2>
        <p style={{ color: 'white', marginTop: '2rem' }}>Memuat data...</p>
      </section>
    );
  }

  if (!listToShow || listToShow.length === 0) {
    return (
      <section className="watchlist-page">
        <h2 className="watchlist-title">{title}</h2>
        <div style={{ 
          color: 'white', 
          marginTop: '2rem',
          padding: '2rem',
          textAlign: 'center'
        }}>
          <p style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>
            Daftar Anda masih kosong
          </p>
          <p style={{ fontSize: '0.9rem', color: '#999' }}>
            Klik film di halaman utama dan tambahkan ke daftar untuk melihatnya di sini
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="watchlist-page">
      <h2 className="watchlist-title">{title}</h2>
      <div className="watchlist-grid">
        {listToShow.map((movie) => (
          <div key={movie.id} className="watchlist-card">
            <div className="poster-wrapper">
              <img src={movie.src} alt={movie.alt} className="poster-img" />
              {movie.tag && (
                <span className={`tag ${movie.tag === "Top 10" ? "top10" : "new"}`}>
                  {movie.tag}
                </span>
              )}
            </div>
            <button onClick={() => handleRemove(movie.id)} className="remove-button">
              Hapus
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WatchlistDisplay;
