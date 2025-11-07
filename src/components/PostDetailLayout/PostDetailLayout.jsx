// PostDetailLayout.jsx

import { Outlet } from 'react-router-dom';
import PostsList from '../../pages/PostsList/PostsList';
import AuthLayout from '../../pages/AuthPage/AuthLayout/AuthLayout';
import { useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import styles from './PostDetailLayout.module.css';

function PostDetailLayout() {
  const { authToken, user, isLogin, setIsLogin } = useContext(AuthContext);
  return (
    <div className={styles.container}>
      <main>
        <Outlet /> {/* PostDetailPage appears here */}
      </main>
      <aside>
        {authToken && user ? (
          ''
        ) : (
          <AuthLayout isLogin={isLogin} setIsLogin={setIsLogin} />
        )}
        <PostsList />
      </aside>
    </div>
  );
}

export default PostDetailLayout;
