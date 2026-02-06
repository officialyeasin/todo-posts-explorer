import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="home-page">
      <div className="hero-content">
        <h1>
          Discover and Manage <br />
          <span className="gradient-text">Your Digital World.</span>
        </h1>

        <p>
          A premium explorer for your tasks and articles. Built with React and
          modern design principles to give you the best experience.
        </p>

        {/* CTA BUTTON */}
        <div className="hero-actions">
          <Link to="/todos" className="cta-btn">
            <span className="cta-text">Get Started</span>
            <span className="cta-icon">→</span>
          </Link>

          <Link to="/posts" className="secondary-btn">
            Explore Articles
          </Link>
        </div>
      </div>

      {/* STATS */}
      <div className="stats-grid">
        <div className="glass-card">
          <h3>200+</h3>
          <p>Placeholder Tasks</p>
        </div>
        <div className="glass-card">
          <h3>100+</h3>
          <p>Recent Articles</p>
        </div>
        <div className="glass-card">
          <h3>99%</h3>
          <p>Satisfaction</p>
        </div>
      </div>
    </div>
  );
}

export default Home;
