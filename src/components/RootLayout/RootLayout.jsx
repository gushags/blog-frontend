// RootLayout.jsx

import { Outlet } from 'react-router-dom';
import Navigation from '../navigation/Navigation';

function RootLayout() {
  return (
    <>
      <Navigation />
      <Outlet /> {/* All pages render here */}
    </>
  );
}

export default RootLayout;
