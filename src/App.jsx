import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

import Home from "./page/Home";
import Teorias from "./page/Teorias";
import EducacionEspecial from "./page/EducacionEspecial";
import Neuroeducacion from "./page/Neuroeducacion";

import "./App.css";

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/teorias" element={<Teorias />} />
          <Route 
            path="/educacion-especial" 
            element={<EducacionEspecial />} 
          />
          <Route 
            path="/neuroeducacion" 
            element={<Neuroeducacion />} 
          />
        </Routes>
      </main>
    </>
  );
  
}

export default App;
