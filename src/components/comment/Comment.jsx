// Comment.jsx
import { useState } from 'react';
import CommentList from '../commentList/CommentList';
import EditComment from '../editComment/EditComment';
import style from './Comment.module.css';

function Comment({ comment, level, postId, authToken, user, onCommentAdded }) {
  const [reply, setReply] = useState('');
  const [showInput, setShowInput] = useState(false);
  const [showEdit, setShowEdit] = useState(false);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const handleSubmitReply = async () => {
    setLoading(true);
    setError(null);

    try {
      const commentData = {
        content: reply,
        postId: postId,
        parentId: comment.id,
        published: true,
      };

      const response = await fetch(
        `http://localhost:3000/posts/${postId}/comments`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${authToken}`,
          },
          body: JSON.stringify(commentData),
        }
      );

      if (!response.ok) throw new Error(`HTTP error! ${response.status}`);

      if (onCommentAdded) onCommentAdded();

      setReply('');
      setShowInput(false);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ marginLeft: `${level * 20}px` }}>
      {!showEdit && (
        <p>
          <strong>{comment.owner.username}</strong>: {comment.content}
        </p>
      )}

      {authToken && user.id == comment.ownerId && showEdit && (
        <EditComment
          authToken={authToken}
          comment={comment}
          onCommentAdded={onCommentAdded}
          setShowEdit={setShowEdit}
          showEdit={showEdit}
        />
      )}
      <div className={style.reply}>
        {authToken && (
          <p
            className={style.linkText}
            onClick={() => setShowInput(!showInput)}
          >
            {!showInput && !showEdit && 'Reply'}
          </p>
        )}
        {authToken && user.id == comment.ownerId && (
          <p className={style.linkText} onClick={() => setShowEdit(!showEdit)}>
            {!showEdit ? 'Edit' : ''}
          </p>
        )}
      </div>

      {showInput && (
        <div>
          {error && <p style={{ color: 'red' }}>Error: {error.message}</p>}
          {loading && <p>Loading...</p>}
          <textarea
            name='reply'
            value={reply}
            onChange={(e) => setReply(e.target.value)}
            placeholder='Write your comment...'
            rows={3}
            style={{ width: '100%', marginBottom: '0.5rem' }}
          />

          <button onClick={handleSubmitReply}>Submit Reply</button>
        </div>
      )}

      {comment.replies?.length > 0 && (
        <CommentList
          comments={comment.replies}
          level={level + 1}
          postId={postId}
          onCommentAdded={onCommentAdded}
        />
      )}
    </div>
  );
}

export default Comment;
