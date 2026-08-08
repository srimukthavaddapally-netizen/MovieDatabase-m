import MoviesGrid from '../MoviesGrid'
import {API_KEY, BASE_URL} from '../../api'

const PopularMovies = () => (
  <MoviesGrid
    apiUrl={`${BASE_URL}/movie/popular?api_key=${API_KEY}&language=en-US`}
    heading="Popular Movies"
  />
)

export default PopularMovies