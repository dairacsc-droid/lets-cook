import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/navbar";
import Inicio from "./paginas/index";
import "./App.css";
import Recetas from "./paginas/recetas";
import PostresDestacados from "./paginas/postresdestacados";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/recetas" element={<Recetas />} />
        <Route path="/postresdestacados" element={<PostresDestacados />} />
      </Routes>
    </Router>
  );
}
export default App;
