import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { UserProvider } from './context/UserContext';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import LessonsPage from './pages/LessonsPage';
import UseCasesPage from './pages/UseCasesPage';
import TemplatesPage from './pages/TemplatesPage';
import DashboardPage from './pages/DashboardPage';
import LessonDetailPage from './pages/LessonDetailPage';
import UseCaseDetailPage from './pages/UseCaseDetailPage';

function App() {
  return (
    <UserProvider>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Header />
          <main>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/lessons" element={<LessonsPage />} />
              <Route path="/lessons/:lessonId" element={<LessonDetailPage />} />
              <Route path="/use-cases" element={<UseCasesPage />} />
              <Route path="/use-cases/:useCaseId" element={<UseCaseDetailPage />} />
              <Route path="/templates" element={<TemplatesPage />} />
            </Routes>
          </main>
        </div>
      </Router>
    </UserProvider>
  );
}

export default App;