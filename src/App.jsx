
import { useEffect, useState } from 'react';
import './App.css';

function App() {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch all pages of characters
  useEffect(() => {
    let allChars = [];
    let page = 1;
    let totalPages = 1;
    setLoading(true);
    setError(null);

    async function fetchAllPages() {
      try {
        // First request to get totalPages
        const firstRes = await fetch(`https://dragonball-api.com/api/characters?page=1`);
        const firstData = await firstRes.json();
        allChars = firstData.items || [];
        totalPages = firstData.meta?.totalPages || 1;

        if (totalPages > 1) {
          const promises = [];
          for (let p = 2; p <= totalPages; p++) {
            promises.push(fetch(`https://dragonball-api.com/api/characters?page=${p}`).then(r => r.json()));
          }
          const results = await Promise.all(promises);
          results.forEach(d => {
            if (d.items) allChars = allChars.concat(d.items);
          });
        }
        setCharacters(allChars);
      } catch (err) {
        setError('Failed to fetch all data.');
      } finally {
        setLoading(false);
      }
    }
    fetchAllPages();
  }, []);

  if (loading) return <div className="db-loading">Loading Dragon Ball characters...</div>;
  if (error) return <div className="db-error">{error}</div>;

  // Hover flip only; no click state

  return (
    <div className="db-bg">
      <header className="db-header">
        <h1 className="db-title">DRAGON BALL</h1>
      </header>
      <div className="db-grid">
        {characters.map((char) => (
          <div className="db-card db-box" key={char.id}>
            <div className="db-card-inner db-box-inner">
              <div className="db-card-front db-box-front">
                <img src={char.image} alt={char.name} className="db-img db-box-img db-img-shadow" />
                <h2 className="db-name db-box-name">{char.name}</h2>
                <ul className="db-stats db-box-stats">
                  <li><b>Race:</b> {char.race || 'Unknown'}</li>
                  <li><b>Ki:</b> {char.ki || 'Unknown'}</li>
                  <li><b>Affiliation:</b> {char.affiliation || 'Unknown'}</li>
                  <li><b>Origin Planet:</b> {char.originPlanet || 'Unknown'}</li>
                  <li><b>Gender:</b> {char.gender || 'Unknown'}</li>
                  <li><b>Status:</b> {char.status || 'Unknown'}</li>
                </ul>
              </div>
              <div className="db-card-back db-box-back">
                <p className="db-desc db-box-desc">{char.description || 'No description.'}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      <footer className="db-footer">
        <span className="db-heart">Made with <span style={{color:'#e25555',fontWeight:'bold'}}>&hearts;</span> by RAJ ARYAN</span>
      </footer>
    </div>
  );
}

export default App;
