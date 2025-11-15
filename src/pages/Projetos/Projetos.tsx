import "./Projetos.css";

function Projetos() {
  return (
    <section id="projetos" className="projetos">
      <h1>Meus projetos</h1>

      <div className="componentes">
        <div className="programas">
          <a
            href="https://github.com/Lucassdiney/Desenho3D"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src="images/rotacao3d.png" alt="desenho" />
          </a>
          <p>Fakegram</p>
          <div className="tecnologia">
            <img src="images/html.png" alt="HTML" />
            <img src="images/css.png" alt="CSS" />
          </div>
        </div>

        <div className="programas">
          <a
            href="https://github.com/Lucassdiney/Fakegram.git"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src="images/previsao do tempo.png" alt="Previsão do Tempo" />
          </a>
          <p>Previsão do tempo</p>
          <div className="tecnologia">
            <img src="images/html.png" alt="HTML" />
            <img src="images/css.png" alt="CSS" />
            <img src="images/javascript.png" alt="JavaScript" />
          </div>
        </div>

        <div className="programas">
          <a
            href="https://github.com/Lucassdiney/Criptomoedas.git"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src="images/cripto.png" alt="Criptomoedas" />
          </a>
          <p>Criptomoedas</p>
          <div className="tecnologia">
            <img src="images/html.png" alt="HTML" />
            <img src="images/css.png" alt="CSS" />
            <img src="images/typescript.png" alt="TypeScript" />
            <img src="images/node.png" alt="Node.js" />
            <img src="images/react.png" alt="React" />
            <img src="images/vite.png" alt="Vite" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Projetos();
