import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import './Home.css';
import { useContext } from 'react';

const Home = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="home-container">
      <header className="home-header">
        <h1>Welcome to Home Page</h1>
        <button onClick={handleLogout} className="logout-btn">
          Logout
        </button>
      </header>
      
      <div className="home-content">
        <div className="welcome-card">
          <h2>Hello, {user?.name}!</h2>
          <p>Welcome to your personal dashboard.</p>
          
          <div className="user-info">
            <h3>Your Information:</h3>
            <p><strong>Email:</strong> {user?.email}</p>
            <p><strong>Date of Birth:</strong> {user?.dateOfBirth}</p>
            <p><strong>Gender:</strong> {user?.gender}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;