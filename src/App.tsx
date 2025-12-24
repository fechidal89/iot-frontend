import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import SitesPage from './pages/SitesPage';
import OfficesPage from './pages/OfficesPage';
import OfficeDetailsPage from './pages/OfficeDetailsPage';
import BookingsPage from './pages/BookingsPage';
import SiteCreatePage from './pages/SiteCreatePage';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<OfficesPage />} />
          <Route path="offices" element={<OfficesPage />} />
          <Route path="offices/:id" element={<OfficeDetailsPage />} />
          <Route path="bookings" element={<BookingsPage />} />
          <Route path="sites" element={<SitesPage />} />
          <Route path="sites/new" element={<SiteCreatePage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
