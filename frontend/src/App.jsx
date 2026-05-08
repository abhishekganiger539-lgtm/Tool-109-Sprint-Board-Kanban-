import React, { useState, useEffect } from 'react';
import Auth from './components/Login';
import KanbanBoard from './components/KanbanBoard';
import AuthService from './services/auth.service';

function App() {
  const [currentUser, setCurrentUser] = useState(undefined);

  useEffect(() => {
    const user = AuthService.getCurrentUser();
    if (user) {
      setCurrentUser(user);
    }
  }, []);

  const onLoginSuccess = () => {
    console.log("Login success triggered!");
    const user = AuthService.getCurrentUser();
    console.log("Current user from storage:", user);
    setCurrentUser(user);
  };

  const handleLogout = () => {
    AuthService.logout();
    setCurrentUser(undefined);
  };

  return (
    <div className="App">
      {currentUser ? (
        <>
          <KanbanBoard onLogout={handleLogout} />
        </>
      ) : (
        <Auth onLoginSuccess={onLoginSuccess} />
      )}
    </div>
  );
}

export default App;
