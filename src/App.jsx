// import React, { useState } from 'react';
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import Navbar from './components/Navbar';
// import Home from './pages/Home';
// import About from './pages/About';
// import SubjectPage from './pages/SubjectPage';
// import './App.css';
// import './styles/navbar.css';


// function App() {
//   const [darkMode, setDarkMode] = useState(false);

//   return (
//     <Router>
//       <div className={darkMode ? 'app dark-mode' : 'app light-mode'}>
//         <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
//         <Routes>
//           <Route path="/" element={<Home darkMode={darkMode} />} />
//           <Route path="/about" element={<About darkMode={darkMode} />} />
//           <Route path="/subject/:subject" element={<SubjectPage darkMode={darkMode} />} />
//         </Routes>
//       </div>
//     </Router>
//   );
// }

// export default App;


// import React from 'react';

// function App() {
//   return (
//     <div>
//       <h1>Hello, Website is Working ✅</h1>
//     </div>
//   );
// }

// export default App;
import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import SubjectPage from "./pages/SubjectPage";
import LessonDetail from "./components/LessonDetail";
import QuizPage from "./components/QuizPage";

import "./App.css";

const App = () => {
  const [darkMode, setDarkMode] = useState(false);

  const toggleDarkMode = () => {
    setDarkMode((prev) => !prev);
  };

  return (
    <Router>
      <div className={darkMode ? "app dark" : "app light"}>
        <Navbar toggleDarkMode={toggleDarkMode} darkMode={darkMode} />

        <Routes>
          <Route path="/" element={<Home darkMode={darkMode} />} />
          <Route path="/about" element={<About darkMode={darkMode} />} />
          <Route path="/subjects" element={<SubjectPage darkMode={darkMode} />} />
          <Route path="/subjects/:subject" element={<SubjectPage darkMode={darkMode} />} />
          <Route path="/lesson/:id" element={<LessonDetail />} />
          <Route path="/quiz/:id" element={<QuizPage />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
