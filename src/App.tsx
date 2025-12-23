
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import SitesPage from './pages/SitesPage';
import OfficesPage from './pages/OfficesPage';
import OfficeDetailsPage from './pages/OfficeDetailsPage';
import BookingsPage from './pages/BookingsPage';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<SitesPage />} />
          <Route path="offices" element={<OfficesPage />} />
          <Route path="offices/:id" element={<OfficeDetailsPage />} />
          <Route path="bookings" element={<BookingsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
