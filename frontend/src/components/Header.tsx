import { FormEvent, useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { api } from '../api/client';

export function Header() {
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const navigate = useNavigate();

  const [query, setQuery] = useState('');
  const [categories, setCategories] = useState<string[]>([]);
  const [categoriesError, setCategoriesError] = useState(false);

  useEffect(() => {
    if (location.pathname === '/search') {
      setQuery(searchParams.get('q') ?? '');
    }
  }, [location.pathname, searchParams]);

  useEffect(() => {
    let active = true;
    api
      .getCategories()
      .then((list) => {
        if (active) {
          setCategories(list);
          setCategoriesError(false);
        }
      })
      .catch(() => {
        if (active) {
          setCategoriesError(true);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (trimmed) {
      navigate(`/search?q=${encodeURIComponent(trimmed)}`);
    } else {
      navigate('/search');
    }
  };

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="brand">
          Catalogue
        </Link>

        <form onSubmit={handleSearch} className="search-form" role="search">
          <input
            type="search"
            aria-label="Search products"
            className="search-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products..."
          />
          <button type="submit" className="btn btn-primary">
            Search
          </button>
        </form>

        <nav className="nav-links" aria-label="Product categories">
          {categoriesError ? (
            <span className="nav-link">Categories unavailable</span>
          ) : (
            categories.map((cat) => (
              <NavLink
                key={cat}
                to={`/category/${encodeURIComponent(cat)}`}
                className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
              >
                {cat}
              </NavLink>
            ))
          )}
        </nav>
      </div>
    </header>
  );
}
