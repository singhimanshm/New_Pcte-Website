import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import Placeholder from './pages/Placeholder';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about/*" element={<Placeholder />} />
        <Route path="/courses/*" element={<Placeholder />} />
        <Route path="/life-at-pcte/*" element={<Placeholder />} />
        <Route path="/admission/*" element={<Placeholder />} />
        <Route path="/contact" element={<Placeholder />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
