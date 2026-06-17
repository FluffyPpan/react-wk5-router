import React from 'react'
import {Routes,Route,Link, Router} from 'react-router'
import Home from './pages/Home'
import About from './pages/About'
import NotFound from './pages/NotFound'
export default function App() {
  return (
    <div>
      <Link to="/">หน้าแรก</Link>
      <Link to="/about">เกี่ยวกับ</Link>
      <Routes>
        <Route index element={<Home />} />
        <Route path="/aboute" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}
