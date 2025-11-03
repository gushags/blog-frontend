// components/displayPost.jsx
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

function DisplayPost() {
  const [displayPost, setDisplayPost] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const { id } = useParams();
  useEffect(() => {
    const fetchOnePost = async () => {
      try {
        const response = await fetch(`http://localhost:3000/posts/${id}`);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const result = await response.json();
        setDisplayPost(result.data);
      } catch (error) {
        setError(error);
      } finally {
        setLoading(false);
      }
    };

    fetchOnePost();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <div>
      <h1>Data from localhost:3000</h1>
      <div key={displayPost.id}>
        <h3>{displayPost.title}</h3>
        <p>Author: {displayPost.author.username}</p>
        <p>{displayPost.content}</p>
        {displayPost.comments.map((comment) => (
          <div key={comment.id}>
            <h4>{comment.content}</h4>
            <p>{comment.owner.username}</p>
            <hr />
          </div>
        ))}
      </div>
    </div>
  );
}

export default DisplayPost;
