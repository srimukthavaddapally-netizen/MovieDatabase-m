import {Link} from 'react-router-dom'
import {IMAGE_BASE_URL} from '../../api'
import './MovieCard.css'

const MovieCard = ({movieDetails}) => {
  const {id, title, posterPath, voteAverage} = movieDetails

  return (
    <li className="movie-card">
      <img
        src={
          posterPath
            ? `${IMAGE_BASE_URL}${posterPath}`
            : 'https://via.placeholder.com/500x750?text=No+Image'
        }
        alt={title}
        className="movie-poster"
      />
      <h3 className="movie-title">{title}</h3>
      <p className="movie-rating">⭐ {voteAverage}</p>
      <Link to={`/movies/${id}`} className="details-link">
        <button type="button" className="details-button">
          View Details
        </button>
      </Link>
    </li>
  )
}

export default MovieCard