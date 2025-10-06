import React from 'react';
import MovieCard from './MovieCard';

const MovieGrid = ({ movies }) => (
  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '20px' }}>
    {movies.map(movie => <MovieCard key={movie._id} movie={movie} />)}
  </div>
);

export default MovieGrid;
