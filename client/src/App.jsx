import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import ChatWidget from './components/ChatWidget';
import SupportDashboard from './components/SupportDashboard';
import './index.css';

function Storefront() {
  return (
    <div className="storefront">
      <div className="hero">
        <h1>Welcome to NextGen Commerce</h1>
        <p>Discover the finest products with lightning-fast delivery and world-class customer support.</p>
        <button className="btn-primary" style={{ fontSize: '1.1rem', padding: '12px 24px' }}>Shop Now</button>
      </div>
      
      {/* Absolute positioned demo link */}
      <div style={{ position: 'fixed', top: '20px', left: '20px' }}>
        <Link to="/support" className="btn-primary" style={{ background: 'var(--bg-tertiary)', color: 'var(--text-primary)' }}>
          Agent Dashboard &rarr;
        </Link>
      </div>

      <ChatWidget />
    </div>
  );
}

function NavigationWrapper() {
  const location = useLocation();
  
  if (location.pathname === '/support') {
    return (
      <div className="app-container">
        <div style={{ position: 'absolute', top: '20px', right: '20px', zIndex: 10 }}>
          <Link to="/" className="btn-primary" style={{ background: 'var(--bg-tertiary)', color: 'var(--text-primary)' }}>
            &larr; Back to Store
          </Link>
        </div>
        <SupportDashboard />
      </div>
    );
  }

  return <Storefront />;
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="*" element={<NavigationWrapper />} />
      </Routes>
    </Router>
  );
}
