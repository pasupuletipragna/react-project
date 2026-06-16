import React from 'react';
import { MapPin, Users, BookOpen, ExternalLink, Building, Link as LinkIcon } from 'lucide-react';
import './UserProfile.css';

const UserProfile = ({ user }) => {
  if (!user) return null;

  const {
    avatar_url,
    name,
    login,
    bio,
    location,
    followers,
    following,
    public_repos,
    html_url,
    company,
    blog
  } = user;

  // Format large numbers (e.g., 1200 -> 1.2k)
  const formatStat = (num) => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1).replace(/\.0$/, '') + 'M';
    }
    if (num >= 1000) {
      return (num / 1000).toFixed(1).replace(/\.0$/, '') + 'k';
    }
    return num;
  };

  return (
    <div id="github-profile-card" className="profile-card animate-fade-in">
      <div className="profile-header">
        <div className="avatar-wrapper">
          <img src={avatar_url} alt={`${name || login}'s avatar`} className="profile-avatar" />
        </div>
        
        <h2 className="profile-fullname">{name || login}</h2>
        <a href={html_url} target="_blank" rel="noopener noreferrer" className="profile-username">
          @{login} <ExternalLink size={12} className="username-link-icon" />
        </a>
      </div>

      <p className="profile-bio">{bio || "This profile has no bio."}</p>

      <div className="profile-meta">
        {location && (
          <div className="meta-item">
            <MapPin size={18} className="meta-icon" />
            <span>{location}</span>
          </div>
        )}
        {company && (
          <div className="meta-item">
            <Building size={18} className="meta-icon" />
            <span>{company}</span>
          </div>
        )}
        {blog && (
          <div className="meta-item">
            <LinkIcon size={18} className="meta-icon" />
            <a href={blog.startsWith('http') ? blog : `https://${blog}`} target="_blank" rel="noopener noreferrer" className="meta-link">
              {blog.replace(/https?:\/\/(www\.)?/, '')}
            </a>
          </div>
        )}
      </div>

      <div className="profile-stats">
        <div className="stat-card">
          <span className="stat-value">{formatStat(followers)}</span>
          <span className="stat-label">Followers</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">{formatStat(following)}</span>
          <span className="stat-label">Following</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">{formatStat(public_repos)}</span>
          <span className="stat-label">Repos</span>
        </div>
      </div>

      <a
        id="github-profile-external-btn"
        href={html_url}
        target="_blank"
        rel="noopener noreferrer"
        className="github-profile-btn"
      >
        <span>View GitHub Profile</span>
        <ExternalLink size={16} />
      </a>
    </div>
  );
};

export default UserProfile;
