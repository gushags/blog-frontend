// AuthLayout.jsx

import AuthLogin from '../AuthLogin/AuthLogin';
import AuthRegister from '../AuthRegister/AuthRegister';
import styles from './AuthLayout.module.css';
import { useState } from 'react';

function AuthLayout({ authToken, user }) {
  const [isLogin, setIsLogin] = useState(true);
  return (
    <>
      {!authToken && !user && isLogin ? (
        <>
          <AuthLogin />
          <p className={styles.authLink} onClick={() => setIsLogin(!isLogin)}>
            Register
          </p>
        </>
      ) : (
        <>
          <AuthRegister />
          <p className={styles.authLink} onClick={() => setIsLogin(!isLogin)}>
            Login
          </p>
        </>
      )}
    </>
  );
}

export default AuthLayout;
