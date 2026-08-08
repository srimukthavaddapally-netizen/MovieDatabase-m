import {useState, useEffect} from 'react'
import {useParams} from 'react-router-dom'
import {API_KEY, BASE_URL, IMAGE_BASE_URL} from '../../api'
import './MovieDetails.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  inProgress: 'IN_PROGRESS',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

const MovieDetails = () => {
  const {id} = useParams()
  const [movie, setMovie] = useState(null)
  const [cast, setCast] = useState([])
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial)

  useEffect(() => {
    const getMovieDetails = async () => {
      setApiStatus(apiStatusConstants.inProgress)
      try {
        const [detailsResponse, creditsResponse] = await Promise.all([
          fetch(`${BASE_URL}/movie/${id}?api_key=${API_KEY}&language=en-US`),
          fetch(
            `${BASE_URL}/movie/${id}/credits?api_key=${API_KEY}&language=en-US`,
          ),
        ])

        if (detailsResponse.ok && creditsResponse.ok) {
          const detailsData = await detailsResponse.json()
          const creditsData = await creditsResponse.json()

          setMovie({
            id: detailsData.id,
            title: detailsData.title,
            posterPath: detailsData.poster_path,
            voteAverage: detailsData.vote_average,
            runtime: detailsData.runtime,
            genres: detailsData.genres,
            releaseDate: detailsData.release_date,
            overview: detailsData.overview,
          })

          const formattedCast = creditsData.cast.map(member => ({
            id: member.cast_id || member.credit_id,
            name: member.name,
            character: member.character,
            profilePath: member.profile_path,
          }))
          setCast(formattedCast)
          setApiStatus(apiStatusConstants.success)
        } else {
          setApiStatus(apiStatusConstants.failure)
        }
      } catch (error) {
        setApiStatus(apiStatusConstants.failure)
      }
    }

    getMovieDetails()
  }, [id])

  const renderLoading = () => (
    <div className="loader-container" testid="loader">
      <p>Loading...</p>
    </div>
  )

  const renderFailure = () => (
    <div className="failure-container">
      <p>Something went wrong. Please try again.</p>
    </div>
  )

  const renderSuccess = () => (
    <>
      <div className="movie-details-section">
        <img
          src={
            movie.posterPath
              ? `${IMAGE_BASE_URL}${movie.posterPath}`
              : 'https://via.placeholder.com/500x750?text=No+Image'
          }
          alt={movie.title}
          className="details-poster"
        />
        <div className="details-info">
          <h1 className="details-title">{movie.title}</h1>
          <p className="details-rating">⭐ {movie.voteAverage}</p>
          <p className="details-text">Duration: {movie.runtime} mins</p>
          <p className="details-text">
            Genre: {movie.genres.map(genre => genre.name).join(', ')}
          </p>
          <p className="details-text">Release Date: {movie.releaseDate}</p>
          <p className="details-overview">{movie.overview}</p>
        </div>
      </div>
      <div className="cast-section">
        <h2 className="cast-heading">Cast</h2>
        <ul className="cast-grid">
          {cast.map(member => (
            <li className="cast-card" key={member.id}>
              <img
                src={
                  member.profilePath
                    ? `${IMAGE_BASE_URL}${member.profilePath}`
                    : 'https://via.placeholder.com/300x450?text=No+Image'
                }
                alt={member.name}
                className="cast-image"
              />
              <p className="cast-name">{member.name}</p>
              <p className="cast-character">as {member.character}</p>
            </li>
          ))}
        </ul>
      </div>
    </>
  )

  const renderContent = () => {
    switch (apiStatus) {
      case apiStatusConstants.inProgress:
        return renderLoading()
      case apiStatusConstants.success:
        return renderSuccess()
      case apiStatusConstants.failure:
        return renderFailure()
      default:
        return null
    }
  }

  return <div className="movie-details-container">{renderContent()}</div>
}

export default MovieDetails