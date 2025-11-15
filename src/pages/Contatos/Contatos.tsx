import "./Contatos.css";

function Contatos() {
  return (
    <footer id="Contatos">
      <h3>Vamos conversar?</h3>
      <div className="aplicativos">
        <div className="app">
          <a
            href="https://www.instagram.com/sarkovyfedorov?igsh=empiNHVrejE5dW5l&utm_source=qr"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src="images/instagram.png" alt="Instagram" title="Instagram" />
          </a>
        </div>

        <div className="app">
          <a
            href="https://www.linkedin.com/in/lucas-sidney-"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src="images/logo-linkedin.png" alt="LinkedIn" title="LinkedIn" />
          </a>
        </div>

        <div className="app">
          <a
            href="https://github.com/Lucassdiney"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src="images/github.png" alt="Github" title="Github" />
          </a>
        </div>

        <div className="app">
          <a
            href="https://docs.google.com/document/d/1rFS1hB5DGXpSY6bm8wlqSd4ZV00oVBwBIdGL1cgPUWs/edit?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src="images/arquivo.png" alt="Currículo" title="Currículo" />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Contatos();
