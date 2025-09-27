import React, { useState } from "react";
import { pythonLessons } from "../subjects/pythonLessons";
import { cLessons } from "../subjects/cLessons";
import { htmlLessons } from "../subjects/htmlLessons";

import { pythonQuiz } from "../subjects/pythonQuizzes";
import { cQuiz } from "../subjects/cQuizzes";
import { htmlQuiz } from "../subjects/htmlQuizzes";

const QuizPage = ({ subject, lessonId, quizId }) => {
  // --- LESSON LOGIC ---
  let lessons = [];
  if (subject === "python") lessons = pythonLessons;
  else if (subject === "c") lessons = cLessons;
  else if (subject === "html") lessons = htmlLessons;

  const lesson = lessons.find((l) => l.id === lessonId);

  // --- QUIZ LOGIC ---
  let quizzes = [];
  if (subject === "python") quizzes = pythonQuiz;
  else if (subject === "c") quizzes = cQuiz;
  else if (subject === "html") quizzes = htmlQuiz;

  const quiz = quizzes.find((q) => q.id === quizId);

  const [answers, setAnswers] = useState({});
  const [showResult, setShowResult] = useState(false);

  const handleChange = (questionIndex, value) => {
    setAnswers({ ...answers, [questionIndex]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowResult(true);
  };

  const getScore = () => {
    if (!quiz) return 0;
    let score = 0;
    quiz.questions.forEach((q, i) => {
      if (answers[i] === q.answer) score++;
    });
    return score;
  };

  if (!lesson) return <p>Lesson not found</p>;
  if (!quiz) return <p>Quiz not found</p>;

  return (
    <div style={{ padding: "20px", maxWidth: "800px", margin: "auto" }}>
      {/* Lesson Section */}
      <div style={{ marginBottom: "40px" }}>
        <h1>{lesson.title}</h1>
        <p>{lesson.content}</p>
        {lesson.example && (
          <div style={{ marginTop: "20px" }}>
            <h3>Example:</h3>
            <textarea
              defaultValue={lesson.example}
              style={{ width: "100%", height: "150px" }}
            />
          </div>
        )}
      </div>

      {/* Quiz Section */}
      <div>
        <h2>{quiz.title}</h2>
        <form onSubmit={handleSubmit}>
          {quiz.questions.map((q, i) => (
            <div key={i} style={{ marginBottom: "20px" }}>
              <p>
                {i + 1}. {q.question}
              </p>
              {q.options.map((opt, j) => (
                <label key={j} style={{ display: "block", cursor: "pointer" }}>
                  <input
                    type="radio"
                    name={`question-${i}`}
                    value={opt}
                    checked={answers[i] === opt}
                    onChange={() => handleChange(i, opt)}
                    disabled={showResult}
                  />{" "}
                  {opt}
                </label>
              ))}

              {showResult && answers[i] !== q.answer && (
                <p style={{ color: "red" }}>Wrong answer! Correct: {q.answer}</p>
              )}
            </div>
          ))}

          {!showResult && (
            <button type="submit" style={{ padding: "10px 20px", cursor: "pointer" }}>
              Submit Quiz
            </button>
          )}

          {showResult && (
            <h3>
              Your Score: {getScore()} / {quiz.questions.length}
            </h3>
          )}
        </form>
      </div>
    </div>
  );
};

export default QuizPage;
