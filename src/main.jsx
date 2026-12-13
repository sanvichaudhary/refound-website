import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import DemoTour from './components/DemoTour';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import ProfileModal from './components/ProfileModal';
import { ReFoundProvider } from './context/ReFoundContext';
import AboutPage from './pages/AboutPage';
import BrowseItemsPage from './pages/BrowseItemsPage';
import HomePage from './pages/HomePage';
import ItemDetailsPage from './pages/ItemDetailsPage';
import MyReportsPage from './pages/MyReportsPage';
import ReportLostPage from './pages/ReportLostPage';
import UploadFoundPage from './pages/UploadFoundPage';
import './styles/global.css';

function App() {
  return (
    <ReFoundProvider>
      <BrowserRouter>
        <div className="app-shell">
          <Navbar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/browse" element={<BrowseItemsPage />} />
              <Route path="/report-lost" element={<ReportLostPage />} />
              <Route path="/upload-found" element={<UploadFoundPage />} />
              <Route path="/item/:itemId" element={<ItemDetailsPage />} />
              <Route path="/my-reports" element={<MyReportsPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
          <DemoTour />
          <ProfileModal />
        </div>
      </BrowserRouter>
    </ReFoundProvider>
  );
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
