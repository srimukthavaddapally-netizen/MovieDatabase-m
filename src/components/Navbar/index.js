import {useState} from 'react'
import {Link, useHistory} from 'react-router-dom'
import './Navbar.css'

const Navbar = () => {
  const [searchInput, setSearchInput] = useState('')
  const history = useHistory()

  const onChangeSearch = event => {
    setSearchInput(event.target.value)
  }

  const onSearch = () => {
    if (searchInput.trim() !== '') {
      history.push(`/search/${searchInput}`)
    }
  }

  const onKeyDown = event => {
    if (event.key === 'Enter') {
      onSearch()
    }
  }

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-title-link">
        <h1 className="navbar-title">movieDB</h1>
      </Link>
      <ul className="navbar-links">
        <li>
          <Link to="/" className="navbar-link">
            Popular
          </Link>
        </li>
        <li>
          <Link to="/top-rated" className="navbar-link">
            Top Rated
          </Link>
        </li>
        <li>
          <Link to="/upcoming" className="navbar-link">
            Upcoming
          </Link>
        </li>
      </ul>
      <div className="search-container">
        <input
          type="search"
          className="search-input"
          placeholder="Search movies..."
          value={searchInput}
          onChange={onChangeSearch}
          onKeyDown={onKeyDown}
        />
        <button
          type="button"
          className="search-button"
          onClick={onSearch}
          testid="searchButton"
        >
          Search
        </button>
      </div>
    </nav>
  )
}

export default Navbar