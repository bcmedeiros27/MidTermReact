import { Link, Outlet } from 'react-router-dom';
import ThemeSelector from './ThemeSelector';
import { useTheme } from '../context/ThemeContext';

export default function Layout() {
  const { theme } = useTheme();

  return (
    <div>
      <nav>
        <div>
          <Link style={{ color: theme.link }} to="/">
            Home
          </Link>

          <span> | </span>

          <Link style={{ color: theme.link }} to="/products">
            Products
          </Link>
          
          <span> |  </span>
                <ThemeSelector />
        </div>

  
      </nav>

      <hr />

      <Outlet />
    </div>
  );
}