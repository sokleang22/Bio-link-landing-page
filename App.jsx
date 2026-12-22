import { Routes, Route } from 'react-router-dom';
import Home from './Home.jsx';
import About from './About.jsx';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
    </Routes>
  );
}
