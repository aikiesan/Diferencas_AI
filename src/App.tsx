import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Home } from './pages/Home';
import { ModelDetails } from './pages/ModelDetails';
import { Ecosystem } from './pages/Ecosystem';

function App() {
  return (
    <Router basename="/Diferencas_AI">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/modelo/:id" element={<ModelDetails />} />
        <Route path="/ecossistema" element={<Ecosystem />} />
      </Routes>
    </Router>
  );
}

export default App;
