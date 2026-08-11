import {useState, useEffect, useCallback} from 'react'
import MovieCard from '../MovieCard'
import './MoviesGrid.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  inProgress: 'IN_PROGRESS',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

const MoviesGrid = ({apiUrl, heading}) => {
  const [movies, setMovies] = useState([])
  const [page, setPage] = useState(1)
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial)

  useEffect(() => {
    setPage(1)
  }, [apiUrl])

  const getMovies = useCallback(async () => {
    setApiStatus(apiStatusConstants.inProgress)
    try {
      const response = await fetch(`${apiUrl}&page=${page}`)
      if (response.ok) {
        const data = await response.json()
        const formattedMovies = (data.results || []).map(movie => ({
          id: movie.id,
          title: movie.title,
          posterPath: movie.poster_path,
          voteAverage: movie.vote_average,
        }))
        setMovies(formattedMovies)
        setApiStatus(apiStatusConstants.success)
      } else {
        setApiStatus(apiStatusConstants.failure)
      }
    } catch (error) {
      setApiStatus(apiStatusConstants.failure)
    }
  }, [apiUrl, page])

  useEffect(() => {
    getMovies()
  }, [getMovies])

  const onPreviousPage = () => {
    setPage(prevPage => (prevPage > 1 ? prevPage - 1 : prevPage))
  }

  const onNextPage = () => {
    setPage(prevPage => prevPage + 1)
  }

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
      {movies.length === 0 ? (
        <p className="no-movies-text">No movies found.</p>
      ) : (
        <ul className="movies-grid">
          {movies.map(movie => (
            <MovieCard movieDetails={movie} key={movie.id} />
          ))}
        </ul>
      )}
      <div className="pagination-container">
        <button
          type="button"
          onClick={onPreviousPage}
          disabled={page === 1}
          className="pagination-button"
          testid="prevButton"
        >
          Prev
        </button>
        <p className="page-number">{page}</p>
        <button
          type="button"
          onClick={onNextPage}
          className="pagination-button"
          testid="nextButton"
        >
          Next
        </button>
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

  return (
    <div className="movies-page-container">
      <h1 className="page-heading">{heading}</h1>
      {renderContent()}
    </div>
  )
}

export default MoviesGrid
