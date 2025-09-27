import React from 'react';
import { useParams } from 'react-router-dom';
import LessonDetail from '../components/LessonDetail';
import QuizPage from '../components/QuizPage';

// Lessons data
import { htmlLessons } from '../subjects/htmlLessons';
import { pythonLessons } from '../subjects/pythonLessons';
import { cLessons } from '../subjects/cLessons';

// Quizzes data
import htmlQuizzes from '../subjects/htmlQuizzes';
import pythonQuizzes from '../subjects/pythonQuizzes';
import cQuizzes from '../subjects/cQuizzes';

const SubjectPage = ({ darkMode }) => {
  const { subject } = useParams();

  // Select lessons and quizzes based on subject
  let lessons = [];
  let quizzes = [];

  if(subject === 'html'){
    lessons = htmlLessons;
    quizzes = htmlQuizzes;
  } else if(subject === 'python'){
    lessons = pythonLessons;
    quizzes = pythonQuizzes;
  } else if(subject === 'c'){
    lessons = cLessons;
    quizzes = cQuizzes;
  }

  return (
    <div className={darkMode ? "page dark-mode" : "page light-mode"}>
      <h1>{subject.toUpperCase()} Lessons</h1>

      {lessons.length === 0 && <p>No lessons found.</p>}

      {/* Render all lessons */}
      {lessons.map((lesson) => (
        <LessonDetail key={lesson.id} lesson={lesson} subject={subject} darkMode={darkMode} />
      ))}

      {/* Render quiz section */}
      {quizzes.length > 0 && (
        <div className="subject-quiz">
          <h2>Test Your Knowledge</h2>
          <QuizPage quizData={quizzes} />
        </div>
      )}
    </div>
  );
};

export default SubjectPage;
