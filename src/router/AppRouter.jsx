// AppRouter.jsx

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import RootLayout from '../components/RootLayout/RootLayout';
import HomePage from '../pages/HomePage/HomePage';
import PostDetailLayout from '../pages/PostDetailLayout/PostDetailLayout';
import PostDetailPage from '../pages/PostDetailPage/PostDetailPage';
import UserProfile from '../pages/UsersProfile/UserProfile';
import AuthLogin from '../AuthPage/AuthLogin/AuthLogin';

export default function AppRouter() {
  return (
    <Router>
      <Routes>
        <Route path='/' element={<RootLayout />}>
          {/* These pages share the same navbar */}
          <Route index element={<HomePage />} />
          <Route path='posts' element={<PostDetailLayout />}>
            <Route path=':id' element={<PostDetailPage />} />
          </Route>
          <Route path='users/:id' element={<UserProfile />} />
          <Route path='auth/login' element={<AuthLogin />} />
        </Route>
      </Routes>
    </Router>
  );
}
