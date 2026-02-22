import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Content from './Content.jsx';
import Drivers from "./Drivers.jsx";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Content />} />
        <Route path="/drivers" element={<Drivers />} />
      </Routes>
    </Router>
  );
}

export default App;