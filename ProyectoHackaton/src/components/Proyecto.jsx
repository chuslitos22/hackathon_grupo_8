import React from "react";

function Proyecto() {
  return (
    <section id="proyecto" className="full-section">
      <h2>Juego: Atrapa el Monóxido</h2>
      <p>
        “Atrapa el Monóxido” es un videojuego educativo desarrollado en <strong>Python con Pygame</strong>.
        Busca concientizar sobre los peligros del monóxido de carbono de una manera divertida e interactiva.
        El jugador controla un avión que debe atrapar las partículas de monóxido que aparecen en el aire,
        simbolizando la importancia de detectarlo a tiempo para evitar accidentes.
      </p>

      <div className="info-cards-vertical">
        <div className="card">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/e/e6/Pixel_airplane.png"
            alt="Juego del avión"
          />
          <h3>Cómo se juega</h3>
          <p>
            El jugador maneja un avión con las teclas de dirección del teclado. 
            Debe atrapar las burbujas de monóxido que caen del cielo para sumar puntos 
            y evitar que se acumulen. Si deja pasar muchas, el nivel termina.
          </p>
        </div>

        <div className="card">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/3/35/Pygame_logo.svg"
            alt="Desarrollo en Pygame"
          />
          <h3>Desarrollo</h3>
          <p>
            El juego fue programado en <strong>Visual Studio Code</strong> usando la librería <strong>Pygame</strong>.
            Se trabajó con sprites, detección de colisiones, movimiento y manejo de eventos del teclado.
            El objetivo fue crear una experiencia educativa simple, atractiva y funcional.
          </p>
        </div>

        <div className="card">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/d/d1/Student_team_project.jpg"
            alt="Objetivo del proyecto"
          />
          <h3>Objetivo educativo</h3>
          <p>
            Enseñar a los usuarios, especialmente estudiantes, cómo el monóxido de carbono puede ser 
            peligroso incluso sin ser visto ni olido, y fomentar el uso de detectores y buenas prácticas 
            de ventilación en los hogares.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Proyecto;
