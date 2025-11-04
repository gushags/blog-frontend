// Navigation.jsx

import { useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { Link } from 'react-router-dom';
import AuthLogin from '../../AuthPage/AuthLogin/AuthLogin';

function Navigation() {
  const { authToken, user, logout } = useContext(AuthContext);
  console.log(user);

  return (
    <nav>
      <Link to='/'>
        <div>Logo</div>
      </Link>
      {authToken && user ? (
        <>
          <p>Welcome, {user.firstname}</p>
          <p onClick={logout}>Click here to logout.</p>
        </>
      ) : (
        <>
          <AuthLogin />
        </>
      )}
    </nav>
  );
}

export default Navigation;
