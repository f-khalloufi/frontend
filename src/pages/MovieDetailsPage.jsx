import React, { useContext, useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MoviesContext } from '../Context/MoviesContext';
import axios from 'axios';
import './MovieDetailsPage.css';

const MovieDetailsPage = () => {
  const { id } = useParams(); 
  const { movies } = useContext(MoviesContext);
  const [movie, setMovie] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!id) return;

    const found = movies.find(m => m.id === id);
    if (found) {
      setMovie(found);
    } else {
      axios.get(`http://localhost:5000/api/movies/${id}`)
        .then(res => setMovie(res.data))
        .catch(err => console.error(err));
    }
  }, [id, movies]);

  if (!movie) return <p className="text-center mt-4">Loading movie details...</p>;

  const handleUpdate = () => {
    navigate('/add', { state: { movie } }); 
  };

  return (
    <div className="details-container">
      <h1>{movie.title}</h1>
      <img src={movie.image} alt={movie.title} />
      <p><strong>Year:</strong> {movie.year}</p>
      <p><strong>Type:</strong> {movie.type}</p>
      <p><strong>Author:</strong> {movie.author}</p>
      <p>{movie.description}</p>

      <div className="text-center mt-3">
        <button className="btn btn-dark" onClick={handleUpdate}>
          Update Movie
        </button>
      </div>
    </div>
  );
};

export default MovieDetailsPage;
