import React, { useState } from 'react';
import WrenCharacter from './WrenCharacter';
import TaskComponent from './TaskComponent';

export default function LessonView({ lesson, onTaskComplete, wrenState }) {
  const [taskData, setTaskData] = useState({});
  const [wrenMessage, setWrenMessage] = useState(lesson.wrenDialogue[0]);
  const [taskCompleted, setTaskCompleted] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState({});
  const [showQuiz, setShowQuiz] = useState(false);
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [currentSection, setCurrentSection] = useState('content');

  const handleTaskChange = (e) => {
    setTaskData({
      ...taskData,
      [e.target.name]: e.target.value
    });
  };

  const handleTaskSubmit = (data) => {
    setTaskData(data);
    setTaskCompleted(true);
    setShowQuiz(true);
  };

  const handleQuizSubmit = () => {
    setQuizSubmitted(true);
    setTimeout(() => {
      onTaskComplete({...taskData, quiz: quizAnswers});
    }, 1500);
  };

  return (
    <div className="lesson-view-content">
      <div className="lesson-layout">
        {/* LEFT COLUMN: WREN */}
        <div className="lesson-left">
          <WrenCharacter state={wrenState} dialogue={wrenMessage} />
          <div className="dialogue-box">
            <p>{wrenMessage}</p>
          </div>
          <div className="dialogue-buttons">
            {lesson.wrenDialogue.map((msg, idx) => (
              <button
                key={idx}
                onClick={() => setWrenMessage(msg)}
                className="dialogue-btn"
              >
                💬
              </button>
            ))}
          </div>
        </div>

        {/* RIGHT COLUMN: LESSON FLOW */}
        <div className="lesson-right">
          {/* LESSON HEADER */}
          <div className="lesson-header-box">
            <div className="visual-asset">
              <div className="placeholder-image">{lesson.title}</div>
            </div>
            <div className="lesson-info">
              <h2>{lesson.title}</h2>
              <p className="concept">{lesson.concept}</p>
              <div className="lesson-meta-info">
                <span>⏱️ 30 minutes of learning</span>
                <span>🎓 Year {lesson.yearGroup}</span>
              </div>
            </div>
          </div>

          {/* NAVIGATION TABS */}
          {!quizSubmitted && (
            <div className="lesson-tabs">
              <button
                className={`tab ${currentSection === 'content' ? 'active' : ''}`}
                onClick={() => setCurrentSection('content')}
              >
                📖 Learn
              </button>
              <button
                className={`tab ${currentSection === 'activities' ? 'active' : ''}`}
                onClick={() => setCurrentSection('activities')}
              >
                🎯 Activities
              </button>
              <button
                className={`tab ${currentSection === 'task' ? 'active' : ''}`}
                onClick={() => setCurrentSection('task')}
              >
                🚀 Main Task
              </button>
            </div>
          )}

          {/* CONTENT SECTION */}
          {currentSection === 'content' && !quizSubmitted && (
            <div className="lesson-content-detailed">
              <div className="content-body">
                {lesson.content?.split('\n').map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
              <button
                className="btn-next"
                onClick={() => setCurrentSection('activities')}
              >
                Next: Activities →
              </button>
            </div>
          )}

          {/* ACTIVITIES SECTION */}
          {currentSection === 'activities' && !quizSubmitted && (
            <div className="activities-section">
              <h3>🎯 Today's Activities</h3>
              <div className="activities-list">
                {lesson.activities?.map((activity, idx) => (
                  <div key={idx} className="activity-card">
                    <div className="activity-header">
                      <h4>{activity.title}</h4>
                      <span className="activity-duration">⏱️ {activity.duration} min</span>
                    </div>
                    <p className="activity-description">{activity.description}</p>
                    <div className="activity-type">
                      {activity.type === 'exploration' && '🔍 Exploration'}
                      {activity.type === 'interactive' && '🎮 Interactive'}
                      {activity.type === 'project' && '🛠️ Project'}
                      {activity.type === 'quiz' && '❓ Quiz'}
                    </div>
                  </div>
                ))}
              </div>
              <button
                className="btn-next"
                onClick={() => setCurrentSection('task')}
              >
                Ready for Task →
              </button>
            </div>
          )}

          {/* MAIN TASK SECTION */}
          {currentSection === 'task' && !taskCompleted && !quizSubmitted && (
            <div className="task-section">
              <div className="task-header">
                <h3>🚀 Main Interactive Task</h3>
                <p>Apply what you learned by completing this task</p>
              </div>
              <TaskComponent
                task={lesson.interactiveTask}
                onTaskChange={handleTaskChange}
                onTaskSubmit={handleTaskSubmit}
                taskData={taskData}
              />
            </div>
          )}

          {/* QUIZ & COMPLETION */}
          {taskCompleted && !quizSubmitted && (
            <div className="completion-section">
              <div className="completion-message">
                <h3>✨ Excellent Work!</h3>
                <p>You completed the main task! Now let's check your learning with a quick reflection quiz.</p>
              </div>

              {showQuiz && (
                <div className="quiz-section">
                  <div className="quiz-header">
                    <h3>📝 Reflection & Assessment</h3>
                    <p>Answer these questions to show what you learned:</p>
                  </div>

                  <div className="quick-quiz">
                    <div className="quiz-item">
                      <p className="quiz-q"><strong>1. What was the main concept of this lesson?</strong></p>
                      <input
                        type="text"
                        placeholder="Explain in your own words..."
                        value={quizAnswers.concept || ''}
                        onChange={(e) => setQuizAnswers({...quizAnswers, concept: e.target.value})}
                        className="quiz-input"
                      />
                    </div>

                    <div className="quiz-item">
                      <p className="quiz-q"><strong>2. How does this relate to AI in real life?</strong></p>
                      <textarea
                        placeholder="Give an example you thought of..."
                        value={quizAnswers.realworld || ''}
                        onChange={(e) => setQuizAnswers({...quizAnswers, realworld: e.target.value})}
                        className="quiz-textarea"
                        rows="2"
                      />
                    </div>

                    <div className="quiz-item">
                      <p className="quiz-q"><strong>3. What was the hardest part? What would you try next?</strong></p>
                      <textarea
                        placeholder="Your reflection..."
                        value={quizAnswers.reflection || ''}
                        onChange={(e) => setQuizAnswers({...quizAnswers, reflection: e.target.value})}
                        className="quiz-textarea"
                        rows="2"
                      />
                    </div>

                    <button
                      onClick={handleQuizSubmit}
                      disabled={!quizAnswers.concept || !quizAnswers.realworld}
                      className="btn-submit"
                    >
                      Complete Lesson ✓
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* LESSON COMPLETE */}
          {quizSubmitted && (
            <div className="lesson-complete">
              <div className="complete-badge">
                <span className="complete-icon">🎉</span>
                <h3>Lesson Complete!</h3>
                <p>You mastered <strong>{lesson.concept}</strong></p>
                <p className="learning-outcome">📚 {lesson.learningOutcome}</p>
                <p className="next-steps">Go back to the dashboard to try the next lesson!</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
