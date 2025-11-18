// PostDetailPage.jsx
import { useEffect, useState, useCallback, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import CommentList from '../../components/commentList/CommentList';
import { AuthContext } from '../../context/AuthContext';
import style from './PostDetailPage.module.css';
const API_URL = import.meta.env.VITE_API_URL;

function PostDetailPage() {
  const [displayPost, setDisplayPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [reply, setReply] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [posting, setPosting] = useState(false);
  const { id } = useParams();
  const { authToken } = useContext(AuthContext);

  const fetchOnePost = useCallback(async () => {
    try {
      const response = await fetch(API_URL + `/posts/${id}`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const result = await response.json();
      setDisplayPost(result.data);
      setComments(result.data.comments);
    } catch (error) {
      setError(error);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchOnePost();
  }, [id, fetchOnePost]);

  const handleCommentAdded = () => {
    fetchOnePost();
  };

  const handleSubmitComment = async () => {
    setPosting(true);
    setLoading(true);
    setError(null);

    try {
      const firstCommentData = {
        content: reply,
        postId: id,
        parentId: null,
        published: true,
      };

      const response = await fetch(API_URL + `/posts/${id}/comments`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify(firstCommentData),
      });

      if (!response.ok) throw new Error(`HTTP error! ${response.status}`);

      setReply('');
      fetchOnePost(); // refresh the list
    } catch (err) {
      setError(err);
    } finally {
      setPosting(false);
      setLoading(false);
    }
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <div>
      <section className='posts'>
        <div key={displayPost.id}>
          <h1>{displayPost.title}</h1>
          <h3>
            Author:{' '}
            <Link to={`/users/${displayPost.authorId}`}>
              {displayPost.author.username}
            </Link>
          </h3>
          {displayPost.content && (
            <div
              className={style.blogGraf}
              dangerouslySetInnerHTML={{ __html: displayPost.content }}
            />
          )}
          <div>
            <h3>Comments</h3>
            <CommentList
              comments={comments}
              level={0}
              postId={displayPost.id}
              onCommentAdded={handleCommentAdded}
            />
            {comments.length === 0 ? (
              <>
                <div style={{ marginTop: '2rem' }}>
                  <h3>Add a Comment</h3>
                  <textarea
                    value={reply}
                    onChange={(e) => setReply(e.target.value)}
                    placeholder='Write your comment...'
                    rows={3}
                    style={{ width: '100%', marginBottom: '0.5rem' }}
                  />
                  <button onClick={handleSubmitComment} disabled={posting}>
                    {posting ? 'Posting...' : 'Submit'}
                  </button>
                </div>
              </>
            ) : (
              ''
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

export default PostDetailPage;
