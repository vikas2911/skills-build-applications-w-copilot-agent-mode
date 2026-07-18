import { Routes, Route, Link } from 'react-router-dom';
import './styles.css';

function Home() {
  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="card shadow-sm">
            <div className="card-body">
              <h1 className="display-6 fw-bold">OctoFit Tracker</h1>
              <p className="lead">A modern multi-tier fitness tracking experience.</p>
              <div className="d-flex gap-3 mt-4">
                <Link className="btn btn-primary" to="/">Dashboard</Link>
                <Link className="btn btn-outline-secondary" to="/about">About</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function About() {
  return (
    <div className="container py-5">
      <div className="card shadow-sm">
        <div className="card-body">
          <h2>About OctoFit</h2>
          <p>Built with React 19, Vite, and a Node.js + MongoDB backend.</p>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <div>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container">
          <Link className="navbar-brand" to="/">OctoFit</Link>
        </div>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </div>
  );
}
