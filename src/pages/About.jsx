import React from 'react';
import '../styles/lessonDetail.css'; // Reuse CSS for page styling

const About = ({ darkMode }) => {
  return (
    <div className={darkMode ? "page dark-mode" : "page light-mode"}>
      <h1>About Learning Hub</h1>
      <p>
        Welcome to Learning Hub! This platform is designed to help learners understand
        concepts through interactive lessons and live coding practice. You can try examples,
        run code, and take quizzes to test your knowledge.
      </p>

      <p>
        Features:
        <ul>
          <li>Interactive HTML, CSS, JavaScript, and Python lessons</li>
          <li>Live code editor with real-time error detection</li>
          <li>Quizzes with score review and correct/wrong answers</li>
          <li>Dark/Light mode toggle</li>
          <li>Attractive animated backgrounds</li>
        </ul>
      </p>
    </div>
  );
};

export default About;
