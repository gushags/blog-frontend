// UserProfile.jsx
import { useEffect, useState, useContext } from 'react';
import { useParams } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';

function UserProfile() {
  const [user, setUser] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const { id } = useParams();
  const { authToken } = useContext(AuthContext);
  console.log(authToken);
  useEffect(() => {
    const fetchOneUser = async () => {
      try {
        console.log('Auth token in UserProfile:', authToken);
        const response = await fetch(`http://localhost:3000/users/${id}`, {
          headers: { Authorization: `Bearer ${authToken}` },
        });
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const result = await response.json();
        console.log(result);
        setUser(result.data);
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

  return <div>This is the user Profile page for userId: {user.id}</div>;
}

export default UserProfile;
