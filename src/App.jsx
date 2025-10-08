import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './Components/Header';
import BuscadorPage from './Pages/BuscadorPage';
import ProfilePage from './Pages/ProfilePage';
import IdPage from './Pages/IdPage';
import NotFoundPage from './Pages/NotFoundPage';

function App() {
  return (
    <div className="App">
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<BuscadorPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/:id" element={<IdPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
