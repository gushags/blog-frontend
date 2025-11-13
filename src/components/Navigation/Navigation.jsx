// Sidebar.jsx

import { useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import styles from './Navigation.module.css';

function Navigation() {
  const { authToken, user, logout, setIsLogin } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    setIsLogin(true);
    logout();
    navigate('/');
  };

  return (
    <nav>
      <Link to='/'>
        <div>Logo</div>
      </Link>
      {authToken && user ? (
        <div className={styles.loggedIn}>
          <p>Welcome, {user.firstname}</p>
          <Link to={`/users/${user.id}`}>
            <img src={user.avatarUrl} alt='user avatar' />
          </Link>
          <p className={styles.logout} onClick={handleLogout}>
            Logout
          </p>
        </div>
      ) : (
        ''
      )}
    </nav>
  );
}

export default Navigation;
