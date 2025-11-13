// EditComment.jsx
import { useState } from 'react';
import style from './EditComment.module.css';
const API_URL = import.meta.env.VITE_API_URL;

function EditComment({
  authToken,
  comment,
  onCommentAdded,
  setShowEdit,
  showEdit,
}) {
  const [editContent, setEditContent] = useState(comment.content);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const handleEditReply = async () => {
    setLoading(true);
    setError(null);

    try {
      const commentData = {
        content: editContent,
        published: true,
      };

      const response = await fetch(
        API_URL + `/posts/${comment.postId}/comments/${comment.id}`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${authToken}`,
          },
          body: JSON.stringify(commentData),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        console.error('API error:', result);
        console.error('Validation errors:', result.errors);
        throw new Error(
          result.errors?.map((e) => e.msg).join(', ') || 'Unknown error'
        );
      }
      console.log(onCommentAdded);
      if (onCommentAdded) onCommentAdded();

      setEditContent('');
      setShowEdit(!showEdit);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };
  return (
    <>
      {error && <p style={{ color: 'red' }}>Error: {error.message}</p>}
      {loading && <p>Loading...</p>}
      <strong>{comment.owner.username}</strong>:
      <textarea
        name='editComment'
        rows={3}
        style={{ width: '100%', marginBottom: '0.5rem' }}
        value={editContent}
        onChange={(e) => {
          setEditContent(e.target.value);
        }}
      />
      <div className={style.reply}>
        <p className={style.linkText} onClick={handleEditReply}>
          Update
        </p>
        <p className={style.linkText} onClick={() => setShowEdit(!showEdit)}>
          Cancel
        </p>
      </div>
    </>
  );
}

export default EditComment;
