import React, { useState, useEffect } from 'react';
import LessonView from './components/LessonView';
import Dashboard from './components/Dashboard';
import WrenCharacter from './components/WrenCharacter';

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [currentLesson, setCurrentLesson] = useState(null);
  const [lessons, setLessons] = useState([]);
  const [progress, setProgress] = useState([]);
  const [view, setView] = useState('login');
  const [wrenState, setWrenState] = useState('happy');
  const [selectedYear, setSelectedYear] = useState(1);

  const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const user = JSON.parse(storedUser);
      setCurrentUser(user);
      setView('dashboard');
      fetchLessons();
      fetchProgress(user.id);
    }
  }, []);

  const fetchLessons = async () => {
    try {
      const response = await fetch(`${API_URL}/lessons`);
      const data = await response.json();
      setLessons(data);
    } catch (error) {
      console.error('Error fetching lessons:', error);
    }
  };

  const fetchProgress = async (userId) => {
    try {
      const response = await fetch(`${API_URL}/progress/user/${userId}`);
      const data = await response.json();
      setProgress(data);
    } catch (error) {
      console.error('Error fetching progress:', error);
    }
  };

  const handleLogin = async (email, password) => {
    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (data.success) {
        setCurrentUser(data.user);
        localStorage.setItem('user', JSON.stringify(data.user));
        fetchLessons();
        fetchProgress(data.user.id);
        setView('dashboard');
        setWrenState('happy');
      } else {
        alert('Login failed: ' + data.error);
      }
    } catch (error) {
      alert('Error logging in: ' + error.message);
    }
  };

  const handleStartLesson = (lessonId) => {
    const lesson = lessons.find(l => l.id === lessonId);
    if (lesson) {
      setCurrentLesson(lesson);
      setView('lesson');
      setWrenState('curious');
    }
  };

  const handleTaskComplete = async (taskResponse) => {
    try {
      const response = await fetch(`${API_URL}/tasks/submit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: currentUser.id,
          lessonId: currentLesson.id,
          taskResponse: taskResponse,
          duration: 0
        })
      });

      const data = await response.json();

      if (data.success) {
        await fetch(`${API_URL}/progress/complete`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            userId: currentUser.id,
            lessonId: currentLesson.id,
            score: 100
          })
        });

        setWrenState('excited');
        setTimeout(() => {
          alert('🎉 Great job! Lesson complete!');
          setView('dashboard');
          fetchProgress(currentUser.id);
        }, 2000);
      }
    } catch (error) {
      alert('Error submitting task: ' + error.message);
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('user');
    setView('login');
    setLessons([]);
    setProgress([]);
  };

  if (view === 'login') {
    return (
      <div className="app login-view">
        <div className="login-container">
          <div className="wren-logo">
            <WrenCharacter state="happy" size="large" />
          </div>
          <h1>🎓 AI Education Platform</h1>
          <p>Learn about artificial intelligence with Wren</p>

          <LoginForm onLogin={handleLogin} />

          <div className="demo-info">
            <p><strong>Demo Login:</strong></p>
            <p>Email: student@example.com</p>
            <p>Password: password123</p>
          </div>
        </div>
      </div>
    );
  }

  if (view === 'dashboard') {
    return (
      <div className="app dashboard-view">
        <header className="app-header">
          <div className="header-content">
            <h1>🎓 AI Education Platform</h1>
            <div className="user-info">
              <span>Welcome, {currentUser?.name}!</span>
              <select
                value={selectedYear}
                onChange={(e) => setSelectedYear(Number(e.target.value))}
                className="year-selector"
              >
                <option value={1}>📍 Year 1 (Ages 5-6): What is AI?</option>
                <option value={2}>📍 Year 2 (Ages 6-7): Patterns & Data</option>
                <option value={3}>📍 Year 3 (Ages 7-8): Language & AI</option>
                <option value={4}>📍 Year 4 (Ages 8-9): Image Recognition</option>
                <option value={5}>📍 Year 5 (Ages 9-10): Prediction & Media</option>
                <option value={6}>📍 Year 6 (Ages 10-11): Advanced AI & Ethics</option>
              </select>
              <button onClick={handleLogout} className="btn-logout">Logout</button>
            </div>
          </div>
        </header>

        <main className="app-main">
          <Dashboard
            lessons={lessons}
            progress={progress}
            onStartLesson={handleStartLesson}
            userYearGroup={selectedYear}
          />
        </main>
      </div>
    );
  }

  if (view === 'lesson' && currentLesson) {
    return (
      <div className="app lesson-view">
        <header className="app-header">
          <div className="header-content">
            <button onClick={() => setView('dashboard')} className="btn-back">← Back</button>
            <h1>{currentLesson.title}</h1>
            <div className="lesson-meta">
              <span>Year {currentLesson.yearGroup}</span>
              <span>{currentLesson.duration} minutes</span>
            </div>
          </div>
        </header>

        <main className="app-main">
          <LessonView
            lesson={currentLesson}
            onTaskComplete={handleTaskComplete}
            wrenState={wrenState}
          />
        </main>
      </div>
    );
  }

  return <div className="app">Loading...</div>;
}

function LoginForm({ onLogin }) {
  const [email, setEmail] = useState('student@example.com');
  const [password, setPassword] = useState('password123');

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin(email, password);
  };

  return (
    <form className="login-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label>Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="your@email.com"
        />
      </div>
      <div className="form-group">
        <label>Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="password"
        />
      </div>
      <button type="submit" className="btn-primary">Login</button>
    </form>
  );
}

export default App;
