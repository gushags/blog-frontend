// UserProfile.jsx
import { useEffect, useState, useContext } from 'react';
import { useParams } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';

function UserProfile() {
  const [fetchUser, setFetchUser] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const { id } = useParams();
  const { authToken, user } = useContext(AuthContext);

  useEffect(() => {
    const fetchOneUser = async () => {
      try {
        const response = await fetch(`http://localhost:3000/users/${id}`, {
          headers: { Authorization: `Bearer ${authToken}` },
        });
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const result = await response.json();
        console.log(result);
        setFetchUser(result.data);
      } catch (error) {
        setError(error);
      } finally {
        setLoading(false);
      }
    };

    fetchOneUser();
  }, [id, authToken]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <div>
      <h4>
        Name: {fetchUser.firstname} {fetchUser.lastname}
      </h4>
      <p>Username: {fetchUser.username}</p>
      {fetchUser.username === user.username && <p>Email: {fetchUser.email}</p>}
      <p>Bio: {fetchUser.bio}</p>
      <p>Website: {fetchUser.websiteUrl}</p>
      {fetchUser.username === user.username && <button>Edit</button>}
    </div>
  );
}

export default UserProfile;
