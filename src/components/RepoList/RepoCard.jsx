import React from 'react';
import { Star, Code, ExternalLink } from 'lucide-react';
import './RepoCard.css';

// Colors for common programming languages
const languageColors = {
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  HTML: '#e34c26',
  CSS: '#563d7c',
  Python: '#3572A5',
  Java: '#b07219',
  Go: '#00ADD8',
  C: '#555555',
  'C++': '#f34b7d',
  'C#': '#178600',
  Ruby: '#701516',
  PHP: '#4F5D95',
  Rust: '#dea584',
  Swift: '#F05138',
  Kotlin: '#A97BFF',
  Dart: '#00B4AB',
  Shell: '#89e051',
  Vue: '#41b883',
  React: '#61dafb'
};

const RepoCard = ({ repo }) => {
  const { name, description, stargazers_count, language, html_url } = repo;

  // Determine dot color based on language
  const dotColor = language && languageColors[language] ? languageColors[language] : '#858585';

  return (
    <div className="repo-card animate-fade-in">
      <div className="repo-card-header">
        <h3 className="repo-name" title={name}>{name}</h3>
        <a
          href={html_url}
          target="_blank"
          rel="noopener noreferrer"
          className="repo-link"
          aria-label={`View ${name} on GitHub`}
        >
          <ExternalLink size={16} />
        </a>
      </div>

      <p className="repo-desc">{description || "No description provided."}</p>

      <div className="repo-details">
        {language && (
          <div className="repo-lang">
            <span className="lang-dot" style={{ backgroundColor: dotColor }}></span>
            <span className="lang-text">{language}</span>
          </div>
        )}
        
        <div className="repo-stars">
          <Star size={16} className="star-icon" />
          <span>{stargazers_count.toLocaleString()}</span>
        </div>
      </div>
    </div>
  );
};

export default RepoCard;
