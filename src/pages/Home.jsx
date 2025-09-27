import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/lessondetail.css';
import SubjectPage from './SubjectPage';


const Home = ({ darkMode }) => {
  return (
    <div className={darkMode ? "page dark-mode" : "page light-mode"}>
      <h1>Welcome to Learning Hub!</h1>
      <p>Choose your subject and start learning interactively.</p>

      <div className="home-links">
        <Link to="/subjects/html" className="home-card">
          HTML Lessons
        </Link>
        <Link to="/subjects/python" className="home-card">
          Python Lessons
        </Link>
        <Link to="/subjects/c" className="home-card">
          C Language Lessons
        </Link>
      </div>

      {/* Animated background examples */}
      <div className="animated-bg" style={{top: '20%', left: '10%'}}></div>
      <div className="animated-bg" style={{top: '50%', left: '70%', width: '80px', height: '80px'}}></div>
      <div className="animated-bg" style={{top: '80%', left: '30%', width: '120px', height: '120px'}}></div>
    </div>
  );
};

export default Home;
