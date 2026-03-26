import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import Destinations from './pages/Destinations';
import Vienna from './pages/Vienna';
import Sydney from './pages/Sydney';
import CapeTown from './pages/CapeTown';
import About from './pages/About';
import NotFound from './pages/NotFound';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/home" replace />} />
        <Route path="/home" element={<Home />} />
        <Route path="/destinations" element={<Destinations />} />
        <Route path="/destinations/vienna" element={<Vienna />} />
        <Route path="/destinations/sydney" element={<Sydney />} />
        <Route path="/destinations/cape-town" element={<CapeTown />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;