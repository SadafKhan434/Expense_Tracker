import React, { useState, useEffect } from 'react';
import SignupView from './views/SignupView';
import LoginView from './views/LoginView';
import DashboardView from './views/DashboardView';

function App() {
  const [view, setView] = useState('login'); 

  
  useEffect(() => {
    const activeToken = localStorage.getItem('token');
    if (activeToken) {
      setView('dashboard');
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    setView('login');
  };

  return (
    <div>
      {view === 'login' && (
        <LoginView toggleView={setView} onLoginSuccess={() => setView('dashboard')} />
      )}
      {view === 'signup' && (
        <SignupView toggleView={setView} />
      )}
      {view === 'dashboard' && (
        <DashboardView onLogout={handleLogout} />
      )}
    </div>
  );
}

export default App;
