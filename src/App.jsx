import React, { useState } from 'react';
import SearchInput from './components/SearchInput/SearchInput';
import UserProfile from './components/UserProfile/UserProfile';
import RepoList from './components/RepoList/RepoList';
import Loader from './components/Loader/Loader';
import ErrorState from './components/ErrorState/ErrorState';
import { Code2, Sparkles, Terminal } from 'lucide-react';
import Github from './components/icons/Github';
import './App.css';

function App() {
  const [userData, setUserData] = useState(null);
  const [reposData, setReposData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null); // { type: 'not_found' | 'rate_limit' | 'network' | 'general', message: string }
  const [searched, setSearched] = useState(false);

  const handleSearch = async (username) => {
    setLoading(true);
    setError(null);
    setUserData(null);
    setReposData(null);
    setSearched(false);

    try {
      // 1. Fetch User Profile
      const userResponse = await fetch(`https://api.github.com/users/${username}`);
      
      if (userResponse.status === 404) {
        setError({ type: 'not_found' });
        setSearched(true);
        setLoading(false);
        return;
      }
      
      if (userResponse.status === 403 || userResponse.status === 429) {
        setError({ type: 'rate_limit' });
        setSearched(true);
        setLoading(false);
        return;
      }

      if (!userResponse.ok) {
        throw new Error(`Profile request failed with status ${userResponse.status}`);
      }

      const user = await userResponse.json();

      // 2. Fetch Repositories
      const reposResponse = await fetch(`https://api.github.com/users/${username}/repos`);
      
      if (reposResponse.status === 403 || reposResponse.status === 429) {
        setError({ type: 'rate_limit' });
        setSearched(true);
        setLoading(false);
        return;
      }

      if (!reposResponse.ok) {
        throw new Error(`Repositories request failed with status ${reposResponse.status}`);
      }

      const repos = await reposResponse.json();

      setUserData(user);
      setReposData(repos);
      setSearched(true);
    } catch (err) {
      console.error("API Fetch Error:", err);
      if (!navigator.onLine) {
        setError({ type: 'network' });
      } else {
        setError({ 
          type: 'general', 
          message: err.message || "Could not complete the search. Please try again." 
        });
      }
      setSearched(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <header className="header">
        <div className="logo-container">
          <Github className="github-logo" size={32} />
          <div className="logo-divider"></div>
          <Code2 className="code-logo" size={28} />
        </div>
        <h1>GitHub DevScope</h1>
        <p>Analyze profiles and discover top repositories instantly</p>
      </header>

      <SearchInput onSearch={handleSearch} isLoading={loading} />

      {/* Loading State */}
      {loading && <Loader />}

      {/* Error State */}
      {error && !loading && (
        <ErrorState type={error.type} message={error.message} />
      )}

      {/* Landing State (Not searched, not loading, no error) */}
      {!searched && !loading && !error && (
        <div className="landing-container animate-slide-up">
          <div className="landing-card">
            <div className="landing-icon-grid">
              <div className="icon-badge badge-purple">
                <Terminal size={24} />
              </div>
              <div className="icon-badge badge-teal">
                <Sparkles size={24} />
              </div>
            </div>
            <h2>Search and Explore</h2>
            <p>
              Enter a GitHub username above to discover public profile details, 
              view followers, check repository counts, and scan their top 5 repositories 
              ranked by stargazers.
            </p>
            <div className="features-list">
              <div className="feature-item">
                <div className="feature-bullet">•</div>
                <span>Glassmorphic dashboard panels</span>
              </div>
              <div className="feature-item">
                <div className="feature-bullet">•</div>
                <span>Star-ranked repository grid</span>
              </div>
              <div className="feature-item">
                <div className="feature-bullet">•</div>
                <span>Responsive mobile-first layout</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Results State */}
      {searched && userData && !loading && !error && (
        <main className="main-content">
          <UserProfile user={userData} />
          <RepoList repos={reposData} />
        </main>
      )}

      <footer className="footer">
        <p>
          Designed & Built for React Assessment. Powered by the{' '}
          <a href="https://docs.github.com/en/rest" target="_blank" rel="noopener noreferrer">
            GitHub REST API
          </a>.
        </p>
      </footer>
    </div>
  );
}

export default App;
