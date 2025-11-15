import "./Hero.css";


function Hero() {
  return (
    <section id="Main" className="main">
      <div className="main-content">
        <h1>
          Seja bem-vindo <span className="emoji">👋🏽</span>😀
        </h1>
        <p>Crio aplicações web</p>

        <a href="#projetos">
          <button className="button">👇🏽 Veja meus projetos 👇🏽</button>
        </a>
      </div>
    </section>
  );
}

export default Hero();
