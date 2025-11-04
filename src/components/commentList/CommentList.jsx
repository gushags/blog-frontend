// CommentList.jsx

import { useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import Comment from '../comment/Comment';

function CommentList({ comments, level = 0, postId, onCommentAdded }) {
  const { authToken } = useContext(AuthContext);

  return (
    <div>
      {comments.map((comment) => (
        <Comment
          key={comment.id}
          comment={comment}
          level={level}
          authToken={authToken}
          postId={postId}
          onCommentAdded={onCommentAdded}
        />
      ))}
    </div>
  );
}

export default CommentList;
