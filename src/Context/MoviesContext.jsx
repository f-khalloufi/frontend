import React, { createContext, useState, useEffect } from "react";
import axios from "axios";

export const MoviesContext = createContext();

export const MoviesProvider = ({ children }) => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);

  const API_URL = "http://localhost:5000/api/movies";

  // Fetch all movies
  const fetchMovies = async () => {
    setLoading(true);
    try {
      const res = await axios.get(API_URL);
      setMovies(res.data);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  // Add a movie
  const addMovie = async (movie) => {
    try {
      const res = await axios.post(API_URL, movie);
      setMovies([...movies, res.data]);
      fetchMovies();
    } catch (err) {
      console.error(err);
    }
  };

const updateMovie = async (id, updatedMovie) => {
  try {
    const res = await axios.put(`${API_URL}/${id}`, updatedMovie);
          fetchMovies();

    setMovies(movies.map(m => (m.id === id ? res.data : m)));

 
  } catch (err) {
    console.error(err);
  }
};

  // Delete a movie
  const deleteMovie = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setMovies(movies.filter(m => m.id !== id));
         fetchMovies();
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  return (
    <MoviesContext.Provider value={{ movies, loading, addMovie, updateMovie, deleteMovie }}>
      {children}
    </MoviesContext.Provider>
  );
};
