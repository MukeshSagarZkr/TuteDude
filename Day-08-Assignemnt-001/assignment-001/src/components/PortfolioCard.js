import React, { useState } from 'react';
import './PortfolioCard.css';

const PortfolioCard = () => {
  const [isDarkTheme, setIsDarkTheme] = useState(false);
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);
  const [likes, setLikes] = useState(0);

  const profilePhotos = [
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&crop=face',
    'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face'
  ];

  const toggleTheme = () => {
    setIsDarkTheme(!isDarkTheme);
  };

  const cyclePhoto = () => {
    setCurrentPhotoIndex((prevIndex) => (prevIndex + 1) % profilePhotos.length);
  };

  const showAlert = () => {
    alert('Welcome to my portfolio! Feel free to explore my skills and experience.');
  };

  const handleLike = () => {
    setLikes(likes + 1);
  };

  const skills = ['React', 'JavaScript', 'CSS', 'HTML', 'Node.js', 'Git'];

  return (
    <div className={`portfolio-card ${isDarkTheme ? 'dark-theme' : 'light-theme'}`}>
      <div className="card-header">
        <img 
          src={profilePhotos[currentPhotoIndex]} 
          alt="Profile" 
          className="profile-image"
        />
        <h1 className="name">John Doe</h1>
        <h2 className="title">Full Stack Developer</h2>
      </div>

      <div className="card-body">
        <p className="bio">
          Passionate developer with 5+ years of experience in building web applications. 
          I love creating clean, efficient, and user-friendly solutions.
        </p>

        <div className="skills-section">
          <h3>Skills</h3>
          <div className="skills-container">
            {skills.map((skill, index) => (
              <span key={index} className="skill-badge">
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="likes-section">
          <button onClick={handleLike} className="like-button">
            ❤️ Like
          </button>
          <span className="likes-count">{likes} {likes === 1 ? 'Like' : 'Likes'}</span>
        </div>
      </div>

      <div className="card-footer">
        <button onClick={toggleTheme} className="action-button">
          {isDarkTheme ? '☀️ Light Mode' : '🌙 Dark Mode'}
        </button>
        <button onClick={cyclePhoto} className="action-button">
          🔄 Change Photo
        </button>
        <button onClick={showAlert} className="action-button">
          ℹ️ About Me
        </button>
      </div>
    </div>
  );
};

export default PortfolioCard;
