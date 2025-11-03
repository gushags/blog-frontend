// PostDetailLayout.jsx

import { Outlet } from 'react-router-dom';
import PostsList from '../PostsList/PostsList';

function PostDetailLayout() {
  return (
    <div>
      <aside>
        <PostsList />
      </aside>
      <main>
        <Outlet /> {/* PostDetailPage appears here */}
      </main>
    </div>
  );
}

export default PostDetailLayout;
