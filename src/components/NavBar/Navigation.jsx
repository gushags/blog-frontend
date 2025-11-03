// Navigation.jsx

import { useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { Link } from 'react-router-dom';

function Navigation() {
  const { authToken, logout } = useContext(AuthContext);

  return (
    <nav>
      <Link to='/'>
        <div>Logo</div>
      </Link>
      {authToken ? (
        <>
          <p>User is logged in.</p>{' '}
          <p onClick={logout}>Click here to logout.</p>
        </>
      ) : (
        <>
          <p>User is not logged in.</p>
          <Link to='/auth/login'>
            <p>Click here to login.</p>
          </Link>
        </>
      )}
    </nav>
  );
}

export default Navigation;
