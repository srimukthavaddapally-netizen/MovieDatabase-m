import MoviesGrid from '../MoviesGrid'
import {API_KEY, BASE_URL} from '../../api'

const UpcomingMovies = () => (
  <MoviesGrid
    apiUrl={`${BASE_URL}/movie/upcoming?api_key=${API_KEY}&language=en-US`}
    heading="Upcoming Movies"
  />
)

export default UpcomingMovies