import {useParams} from 'react-router-dom'
import MoviesGrid from '../MoviesGrid'
import {API_KEY, BASE_URL} from '../../api'

const SearchedMovies = () => {
  const {query} = useParams()

  return (
    <MoviesGrid
      apiUrl={`${BASE_URL}/search/movie?api_key=${API_KEY}&language=en-US&query=${query}`}
      heading={`Search results for "${query}"`}
    />
  )
}

export default SearchedMovies