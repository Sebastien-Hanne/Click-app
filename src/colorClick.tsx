import { useState } from "react";

import "./style.css";

export default function App() {
  const [bg, setBg] = useState("blue");
  const [color, setColor] = useState("white");

  return (
    <div className="section section-yellow">
      <h2>ColorClick</h2>

      <div className="color-grid">
        <div className="col-options">
          <strong>backgroundColor :</strong>
          <button className="click" onClick={() => setBg("darkblue")}>
            Blue
          </button>
          <button className="click" onClick={() => setBg("black")}>
            Black
          </button>
          <button className="click" onClick={() => setBg("green")}>
            Green
          </button>

          <strong>textColor :</strong>
          <button className="click" onClick={() => setColor("red")}>
            Red
          </button>
          <button className="click" onClick={() => setColor("white")}>
            White
          </button>
          <button className="click" onClick={() => setColor("darkorange")}>
            Orange
          </button>
        </div>

        <div className="col-display">
          <div className="color-zone" style={{ background: bg, color: color }}>
            <h2>Citations de Nie Li</h2>
            <p>
              La sagesse écrase la force brute, un esprit stratégique peut
              vaincre un adversaire plus puissant.
            </p>
            <p>
              L’échec d’hier me guide aujourd’hui, et me permet de triompher
              demain.
            </p>
            <p>
              Le futur n’est pas une route tracée : je l’écris avec mes choix,
              pas avec mon origine.
            </p>
            <p>
              La connaissance est une arme. Et peu savent combien elle peut être
              tranchante.
            </p>
            <p>
              Peu importe ce que je sais : il existe toujours quelqu’un, quelque
              part, qui sait plus que moi.
            </p>
            <p>
              Transmettre le savoir, c’est prolonger la vie au-delà de soi-même.
            </p>
            <p>
              L’humain a beau être doté de raison, cela ne le rend pas plus sage
              pour autant.
            </p>
            <p>
              Être intelligent ne signifie pas être sage ; beaucoup comprennent,
              peu apprennent.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
