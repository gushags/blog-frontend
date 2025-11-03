// AuthLogin.jsx

import { useEffect, useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';

function AuthLogin() {
  const { login } = useContext(AuthContext);
  const [username, setUsername] = useState('Christy_Daniel');
  const [password, setPassword] = useState('irish');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loginUser = async () => {
      try {
        const postData = { username: username, password: password };
        const response = await fetch('http://localhost:3000/auth/login', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(postData),
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const result = await response.json();
        console.log(result);
        login(result.token);
      } catch (error) {
        setError(error);
      } finally {
        setLoading(false);
      }
    };

    loginUser();
  }, [username, password, login]);
  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;
  return (
    <>
      <div>Logged in!</div>
      <Link to='/'>Go To Blog Posts</Link>
    </>
  );
}

export default AuthLogin;
