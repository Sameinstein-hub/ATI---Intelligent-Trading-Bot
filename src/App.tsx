import { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import Dashboard from './components/Dashboard';
import SignalsPage from './components/SignalsPage';
import StrategiesPage from './components/StrategiesPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HeroSection setCurrentPage={setCurrentPage} />;
      case 'dashboard':
        return <Dashboard />;
      case 'signals':
        return <SignalsPage />;
      case 'strategies':
        return <StrategiesPage />;
      default:
        return <HeroSection setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-dark-900">
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      {renderPage()}
    </div>
  );
}
