import React from "react";

function Monoxido() {
  return (
    <section id="monoxido" className="full-section">
      <h2>Monóxido de Carbono (CO)</h2>
      <p>
        El monóxido de carbono (CO) es un gas tóxico, incoloro e inodoro que se genera 
        cuando se produce una combustión incompleta de materiales como gas, leña, carbón, 
        querosén o nafta. Es conocido como el "asesino silencioso".
      </p>

      <div className="info-cards-vertical">
        <div className="card">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/7/7e/Gas_heater.jpg"
            alt="Fuentes comunes de monóxido"
          />
          <h3>Fuentes comunes</h3>
          <ul>
            <li>Estufas, calefones o cocinas a gas en mal estado o mal ventiladas.</li>
            <li>Vehículos encendidos en garajes cerrados.</li>
            <li>Braseros, parrillas o generadores usados en interiores.</li>
            <li>Chimeneas con salida de humo obstruida.</li>
          </ul>
        </div>

        <div className="card">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/1/15/Carbon_monoxide_poisoning_symptoms.png"
            alt="Efectos del monóxido de carbono"
          />
          <h3>Efectos en la salud</h3>
          <p>
            El CO reemplaza el oxígeno en la sangre al unirse con la hemoglobina,
            impidiendo que llegue suficiente oxígeno a los órganos vitales. 
            Los síntomas iniciales son dolor de cabeza, mareos, náuseas, confusión 
            y debilidad. Una exposición prolongada puede causar pérdida del conocimiento 
            y la muerte.
          </p>
        </div>

        <div className="card">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/a/ab/Carbon_monoxide_detector.jpg"
            alt="Prevención del monóxido"
          />
          <h3>Prevención</h3>
          <ul>
            <li>Instalar detectores de monóxido de carbono en el hogar.</li>
            <li>Revisar las instalaciones de gas y los artefactos una vez al año.</li>
            <li>Mantener una buena ventilación en los ambientes calefaccionados.</li>
            <li>No usar braseros, parrillas o generadores dentro de la casa.</li>
            <li>Si alguien presenta síntomas, abrir puertas y ventanas, salir al aire libre y llamar al 107.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default Monoxido;
