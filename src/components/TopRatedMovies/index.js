import MoviesGrid from '../MoviesGrid'
import {API_KEY, BASE_URL} from '../../api'

const TopRatedMovies = () => (
  <MoviesGrid
    apiUrl={`${BASE_URL}/movie/top_rated?api_key=${API_KEY}&language=en-US`}
    heading="Top Rated Movies"
  />
)

export default TopRatedMovies