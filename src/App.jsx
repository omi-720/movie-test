import { useState } from 'react'
import './App.css'
import MovieCard from './components/MovieCard';
import GuestList from './components/GuestList';
import Counter from './components/Counter';
import PlanForm from './components/PlanForm';

function App() {
  const movies = [
  {
    title: "The Dark Knight",
    genre: "Action",
    src: "https://cdn.prod.website-files.com/6009ec8cda7f305645c9d91b/66a4263d01a185d5ea22eeec_6408f6e7b5811271dc883aa8_batman-min.png",
    rating: 9.0,
    size: "small",
    alt: "Image missing"
  },
  {
    title: "Lost in the Wild",
    genre: "Adventure",
    src: "https://d1csarkz8obe9u.cloudfront.net/posterpreviews/adventure-movie-poster-template-design-7b13ea2ab6f64c1ec9e1bb473f345547_screen.jpg?ts=1636999411",
    rating: 7.5,
    size: "small",
    alt: "Image missing"
  },
  {
    title: "Love & Mystery",
    genre: "Romance",
    src: "https://cdn.prod.website-files.com/6009ec8cda7f305645c9d91b/66a4263d01a185d5ea22eeec_6408f6e7b5811271dc883aa8_batman-min.png",
    rating: 8.3,
     size: "medium",
    alt: "Image missing"
  }
];


  return (
   <>
      <h1>Movie List</h1> 
     <div className="movie-list">
        {movies.map((movie, index) => (
          <MovieCard key={index} {...movie} />
        ))}
      </div>
      <GuestList/>
      <Counter/>
      <PlanForm/>
    </>
  )
}

export default App
