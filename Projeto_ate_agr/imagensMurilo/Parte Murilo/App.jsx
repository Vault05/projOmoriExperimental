import { Routes, Route } from 'react-router-dom';
import LocationsP from './LocationsP.jsx';
import MapP from './MapP.jsx';

function App() {
  return (
    <Routes>
      <Route path="/" element={<LocationsP />} />
      <Route path="/locais" element={<LocationsP />} />
      <Route path="/locations" element={<LocationsP />} />
      <Route path="/mapa" element={<MapP />} />
      <Route path="/map" element={<MapP />} />
    </Routes>
  );
}

export default App;