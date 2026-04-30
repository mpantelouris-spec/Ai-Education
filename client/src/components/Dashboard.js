import React from 'react';

export default function Dashboard({ lessons, progress, onStartLesson, userYearGroup }) {
  const userLessons = lessons.filter(l => l.yearGroup === userYearGroup);
  const completedCount = progress.length;
  const completionRate = userLessons.length > 0
    ? Math.round((completedCount / userLessons.length) * 100)
    : 0;

  const isCompleted = (lessonId) => {
    return progress.some(p => p.lessonId === lessonId && p.status === 'completed');
  };

  return (
    <div className="dashboard">
      <div className="progress-summary">
        <div className="progress-card">
          <h3>📈 Your Progress</h3>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: completionRate + '%' }}></div>
          </div>
          <p>{completedCount} of {userLessons.length} lessons complete ({completionRate}%)</p>
        </div>

        <div className="stats-card">
          <h3>🎯 Current Year</h3>
          <p>Year {userYearGroup}</p>
          <p>{userLessons.length} lessons available</p>
        </div>
      </div>

      <div className="lessons-grid">
        <h2>📚 Your Lessons</h2>
        <div className="lessons-list">
          {userLessons.map((lesson) => (
            <div
              key={lesson.id}
              className={`lesson-card ${isCompleted(lesson.id) ? 'completed' : ''}`}
            >
              <div className="lesson-card-header">
                <span className="lesson-number">L{lesson.lessonNumber}</span>
                {isCompleted(lesson.id) && <span className="badge-complete">✓</span>}
              </div>
              <h3>{lesson.title}</h3>
              <p className="lesson-concept">{lesson.concept}</p>
              <div className="lesson-meta">
                <span>⏱️ {lesson.duration} min</span>
                <span>📖 Year {lesson.yearGroup}</span>
              </div>
              <button
                className="btn-start"
                onClick={() => onStartLesson(lesson.id)}
                disabled={isCompleted(lesson.id)}
              >
                {isCompleted(lesson.id) ? '✓ Completed' : 'Start Lesson'}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
