import React from "react";
import Navbar from "./components/NavBar";
import Monoxido from "./components/Monoxido";
import Proyecto from "./components/Proyecto";
import Footer from "./components/Footer";
import "/home/estudiante/Escritorio/ProyectoHackaton/src/App.css";

function App() {
  return (
    <div className="App">
      <Navbar />
      <Monoxido />
      <Proyecto />
      <Footer />
    </div>
  );
}

export default App;
