// PostDetailPage.jsx
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Comment from '../../components/Comment';

function PostDetailPage() {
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
        console.log(result.message);
        setDisplayPost(result.data);
      } catch (error) {
        setError(error);
      } finally {
        setLoading(false);
      }
    };

    fetchOnePost();
  }, [id]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <div>
      <div key={displayPost.id}>
        <h3>{displayPost.title}</h3>
        <p>Author: {displayPost.author.username}</p>
        <p>{displayPost.content}</p>
        {displayPost.comments.map((comment) => (
          <Comment key={comment.id} comment={comment} />
        ))}
      </div>
    </div>
  );
}

export default PostDetailPage;
