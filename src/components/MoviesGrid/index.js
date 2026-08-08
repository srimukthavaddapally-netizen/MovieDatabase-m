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
  const [moviesData, setMoviesData] = useState({
    movies: [],
    totalPages: 1,
  })
  const [page, setPage] = useState(1)
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial)

  const getMovies = useCallback(async () => {
    setApiStatus(apiStatusConstants.inProgress)
    try {
      const response = await fetch(`${apiUrl}&page=${page}`)
      if (response.ok) {
        const data = await response.json()
        const formattedMovies = data.results.map(movie => ({
          id: movie.id,
          title: movie.title,
          posterPath: movie.poster_path,
          voteAverage: movie.vote_average,
        }))
        setMoviesData({
          movies: formattedMovies,
          totalPages: data.total_pages,
        })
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

  useEffect(() => {
    setPage(1)
  }, [apiUrl])

  const onPreviousPage = () => {
    if (page > 1) {
      setPage(prevPage => prevPage - 1)
    }
  }

  const onNextPage = () => {
    if (page < moviesData.totalPages) {
      setPage(prevPage => prevPage + 1)
    }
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
      {moviesData.movies.length === 0 ? (
        <p className="no-movies-text">No movies found.</p>
      ) : (
        <ul className="movies-grid">
          {moviesData.movies.map(movie => (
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
        >
          Previous
        </button>
        <p className="page-number">
          Page {page} of {moviesData.totalPages}
        </p>
        <button
          type="button"
          onClick={onNextPage}
          disabled={page === moviesData.totalPages}
          className="pagination-button"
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