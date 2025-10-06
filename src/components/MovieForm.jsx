import React, { useState, useContext, useEffect } from 'react';
import { MoviesContext } from '../Context/MoviesContext';
import { useNavigate, useLocation } from 'react-router-dom';
import './MovieForm.css';

const MovieForm = () => {
  const { addMovie, updateMovie } = useContext(MoviesContext);
  const navigate = useNavigate();
  const location = useLocation();

  const movie = location.state?.movie;

  const [formData, setFormData] = useState({
    title: '',
    year: '',
    type: '',
    image: '',
    author: '',
    description: ''
  });

  useEffect(() => {
    if (movie) {
      setFormData({
        title: movie.title || '',
        year: movie.year || '',
        type: movie.type || '',
        image: movie.image || '',
        author: movie.author || '',
        description: movie.description || ''
      });
    }
  }, [movie]);

  const handleChange = (e) => setFormData({...formData, [e.target.name]: e.target.value});

  const handleSubmit = (e) => {
    e.preventDefault();
    if (movie) {
      updateMovie(movie.id, formData); 
    } else {
      addMovie(formData); 
    }
    navigate('/'); 
  };

  const handleCancel = () => {
    navigate(-1);
  };

  return (
    <form className="movie-form" onSubmit={handleSubmit}>
      {['title','year','type','image','author','description'].map(field => (
        <div className="mb-3" key={field}>
          <label className="form-label">{field.charAt(0).toUpperCase() + field.slice(1)}</label>
          {field === 'description' ? (
            <textarea
              className="form-control"
              name={field}
              value={formData[field]}
              onChange={handleChange}
              rows={3}
              required
            />
          ) : (
            <input
              type={field === 'year' ? 'number' : 'text'}
              className="form-control"
              name={field}
              value={formData[field]}
              onChange={handleChange}
              required
            />
          )}
        </div>
      ))}

      <div className="d-flex justify-content-between">
        <button type="submit" className="btn btn-dark">
          {movie ? 'Update' : 'Add'} Movie
        </button>
        <button type="button" className="btn btn-warning" onClick={handleCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
};

export default MovieForm;
