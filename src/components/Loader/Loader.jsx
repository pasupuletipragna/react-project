import React from 'react';
import './Loader.css';

const Loader = ({ message = "Fetching data from GitHub..." }) => {
  return (
    <div className="loader-container">
      <div className="spinner-wrapper">
        <div className="spinner-outer"></div>
        <div className="spinner-inner"></div>
      </div>
      <p className="loader-message">{message}</p>
    </div>
  );
};

export default Loader;
