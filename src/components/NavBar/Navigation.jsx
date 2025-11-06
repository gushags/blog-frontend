// Navigation.jsx

import { useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { Link } from 'react-router-dom';
import AuthLayout from '../../AuthPage/AuthLayout/AuthLayout';

function Navigation() {
  const { authToken, user, logout, isLogin, setIsLogin } =
    useContext(AuthContext);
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
        <AuthLayout
          authToken={authToken}
          user={user}
          isLogin={isLogin}
          setIsLogin={setIsLogin}
        />
      )}
    </nav>
  );
}

export default Navigation;
