// UserDisplay.jsx

function UserDisplay({ fetchUser, onEdit, currentUser }) {
  return (
    <div>
      <h4>
        Name: {fetchUser.firstname} {fetchUser.lastname}
      </h4>
      <p>Username: {fetchUser.username}</p>
      <img src={fetchUser.avatarUrl} alt='user avatar' />
      {fetchUser.username === currentUser.username && (
        <p>Email: {fetchUser.email}</p>
      )}
      <p>Bio: {fetchUser.bio}</p>
      <p>Website: {fetchUser.websiteUrl}</p>
      {fetchUser.username === currentUser.username && (
        <button onClick={onEdit}>Edit</button>
      )}
    </div>
  );
}

export default UserDisplay;
