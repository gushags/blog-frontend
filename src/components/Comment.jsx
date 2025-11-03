// Comment.jsx

function Comment({ comment }) {
  return (
    <div key={comment.id}>
      <h4>{comment.content}</h4>
      <small>{comment.owner.username}</small>
      <hr />
    </div>
  );
}

export default Comment;
