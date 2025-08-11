import React, { useState } from 'react';
import LoginPage from './LoginPage';
import RegistrationForm from './RegistrationForm';
import RegisteredList from './RegisteredList';
import './styles.css';

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [view, setView] = useState('form');
  const [users, setUsers] = useState([]);
  const [userInfo, setUserInfo] = useState(null);

  const handleLogin = (data) => {
    setUserInfo(data);
    setIsLoggedIn(true);
  };

  const addUser = (userData) => {
    setUsers(prev => [...prev, userData]);
  };

  if (!isLoggedIn) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <div className="app-container">
      <h1>Registration Blogs</h1>
      <div className="button-group">
        <button onClick={() => setView('form')}>📝 Registration Form</button>
        <button onClick={() => setView('list')}>📋 View Registered</button>
      </div>

      {view === 'form' ? (
        <RegistrationForm addUser={addUser} />
      ) : (
        <RegisteredList users={users} />
      )}
    </div>
  );
};

export default App;