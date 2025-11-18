// HomePage.jsx

import { useEffect, useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import AuthLayout from '../AuthPage/AuthLayout/AuthLayout';
import { AuthContext } from '../../context/AuthContext';
import styles from './HomePage.module.css';
const API_URL = import.meta.env.VITE_API_URL;

function HomePage() {
  const [posts, setPosts] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const { authToken, user, isLogin, setIsLogin } = useContext(AuthContext);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await fetch(API_URL + `/posts`);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const result = await response.json();
        console.log(result.data);
        setPosts(result.data);
      } catch (error) {
        setError(error);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <div>
      <h1>The Big Blog</h1>
      <div className={styles.container}>
        <section className='posts'>
          <ul>
            {posts.map(
              (post) =>
                post.published && (
                  <li key={post.id}>
                    <Link to={`/posts/${post.id}`}>
                      <h3>{post.title}</h3>
                      <p>Author: {post.author.username}</p>
                    </Link>
                  </li>
                )
            )}
          </ul>
        </section>
        <section className='authLayout'>
          {authToken && user ? (
            ''
          ) : (
            <AuthLayout isLogin={isLogin} setIsLogin={setIsLogin} />
          )}
        </section>
      </div>
    </div>
  );
}

export default HomePage;
