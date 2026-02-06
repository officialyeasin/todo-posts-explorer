import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

function Navbar() {
  const location = useLocation();
  const isActive = (path) => location.pathname === path;

  return (
    <header className="glass-header">
      <div className="nav-container">
        {/* Animated Brand Name */}
        <motion.div 
          whileHover={{ scale: 1.05 }}
          className="nav-brand"
        >
          <span className="brand-dot"></span>
          Explorer
        </motion.div>

        <nav className="nav-links">
          {['/', '/todos', '/posts'].map((path) => {
            const label = path === '/' ? 'Home' : path.substring(1).charAt(0).toUpperCase() + path.slice(2);
            return (
              <Link 
                key={path}
                to={path} 
                className={`nav-item ${isActive(path) ? 'active' : ''}`}
              >
                {label}
                {/* Active Indicator Line */}
                {isActive(path) && (
                  <motion.div 
                    layoutId="activeTab"
                    className="active-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;