import React from "react";
import CodeEditor from "./CodeEditor";
import "../styles/lessonDetail.css"; // normalize case
import { pythonLessons } from "../subjects/pythonLessons";
import { cLessons } from "../subjects/cLessons";
import { htmlLessons } from "../subjects/htmlLessons";

/*
  LessonDetail component can work in two modes:
  1. Receives a full lesson object via the `lesson` prop (used when mapping in SubjectPage).
  2. Receives `subject` and `lessonId` (number) and looks up the lesson internally.
*/
const LessonDetail = ({ lesson, subject, lessonId, darkMode }) => {
  let resolvedLesson = lesson;

  if (!resolvedLesson && subject && lessonId != null) {
    let lessons = [];
    if (subject === "python") lessons = pythonLessons;
    else if (subject === "c") lessons = cLessons;
    else if (subject === "html") lessons = htmlLessons;
    resolvedLesson = lessons.find((l) => l.id === Number(lessonId));
  }

  if (!resolvedLesson) {
    return <p style={{ padding: "1rem" }}>Lesson not found.</p>;
  }

  const {
    title,
    description,
    content, // fallback legacy key
    code,
    example, // optional field name
    points, // array for bullet points (python lessons)
  } = resolvedLesson;

  const displayDescription = description || content || "";
  const initialCode = code || example || "";

  return (
    <div
      className={darkMode ? "lesson-detail dark-mode" : "lesson-detail light-mode"}
      style={{ margin: "1.5rem 0", padding: "1.25rem", borderRadius: "12px", boxShadow: "0 4px 12px rgba(0,0,0,0.1)", background: darkMode ? "#1e293b" : "#ffffff" }}
    >
      <h2 style={{ marginTop: 0 }}>{title}</h2>
      {displayDescription && <p style={{ lineHeight: 1.5, whiteSpace: "pre-line" }}>{displayDescription}</p>}
      {Array.isArray(points) && points.length > 0 && (
        <ul style={{ marginTop: "0.5rem" }}>
          {points.map((p, i) => (
            <li key={i}>{p}</li>
          ))}
        </ul>
      )}
      {initialCode && (
        <div style={{ marginTop: "1rem" }}>
          <h3 style={{ marginBottom: "0.5rem" }}>Try It Yourself:</h3>
          <CodeEditor language={subject || "html"} initialCode={initialCode} />
        </div>
      )}
    </div>
  );
};

export default LessonDetail;
