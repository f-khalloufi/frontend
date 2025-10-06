import React, { useContext } from 'react';
import { MoviesContext } from '../Context/MoviesContext';
import MovieGrid from '../components/MovieGrid';
import './Home.css'; 
import 'bootstrap/dist/css/bootstrap.min.css';

const HomePage = () => {
  const { movies, loading } = useContext(MoviesContext);

  if (loading) return <p className="text-center mt-4">Loading...</p>;

  return (
    <div className="container">
      <h1>Movie Grid</h1>
      <MovieGrid movies={movies} />
    </div>
  );
};

export default HomePage;
