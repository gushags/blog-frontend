// PostList.jsx

import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
const API_URL = import.meta.env.VITE_API_URL;
import style from './PostsList.module.css';

export default function PostsList() {
  const [posts, setPosts] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const { id } = useParams();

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
    <nav className={style.postsList}>
      <h3 className={style.centerText}>All Posts</h3>
      <ul>
        {posts.map(
          (post) =>
            post.published && (
              <li key={post.id}>
                <Link
                  to={`/posts/${post.id}`}
                  className={id == post.id ? 'active' : ''}
                >
                  {post.title}
                </Link>
              </li>
            )
        )}
      </ul>
    </nav>
  );
}
