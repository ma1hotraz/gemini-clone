import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import AuthPage from './pages/AuthPage';
import DashboardPage from './pages/DashboardPage';
import ChatRoomPage from './pages/ChatRoomPage';
import { useAuthStore } from './store/authStore';
import ToastProvider from './components/ui/ToastProvider';

const App = () => {
  const user = useAuthStore((state) => state.user);

  return (
    <Router>
      <ToastProvider />
      <Routes>
        <Route
          path="/"
          element={user ? <Navigate to="/dashboard" /> : <AuthPage />}
        />
        <Route
          path="/dashboard"
          element={user ? <DashboardPage /> : <Navigate to="/" />}
        />
        <Route
          path="/chatroom/:id"
          element={user ? <ChatRoomPage /> : <Navigate to="/" />}
        />
      </Routes>
    </Router>
  );
};

export default App;
