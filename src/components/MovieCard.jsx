import Poster from "./Poster";
import Tag from "./Tag";

export default function MovieCard({ title, genre, src, rating,alt,size }) {
  return (
    <div className="movie-card">
      <Poster src={src} alt={alt} size={size} />
      <h2>{title}</h2>
      <Tag label={genre} color="blue" />
      {rating >= 8 && <Tag label="Recommended" color="green" />}
    </div>
  );
}
