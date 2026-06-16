import React from 'react';
import { UserX, AlertTriangle, WifiOff, AlertCircle } from 'lucide-react';
import './ErrorState.css';

const ErrorState = ({ type = 'general', message }) => {
  const getErrorContent = () => {
    switch (type) {
      case 'not_found':
        return {
          icon: <UserX size={48} className="error-icon not-found" />,
          title: "User Not Found",
          description: message || "We couldn't find a GitHub user matching that username. Please double-check the spelling and try again."
        };
      case 'rate_limit':
        return {
          icon: <AlertTriangle size={48} className="error-icon rate-limit" />,
          title: "Rate Limit Exceeded",
          description: message || "GitHub API rate limit has been exceeded. Standard unauthenticated requests are limited to 60 per hour. Please wait a while and try again."
        };
      case 'network':
        return {
          icon: <WifiOff size={48} className="error-icon network" />,
          title: "Connection Failed",
          description: message || "Could not connect to the GitHub servers. Please verify your internet connection and try again."
        };
      default:
        return {
          icon: <AlertCircle size={48} className="error-icon general" />,
          title: "Something Went Wrong",
          description: message || "An unexpected error occurred while fetching user data. Please try again."
        };
    }
  };

  const { icon, title, description } = getErrorContent();

  return (
    <div className="error-card animate-fade-in">
      <div className="error-icon-wrapper">
        {icon}
      </div>
      <h3 className="error-title">{title}</h3>
      <p className="error-description">{description}</p>
    </div>
  );
};

export default ErrorState;
