import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { MoviesProvider } from './Context/MoviesContext';
import HomePage from './pages/HomePage';
import MovieDetailsPage from './pages/MovieDetailsPage';
import AddMoviePage from './pages/AddMoviePage';
import Menu from './components/Menu';

function App() {
  return (
    <MoviesProvider>
      <Router>
        <Menu />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/add" element={<AddMoviePage />} />
          <Route path="/movies/:id" element={<MovieDetailsPage />} />
        </Routes>
      </Router>
    </MoviesProvider>
  );
}

export default App;
