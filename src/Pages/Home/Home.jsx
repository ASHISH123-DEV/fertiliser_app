import { BarChart3, TrendingUp, Leaf } from "lucide-react";
import "./Home.css";

const Home = () => {
  return (
    <div className="main-content">
      <div className="home-container">
        <section className="hero-section">
          <img
            src="https://tse2.mm.bing.net/th/id/OIP.ZKeldYLTZPoJJiftZqXRBAHaE8?pid=Api&P=0&h=180"
            alt="Fertilizer field"
            className="hero-image"
          />
          <div className="hero-overlay">
            <Leaf className="hero-icon" />
            <h1>🌾 Fertilizer Supply Dashboard</h1>
            <p>
              Track fertilizer requirements, availability, and usage trends
              across India in real-time.
            </p>
            <a href="/overview" className="btn-primary">
              Explore Overview
            </a>
          </div>
        </section>

        <section className="overview-section">
          <div className="card">
            <div>
              <h3>Total Fertilizer Types</h3>
              <p>Different fertilizer products available</p>
            </div>
            <BarChart3 className="card-icon" />
          </div>

          <div className="card">
            <div>
              <h3>Average Requirement (Tons)</h3>
              <p>Average fertilizer needed per type</p>
            </div>
            <TrendingUp className="card-icon" />
          </div>

          <div className="card">
            <div>
              <h3>Quick Access</h3>
              <p>Go to Overview for detailed charts & stats</p>
              <a href="/overview" className="btn-secondary">
                View Overview
              </a>
            </div>
            <Leaf className="card-icon animate-spin" />
          </div>
        </section>

        <section className="cta-section">
          <h2>Get Insights Quickly</h2>
          <p>
            Use this dashboard to optimize fertilizer distribution and ensure
            timely supply across states.
          </p>
          <a href="/overview" className="btn-primary">
            Explore Full Dashboard
          </a>
        </section>

        <footer className="footer">
          © {new Date().getFullYear()} Fertilizer Analytics — Designed for
          Sustainability 🌱
        </footer>
      </div>
    </div>
  );
};

export default Home;
