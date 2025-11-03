// import { useState } from 'react';
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Posts from './components/posts';
import DisplayPost from './components/displayPost';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/posts' element={<Posts />}></Route>
        <Route path='/posts/:id' element={<DisplayPost />}></Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
