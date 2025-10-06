import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { MoviesContext } from '../Context/MoviesContext';
import './MovieCard.css';

const MovieCard = ({ movie }) => {
  const { deleteMovie } = useContext(MoviesContext);

  return (
    <div className="card movie-card h-100">
      <img src={movie.image} className="card-img-top" alt={movie.title} />
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{movie.title}</h5>
        <p className="card-text">{movie.year} - {movie.type}</p>
        <p className="card-text"><small className="text-muted">By: {movie.author}</small></p>
        <div className="mt-auto">
          <Link to={`/movies/${movie.id}`} className="btn btn-dark btn-sm me-2">Details</Link>
          <button onClick={() => deleteMovie(movie.id)} className="btn btn-warning btn-sm">Delete</button>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
