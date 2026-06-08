import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Monitor from '@/pages/Monitor';
import Devices from '@/pages/Devices';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/monitor" replace />} />
        <Route path="/monitor" element={<Monitor />} />
        <Route path="/devices" element={<Devices />} />
        <Route path="*" element={<Navigate to="/monitor" replace />} />
      </Routes>
    </Router>
  );
}
