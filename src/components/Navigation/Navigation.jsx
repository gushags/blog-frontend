// Sidebar.jsx

import { useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { Link } from 'react-router-dom';

function Navigation() {
  const { authToken, user, logout, setIsLogin } = useContext(AuthContext);
  console.log(user);

  const handleLogout = () => {
    setIsLogin(true);
    logout();
  };

  return (
    <nav>
      <Link to='/'>
        <div>Logo</div>
      </Link>
      {authToken && user ? (
        <>
          <p>Welcome, {user.firstname}</p>
          <p onClick={handleLogout}>Click here to logout.</p>
        </>
      ) : (
        ''
      )}
    </nav>
  );
}

export default Navigation;
