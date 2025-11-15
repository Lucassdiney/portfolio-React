import "./Sobre.css";


function Sobre() {
  return (
    <section id="Sobre" className="sobre">
      <div>
        <h1>Sobre</h1>
        <p>
          Me chamo <strong>Lucas Sidney Nogueira Rocha</strong>, tenho 26 anos e sou natural do Ceará. 
          Concluí o ensino médio no IFCE com o curso técnico em eletroeletrônica. 
          Atualmente estou cursando <strong>Engenharia de Software</strong> na Estácio. 
          Sou apaixonado por tecnologia desde 2016, quando programei pela primeira vez em Pascal, 
          e busco a perfeição em cada linha de código.
          <br /><br />
          Atualmente trabalho como operador de caixa, mas busco minha primeira oportunidade na programação web,
          com foco em <strong>Fullstack</strong> usando Node.js, React e outras tecnologias.
        </p>
      </div>

      <img className="me" src="images/eu.jpeg" alt="eu de terno" />
    </section>
  );
}

export default Sobre();
