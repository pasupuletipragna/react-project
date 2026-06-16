import React from 'react';
import RepoCard from './RepoCard';
import './RepoList.css';

const RepoList = ({ repos }) => {
  if (!repos || repos.length === 0) {
    return (
      <div className="repos-container empty-repos animate-fade-in">
        <p className="empty-message">This user has no public repositories.</p>
      </div>
    );
  }

  // Sort by highest stars and take top 5
  const topRepos = [...repos]
    .sort((a, b) => b.stargazers_count - a.stargazers_count)
    .slice(0, 5);

  return (
    <div id="github-repos-section" className="repos-container">
      <h2 className="repos-title">Top Repositories ({topRepos.length})</h2>
      <div id="github-repos-grid" className="repos-grid">
        {topRepos.map((repo) => (
          <RepoCard key={repo.id} repo={repo} />
        ))}
      </div>
    </div>
  );
};

export default RepoList;
